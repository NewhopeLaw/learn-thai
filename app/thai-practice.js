// Practice made for the Thai script. app/app.js hands over its drill tools through window.PRACTICE.
//
//   Letters › Learn   – the flashcards lead with a letter's sound and class; its name comes after
//   Letters › Sounds  – "Sound and class": pick both for a consonant, checked by the app
//                       "Look-alikes": write two letters that are easy to mix up (app/thai-lookalikes.js)
//   Letters › Build   – put a syllable together from its sounds, then work out its tone
//   Letters › Tones   – work a word's tone out one step at a time
//
// In all of these a wrong pick says why and the question stays up until it is right, but only a first
// pick counts. Scores are kept like the other drills': "sc:<letter>", "sw:<word>", "rt:<square of the chart>",
// "lk:<letter>:<its look-alike>".
window.PRACTICE = app => {
  const { $, h, S, ui, LETTERS_ALL, SOUND_SAY, TONES, TONE_LIST, TONE_LABEL, TONE_POOL } = app;
  const { toneCase, toneOption, tallyOf, tally, need, weighted, shuffle, rand } = app;
  const { runDrill, drillRound, drillEnd, pickChoice, markChoices, verdict, showWordReveal, sayHidden, showGlyph } = app;
  const { stage, stageLetter, ask, en, wait, voiceFolder, repeatGap, stored } = app;
  const SYL = window.SYLLABLES;
  const CLASS = TONES.CLASS_NAMES, CLASSES = ['mid', 'high', 'low'];
  const cons = LETTERS_ALL.filter(it => it.cls);
  const inUse = cons.filter(it => it.note !== 'no longer used');
  const letter = ch => cons.find(it => it.th === ch);
  const isRare = it => /rare|no longer/.test(it.note || '');
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // Asks until the right answer is picked; a wrong one is crossed out and explained. Gives back whether
  // the first pick was right.
  async function untilRight(options, correct, layout, why) {
    const wrong = [];
    for (;;) {
      const picked = pickChoice(options.map(o => (typeof o === 'function' ? o() : o)), layout);
      const btns = [...ui.choices.querySelectorAll('.choice')];
      for (const k of wrong) { btns[k].disabled = true; btns[k].classList.add('wrong'); }
      const got = await picked;
      if (got === correct) {
        ui.feedback.textContent = '';
        ui.feedback.classList.remove('ok', 'bad');
        return !wrong.length;
      }
      wrong.push(got);
      verdict(false, why(got));
    }
  }

  // ---------- Learn: sound and class first, then the name ----------
  // What a letter says on its own: กอ for กอ ไก่, อา for สระ อา. A tone mark only has a name.
  const saidOf = it => it.name.split(' ')[it.cls ? 0 : 1];
  const soundName = it => it.rom.replace(/^sà-rà /, '').replace(/ \(.*/, '');
  const hasSound = it => !!it.cls || it.name.startsWith('สระ ');
  const front = it => (it.cls ? `${it.sound} · ${CLASS[it.cls]} class` : soundName(it));
  const back = it => (it.cls ? [it.rom, it.word, it.note] : [it.en, it.note]).filter(Boolean).join(' · ');
  const tell = it => (it.cls ? `${SOUND_SAY[it.sound] || it.sound}. ${cap(CLASS[it.cls])} class.` : `${it.say}.`);
  const show = (it, kind, label) => stageLetter(kind, label, it.th, front(it), back(it));
  async function saySound(it, v) {
    await sayHidden(saidOf(it), v);
    ui.prompt.textContent = front(it);
  }
  async function sayName(it, v) {
    await en(it.cls ? 'Its name is' : 'It is called');
    await sayHidden(it.name, v);
    ui.prompt.textContent = front(it);
    if (it.cls) await en(it.word + (it.note ? `. ${cap(it.note)}.` : '.'));
  }

  async function introLetter(s, it) {
    if (!hasSound(it)) return false;
    await app.groupTitle(s, it);
    const v = voiceFolder();
    show(it, 'listen', 'Listen');
    await en(`This ${it.cls ? 'letter' : 'vowel'} makes the sound:`);
    await saySound(it, v); await wait(500);
    await en(tell(it));
    await sayName(it, v);
    if (it.example) { await en('For example:'); await sayHidden(it.example.th, v); await wait(300); await en(it.example.en); }
    show(it, 'listen', 'Listen');
    await saySound(it, v);
    show(it, 'speak', it.cls ? 'Say the sound and class' : 'Repeat');
    await wait(repeatGap(saidOf(it)) + (it.cls ? 1200 : 0));
    app.introduced(s, it.id);
    return true;
  }

  async function recallLetter(s, a, it, dir) {
    if (!hasSound(it)) return false;
    await app.cardWait(s, a);
    const v = voiceFolder();
    app.openGrades(saidOf(it), v);
    if (dir === 'r') {
      // Reading card: see it, say its sound (and class).
      stageLetter('listen', 'Listen', it.th, '', '');
      await en(it.cls ? 'What sound does this letter make, and what class is it?' : 'What sound does this vowel make?');
      stageLetter('speak', it.cls ? 'Say its sound and class' : 'Say its sound', it.th, '', '');
      await wait(S.pause * 1000);
      show(it, 'listen', 'Listen');
      await saySound(it, v);
      await en(tell(it));
      await sayName(it, v);
      show(it, 'speak', 'Repeat');
      await saySound(it, v);
      await wait(repeatGap(saidOf(it)));
    } else {
      // Writing card: hear the sound and the class, picture the shape, then see it. The name comes
      // too, because several letters share a sound.
      stageLetter('listen', 'Listen', '?', '', '');
      await en(`Which ${it.cls ? 'letter' : 'vowel'} makes this sound? Picture it, or trace it in the air.`);
      await sayHidden(saidOf(it), v);
      if (it.cls) await en(`${cap(CLASS[it.cls])} class.`);
      await sayHidden(it.name, v);
      stageLetter('speak', 'Picture it', '?', front(it), '');
      await wait(S.pause * 1000);
      show(it, 'listen', 'Listen');
      await saySound(it, v);
      await en(tell(it));
      await wait(500);
    }
    await app.finishCard(s, a);
    return true;
  }

  // ---------- Sounds: sound and class, checked ----------
  const SC_ROUND = 12, SC_NEW = 5;
  const scKey = it => 'sc:' + it.th;
  const scTried = it => tallyOf(scKey(it)).n > 0;
  // Sounds that are easy to take for one another, offered together.
  const NEAR = { k: ['kh', 'ng'], kh: ['k', 'h'], t: ['th', 'd'], th: ['t', 'd'], d: ['t', 'th'], p: ['ph', 'b'], ph: ['p', 'f'], b: ['p', 'ph'],
    j: ['ch', 'y'], ch: ['j', 's'], s: ['ch', 'th'], ng: ['n', 'k'], n: ['ng', 'm'], m: ['n', 'w'], f: ['ph', 'w'], w: ['f', 'l'], l: ['r', 'n'],
    r: ['l', 'w'], y: ['j', 'n'], h: ['kh', 'f'], silent: ['w', 'h'] };
  const ALL_SOUNDS = Object.keys(NEAR);
  const hint = s => { const t = SOUND_SAY[s] || s; return t === s ? '' : t.startsWith(s + ', ') ? t.slice(s.length + 2) : t; };
  const soundOption = s => () => [h('b', 'big-sound', s === 'silent' ? 'no sound' : s), h('span', 'en', s === 'silent' ? 'it carries a vowel' : hint(s))];
  const classOption = c => () => h('b', 'cls-' + c, cap(CLASS[c]));
  const classLine = cls => {
    const p = h('p', 'class-line');
    p.append(h('span', null, `${cap(CLASS[cls])} class: `));
    const list = cons.filter(it => it.cls === cls && !isRare(it));
    p.append(h('b', 'cls-' + cls, list.map(it => it.th).join(' '), 'th'));
    return p;
  };
  function scDeck() {
    const deck = inUse.filter(it => !scTried(it)).slice(0, SC_NEW), pool = inUse.filter(scTried);
    while (deck.length < SC_ROUND && pool.length) deck.push(pool.splice(pool.indexOf(weighted(pool, it => need(scKey(it)))), 1)[0]);
    return shuffle(deck);
  }
  function paintGlyph(cls) {
    ui.glyphText.classList.remove('cls-mid', 'cls-high', 'cls-low');
    if (cls) ui.glyphText.classList.add('cls-' + cls);
  }
  function startSoundClass() {
    return runDrill('Sound and class', async () => {
      const deck = scDeck();
      try {
        const right = await drillRound(deck, async it => {
          app.setCurrent(null);
          paintGlyph(null);
          showGlyph(it.th);
          stage('speak', 'Say it, then pick it', '');
          ask('What sound does it make at the start of a syllable?');
          const sounds = shuffle([it.sound, ...NEAR[it.sound], rand(ALL_SOUNDS.filter(s => s !== it.sound && !NEAR[it.sound].includes(s)))]);
          const okSound = await untilRight(sounds.map(soundOption), sounds.indexOf(it.sound), 'sounds', k => {
            const other = inUse.find(x => x.sound === sounds[k]);
            return other ? `${sounds[k]} is ${other.th}. Look again` : 'Look again';
          });
          ask(`${it.sound === 'silent' ? 'It carries a vowel' : it.sound}. Which class is it?`);
          const got = await pickChoice(CLASSES.map(c => classOption(c)()), 'classes');
          const okClass = CLASSES[got] === it.cls;
          markChoices(CLASSES.indexOf(it.cls), got);
          tally(scKey(it), okSound && okClass);
          return { ok: okSound && okClass, okClass, got };
        }, async (it, res) => {
          paintGlyph(it.cls);
          stage('listen', 'Listen');
          verdict(res.okClass, res.okClass ? `${it.sound} · ${CLASS[it.cls]} class` : `It is ${CLASS[it.cls]} class, not ${CLASS[CLASSES[res.got]]}`);
          ask('');
          const name = h('p', 'rom');
          name.append(h('b', null, it.name, 'th'), ` ${it.rom} · ${it.word}`);
          ui.reveal.replaceChildren(classLine(it.cls), name);
          ui.reveal.hidden = false;
          const v = voiceFolder();
          await sayHidden(saidOf(it), v);
          await wait(350);
          await sayHidden(it.name, v);
        });
        await drillEnd(right, deck.length, right === deck.length ? 'All of them. Well done.' : 'The letters you missed will come up more often.');
      } finally { paintGlyph(null); }
    });
  }

  // ---------- Sounds: look-alikes, written by hand ----------
  const LOOK = window.LOOKALIKES;
  const pairKeys = p => [`lk:${p.key}`, `lk:${[...p.key].reverse().join('')}`];
  const pairStat = p => pairKeys(p).map(tallyOf).reduce((a, t) => ({ n: a.n + t.n, ok: a.ok + t.ok }), { n: 0, ok: 0 });
  const isNamed = it => `${it.sound} · ${CLASS[it.cls]} class · ${it.word}`;
  // Two pairs a round: the next untried one, then whatever needs it most.
  function pickPairs() {
    const pool = [...LOOK.PAIRS], out = [];
    while (out.length < 2) {
      const fresh = pool.find(p => !pairStat(p).n);
      const p = fresh || weighted(pool, x => pairKeys(x).reduce((n, k) => n + need(k), 0));
      out.push(pool.splice(pool.indexOf(p), 1)[0]);
    }
    return out;
  }
  // Each pair: both letters over a guide, then both from memory, in either order.
  function lookDeck(pair) {
    return (pair ? [pair] : pickPairs()).flatMap(p => [
      ...p.letters.map(ch => ({ p, ch, guide: true })),
      ...shuffle(p.letters).map(ch => ({ p, ch, guide: false })),
    ]).map(t => ({ ...t, twin: t.p.letters.find(c => c !== t.ch) }));
  }
  function startLook(pair) {
    return quietDrill('Look-alikes', async () => {
      const deck = lookDeck(pair);
      const right = await drillRound(deck, async t => {
        const it = letter(t.ch);
        let pad = null, done = null, twin = 0;
        app.setCurrent(null);
        stage('speak', 'Write it', '');
        ask(t.guide ? `Trace ${t.ch}, starting at the ${t.ch === 'ก' ? 'bottom left' : 'loop'}` : 'Now write it from memory');
        const box = h('div', 'look-pad'), show = h('button', 'link', 'Show me how');
        $('replay').hidden = true; // nothing to hear until it is written
        ui.reveal.replaceChildren(h('p', 'look-name', isNamed(it)), box, show);
        ui.reveal.hidden = false;
        try {
          pad = LOOK.mount(box, t.ch, t.twin, {
            guide: t.guide ? 'full' : 'none',
            onStroke: () => { ui.feedback.textContent = ''; },
            onTwin: () => { twin++; verdict(false, `That looks like ${t.twin}. ${t.p.note}`); },
            onMiss: () => { if (!ui.feedback.textContent) verdict(false, 'Not quite. Watch how it goes, then try again'); },
            onDone: r => { done = r; },
          });
          show.onclick = () => (t.guide ? pad.demo() : pad.hint());
          while (!done) await wait(60);
          await wait(450);
        } finally { pad?.destroy(); }
        const ok = t.guide || (!done.hints && !twin);
        if (!t.guide) tally(`lk:${t.ch}${t.twin}`, ok);
        return { ok };
      }, async (t, res) => {
        const it = letter(t.ch);
        stage('listen', 'Listen');
        verdict(res.ok, res.ok ? (t.guide ? 'Good' : 'From memory. Well done') : `That is ${t.ch}. It comes back in a later round`);
        ask(t.p.note);
        const row = h('div', 'look-row');
        for (const ch of t.p.letters) {
          const x = letter(ch), c = h('div', 'look-letter' + (ch === t.ch ? ' on' : ''));
          c.append(h('span', 'tile-th cls-' + x.cls, ch, 'th'), h('b', null, x.sound), h('small', null, `${CLASS[x.cls]} class`));
          row.append(c);
        }
        ui.reveal.replaceChildren(row, h('p', 'rom', `${it.rom} · ${it.word}`));
        const v = voiceFolder();
        await sayHidden(saidOf(it), v);
        await wait(300);
        await sayHidden(it.name, v);
      });
      await drillEnd(right, deck.length, right === deck.length ? 'All of them. Well done.' : 'The letters you missed will come up again.');
    });
  }

  // ---------- Build: put a syllable together, then work out its tone ----------
  const LEVELS = [
    { n: 1, title: 'Letter and vowel', about: 'มา · ดี · เรือ' },
    { n: 2, title: 'Add an ending', about: 'กิน · รัก · สอง' },
    { n: 3, title: 'Add a tone mark', about: 'ไม่ · ข้าว · โต๊ะ' },
    { n: 4, title: 'Silent ห and pairs', about: 'หมา · ใกล้ · พริก' },
  ];
  // Every recorded word of the course that is spelled by the rules (app/syllables.js drops the rest).
  const WORDS = TONE_POOL.map(e => { const p = SYL.split(e.th, e.rom); return p && e.en ? { ...p, e } : null; }).filter(Boolean);
  const wordsOf = n => WORDS.filter(w => w.level === n);
  const swKey = w => 'sw:' + w.word;
  const BUILD_ROUND = 8, LEVEL_MIN = 12;
  const levelStat = n => wordsOf(n).reduce((a, w) => { const t = tallyOf(swKey(w)); return { n: a.n + t.n, ok: a.ok + t.ok, words: a.words + (t.n ? 1 : 0) }; }, { n: 0, ok: 0, words: 0 });
  const levelDone = n => { const t = levelStat(n); return t.n >= LEVEL_MIN && t.ok / t.n >= 0.8; };
  const nextLevel = () => LEVELS.find(l => !levelDone(l.n)) || null;
  // Words made of letters already met come first.
  const met = ch => !!(stored('L:' + ch) || stored('D:sc:' + ch) || stored('D:ls:' + ch));
  const wordNeed = w => need(swKey(w)) * ([...w.first, w.final].every(ch => !ch || met(ch)) ? 3 : 1);

  const FIRSTS = [...new Map(WORDS.map(w => [w.first, w])).values()];
  const COMMON = new Set(FIRSTS.filter(f => f.level < 4).map(f => f.first)); // the letters these words start with
  const MARKS = Object.keys(TONES.MARK_NAMES);
  // A vowel as a tile: ◌ where the first consonant goes, – where an ending must follow.
  const vowelTile = v => (v === 'CF' ? '◌–' : SYL.join({ vowel: v.replace('F', '–') }));
  const firstSay = w => (w.sound || 'no sound of its own');
  // The wrong tiles to offer. None of them would also be right: a rival with the same sound and class is
  // left out, and so is a second way to write the same vowel or ending.
  function firstOptions(w) {
    const rivals = w.level === 4
      ? FIRSTS.filter(f => f.level === 4 || f.first === w.first.slice(-1) || f.first === w.first[0]).map(f => ({ th: f.first, sound: f.sound, cls: f.cls }))
      : inUse.filter(it => COMMON.has(it.th)).map(it => ({ th: it.th, sound: it.sound === 'silent' ? '' : it.sound, cls: it.cls }));
    const near = NEAR[w.sound || 'silent'] || [];
    const score = r => (r.sound === w.sound ? 4 : 0) + (near.includes(r.sound) ? 2 : 0) + (r.cls === w.cls ? 1 : 0)
      + (w.level === 4 && [...r.th].some(ch => w.first.includes(ch)) ? 2 : 0) + Math.random() * 1.5;
    const list = rivals.filter(r => r.th !== w.first && !(r.sound === w.sound && r.cls === w.cls)).map(r => [score(r), r]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    return shuffle([{ th: w.first, sound: w.sound, cls: w.cls }, ...list]);
  }
  const OPPOSITE = { a: 'aa', i: 'ii', ue: 'uue', u: 'uu', e: 'ee', 'ɛ': 'ɛɛ', o: 'oo', 'ɔ': 'ɔɔ' };
  function vowelOptions(w) {
    const partner = OPPOSITE[w.vsound] || Object.keys(OPPOSITE).find(k => OPPOSITE[k] === w.vsound);
    const pool = [...new Set(WORDS.map(x => x.vowel))].filter(v => v.includes('F') === w.vowel.includes('F') && SYL.VOWELS[v][0] !== w.vsound);
    const picks = [], seen = new Set([w.vsound]);
    const take = v => { const s = v && SYL.VOWELS[v][0]; if (v && !seen.has(s)) { seen.add(s); picks.push(v); } };
    take(pool.find(v => SYL.VOWELS[v][0] === partner));
    for (const v of shuffle(pool)) if (picks.length < 3) take(v);
    return shuffle([w.vowel, ...picks]);
  }
  function endOptions(w) {
    const rest = shuffle(['ก', 'ด', 'บ', 'น', 'ง', 'ม', 'ย', 'ว'].filter(ch => SYL.endOf(ch) !== w.fsound));
    return shuffle([w.final, ...rest.slice(0, 3)]);
  }

  // The recipe: what each piece has to say. A piece already in place shows its letters.
  function recipe(steps, at) {
    const row = h('div', 'recipe');
    steps.forEach((s, k) => {
      const c = h('span', 'piece' + (k < at ? ' done' : k === at ? ' now' : ''));
      c.append(h('small', null, s.slot), h('b', s.thai ? 'th-name' : null, s.say), h('small', null, s.sub));
      row.append(c);
    });
    return row;
  }
  function stepsOf(w) {
    const steps = [{
      slot: 'First', say: w.sound || '–', sub: `${w.sound ? '' : 'silent, '}${CLASS[w.cls]} class`,
      ask: w.lead ? `Which spelling says ${w.sound} and counts as ${CLASS[w.cls]} class?` : w.sound ? `Which says ${w.sound}, ${CLASS[w.cls]} class?` : 'Which letter only carries the vowel?',
      options: firstOptions(w), right: o => o.th === w.first, tile: o => h('span', 'tile-th', o.th, 'th'),
      why: o => (o.sound === w.sound ? `${o.th} says ${firstSay(o)} too, but it is ${CLASS[o.cls]} class` : `${o.th} says ${o.sound || 'nothing: it carries a vowel'} (${CLASS[o.cls]} class)`),
      put: p => { p.first = w.first; },
    }, {
      slot: 'Vowel', say: w.vsound, sub: w.len,
      ask: `Which vowel says ${w.vsound}?`,
      options: vowelOptions(w), right: o => o === w.vowel,
      tile: o => (o === 'CF' ? [h('span', 'tile-th', '◌–', 'th'), h('span', 'en', 'nothing written')] : h('span', 'tile-th', vowelTile(o), 'th')),
      why: o => { const [s, len] = SYL.VOWELS[o]; return o === 'CF' ? 'Two consonants with nothing between them say a short o' : `That one says ${s}, ${len}`; },
      put: p => { p.vowel = w.vowel; },
    }];
    if (w.final) steps.push({
      slot: 'Ending', say: w.fsound, sub: 'last sound',
      ask: `Which letter ends it with ${w.fsound}?`,
      options: endOptions(w), right: o => o === w.final, tile: o => h('span', 'tile-th', o, 'th'),
      why: o => `At the end, ${o} says ${SYL.endOf(o)}`,
      put: p => { p.final = w.final; },
    });
    if (w.mark) steps.push({
      slot: 'Mark', say: TONES.MARK_NAMES[w.mark], thai: true, sub: `tone mark ${MARKS.indexOf(w.mark) + 1}`,
      ask: `Which one is ${TONES.MARK_NAMES[w.mark]}?`,
      options: MARKS, right: o => o === w.mark, tile: o => h('span', 'tile-th', '◌' + o, 'th'),
      why: o => `That is ${TONES.MARK_NAMES[o]}`,
      put: p => { p.mark = w.mark; },
    });
    return steps;
  }
  function board(top, text, meaning) {
    const word = h('p', 'build-word', text, 'th');
    ui.reveal.replaceChildren(...(meaning ? [h('p', 'muted small build-en', meaning)] : []), top, word);
    ui.reveal.hidden = false;
  }

  // These two drills ask by eye: the round listening button makes way for the word.
  const quietDrill = (title, body) => runDrill(title, async () => {
    ui.stageBox.classList.add('quiet');
    try { await body(); } finally { ui.stageBox.classList.remove('quiet'); }
  });

  // The tone question that ends both Build and the step-by-step practice: one pick, then the answer.
  async function askTone(a) {
    ask('So which tone is it?');
    const got = await pickChoice(TONE_LIST.map(toneOption), 'tones');
    const ok = TONE_LIST[got] === a.tone;
    markChoices(TONE_LIST.indexOf(a.tone), got);
    return { ok, got };
  }
  async function toneAnswer(e, res, fine, slip) {
    stage('listen', 'Listen');
    showWordReveal(e);
    verdict(res.ok, !res.ok ? `It is ${e.a.tone}, not ${TONE_LIST[res.got]}` : res.first ? fine : slip);
    ask(cap(e.a.why) + '.');
    const v = voiceFolder(), again = h('button', 'play', '▶');
    again.setAttribute('aria-label', 'Hear it again');
    again.onclick = () => { app.setCurrent(e.th, v); $('replay').click(); };
    ui.reveal.querySelector('.rom').prepend(again, ' ');
    await sayHidden(e.th, v);
  }

  function buildDeck(level) {
    const pool = level ? wordsOf(level) : [...WORDS], deck = [];
    while (deck.length < BUILD_ROUND && pool.length) deck.push(pool.splice(pool.indexOf(weighted(pool, wordNeed)), 1)[0]);
    return deck;
  }
  function startBuild(level) {
    const n = level ?? nextLevel()?.n;
    return quietDrill(n ? `Build · ${LEVELS[n - 1].title}` : 'Build · all four steps', async () => {
      const deck = buildDeck(n);
      const right = await drillRound(deck, async w => {
        app.setCurrent(null);
        stage('speak', 'Build it', '');
        const steps = stepsOf(w), put = {};
        let first = true;
        for (let k = 0; k < steps.length; k++) {
          const s = steps[k];
          board(recipe(steps, k), SYL.join(put), w.e.en);
          ask(s.ask);
          const ok = await untilRight(s.options.map(o => () => s.tile(o)), s.options.findIndex(s.right), 'tiles', i => s.why(s.options[i]));
          first = first && ok;
          s.put(put);
        }
        board(recipe(steps, steps.length), SYL.join(put), w.e.en);
        const t = await askTone(w.a);
        tally('rt:' + toneCase(w.a), t.ok);
        tally(swKey(w), first && t.ok);
        return { ok: t.ok, got: t.got, first, again: !first }; // "again": right in the end, but not counted
      }, (w, res) => toneAnswer(w.e, res, 'Built it, and the right tone', 'Right tone. One of the pieces took a second try'));
      await drillEnd(right, deck.length, right === deck.length ? 'All of them, first time. Well done.' : 'Counted: every piece and the tone right first time. The others will come back.');
    });
  }

  // ---------- Tones: one step at a time ----------
  const T_ROUND = 10;
  function sumRow(parts) {
    const row = h('div', 'tone-chips');
    parts.forEach(([main, sub, cls], k) => {
      if (k) row.append(h('span', 'tone-op', '+'));
      const c = h('span', 'tone-chip ' + cls);
      c.append(h('b', null, main), h('small', null, sub));
      row.append(c);
    });
    row.append(h('span', 'tone-op', '='), h('span', 'tone-chip c-tone', '?'));
    return row;
  }
  const two = (main, sub) => () => [h('b', null, main), h('span', 'en', sub)];
  function whyEnding(a) {
    const fin = a.chars.find(c => c.role === 'final')?.ch;
    if (fin) return `It ends in ${fin}, said ${SYL.endOf(fin)} there: ${a.live ? 'live' : 'dead'}`;
    if (!a.live) return 'It ends in a short vowel: dead';
    return /[ไใำ]/.test(a.word) || /^เ.*า$/.test(a.word) ? 'ai, ao and am count as live' : 'It ends in a long vowel: live';
  }
  function startToneSteps() {
    return quietDrill('Work out the tone', async () => {
      const cases = [...new Set(TONE_POOL.map(e => toneCase(e.a)))], deck = [], used = new Set();
      while (deck.length < T_ROUND) {
        const c = weighted(cases, x => need('rt:' + x)), pool = TONE_POOL.filter(e => toneCase(e.a) === c && !used.has(e.th));
        const e = rand(pool.length ? pool : TONE_POOL.filter(x => !used.has(x.th)));
        used.add(e.th); deck.push(e);
      }
      const right = await drillRound(deck, async e => {
        const a = e.a, parts = [];
        app.setCurrent(null);
        stage('speak', 'Work it out', '');
        const draw = () => { board(sumRow(parts.length ? parts : [['?', 'class', '']]), e.th); };
        const lead = a.chars.find(c => c.role === 'lead')?.ch, init = a.chars.find(c => c.role === 'init').ch;
        draw();
        ask('Step 1. What class does it start with?');
        let first = await untilRight(CLASSES.map(classOption), CLASSES.indexOf(a.cls), 'classes', () =>
          (lead ? `The silent ${lead} in front of ${init} sets the class` : `Look at the ${init} (${letter(init)?.rom || init})`));
        parts.push([cap(CLASS[a.cls]), 'class', 'c-' + a.cls]);
        if (a.mark) parts.push(['◌' + a.mark, TONES.MARK_NAMES[a.mark], 'c-mark']);
        else {
          draw();
          ask('Step 2. No tone mark, so how does it end?');
          first = await untilRight([two('Live', 'a long vowel, or n m ng y w'), two('Dead', 'a short vowel, or k t p')], a.live ? 0 : 1, 'pair', () => whyEnding(a)) && first;
          parts.push([a.live ? 'Live' : 'Dead', 'no mark', 'c-end']);
          if (!a.live && a.cls === 'low') {
            draw();
            ask('Step 3. Low class and dead: is the vowel short or long?');
            first = await untilRight([two('Short', 'a i u e o …'), two('Long', 'aa ii uu ee oo …')], a.long ? 1 : 0, 'pair', () => `The vowel here is ${a.long ? 'long' : 'short'}: ${e.rom}`) && first;
            parts.push([a.long ? 'Long' : 'Short', 'vowel', 'c-end']);
          }
        }
        draw();
        const t = await askTone(a);
        tally('rt:' + toneCase(a), first && t.ok);
        return { ok: t.ok, got: t.got, first, again: !first };
      }, (e, res) => toneAnswer(e, res, `${TONE_LABEL[e.a.tone]} tone`, `${TONE_LABEL[e.a.tone]} tone. One step took a second try`));
      await drillEnd(right, deck.length, right === deck.length ? 'All of them. Well done.' : 'The squares of the chart you missed will come up more often.');
    });
  }

  // ---------- the home screens ----------
  function render() {
    const tried = inUse.filter(scTried), sum = tried.map(it => tallyOf(scKey(it))).reduce((a, t) => ({ n: a.n + t.n, ok: a.ok + t.ok }), { n: 0, ok: 0 });
    $('soundClassStats').textContent = tried.length
      ? `${tried.length} of ${inUse.length} letters started · ${Math.round((sum.ok / sum.n) * 100)}% right first time`
      : 'The app checks your answer · a few new letters each round';
    const pairs = $('lookList');
    pairs.textContent = '';
    for (const p of LOOK.PAIRS) {
      const t = pairStat(p), b = h('button', 'look-pair');
      b.append(h('span', 'tile-th', p.letters.join(' '), 'th'), h('small', null, t.n ? `${Math.round((t.ok / t.n) * 100)}%` : 'new'));
      b.setAttribute('aria-label', `Practise ${p.letters.join(' and ')}`);
      b.onclick = () => startLook(p);
      pairs.append(b);
    }
    const next = nextLevel();
    $('buildNext').textContent = next ? next.title : 'All four steps, mixed';
    const list = $('buildLevels');
    list.textContent = '';
    for (const l of LEVELS) {
      const t = levelStat(l.n), row = h('div', 'build-level' + (l === next ? ' on' : ''));
      const text = h('span', 'vocab-text');
      const top = h('b', null, `${l.n}. ${l.title}${levelDone(l.n) ? ' ✓' : ''}`);
      const about = h('span', 'muted small');
      about.append(h('span', null, l.about, 'th'), ` · ${t.words} of ${wordsOf(l.n).length} words` + (t.n ? `, ${Math.round((t.ok / t.n) * 100)}% right first time` : ''));
      text.append(top, about);
      const b = h('button', 'study-next', 'Practise');
      b.setAttribute('aria-label', `Practise: ${l.title}`);
      b.onclick = () => startBuild(l.n);
      row.append(text, b);
      list.append(row);
    }
  }
  $('startSoundClass').onclick = startSoundClass;
  $('startLook').onclick = () => startLook();
  $('startBuild').onclick = () => startBuild();
  $('startToneSteps').onclick = startToneSteps;
  return { render, introLetter, recallLetter };
};
