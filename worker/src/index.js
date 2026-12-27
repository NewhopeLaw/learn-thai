// Learn Thai sync: one Durable Object per learner, keyed by the name in their personal link.
//
//   GET  /u/<name>      → the learner's progress JSON (404 before the first save)
//   PUT  /u/<name>      → merge the body into what's stored; returns the merged result
//   GET  /u/<name>/ws   → WebSocket; the object sends {saved} whenever any device saves
//
// No passwords, same as the app: the name in the link is the identity.
//
// Moving house: this server replaced an older one on another account. While OLD_SYNC_URL is set, a
// learner's progress is fetched from the old server and merged in (newest wins, as always) the first
// time they are asked for here and at most hourly after that, so nothing saved there is left behind.

const NAME = /^[a-z0-9-]{1,30}$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = corsHeaders(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const m = url.pathname.match(/^\/u\/([^/]+)(\/ws)?$/);
    if (!m) return new Response('Learn Thai sync', { headers: cors });
    let name = '';
    try { name = decodeURIComponent(m[1]).toLowerCase(); } catch {}
    if (!NAME.test(name)) return new Response('bad name', { status: 400, headers: cors });
    const obj = env.LEARNERS.get(env.LEARNERS.idFromName(name));
    const res = await obj.fetch(req);
    if (res.status === 101) return res; // WebSocket upgrade: headers are fixed
    const h = new Headers(res.headers);
    for (const [k, v] of Object.entries(cors)) h.set(k, v);
    return new Response(res.body, { status: res.status, headers: h });
  },
};

function corsHeaders(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim());
  return {
    'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] || '*',
    'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Device',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

export class Learner {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  // Merge in what the old server holds for this learner. Never throws: the old server being slow,
  // gone or empty must not stop a save or a load here.
  async importOld(req, stored) {
    const old = (this.env.OLD_SYNC_URL || '').replace(/\/$/, '');
    if (!old) return stored;
    const last = (await this.state.storage.get('imported')) || 0;
    if (Date.now() - last < IMPORT_EVERY) return stored;
    try {
      const name = new URL(req.url).pathname.split('/')[2];
      const r = await fetch(`${old}/u/${name}`, { signal: AbortSignal.timeout(4000) });
      if (r.status === 404) { await this.state.storage.put('imported', Date.now()); return stored; }
      if (!r.ok) return stored; // try again next time
      const theirs = await r.json();
      if (!theirs || typeof theirs !== 'object') return stored;
      const merged = merge(theirs, stored || {}); // what is already here wins a tie
      merged.saved = stored?.saved || theirs.saved || new Date().toISOString();
      await this.state.storage.put({ data: merged, imported: Date.now() });
      return merged;
    } catch { return stored; }
  }

  async fetch(req) {
    if (req.headers.get('Upgrade') === 'websocket') {
      const pair = new WebSocketPair();
      this.state.acceptWebSocket(pair[1]); // hibernatable: costs nothing while idle
      return new Response(null, { status: 101, webSocket: pair[0] });
    }
    let stored = (await this.state.storage.get('data')) || null;
    if (req.method === 'GET' || req.method === 'PUT') stored = await this.importOld(req, stored);
    if (req.method === 'GET') {
      return stored ? json(stored) : new Response('not found', { status: 404 });
    }
    if (req.method === 'PUT') {
      let incoming;
      try { incoming = await req.json(); } catch { return new Response('bad json', { status: 400 }); }
      if (!incoming || typeof incoming !== 'object') return new Response('bad json', { status: 400 });
      const merged = merge(stored || {}, incoming);
      merged.saved = new Date().toISOString();
      await this.state.storage.put('data', merged);
      const note = JSON.stringify({ saved: merged.saved, from: req.headers.get('X-Device') || '' });
      for (const ws of this.state.getWebSockets()) { try { ws.send(note); } catch {} }
      return json(merged);
    }
    return new Response('method not allowed', { status: 405 });
  }

  webSocketMessage(ws, msg) { if (msg === 'ping') { try { ws.send('pong'); } catch {} } }
  webSocketClose(ws) { try { ws.close(); } catch {} }
  webSocketError(ws) { try { ws.close(); } catch {} }
}

const IMPORT_EVERY = 60 * 60 * 1000;

const json = data => new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// Same rules as the app: newest change wins per phrase, daily activity keeps the larger count,
// lessons/songs keep the later finish time, settings come from the device that saved last.
// A reset (its time) drops everything older, on both sides.
function since(d, t) {
  const later = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v > t));
  const days = o => Object.fromEntries(Object.entries(o || {}).filter(([k]) => { const [y, m, n] = k.split('-').map(Number); return Date.UTC(y, m - 1, n) > t + 14 * 3600000; }));
  return { ...d, items: Object.fromEntries(Object.entries(d.items || {}).filter(([, v]) => (v.updated || 0) > t)), log: days(d.log), secs: days(d.secs), lessons: later(d.lessons), songs: later(d.songs) };
}
function merge(base, add) {
  const was = base.reset || 0, now = Math.min(+add.reset || 0, Date.now() + 60000);
  if (now > was) base = { ...since(base, now), reset: now };
  else if (was > now) add = since(add, was);
  const out = { ...base, items: { ...(base.items || {}) }, log: { ...(base.log || {}) }, secs: { ...(base.secs || {}) }, lessons: { ...(base.lessons || {}) }, songs: { ...(base.songs || {}) } };
  for (const [id, r] of Object.entries(add.items || {})) {
    const l = out.items[id];
    if (!l || (r.updated || 0) > (l.updated || 0) || ((r.updated || 0) === (l.updated || 0) && (r.reps || 0) > (l.reps || 0))) out.items[id] = r;
  }
  for (const k of ['log', 'secs']) {
    for (const [d, v] of Object.entries(add[k] || {})) out[k][d] = Math.max(out[k][d] || 0, +v || 0);
  }
  for (const k of ['lessons', 'songs']) {
    for (const [id, v] of Object.entries(add[k] || {})) out[k][id] = Math.max(out[k][id] || 0, +v || 0);
  }
  if (add.settings) out.settings = { ...(base.settings || {}), ...add.settings };
  if (add.name) out.name = add.name;
  return out;
}
