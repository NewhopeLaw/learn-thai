// Korean's own practice (Letters › Spell). Hangul is not a set of shapes to memorize one by one: letters
// snap together into syllable blocks, so a word is learned here by building it, then by hearing it and
// typing it, and last, for words that aren't said the way they're spelled, by the rule that changes them.
//
//   Words come from packs/ko/hangul.js (only letters already met), sound changes from sound-changes.js.
//   A word that has been spelled comes back on the usual review schedule, as an item named "W:<word>".
//   Scores are drill tallies: "D:kb:<lesson key>" for a lesson, "D:kr:<rule key>" for a rule.
//
// app/app.js calls window.PRACTICE with its drill tools (see "a pack's own practice" there).
window.PRACTICE = app => {
  'use strict';
  const { $, h, ui, store, DAY } = app;
  const { SPLIT, isVowel, syl, pieces, keysOf, vowelPlace, compose } = window.JAMO;
  const { jamo: LETTER, lessons: LESSONS } = window.HANGUL;
  const RULES = window.SOUND_CHANGES;
  const NEW_WORDS = 5, REVIEWS = 12;

  const LESSON_WORDS = LESSONS.map((L, n) => L.words.map(w => ({ ...w, lesson: n })));
  const RULE_WORDS = RULES.flatMap(r => r.words.map(w => ({ ...w, rule: r })));
  const ruleOf = new Map(RULE_WORDS.map(w => [w.th, w.rule]));
  const WORDS = new Map([...RULE_WORDS, ...LESSON_WORDS.flat()].map(w => [w.th, { ...w, rule: ruleOf.get(w.th) }]));
  const idOf = w => 'W:' + w.th;
  const cardOf = w => store.items[idOf(w)];
  const isDue = w => !!cardOf(w) && cardOf(w).due <= Date.now();
  const dueWords = () => [...WORDS.values()].filter(isDue).sort((a, b) => cardOf(a).due - cardOf(b).due);
  const freshIn = n => LESSON_WORDS[n].filter(w => !cardOf(w));
  const lettersUpTo = n => new Set(LESSONS.slice(0, n + 1).flatMap(L => L.letters));

  // The lesson Start goes on with: the one practised last, while it has new words, else the next that does.
  function currentLesson() {
    const at = n => store.items['D:kb:' + LESSONS[n].key]?.updated || 0;
    const last = LESSONS.reduce((best, _, n) => (at(n) > (best < 0 ? 0 : at(best)) ? n : best), -1);
    const order = LESSONS.map((_, n) => (n + Math.max(last, 0)) % LESSONS.length);
    return order.find(n => freshIn(n).length) ?? null;
  }

  // ---------- sound ----------
  // Questions don't wait for the audio: the learner can start while the word plays.
  function hear(text, folder) { app.silence(); return app.sayHidden(text, folder).catch(() => {}); }
  const flat = w => `${w.rom}${w.say ? ` [${w.say}]` : ''}`;
  const ko = (tag, cls, text) => h(tag, cls, text, 'ko');
  const button = (cls, text, onclick) => { const b = h('button', cls, text); b.type = 'button'; b.onclick = onclick; return b; };
  // On-screen keys don't take the focus, so Enter and Backspace on a real keyboard keep working.
  const keepFocus = el => { el.addEventListener('pointerdown', e => e.preventDefault()); el.addEventListener('mousedown', e => e.preventDefault()); return el; };
  const show = (box, ...els) => { box.textContent = ''; box.append(...els.filter(Boolean)); box.hidden = false; };

  // Waits for the learner; the app's pause, stop and Next are noticed while waiting.
  async function until(done) { while (!done()) { app.checkpoint(); await app.tick(40); } }

  // ---------- a syllable block, drawn letter by letter ----------
  // Each letter is fitted into its part of the square (measured, so it works with any font) and slides
  // over when the next one needs room: ㅎ fills the block, ㅏ pushes it left, ㄴ pushes both up.
  const FONT = '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans CJK KR", system-ui, sans-serif';
  const pen = document.createElement('canvas').getContext('2d');
  function ink(j) {
    pen.font = `100px ${FONT}`;
    const m = pen.measureText(j);
    return { x: -m.actualBoundingBoxLeft, y: -m.actualBoundingBoxAscent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent };
  }
  // Boxes [x, y, width, height] in a 100-wide block for the letters placed so far.
  function places(parts) {
    const [, v, ...end] = parts;
    if (!v) return [[24, 24, 52, 52]];
    const kind = vowelPlace(v), H = end.length ? 48 : 76;
    const out = kind === 'right' ? [[12, 12 + H * 0.08, 40, H * 0.8], [60, 10, 28, H + 2]]
      : kind === 'under' ? [[27, 11, 46, H * 0.52], [10, 11 + H * 0.62, 80, H * 0.36]]
        : [[14, 11, 34, H * 0.42], [10, 11, 78, H]];
    if (end.length === 1) out.push([26, 66, 48, 24]);
    if (end.length === 2) out.push([14, 66, 34, 24], [52, 66, 34, 24]);
    return out;
  }
  const SVG = 'http://www.w3.org/2000/svg';
  function newBlock() {
    const el = h('div', 'ko-block');
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    el.append(svg);
    return { el, svg, letters: [] };
  }
  function drawBlock(block, parts) {
    const boxes = places(parts);
    parts.forEach((j, k) => {
      let t = block.letters[k];
      if (!t) {
        t = document.createElementNS(SVG, 'text');
        t.textContent = j;
        t.setAttribute('class', k === 0 ? 'first' : k === 1 ? 'vowel' : 'last');
        block.svg.append(t);
        block.letters.push(t);
      }
      const g = ink(j), [x, y, w, hh] = boxes[k];
      // Fill the box, but don't stretch a thin letter such as ㅣ or ㅡ into a slab.
      const sx = Math.min(w / g.w, 1), sy = Math.min(hh / g.h, 1);
      const fx = Math.min(sx, sy * 1.7), fy = Math.min(sy, sx * 1.7);
      const dx = x + (w - g.w * fx) / 2 - g.x * fx, dy = y + (hh - g.h * fy) / 2 - g.y * fy;
      t.style.transform = `translate(${dx}px, ${dy}px) scale(${fx}, ${fy})`;
    });
  }
  function closeBlock(block, ch) {
    block.el.classList.add('whole');
    block.el.append(ko('span', 'whole-text', ch));
  }

  const PLACE_SAY = {
    right: v => `${v} is tall, so it goes to the right.`,
    under: v => `${v} is flat, so it goes underneath.`,
    around: v => `${v} goes underneath and up the right side.`,
  };
  const soundOf = j => LETTER[j].sound.replace(/ \(.*?\)$/, '');
  function wantSay(ch, k) {
    const { i, v, f } = syl(ch);
    if (k === 0) return i === 'ㅇ' ? 'This syllable starts with its vowel, so the silent circle goes first.' : `Look for the first consonant: ${soundOf(i)}.`;
    if (k === 1) return `Look for the vowel: ${soundOf(v)}.`;
    return SPLIT[f] ? `Two consonants go at the bottom. Look for ${k === 2 ? 'the first' : 'the second'} one.` : 'Look for the consonant at the bottom.';
  }
  // Letters to choose from for one syllable: its own, and a few others already met that it could be mistaken for.
  const ALIKE = ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅈㅊㅉ', 'ㅅㅆ', 'ㄴㄹㅁㅇ', 'ㅏㅓㅑㅕ', 'ㅗㅜㅛㅠ', 'ㅓㅗ', 'ㅡㅜㅣ', 'ㅐㅔㅒㅖ', 'ㅘㅝㅙㅚㅞㅟㅢ', 'ㅇㅎ'];
  function trayFor(ch, known) {
    const own = [...new Set(pieces(ch))];
    const near = own.flatMap(j => ALIKE.filter(g => g.includes(j)).flatMap(g => [...g])).filter(j => known.has(j) && !own.includes(j));
    const far = [...known].filter(j => !own.includes(j) && !near.includes(j));
    const more = [...new Set([...app.shuffle(near), ...app.shuffle(far)])];
    return app.shuffle([...own, ...more.slice(0, Math.max(2, 6 - own.length))]);
  }

  // ---------- question: build a word from its letters ----------
  async function askBuild(t) {
    const { w } = t, chars = [...w.th];
    const known = lettersUpTo(w.lesson);
    app.stage('listen', 'Hear it', '');
    app.ask(w.en);
    hear(w.th, t.folder);
    const model = h('p', 'ko-model');
    const row = h('div', 'ko-blocks' + (chars.length > 4 ? ' many' : '')), hint = h('p', 'ko-hint'), tray = h('div', 'ko-tray');
    hint.setAttribute('aria-live', 'polite');
    const blocks = chars.map(() => newBlock());
    row.append(...blocks.map(b => b.el));
    let peeking = true;
    const setModel = on => {
      peeking = on;
      show(model, on ? ko('span', 'ko-word', w.th) : button('link', 'Show the word', () => setModel(true)), h('span', 'rom', w.rom));
    };
    setModel(true);
    show(ui.reveal, model, row, hint);
    show(ui.choices, tray);
    ui.choices.className = 'choices ko-write';
    hint.textContent = 'Look at the word, then build it. Tap its letters in order.';
    let n = 0, k = 0, slips = 0;
    const deal = () => {
      blocks.forEach((b, x) => b.el.classList.toggle('on', x === n));
      show(tray, ...trayFor(chars[n], known).map(j => {
        const b = keepFocus(button('ko-tile' + (isVowel(j) ? ' vowel' : ''), null, () => place(j, b)));
        b.lang = 'ko'; b.textContent = j; b.dataset.key = j;
        return b;
      }));
    };
    let busy = false;
    async function place(j, tile) {
      if (busy || n >= chars.length) return;
      const parts = pieces(chars[n]);
      if (j !== parts[k]) {
        slips++;
        hint.textContent = wantSay(chars[n], k);
        tile.classList.remove('no'); void tile.offsetWidth; tile.classList.add('no');
        return;
      }
      if (peeking) setModel(false); // from the first letter on, the word is built from memory
      k++;
      drawBlock(blocks[n], parts.slice(0, k));
      hint.textContent = k === 2 ? PLACE_SAY[vowelPlace(j)](j) : k > 2 ? 'The last consonant goes at the bottom.' : j === 'ㅇ' ? 'The silent circle holds the place.' : '';
      if (k < parts.length) return;
      busy = true;
      await app.tick(520);
      closeBlock(blocks[n], chars[n]);
      n++; k = 0; busy = false;
      if (n < chars.length && tray.isConnected) deal();
    }
    deal();
    const off = typing(key => { const b = [...tray.children].find(x => x.dataset.key === key); if (b) place(key, b); });
    try { await until(() => n >= chars.length); } finally { off(); }
    return { ok: slips === 0 };
  }
  async function endBuild(t, res) {
    ui.choices.querySelector('.ko-tray')?.remove();
    ui.reveal.querySelector('.ko-hint')?.remove();
    ui.reveal.querySelector('.ko-model')?.replaceChildren(h('span', 'rom', flat(t.w)));
    app.verdict(true, res.ok ? `Built: ${t.w.th}` : `Built: ${t.w.th}. You will spell it from memory next.`);
    await hear(t.w.th, t.folder);
  }

  // ---------- the Korean keyboard ----------
  const ROWS = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'].map(r => [...r]);
  const SHIFTED = { 'ㅂ': 'ㅃ', 'ㅈ': 'ㅉ', 'ㄷ': 'ㄸ', 'ㄱ': 'ㄲ', 'ㅅ': 'ㅆ', 'ㅐ': 'ㅒ', 'ㅔ': 'ㅖ' };
  const CODES = Object.fromEntries(['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].flatMap((r, y) => [...r].flatMap((c, x) => (ROWS[y][x] ? [['Key' + c, ROWS[y][x]]] : []))));
  // Letters from a real keyboard, by the place of the key, so it works whatever layout is switched on.
  // They are caught before the app's own shortcuts (N, K, A, V, R), which would otherwise fire while typing.
  function typing(onLetter, onOther = {}) {
    const f = e => {
      if (ui.session.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
      const base = CODES[e.code];
      const act = base ? () => onLetter((e.shiftKey && SHIFTED[base]) || base) : onOther[e.key];
      if (!act || (e.key === 'Enter' && e.target.closest?.('button'))) return;
      e.preventDefault(); e.stopImmediatePropagation();
      act();
    };
    window.addEventListener('keydown', f, true);
    return () => window.removeEventListener('keydown', f, true);
  }
  function keyboard(known, onLetter, onBack) {
    const box = h('div', 'ko-keys');
    let shift = false;
    const draw = () => {
      show(box, ...ROWS.map((r, y) => {
        const row = h('div', 'ko-keyrow');
        const keys = r.map(base => {
          const j = (shift && SHIFTED[base]) || base;
          const b = keepFocus(button('ko-key' + (known.has(j) ? '' : ' unmet'), j, () => { onLetter(j); if (shift) { shift = false; draw(); } }));
          b.lang = 'ko';
          return b;
        });
        if (y === 2) {
          const s = keepFocus(button('ko-key wide' + (shift ? ' on' : ''), '⇧', () => { shift = !shift; draw(); }));
          s.setAttribute('aria-label', 'Shift: doubled letters'); s.setAttribute('aria-pressed', String(shift));
          const d = keepFocus(button('ko-key wide', '⌫', onBack));
          d.setAttribute('aria-label', 'Delete the last letter');
          keys.unshift(s); keys.push(d);
        }
        row.append(...keys);
        return row;
      }));
    };
    draw();
    return box;
  }

  // ---------- question: hear a word, spell it ----------
  const SAME = [['ㅐㅔ', 'ㅐ and ㅔ sound the same today'], ['ㅒㅖ', 'ㅒ and ㅖ sound the same today'], ['ㅙㅚㅞ', 'ㅙ, ㅚ and ㅞ sound the same today']];
  const AIR = Object.fromEntries([['ㄱㄷㅂㅈㅅ', 'plain'], ['ㅋㅌㅍㅊ', 'puffed'], ['ㄲㄸㅃㅉㅆ', 'tense']].flatMap(([js, n]) => [...js].map(j => [j, n])));
  const ROOT = Object.fromEntries(ALIKE.slice(0, 5).flatMap(g => [...g].map(j => [j, g[0]])));
  const nth = n => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'][n] || 'last';
  // What went wrong, without giving the answer away.
  function whatsWrong(got, w) {
    if (got === w.say) return `That is how it sounds, but not how it is spelled. ${w.rule ? w.rule.spell : 'One letter changes its sound here.'}`;
    const a = [...got], b = [...w.th];
    if (a.length !== b.length) return `This word is ${b.length === 1 ? 'one syllable block' : b.length + ' syllable blocks'}. You have ${a.length}.`;
    const n = b.findIndex((ch, x) => ch !== a[x]);
    const x = syl(a[n]), y = syl(b[n]), where = b.length > 1 ? `In the ${nth(n)} block, ` : 'Here, ';
    if (!x) return `The ${nth(n)} block isn't finished.`;
    if (x.v !== y.v) {
      const same = SAME.find(([g]) => g.includes(x.v) && g.includes(y.v));
      return same ? `${where}the vowel is another one that sounds like it: ${same[1]}.` : `${where}listen to the vowel again: ${soundOf(y.v)}.`;
    }
    if (x.i !== y.i) {
      return ROOT[x.i] && ROOT[x.i] === ROOT[y.i] ? `${where}the first consonant is ${AIR[y.i]}, not ${AIR[x.i]}.` : `${where}check the first consonant.`;
    }
    if (!y.f) return `${where}nothing goes at the bottom.`;
    if (!x.f) return `${where}a consonant is missing at the bottom.`;
    return w.rule && w.say ? `${where}check the bottom. ${w.rule.spell}` : `${where}check the consonant at the bottom.`;
  }
  // Blocks side by side, the ones that differ from `other` marked.
  function compared(text, other, cls) {
    const p = ko('span', 'ko-word ' + cls), a = [...text], b = [...other];
    a.forEach((ch, n) => p.append(ko('span', a.length === b.length && ch !== b[n] ? 'diff' : '', ch)));
    return p;
  }

  async function askSpell(t) {
    const { w } = t, len = [...w.th].length;
    const known = lettersUpTo(Math.max(w.lesson ?? LESSONS.length - 1, t.upTo ?? 0));
    app.stage('listen', 'Hear it', '');
    app.ask(w.en);
    hear(w.th, t.folder);
    const row = h('div', 'ko-blocks typed'), hint = h('p', 'ko-hint');
    row.setAttribute('role', 'status');
    hint.setAttribute('aria-live', 'polite');
    // No Korean voice on this device, no sound: the romanization stands in for it.
    const mute = !app.canHear(w.th);
    const sound = h('p', 'ko-model');
    const tell = () => { sound.textContent = `Sounds like: ${w.rom}`; };
    if (mute) tell(); else sound.append(button('link', "Can't hear it?", tell));
    show(ui.reveal, row, sound, hint);
    let keys = [], tries = 0, wrong = null, done = null;
    const draw = () => {
      const got = [...compose(keys)];
      show(row, ...Array.from({ length: Math.max(len, got.length) }, (_, n) => ko('span', 'ko-cell'
        + (wrong && got[n] && got[n] === wrong[n] && got[n] !== [...w.th][n] ? ' bad' : '')
        + (n === Math.max(got.length - 1, 0) ? ' on' : ''), got[n] || '')));
      check.disabled = !keys.length;
    };
    const type = j => { if (done || keys.length > 30) return; keys.push(j); draw(); };
    const back = () => { if (done) return; keys.pop(); draw(); };
    const submit = () => {
      if (done || !keys.length) return;
      const got = compose(keys);
      if (got === w.th) { done = { ok: tries === 0, got }; return; }
      tries++;
      wrong = [...got];
      if (t.firstGot == null) t.firstGot = got;
      if (tries >= 3) { done = { ok: false, got }; return; }
      hint.textContent = whatsWrong(got, w);
      draw();
      hear(w.th, t.folder);
    };
    const check = keepFocus(button('primary grow', 'Check', submit));
    const giveUp = keepFocus(button('ghost', 'Show me', () => { done = { ok: false, got: compose(keys) }; }));
    const acts = h('div', 'ko-acts');
    acts.append(giveUp, check);
    show(ui.choices, keyboard(known, type, back), acts);
    ui.choices.className = 'choices ko-write';
    draw();
    const off = typing(type, { Backspace: back, Enter: submit });
    try { await until(() => done); } finally { off(); }
    if (!t.again) app.tally(t.score, done.ok);
    if (!t.again && (!cardOf(w) || isDue(w))) app.commit(idOf(w), done.ok ? 'good' : 'again', !!cardOf(w));
    // A missed word comes round once more before the end.
    if (!done.ok && !t.again) t.round.push({ ...t, again: true, firstGot: null });
    return { ...done, again: t.again };
  }
  async function endSpell(t, res) {
    const { w } = t;
    ui.choices.querySelectorAll('.ko-keys, .ko-acts').forEach(e => e.remove());
    app.stage('listen', 'Hear it');
    const first = t.firstGot;
    app.verdict(res.ok, res.ok ? 'Right' : res.got === w.th ? 'Right, after another try' : `It is spelled ${w.th}`);
    if (res.got === w.th) { ui.feedback.classList.add('ok'); ui.feedback.classList.remove('bad'); ui.feedback.textContent = ui.feedback.textContent.replace('✗', '✓'); }
    show(ui.reveal, compared(w.th, first || w.th, 'big'),
      h('p', 'rom', flat(w)),
      first && first !== w.th ? wrote(first, w.th) : null,
      w.say && w.rule ? h('p', 'small muted ko-why', w.rule.title + '.') : null);
    await hear(w.th, t.folder);
  }
  function wrote(first, right) {
    const p = h('p', 'small muted', 'You wrote ');
    p.append(compared(first, right, 'small-word'));
    return p;
  }

  // ---------- question: how is this word said? ----------
  async function askSaid(t) {
    const { w } = t, r = w.rule;
    app.setSound(null); // nothing to replay: hearing it would answer the question
    app.stage('speak', 'Read it', '');
    app.ask(r.ends ? 'Say it out loud. How does it end?' : 'Say it out loud. How does it sound?');
    show(ui.reveal, ko('p', 'ko-word big', w.th), h('p', 'rom', w.en));
    const right = r.ends ? w.rom : w.say;
    const options = app.shuffle([...new Set([right, ...(r.ends ? [] : [w.th]), ...[].concat(w.no)])]);
    const got = await app.pickChoice(options.map(o => (r.ends ? h('span', 'ko-said', o) : ko('span', 'ko-said', `[${o}]`))), 'pair');
    const ok = options[got] === right;
    app.markChoices(options.indexOf(right), got);
    app.tally(t.score, ok);
    return { ok, got: options[got] };
  }
  async function endSaid(t, res) {
    const { w } = t;
    app.stage('listen', 'Hear it');
    app.verdict(res.ok, res.ok ? `Right: ${flat(w)}` : `It is said ${flat(w)}`);
    show(ui.reveal, change(w), h('p', 'rom', w.en), h('p', 'small ko-why', w.rule.text));
    await hear(w.th, t.folder);
  }
  // 좋다 → [조타], with the blocks that change marked.
  function change(w) {
    const p = h('p', 'ko-change');
    p.append(compared(w.th, w.say, ''), h('span', 'arrow', '→'), compared(w.say, w.th, 'said'));
    return p;
  }

  // ---------- shown before practice: a lesson's new letters, a rule ----------
  async function showLetters(t) {
    const L = LESSONS[t.n];
    app.setSound(null);
    app.stage('listen', 'New letters', '');
    app.ask(L.letters.length ? 'New letters. Tap each one to hear it, and say it.' : 'New here: letters that change at the end of a syllable.');
    const list = h('div', 'ko-newletters');
    for (const j of L.letters) {
      const b = button('ko-newletter', null, () => hear(LETTER[j].name, t.folder));
      b.append(ko('span', 'g', j), h('b', null, LETTER[j].rom), h('span', 'small muted', LETTER[j].sound));
      list.append(b);
    }
    const notes = h('ul', 'small ko-notes');
    for (const text of L.notes) notes.append(h('li', null, text));
    show(ui.reveal, L.letters.length ? list : null, notes);
    return { ok: true, again: true };
  }
  async function showRule(t) {
    const r = t.rule;
    app.setSound(null);
    app.stage('listen', 'The rule', '');
    app.ask(r.title);
    const list = h('div', 'ko-examples');
    for (const w of r.words.slice(0, 3)) {
      const b = button('ko-example', null, () => hear(w.th, t.folder));
      b.append(change(w), h('span', 'small muted', `${w.rom} · ${w.en}`));
      list.append(b);
    }
    show(ui.reveal, h('p', 'ko-rule', r.text), list, h('p', 'small muted', 'Tap a word to hear it.'));
    return { ok: true, again: true };
  }

  // ---------- rounds ----------
  const KINDS = {
    build: [askBuild, endBuild], spell: [askSpell, endSpell], said: [askSaid, endSaid],
    letters: [showLetters, async () => {}], rule: [showRule, async () => {}],
  };
  function play(title, trials, note) {
    if (!trials.length) return null;
    const scored = trials.filter(t => KINDS[t.kind][0] !== showLetters && t.kind !== 'rule').length;
    trials.forEach(t => { t.round = trials; t.folder = app.voiceFolder(); });
    return app.runDrill(title, async () => {
      ui.stageBox.classList.add('ko-stage');
      try {
        const right = await app.drillRound(trials, t => {
          ui.choices.className = 'choices';
          window.scrollTo(0, 0); // the last answer may have scrolled down to its Next button
          return KINDS[t.kind][0](t);
        }, (t, res) => {
          ui.choices.querySelector('.next-btn')?.focus({ preventScroll: true }); // Enter goes on, without reaching for the mouse
          return KINDS[t.kind][1](t, res);
        });
        await app.drillEnd(right, scored, right === scored ? 'All of them. Well done.' : note);
      } finally { ui.stageBox.classList.remove('ko-stage'); }
    });
  }
  const spellTrial = (w, upTo) => ({ kind: 'spell', w: WORDS.get(w.th), upTo, score: w.lesson != null ? 'kb:' + LESSONS[w.lesson].key : 'kr:' + w.rule.key });

  // New words are built first, and spelled from memory once a few other things have come between.
  function lessonTrials(n, max) {
    const fresh = freshIn(n), words = fresh.slice(0, max);
    const start = fresh.length === LESSON_WORDS[n].length ? [{ kind: 'letters', n }] : [];
    return [...start, ...words.map(w => ({ kind: 'build', w })), ...app.shuffle(words).map(w => spellTrial(w, n))];
  }
  const NOTE = 'The words you missed come back tomorrow.';
  function start() {
    const due = dueWords().slice(0, REVIEWS).map(w => spellTrial(w)), n = currentLesson();
    return play(n == null ? 'Spell: review' : `Spell: lesson ${n + 1}`, [...due, ...(n == null ? [] : lessonTrials(n, NEW_WORDS))], NOTE);
  }
  function startLesson(n) {
    app.tally('kb:' + LESSONS[n].key, true); // so Start carries on from here
    if (freshIn(n).length) return play(`Spell: lesson ${n + 1}`, lessonTrials(n, NEW_WORDS), NOTE);
    const words = app.shuffle(LESSON_WORDS[n]).sort((a, b) => cardOf(b).lapses - cardOf(a).lapses).slice(0, 10);
    return play(`Spell: lesson ${n + 1}`, app.shuffle(words).map(w => spellTrial(w, n)), 'Practise the lesson again any time.');
  }
  // A rule: taught, then five words read, then the same five spelled from their sound.
  function startRule(r) {
    const words = app.shuffle(r.words).sort((a, b) => (cardOf(a) ? 1 : 0) - (cardOf(b) ? 1 : 0)).slice(0, 5).map(w => WORDS.get(w.th));
    const score = 'kr:' + r.key;
    return play(r.title, [{ kind: 'rule', rule: r }, ...words.map(w => ({ kind: 'said', w, score })), ...app.shuffle(words).map(w => ({ ...spellTrial(w), score }))],
      'Go through the rule again, or try it mixed with the others.');
  }
  function startMixed() {
    const met = RULES.filter(r => app.tallyOf('kr:' + r.key).n), rules = met.length > 1 ? met : RULES;
    const trials = [], used = new Set();
    for (let k = 0; k < 12; k++) {
      const r = app.weighted(rules, x => app.need('kr:' + x.key));
      const pool = r.words.filter(w => !used.has(w.th));
      if (!pool.length) continue;
      const w = WORDS.get(app.rand(pool).th);
      used.add(w.th);
      trials.push(k % 2 ? { ...spellTrial(w), score: 'kr:' + r.key } : { kind: 'said', w, score: 'kr:' + r.key });
    }
    return play('Sound changes, mixed', trials, 'The rules you missed will come up more often.');
  }

  // ---------- Letters › Spell ----------
  function row(title, sub, share, label, onclick) {
    const el = h('div', 'lesson-row'), text = h('div', 'lesson-text');
    text.append(title, sub);
    const b = button('study-next', label, onclick);
    el.append(text, h('span', 'small muted', share), b);
    return el;
  }
  function render() {
    const due = Math.min(dueWords().length, REVIEWS), n = currentLesson();
    const fresh = n == null ? 0 : Math.min(freshIn(n).length, NEW_WORDS);
    const known = [...WORDS.values()].filter(cardOf).length;
    $('statSpellDue').textContent = due;
    $('statSpellNew').textContent = fresh;
    $('statSpellDone').textContent = known;
    $('spellNext').textContent = n != null ? `Lesson ${n + 1} · ${LESSONS[n].title}` : due ? 'Review' : 'All spelled for today';
    $('startSpell').textContent = due && fresh ? '▶  Start: review + new' : due ? '▶  Start review' : '▶  Start';
    $('startSpell').disabled = !due && !fresh;
    const mins = Math.max(1, Math.round((due * 15 + fresh * 35) / 60));
    $('spellEstimate').textContent = due || fresh ? `${[due && `${due} to review`, fresh && `${fresh} new`].filter(Boolean).join(' · ')} · about ${mins} min` : 'Come back tomorrow, or practise a lesson or a sound change below.';
    show($('ruleList'), ...RULES.map(r => {
      const t = app.tallyOf('kr:' + r.key), title = h('b', null, r.title);
      const ex = r.words[0], sub = h('span', 'small muted');
      sub.append(ko('span', '', `${ex.th} → [${ex.say}]`));
      return row(title, sub, t.n ? Math.round((t.ok / t.n) * 100) + '%' : '', t.n ? 'Practise' : 'Learn', () => startRule(r));
    }));
    show($('spellLessons'), ...LESSONS.map((L, k) => {
      const all = LESSON_WORDS[k].length, got = all - freshIn(k).length;
      const title = h('b', null, `${k + 1} · ${L.title}`), sub = ko('span', 'small muted', L.letters.join(' ') || 'ㅆ ㄶ ㅄ …');
      return row(title, sub, `${got}/${all}`, got === all ? 'Practise' : got ? 'Go on' : 'Learn', () => startLesson(k));
    }));
  }
  $('startSpell').onclick = start;
  $('startRuleMix').onclick = startMixed;
  return { render };
};
