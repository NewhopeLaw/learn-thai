// Levels: a course through a script that is built up from its parts, the way WaniKani does it for kanji.
// Parts unlock the characters made of them, characters unlock the words written with them, and a level
// opens the next one. Every item has a memory story and comes back on its own schedule.
//
// This file is the engine and knows no language. A pack brings window.LEVELS (packs/zh/levels.js):
//   items     [{ id, level, kind, th, en, read, … }] in the order they are taught
//               kind       'part', 'char' or 'word'
//               en         accepted meanings, the shown one first
//               read       accepted readings, the shown one first; left out: only the meaning is asked
//               readLabel  which reading is wanted ('on reading'); alsoRead: other true readings, not wanted here
//               story      how to remember the meaning; readStory: the reading
//               needs      ids that must be known before this one unlocks
//               say        what the voice reads, when it isn't th
//   reading   { label, hint, normalize(text), check(typed, item)?, input(el)?, keys? }
//               check gives 'right', 'wrong', or a sentence (typed something true but not wanted: ask again).
//               Without it a typed answer is compared after normalize(). input() may tidy the box while
//               typing; keys: [{ label, title, press(el) }] are buttons under it
//               heard(list, item)?  the same as check, for a spoken answer: list is what speech recognition made of
//               it, best guess first, in the language's own writing. 'show' if they said they don't know.
//               Without it each guess goes through check
//   names     { part, char, word } what to call them: 'part', 'character', 'word'
//   plurals   { part, char, word } optional, for a name that takes no s: { char: 'kanji' }
//   loadStrokes(chars)   optional: fetches window.STROKES for these characters, so that new characters are traced (app/trace.js)
//   draw(item, el)      optional: draws the item into el, for parts that no font has; may be async. Used for
//               the big glyph, and for the small ones that have no th. Without it th is shown as text
//   trace(item, tools)  optional: the one tracing of a new character, instead of the plain one here;
//               gives a promise. It runs inside a step, so a pause starts it again
//   more      optional line shown under the last level
// Items may be added later, at the end of a level or as new levels: progress is kept by id.
//
// window.LEVELS_PANE(api) is given the tools of window.PRACTICE (app/app.js) and gives back render().
// Progress: store.items['V:<id>'] = { stage, due, … }, so it is saved, merged and synced like all the rest.
(() => {
  'use strict';
  const HOUR = 3600000, DAY = 24 * HOUR;
  // Stage 1 to 9: how long until it is asked again. Stage 5 is "known": it unlocks what is built on it.
  const GAPS = [0, 4 * HOUR, 8 * HOUR, DAY, 2 * DAY, 7 * DAY, 14 * DAY, 30 * DAY, 120 * DAY];
  const KNOWN = 5, DONE = 9, PASS = 0.9, BATCH = 5, ROUND = 20;
  const STAGE_NAMES = ['Not learned', 'Learning 1', 'Learning 2', 'Learning 3', 'Learning 4', 'Known 1', 'Known 2', 'Strong', 'Mastered', 'Done'];
  const look = st => (!st ? 'new' : st < KNOWN ? 'learning' : st < 7 ? 'known' : 'mastered');

  // ---------- rules (no screen; checked by tools/check_levels.js) ----------
  // The stage after a review: up one without a miss, down by the misses, twice as far once it was known.
  const nextStage = (stage, misses) => (misses ? Math.max(1, stage - Math.ceil(misses / 2) * (stage >= KNOWN ? 2 : 1)) : Math.min(DONE, stage + 1));
  function openLevel(items, stageOf) {
    const last = Math.max(...items.map(i => i.level));
    for (let n = 1; n < last; n++) {
      const chars = items.filter(i => i.level === n && i.kind === 'char');
      if (chars.filter(i => stageOf(i) >= KNOWN).length < Math.ceil(chars.length * PASS)) return n;
    }
    return last;
  }
  const lessonsOf = (items, stageOf) => {
    const open = openLevel(items, stageOf), byId = new Map(items.map(i => [i.id, i]));
    return items.filter(i => i.level <= open && !stageOf(i) && (i.needs || []).every(id => !byId.has(id) || stageOf(byId.get(id)) >= KNOWN));
  };
  const tidy = s => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/^\s*(to|the|a|an)\s+/, '').replace(/\s+/g, ' ').trim();
  function edits(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      row = next;
    }
    return row[b.length];
  }
  // A slip of the finger is fine in a longer word; numbers and short words must be exact.
  const meansIt = (typed, en) => { const t = tidy(typed); return !!t && en.some(e => { const w = tidy(e) || e.toLowerCase().trim(); return t === w || (w.length > 4 && !/\d/.test(w) && edits(t, w) <= Math.floor(w.length / 5)); }); };
  function readsIt(typed, item, reading) {
    if (reading.check) return reading.check(typed, item);
    const t = reading.normalize(typed), same = list => (list || []).some(r => reading.normalize(r) === t);
    return same(item.read) ? 'right' : same(item.alsoRead) ? `That is a reading too. Here we want the ${item.readLabel || 'other one'}.` : 'wrong';
  }

  // ---------- spoken answers ----------
  // Speech recognition writes "sun" for "son" and "100" for "hundred". Neither is the learner's mistake.
  const SOUND_ALIKE = ['sun son', 'eye i aye', 'two to too', 'four for', 'eight ate', 'one won', 'right write', 'red read', 'sea see c', 'meet meat', 'hour our', 'week weak', 'whole hole',
    'flower flour', 'tail tale', 'hear here', 'buy by bye', 'no know', 'new knew', 'way weigh', 'fair fare', 'mail male', 'road rode', 'night knight', 'sell cell', 'sale sail', 'role roll',
    'peace piece', 'scene seen', 'plain plane', 'wait weight', 'steel steal', 'blue blew', 'bean been', 'hair hare', 'tea tee t', 'waist waste', 'root route', 'site sight cite', 'through threw',
    'air heir', 'die dye', 'inn in', 'clothes cloths close', 'pair pear', 'king kin', 'roof ruth'];
  const ALIKE = new Map(SOUND_ALIKE.flatMap(l => l.split(' ').map((w, _, all) => [w, all[0]])));
  const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const inWords = n => (n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10) - 2] + (n % 10 ? ' ' + ONES[n % 10] : '')
    : [[1e6, 'million'], [1e3, 'thousand'], [100, 'hundred']].filter(([k]) => n >= k).slice(0, 1).map(([k, w]) => `${inWords(Math.floor(n / k))} ${w}${n % k ? ' ' + inWords(n % k) : ''}`)[0]);
  const spoken = s => tidy(s.toLowerCase().replace(/(\d),(?=\d{3})/g, '$1').replace(/(\d+):00/g, "$1 o'clock").replace(/\d+/g, d => (+d < 1e9 ? ` ${inWords(+d)} ` : d)).replace(/-/g, ' ')
    .replace(/^\s*(?:(?:um+|uh+|er+|it is|it's|its|it means|that's|that is|i think|maybe)\s+)+/, '')).replace(/^one (?=hundred|thousand|million)/, '');
  const same = s => spoken(s).split(' ').map(w => ALIKE.get(w) || w).join(' ').replace(/([^s])s$/, '$1');
  // Exact, unlike typing: "tree" is not a slip of the finger for "three". Only a plural s is let go.
  const saysIt = (list, en) => list.some(t => same(t) && en.some(e => same(e) === same(t)));
  const GIVE_UP = /^(i (don't|do not) know|no idea|skip|pass|show answer|show me)$/;
  const givesUp = list => list.some(t => GIVE_UP.test(tidy(t)));
  function heardIt(list, item, reading) {
    if (reading.heard) return reading.heard(list, item);
    const got = list.map(t => (t.replace(/\s/g, '') === item.th ? 'right' : readsIt(t, item, reading)));
    return got.find(g => g === 'right') || got.find(g => g !== 'wrong') || 'wrong';
  }
  window.LEVEL_RULES = { GAPS, KNOWN, nextStage, openLevel, lessonsOf, meansIt, readsIt, saysIt, givesUp, heardIt };

  // ---------- the screen ----------
  window.LEVELS_PANE = api => {
    const LV = window.LEVELS;
    if (!LV?.items.length) return { render() {} };
    const { $, h, ui, store, save, dayKey, step, stage, ask, tick, wait, checkpoint, shuffle, pickChoice, verdict, waitNext, clearDrill, runDrill, showGlyph, sayHidden, hear, voiceFolder, setCurrent, S, L, silence, canListen, listen, stopListening, speechService } = api;
    const { items, reading } = LV, names = { part: 'part', char: 'character', word: 'word', ...(LV.names || {}) };
    const many = kind => LV.plurals?.[kind] || names[kind] + 's';
    const byId = new Map(items.map(i => [i.id, i])), LAST = Math.max(...items.map(i => i.level));
    const rec = i => store.items['V:' + i.id];
    const stageOf = i => rec(i)?.stage || 0;
    const put = (i, st, due) => {
      const p = rec(i) || { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
      store.items['V:' + i.id] = { ...p, stage: st, reps: p.reps + 1, lapses: p.lapses + (st < (p.stage || 0) ? 1 : 0), interval: Math.round((GAPS[st] || 0) / DAY),
        due: due ?? (st >= DONE ? 8.64e15 : Date.now() + GAPS[st]), updated: Date.now() };
    };
    const dueNow = () => items.filter(i => { const r = rec(i); return r?.stage && r.stage < DONE && r.due <= Date.now(); });
    const cap = s => s[0].toUpperCase() + s.slice(1);
    // Each drawing gets a box of its own, so one that comes late can't land on the next item.
    function drawn(i) {
      const el = h('span', 'lv-draw', i.th || '');
      Promise.resolve().then(() => LV.draw(i, el)).catch(() => { el.textContent = i.th || i.en[0]; });
      return el;
    }
    function glyph(i, cls) {
      const el = h('span', `${cls} lv-${i.kind}`, null, i.th ? LV.lang : null);
      el.append(LV.draw && (cls === 'lv-big' || !i.th) ? drawn(i) : i.th || i.en[0]);
      return el;
    }
    function bigGlyph(i) {
      showGlyph(i.th || '?');
      if (LV.draw) ui.glyphText.replaceChildren(drawn(i));
    }
    const others = i => i.en.slice(1).join(', ');

    // What there is to know about an item: used in lessons, after a miss, and on its card.
    function facts(i, only) {
      const box = h('div', 'lv-facts');
      const line = (label, text, cls = '') => { const p = h('p', cls); p.append(h('b', null, label + ' '), text); box.append(p); };
      if (only !== 'read') {
        if (i.needs?.length) line('Made of', i.needs.map(id => byId.get(id)).filter(Boolean).map(n => `${n.th || ''} ${n.en[0]}`.trim()).join('  +  '), 'lv-of');
        if (others(i)) line('Also', others(i));
        if (i.story) line('Meaning', i.story);
      }
      if (only !== 'mean' && i.read) {
        if (i.readStory) line('Sound', i.readStory);
        if (i.alsoRead?.length) line('Also read', i.alsoRead.join(', '));
      }
      if (i.note) line('Note', i.note);
      return box;
    }
    const readLine = i => (i.read ? i.read[0] + (i.readLabel ? ` (${i.readLabel})` : '') : '');

    // ---------- lessons ----------
    async function teach(i, k, n) {
      const v = voiceFolder();
      await step(async () => {
        clearDrill(); bigGlyph(i);
        ui.unit.textContent = `Level ${i.level} · new ${names[i.kind]} ${k + 1} of ${n}`;
        stage('listen', cap(names[i.kind]), '', '');
        ask([i.en[0], readLine(i)].filter(Boolean).join(' · '));
        ui.reveal.replaceChildren(facts(i)); ui.reveal.hidden = false;
        setCurrent(i.read ? i.say || i.th : null, v);
        if (i.read) sayHidden(i.say || i.th, v).catch(() => {});
        await waitNext();
      });
      if (i.kind !== 'char') return;
      if (LV.trace) return void await step(async () => { clearDrill(); await LV.trace(i, api); });
      if (!window.TRACE || !window.STROKES?.[i.th]) return;
      await step(async () => {
        clearDrill(); showGlyph(null);
        stage('listen', '', '', '');
        ask(`Trace it: ${i.en[0]}`);
        const d = window.STROKES[i.th], place = h('div', 'lv-pad'), again = h('button', 'choice', 'Watch again');
        let res = null;
        ui.stageBox.classList.add('lv-on');
        ui.reveal.replaceChildren(place, again); ui.reveal.hidden = false;
        const pad = window.TRACE.mount(place, { strokes: d.strokes, medians: d.medians, width: d.width, box: d.box, onDone: r => { res = r; } });
        again.onclick = () => pad.demo();
        pad.demo();
        try { while (!res) { checkpoint(); await tick(50); } await wait(500); } finally { pad.destroy(); ui.stageBox.classList.remove('lv-on'); }
      });
    }
    function lessons() {
      const list = lessonsOf(items, stageOf).slice(0, BATCH);
      if (!list.length) return;
      return runDrill('Levels', async () => {
        try { const cs = list.filter(i => i.kind === 'char').map(i => i.th); if (cs.length) await LV.loadStrokes?.(cs); } catch {} // offline: no tracing this time
        for (const [k, i] of list.entries()) await teach(i, k, list.length);
        await quiz(list, 'New ones: a first check', i => put(i, 1));
        await end(`${list.length} learned. They come back in 4 hours.`);
      });
    }

    // ---------- questions ----------
    // Asks for the meaning and the reading of each, in mixed order, until both have been right.
    async function quiz(list, title, done) {
      const state = new Map(list.map(i => [i, { left: i.read ? 2 : 1, misses: 0 }]));
      let queue = shuffle(list.flatMap(i => [{ i, ask: 'mean' }, ...(i.read ? [{ i, ask: 'read' }] : [])]));
      let finished = 0, clean = 0, t0 = Date.now();
      while (queue.length) {
        const q = queue.shift(), s = state.get(q.i);
        ui.unit.textContent = title;
        ui.bar.style.width = (finished / list.length) * 100 + '%';
        ui.count.textContent = `${finished} of ${list.length} done`;
        let ok = null;
        const r = await step(async () => { ok = await question(q); });
        if (r !== 'done' || ok == null) { queue.push(q); if (queue.length === 1) await tick(200); continue; } // Next: later
        store.secs[dayKey()] = (store.secs[dayKey()] || 0) + Math.round(Math.min(Date.now() - t0, 60000) / 1000);
        t0 = Date.now();
        if (!ok) { s.misses++; queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 3)), 0, q); continue; }
        if (--s.left) continue;
        finished++; if (!s.misses) clean++;
        done(q.i, s.misses);
        store.log[dayKey()] = (store.log[dayKey()] || 0) + 1;
        save();
      }
      return clean;
    }
    const question = q => (S.levelsVoice ? sayAnswer(q) : typeAnswer(q));

    // Out loud: the microphone opens by itself, the meaning is said in English and the reading in the language.
    // Recognition mishears short readings, so something wrong is never counted by itself: it is asked again, and
    // "Show answer" lets the learner be the judge. So it also works in a browser that cannot listen.
    let micOff = canListen ? '' : 'This browser can’t listen. Say your answer out loud, then check yourself.';
    async function sayAnswer(q) {
      const { i, ask: what } = q, mean = what === 'mean', v = voiceFolder();
      clearDrill(); bigGlyph(i);
      stage('speak', mean ? `${cap(names[i.kind])}: what does it mean?` : `${cap(names[i.kind])}: how is it read?`, '', '');
      ask(mean ? 'Say the meaning in English' : `Say the ${i.readLabel || reading.label} in ${L.name}`);
      setCurrent(null); $('replay').hidden = true;
      const status = h('p', 'lv-mic'), row = h('div', 'lv-say'), again = h('button', '', '🎤 Say it again'), show = h('button', '', 'Show answer'), type = h('button', '', 'Type it');
      status.setAttribute('role', 'status');
      let press = null;
      again.onclick = () => { press = 'again'; }; show.onclick = () => { press = 'show'; }; type.onclick = () => { press = 'type'; };
      row.append(again, show, type);
      ui.reveal.replaceChildren(status, row); ui.reveal.hidden = false;
      const note = t => { ui.feedback.classList.remove('ok', 'bad'); ui.feedback.textContent = t; };
      silence(); // the microphone must not hear the last answer
      let heard = null, right = false, missed = 0;
      while (!right && press !== 'show' && press !== 'type') {
        const on = !micOff && (press === 'again' || missed < 3);
        press = null; again.hidden = on || !!micOff;
        status.classList.toggle('on', on);
        status.textContent = on ? '🎤 Listening…' : micOff || 'The microphone is off.';
        if (!on) { while (!press) { checkpoint(); await tick(50); } continue; }
        let why = null, list;
        const wait4 = listen(9000, { lang: mean ? 'en-US' : L.speech, onError: e => { why = e; } }).then(r => { list = r; });
        try { while (list === undefined && !press) { checkpoint(); await tick(50); } } finally { if (list === undefined) stopListening(); }
        await wait4;
        checkpoint();
        if (press) continue;
        if (why === 'not-allowed' || why === 'service-not-allowed' || why === 'audio-capture') { micOff = 'The microphone is blocked or missing. Allow it in the browser’s site settings, or say your answer out loud and check yourself.'; continue; }
        if (why === 'network' || why === 'language-not-supported') { micOff = 'Speech recognition isn’t available right now. Say your answer out loud, then check yourself.'; continue; }
        if (!list?.length) { missed++; continue; }
        heard = list[0];
        if (givesUp(list)) { press = 'show'; break; }
        const got = mean ? (saysIt(list, i.en) ? 'right' : 'wrong') : heardIt(list, i, reading);
        if (got === 'right') { right = true; break; }
        if (got === 'show') { press = 'show'; break; }
        missed++;
        note(got === 'wrong' ? `Heard “${heard}”. Try once more, or show the answer.` : got);
        await wait(500);
      }
      if (press === 'type') return typeAnswer(q);
      const answer = mean ? i.en.join(', ') : readLine(i);
      if (right) {
        status.classList.remove('on'); status.textContent = `Heard “${heard}”`; row.hidden = true;
        verdict(true, answer);
        if (!mean) { setCurrent(i.say || i.th, v); await sayHidden(i.say || i.th, v); }
        await wait(mean ? 700 : 300);
        return true;
      }
      ui.feedback.textContent = '';
      ask(mean ? i.en[0] : answer);
      ui.reveal.replaceChildren(facts(i, what));
      if (!mean) { setCurrent(i.say || i.th, v); sayHidden(i.say || i.th, v).catch(() => {}); }
      const p = pickChoice(['I missed it', 'I got it right'], 'pair');
      return (await p) === 1;
    }

    async function typeAnswer({ i, ask: what }) {
      const mean = what === 'mean', v = voiceFolder();
      clearDrill(); bigGlyph(i);
      stage('speak', mean ? `${cap(names[i.kind])}: what does it mean?` : `${cap(names[i.kind])}: how is it read?`, '', '');
      ask(mean ? 'Meaning, in English' : cap(i.readLabel || reading.label));
      setCurrent(null); $('replay').hidden = true;
      const form = h('form', 'lv-form'), box = h('input'), go = h('button', 'primary', 'Check'), hint = h('p', 'muted small', mean ? '' : reading.hint || '');
      Object.assign(box, { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, enterKeyHint: 'go' });
      box.setAttribute('autocorrect', 'off');
      box.setAttribute('aria-label', mean ? 'Meaning' : reading.label);
      form.append(box, go);
      ui.reveal.replaceChildren(form); ui.reveal.hidden = false;
      if (!mean) {
        reading.input?.(box);
        if (reading.keys) {
          const row = h('div', 'lv-keys');
          for (const k of reading.keys) { const b = h('button', null, k.label); b.type = 'button'; b.title = k.title; b.onpointerdown = e => e.preventDefault(); b.onclick = () => { k.press(box); box.focus(); }; row.append(b); }
          ui.reveal.append(row);
        }
        ui.reveal.append(hint);
      }
      let sent = false;
      form.onsubmit = e => { e.preventDefault(); if (box.value.trim()) sent = true; };
      box.focus({ preventScroll: true });
      let got;
      for (;;) {
        while (!sent) { checkpoint(); await tick(40); }
        sent = false;
        got = mean ? (meansIt(box.value, i.en) ? 'right' : i.read && readsIt(box.value, i, reading) === 'right' ? 'That is how it is read. What does it mean?' : 'wrong') : readsIt(box.value, i, reading);
        if (got === 'right' || got === 'wrong') break;
        ui.feedback.textContent = got; // true, but not what was asked
        ui.feedback.classList.remove('ok', 'bad');
      }
      const typed = box.value;
      if (!mean) { setCurrent(i.say || i.th, v); sayHidden(i.say || i.th, v).catch(() => {}); }
      const answer = mean ? i.en.join(', ') : readLine(i); // after a miss the other meanings are in facts()
      if (got === 'right') {
        box.disabled = go.disabled = true; form.classList.add('right');
        verdict(true, answer);
        await wait(mean ? 700 : 1100);
        return true;
      }
      ui.reveal.replaceChildren(h('p', 'lv-typed', typed), facts(i, what));
      verdict(false, mean ? i.en[0] : answer);
      const p = pickChoice(['Next ▸', 'I was right'], 'pair'); // a true answer that isn't on the list, or a typing slip
      ui.choices.querySelector('button')?.focus({ preventScroll: true });
      return (await p) === 1;
    }
    function reviews() {
      const list = shuffle(dueNow()).slice(0, ROUND);
      if (!list.length) return;
      return runDrill('Levels', async () => {
        const before = openLevel(items, stageOf);
        const clean = await quiz(list, 'Reviews', (i, misses) => put(i, nextStage(stageOf(i), misses)));
        const now = openLevel(items, stageOf), left = dueNow().length;
        await end([`${clean} of ${list.length} right first time.`, now > before ? `Level ${now} is open.` : '', left ? `${left} more to review.` : ''].filter(Boolean).join(' '));
      });
    }
    async function end(text) {
      clearDrill(); showGlyph(null);
      ui.bar.style.width = '100%'; ui.count.textContent = '';
      stage('listen', 'Done!', '');
      ask(text);
      await step(() => waitNext('Done'));
    }

    // ---------- the pane ----------
    const when = ms => (ms < HOUR ? `${Math.max(1, Math.round(ms / 60000))} min` : ms < 2 * DAY ? `${Math.round(ms / HOUR)} h` : `${Math.round(ms / DAY)} days`);
    let sheet = null;
    const close = () => { sheet?.remove(); sheet = null; };
    document.addEventListener('keydown', e => { if (sheet && e.key === 'Escape') { e.stopImmediatePropagation(); close(); } }, true);
    function card(i) {
      close();
      sheet = h('div', 'sheet follow');
      const box = h('div', 'sheet-card'), x = h('button', 'icon sheet-close', '✕'), r = rec(i);
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', i.en[0]);
      x.setAttribute('aria-label', 'Close'); x.onclick = close;
      sheet.onclick = e => { if (e.target === sheet) close(); };
      box.append(x, h('p', 'muted small', `Level ${i.level} · ${names[i.kind]}`), glyph(i, 'lv-big'), h('p', 'card-name', [i.en[0], readLine(i)].filter(Boolean).join(' · ')), facts(i),
        h('p', 'muted small', STAGE_NAMES[stageOf(i)] + (r?.stage && r.stage < DONE ? ` · next review ${r.due <= Date.now() ? 'now' : 'in ' + when(r.due - Date.now())}` : '')));
      if (i.read) { const b = h('button', 'primary', '▶  Play'); b.onclick = () => hear(i.say || i.th).catch(() => {}); box.append(b); }
      sheet.append(box); document.body.append(sheet); x.focus();
    }
    // Levels someone knows already: everything up to `n` counts as known, and is checked once in the next weeks.
    function know(n) {
      const list = items.filter(i => i.level <= n && stageOf(i) < KNOWN);
      if (!confirm(`Mark the ${list.length} items you haven't learned yet in ${n > 1 ? `levels 1 to ${n}` : 'level 1'} as known? Each comes back once in the next one to three weeks, to check.`)) return;
      list.forEach(i => put(i, 6, Date.now() + (7 + Math.random() * 14) * DAY));
      save(); render();
    }
    const opened = new Set();
    function render() {
      const pane = $('levelsPane');
      if (!pane) return;
      const open = openLevel(items, stageOf), due = dueNow().length, fresh = lessonsOf(items, stageOf).length;
      const chars = items.filter(i => i.level === open && i.kind === 'char'), known = chars.filter(i => stageOf(i) >= KNOWN).length, need = Math.ceil(chars.length * PASS);
      const next = Math.min(...items.map(rec).filter(r => r?.stage && r.stage < DONE && r.due > Date.now()).map(r => r.due));
      const total = kind => items.filter(i => i.kind === kind && stageOf(i) >= KNOWN).length;
      const stat = (n, label) => { const d = h('div'); d.append(h('b', null, String(n)), h('span', null, label)); return d; };
      const stats = h('div', 'stats');
      stats.append(stat(due, 'reviews due'), stat(fresh, 'lessons ready'), stat(total('char'), `${many('char')} known`));
      const row = h('div', 'row split');
      const bR = h('button', due ? 'primary' : '', due ? `Review · ${due}` : 'No reviews due'), bL = h('button', due || !fresh ? '' : 'primary', fresh ? `Learn · ${Math.min(BATCH, fresh)} new` : 'No lessons ready');
      bR.id = 'levelsReview'; bL.id = 'levelsLearn';
      bR.disabled = !due; bL.disabled = !fresh; bR.onclick = reviews; bL.onclick = lessons;
      row.append(bR, bL);
      const how = h('div', 'lv-how');
      how.setAttribute('role', 'group'); how.setAttribute('aria-label', 'How to answer');
      how.append(h('span', 'muted small', 'Answer by'), ...[[false, '⌨ Typing'], [true, '🎤 Speaking']].map(([on, label]) => {
        const b = h('button', !!S.levelsVoice === on ? 'on' : '', label);
        b.setAttribute('aria-pressed', String(!!S.levelsVoice === on));
        b.onclick = () => { S.levelsVoice = on; save(); render(); };
        return b;
      }));
      const mic = S.levelsVoice ? h('p', 'muted small center', canListen ? `Say meanings in English and readings in ${L.name}. Needs internet: your voice goes to ${speechService()}.` : micOff) : null;
      const meter = h('div', 'progress'), fill = h('div'); fill.style.width = `${chars.length ? Math.min(100, (known / need) * 100) : 0}%`; meter.append(fill); meter.setAttribute('aria-hidden', 'true');
      const note = h('p', 'muted small center', (open < LAST ? `${known} of the ${need} ${many('char')} needed to open level ${open + 1}` : `${known} of ${chars.length} ${many('char')} known`)
        + (!due && isFinite(next) ? ` · next review in ${when(next - Date.now())}` : ''));
      const list = h('div', 'lv-list');
      for (let n = 1; n <= LAST; n++) {
        const mine = items.filter(i => i.level === n), det = h('details'), sum = h('summary');
        if (!mine.length) continue;
        det.open = opened.size ? opened.has(n) : n === open;
        const fillIn = () => { if (det.open && det.childElementCount === 1) for (const kind of ['part', 'char', 'word']) {
          const of = mine.filter(i => i.kind === kind);
          if (!of.length) continue;
          const grid = h('div', 'lv-grid');
          for (const i of of) {
            const b = h('button', `lv-tile lv-${look(stageOf(i))}`);
            b.append(glyph(i, 'lv-th'), h('span', 'lv-en', i.en[0]));
            b.title = STAGE_NAMES[stageOf(i)]; b.onclick = () => card(i);
            grid.append(b);
          }
          det.append(h('p', 'muted small', cap(many(kind))), grid);
        } };
        det.ontoggle = () => { det.open ? opened.add(n) : opened.delete(n); fillIn(); };
        sum.append(h('span', 'unit-name', `Level ${n}${LV.titles?.[n - 1] ? ' · ' + LV.titles[n - 1] : ''}${n > open ? ' 🔒' : ''}`), h('span', 'muted small', `${mine.filter(i => stageOf(i) >= KNOWN).length} / ${mine.length}`));
        if (n >= open) {
          const b = h('button', 'study-next', n === open ? 'I know this' : 'Start here');
          b.title = n === open ? 'Mark this level as known and go on to the next' : `Mark levels 1 to ${n - 1} as known`;
          b.onclick = e => { e.preventDefault(); know(n === open ? n : n - 1); };
          sum.append(b);
        }
        det.append(sum); fillIn(); list.append(det);
      }
      pane.replaceChildren(h('p', 'eyebrow', `Levels · ${LAST} so far`), h('h1', 'next-title', `Level ${open}${LV.titles?.[open - 1] ? ' · ' + LV.titles[open - 1] : ''}`), stats, row, how, ...(mic ? [mic] : []), meter, note,
        h('p', 'muted small', LV.about || ''), list, ...(LV.more ? [h('p', 'muted small', LV.more)] : []));
    }
    return { render };
  };
})();
