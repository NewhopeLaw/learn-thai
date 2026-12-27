// Chooses the language, then loads its content and the app.
//
// The language comes from the address (?l=zh), else from the last choice on this device, else, for
// someone who already has Thai progress here, Thai (so a learner from before the other languages
// existed carries on as they were). With none of those, the picker is shown.
(() => {
  'use strict';
  const LANG_KEY = 'learn-lang';
  const LANGS = window.LANGS;
  const v = new URL(document.currentScript.src).searchParams.get('v') || '';
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, val) => { try { localStorage.setItem(k, val); } catch {} };

  const params = new URLSearchParams(location.search);
  const asked = params.get('l');
  let code = LANGS[asked] ? asked : get(LANG_KEY);
  if (LANGS[asked]) {
    set(LANG_KEY, asked);
    // Keep the address clean: the choice is remembered, so the link stays the learner's own.
    params.delete('l');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }
  // A personal link from before (…/clem, which arrives as ?u=clem) is a Thai link.
  if (!code && (params.get('u') || get('learn-thai-profile') || get('learn-thai-audio.v1'))) code = 'th';

  const choose = c => { set(LANG_KEY, c); location.reload(); };
  // Used by the app's "Language" button: back to the picker.
  window.pickLanguage = () => choose('pick');

  if (!LANGS[code]) return showPicker();

  const L = window.LANG = LANGS[code];
  document.documentElement.dataset.lang = code;
  document.title = L.title;
  // Each language installs as its own app, under its own name.
  if (code !== 'th') document.querySelector('link[rel=manifest]')?.setAttribute('href', `manifest-${code}.webmanifest`);
  const flags = new Set(L.flags);
  // Switched off, not removed: the app still finds the controls inside by id.
  document.querySelectorAll('[data-if]').forEach(el => { if (!flags.has(el.dataset.if)) el.dataset.off = ''; });
  document.querySelectorAll('[data-unless]').forEach(el => { if (flags.has(el.dataset.unless)) el.dataset.off = ''; });
  document.querySelectorAll('[data-text]').forEach(el => { if (L[el.dataset.text] != null) el.textContent = L[el.dataset.text]; });
  document.querySelectorAll('[lang="th"]').forEach(el => { el.lang = code === 'zh' ? 'zh-Hans' : code; });
  // Scripts added this way run in the order they are added.
  for (const src of [...L.files, 'app/app.js']) {
    const s = document.createElement('script');
    s.src = src + (v ? '?v=' + v : '');
    s.async = false;
    document.body.appendChild(s);
  }

  function showPicker() {
    document.title = 'Learn a language';
    const box = document.getElementById('langList');
    for (const L of Object.values(LANGS)) {
      const b = document.createElement('button');
      b.className = 'lang-card';
      const glyph = document.createElement('span');
      glyph.className = 'lang-glyph'; glyph.lang = L.code; glyph.textContent = L.glyph;
      glyph.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.className = 'lang-text';
      const name = document.createElement('b');
      name.textContent = L.name + ' ';
      const native = document.createElement('span');
      native.className = 'muted'; native.lang = L.code; native.textContent = L.native;
      name.appendChild(native);
      const about = document.createElement('span');
      about.className = 'muted small';
      about.textContent = L.about;
      text.append(name, about);
      b.append(glyph, text);
      b.onclick = () => choose(L.code);
      box.appendChild(b);
    }
    document.getElementById('picker').hidden = false;
  }
})();
