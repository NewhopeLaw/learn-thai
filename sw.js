// Service worker: makes the app work offline.
//   App files: network first (so updates arrive), falling back to the cached copy.
//   Audio: cache first. The page's "Download for offline" button fills AUDIO_CACHE in bulk.
const SHELL_CACHE = 'learn-thai-shell-v93';
const AUDIO_CACHE = 'learn-thai-audio-v1';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'manifest-zh.webmanifest',
  'manifest-ja.webmanifest',
  'manifest-ko.webmanifest',
  'app/style.css',
  'app/app.js',
  'app/langs.js',
  'app/boot.js',
  'app/trace.js',
  'app/levels.js',
  'packs/zh/course.js',
  'packs/zh/dialogues.js',
  'packs/zh/drills.js',
  'packs/zh/tones.js',
  'packs/zh/characters.js',
  'packs/zh/audio-manifest.js',
  'packs/zh/write.js',
  'packs/zh/strokes.js',
  'packs/zh/strokes-2.js',
  'packs/zh/strokes-3.js',
  'packs/zh/strokes-4.js',
  'packs/zh/parts.js',
  'packs/zh/stories.js',
  'packs/zh/levels.js',
  'packs/zh/readings.js',
  'packs/zh/heard.js',
  'packs/zh/texts.js',
  'packs/ja/course.js',
  'packs/ja/units-a1.js',
  'packs/ja/units-a2.js',
  'packs/ja/units-b1.js',
  'packs/ja/units-b2.js',
  'packs/ja/sounds.js',
  'packs/ja/kana.js',
  'packs/ja/kanji.js',
  'packs/ja/parts.js',
  'packs/ja/readings.js',
  'packs/ja/lookalikes.js',
  'packs/ja/levels.js',
  'packs/ja/heard.js',
  'packs/ja/write.js',
  'packs/ja/strokes.js',
  'packs/ja/strokes-11-20.js',
  'packs/ja/strokes-21-30.js',
  'packs/ja/strokes-31-40.js',
  'packs/ja/strokes-41-50.js',
  'packs/ja/strokes-51-60.js',
  'packs/ja/strokes-61-70.js',
  'packs/ja/strokes-71-80.js',
  'packs/ja/texts.js',
  'packs/ko/texts.js',
  'packs/ja/audio-manifest.js',
  'packs/ko/course.js',
  'packs/ko/dialogues.js',
  'packs/ko/drills.js',
  'packs/ko/sounds.js',
  'packs/ko/letters.js',
  'packs/ko/jamo.js',
  'packs/ko/hangul.js',
  'packs/ko/sound-changes.js',
  'packs/ko/spell.js',
  'hangul/',
  'packs/ko/audio-manifest.js',
  'app/course.js',
  'app/dialogues.js',
  'app/songs.js',
  'app/letters.js',
  'app/audio-manifest.js',
  'app/audio-timing.js',
  'app/etymology.js',
  'app/lexicon.js',
  'app/tones.js',
  'app/drills.js',
  'app/more.js',
  'app/more-a1.js',
  'app/more-a2.js',
  'app/more-b1.js',
  'app/more-b2.js',
  'app/texts.js',
  'app/syllables.js',
  'app/thai-practice.js',
  'app/thai-strokes.js',
  'app/thai-lookalikes.js',
  'app/vendor/qrcode.min.js',
  'app/icons/icon-192.png',
  'app/icons/icon-512.png',
];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own short-term cache, so a new version saves new files.
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  const keep = [SHELL_CACHE, AUDIO_CACHE];
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('learn-thai-') && !keep.includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network with a timeout, so a slow connection falls back to the cache quickly.
function fromNetwork(req, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    // The page itself is asked for fresh (it names the version of every other file).
    const fresh = req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : req;
    fetch(fresh).then(r => { clearTimeout(t); resolve(r); }, err => { clearTimeout(t); reject(err); });
  });
}

// Players ask for a recording in pieces (iPhones insist on it), so a saved copy is served in pieces too.
async function piece(req, res) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return res;
  const all = await res.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, all.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${all.byteLength}` } });
  return new Response(all.slice(from, to + 1), {
    status: 206,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(to - from + 1), 'Content-Range': `bytes ${from}-${to}/${all.byteLength}`, 'Accept-Ranges': 'bytes' },
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // GitHub API etc. go straight to the network
  if (url.pathname.endsWith('/version.json')) return; // the update check always asks the server

  if (url.pathname.includes('/audio/')) {
    e.respondWith(
      caches.open(AUDIO_CACHE).then(async c => {
        const hit = await c.match(url.href);
        if (hit) return piece(req, hit);
        const r = await fetch(req);
        if (r.status === 200) c.put(url.href, r.clone());
        return r;
      })
    );
    return;
  }

  e.respondWith(
    fromNetwork(req, 4000)
      .then(r => {
        if (r.status === 200) {
          const copy = r.clone();
          caches.open(SHELL_CACHE).then(c => c.put(req, copy));
        }
        return r;
      })
      .catch(async () =>
        (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === 'navigate' ? caches.match('./') : Response.error())
      )
  );
});
