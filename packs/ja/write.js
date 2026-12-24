// Japanese: the Script tab's own cards, in place of the app's listening flashcards (window.LETTER_CARDS,
// called from introLetter and recallLetter in app/app.js), and Script › Lookalikes (window.PRACTICE).
//
//   Kana   new: hear it, trace it, trace it with a fainter guide, meet it in a word.
//          reading card: see it, pick its sound, quickly.   writing card: hear it, write it from memory.
//   Kanji  new: trace each part, trace the whole, trace it with a fainter guide, meet it in a word.
//          reading card: pick how a word written with it is read; the word changes from review to review.
//          writing card: write the kanji missing from a word, from memory. A miss goes back to the parts.
//
// Tracing is app/trace.js; shapes are packs/ja/strokes.json, fetched when a session first needs them.
(() => {
  const SRC = document.currentScript?.src || '';
  let shapes = null, loading = null;
  const load = () => loading ||= fetch(new URL('strokes.json' + (SRC.split('?')[1] ? '?' + SRC.split('?')[1] : ''), SRC))
    .then(r => { if (!r.ok) throw new Error('strokes ' + r.status); return r.json(); })
    .then(d => { shapes = d; })
    .catch(e => { loading = null; console.warn(e); }); // offline before it was ever saved: the listening cards are used

  const PARTS = window.KANJI_PARTS, READ = window.JA_READ, ALIKE = window.LOOKALIKES;
  const has = it => !!shapes && [...it.th].every(c => shapes[c]);
  const SIGNS = { っ: 'It doubles the next sound', ッ: 'It doubles the next sound', ー: 'It makes the vowel before it long' };
  const SIGN_WRONG = ['It is read tsu', 'It is read ichi', 'It makes the word a question', ...Object.values(SIGNS)];
  const KANA = window.LETTERS.groups.flatMap(g => g.items).filter(i => i.kind !== 'kanji');
  const BY_CHAR = new Map(KANA.map(i => [i.th, i]));
  // A slip or two is still knowing it; a long kanji is allowed a few more.
  const wrote = r => !r.hints && r.misses <= 1 + Math.floor(r.strokes / 6);

  // ---------- tracing, shared by the cards and the drill ----------
  const tracer = api => {
    const { ui, h, checkpoint, tick, wait } = api;
    // Writes `text` (one character, or two side by side: きゃ). Resolves to { misses, hints, strokes }.
    async function trace(text, { guide, only, done, demo } = {}) {
      const row = h('div', 'ja-trace' + ([...text].length > 1 ? ' pair' : ''));
      const cells = [...text].map(() => { const c = h('div', 'ja-cell'); row.append(c); return c; });
      const help = h('button', 'link', 'Show me the next stroke');
      ui.reveal.replaceChildren(row, help);
      ui.reveal.hidden = false;
      const total = { misses: 0, hints: 0, strokes: 0 }, open = [];
      try {
        for (const [k, c] of [...text].entries()) {
          let res = null;
          const t = TRACE.mount(cells[k], { ...shapes[c], guide, only, done, hintAfter: guide === 'none' ? 3 : 2, onDone: r => { res = r; } });
          open.push(t);
          help.onclick = () => t.hint();
          if (demo) t.demo();
          while (!res) { checkpoint(); await tick(50); }
          total.misses += res.misses; total.hints += res.hints;
          total.strokes += only ? only.length : shapes[c].strokes.length;
        }
        help.hidden = true;
        await wait(500);
      } finally { open.forEach(t => t.destroy()); }
      return total;
    }
    // Part by part, each inked on top of the ones before, then the whole.
    async function traceParts(c) {
      const parts = PARTS[c];
      if (!parts) return;
      const done = [];
      for (const [k, p] of parts.entries()) {
        api.stage('speak', 'Trace', '');
        api.ask(`Part ${k + 1} of ${parts.length}: ${p.name}`);
        await trace(c, { guide: 'full', only: p.strokes, done: [...done] });
        done.push(...p.strokes);
      }
    }
    return { trace, traceParts };
  };
  // A word with one kanji marked, or left out as an empty box.
  const wordLine = (api, word, c, blank) => {
    const p = api.h('p', 'ja-word', null, 'ja');
    for (const x of word.th) p.append(x === c ? api.h('span', blank ? 'blank' : 'mark', blank ? '' : x) : x);
    return p;
  };

  // ---------- the cards ----------
  window.LETTER_CARDS = api => {
    const { ui, h, ask, stage, say, voiceFolder, pickChoice, markChoices, verdict, waitNext, shuffle, wait, clearDrill, store } = api;
    const { trace, traceParts } = tracer(api);
    const seen = it => !!store.items[it.id];
    const above = node => { const box = h('div', 'ja-above'); box.append(...[].concat(node)); ui.stageBox.querySelector('.ja-above')?.remove(); ui.reveal.before(box); };
    const clean = () => { ui.stageBox.querySelector('.ja-above')?.remove(); clearDrill(); };
    const big = it => h('p', 'ja-big', it.th, 'ja');

    // The words a kanji is tested in: ones whose other kanji have been met, a different one each time.
    function wordFor(it, cid) {
      const words = READ.words(it.th), met = w => [...w.th].every(c => !READ.KANJI.has(c) || c === it.th || seen(READ.KANJI.get(c)));
      const list = words.filter(met);
      const from = list.length ? list : [it.example];
      return from[(store.items[cid]?.reps || 0) % from.length];
    }

    async function introKana(it) {
      const v = voiceFolder();
      stage('listen', 'Listen', '');
      above(big(it));
      ask(it.rom);
      ui.peek.textContent = it.say + '.';
      await say(it.name, v);
      await wait(1200);
      ui.stageBox.querySelector('.ja-above')?.remove();
      stage('speak', 'Trace', '');
      ask(`${it.rom}: watch, then trace it`);
      await trace(it.th, { guide: 'full', demo: true });
      await say(it.name, v);
      ask(`${it.rom}: once more, with less help`);
      await trace(it.th, { guide: 'faint' });
      await inWord(it, it.example, v);
    }
    async function introKanji(it) {
      const v = voiceFolder();
      stage('listen', 'Listen', '');
      above(big(it));
      ask(it.en);
      ui.peek.textContent = it.readings;
      await say(it.name, v);
      await wait(1200);
      ui.stageBox.querySelector('.ja-above')?.remove();
      ui.peek.textContent = '';
      await traceParts(it.th);
      stage('speak', 'Trace', '');
      ask(`${it.en}: the whole kanji`);
      await trace(it.th, { guide: 'full', demo: !PARTS[it.th] });
      ask(`${it.en}: once more, with less help`);
      await trace(it.th, { guide: 'faint' });
      await inWord(it, it.example, v);
    }
    async function inWord(it, word, v) {
      clean();
      stage('listen', 'In a word', '');
      above(wordLine(api, word, it.th));
      ask(`${word.rom} · ${word.en}`);
      await say(word.th, v);
      await waitNext();
      clean();
    }

    // See it, pick the sound. The wrong answers are its lookalikes first, then kana already met.
    async function readKana(it) {
      const v = voiceFolder(), sign = SIGNS[it.th];
      stage('speak', 'Read it', '');
      above(big(it));
      ask(sign ? 'What does this sign do?' : 'Which sound is it?');
      let options;
      if (sign) options = [sign, ...shuffle(SIGN_WRONG.filter(x => x !== sign)).slice(0, 3)];
      else {
        const near = (ALIKE.of(it.th)?.chars || []).map(c => BY_CHAR.get(c));
        const same = KANA.filter(k => k.kind === it.kind && !SIGNS[k.th]);
        const pool = [...near, ...shuffle(same.filter(seen)), ...shuffle(same)].filter(Boolean).map(k => k.rom);
        options = [...new Set([it.rom, ...pool])].slice(0, 4);
      }
      const answer = options[0], t0 = Date.now();
      options = shuffle(options);
      const got = await pickChoice(options, sign ? 'list' : 'pair');
      const ok = options[got] === answer, slow = Date.now() - t0 > 5000;
      markChoices(options.indexOf(answer), got);
      verdict(ok, ok ? (slow ? 'Right. Next time, try to know it at a glance' : 'Right') : sign ? 'Not quite' : `This is ${it.rom}`);
      await say(it.name, v);
      if (!ok) { ui.peek.textContent = ALIKE.of(it.th)?.tip || it.say + '.'; await waitNext(); } else await wait(400);
      return ok;
    }
    async function writeKana(it) {
      const v = voiceFolder();
      stage('speak', 'Write it', '');
      ask(`Write ${it.rom} in ${it.kind}`);
      const sound = say(it.name, v).catch(() => {});
      const r = await trace(it.th, { guide: 'none' });
      await sound;
      const ok = wrote(r);
      verdict(ok, ok ? 'Right' : 'Not yet. Trace it once more');
      if (!ok) await trace(it.th, { guide: 'full', demo: true }); else await wait(500);
      return ok;
    }
    async function readKanji(it) {
      const v = voiceFolder(), word = wordFor(it, it.id + '~r'), o = READ.options(word);
      stage('speak', 'Read the word', '');
      above(wordLine(api, word, it.th));
      ask('How is this word read?');
      const options = shuffle([o.right, ...o.wrong]);
      const got = await pickChoice(options, 'pair');
      const ok = options[got] === o.right;
      markChoices(options.indexOf(o.right), got);
      verdict(ok, ok ? 'Right' : `Here it is read ${word.rom}`);
      ask(`${word.rom} · ${word.en}`);
      ui.peek.textContent = `${it.th}: ${it.en} · ${it.readings}`;
      await say(word.th, v);
      await waitNext();
      return ok;
    }
    async function writeKanji(it) {
      const v = voiceFolder(), word = wordFor(it, it.id);
      stage('speak', 'Write it', '');
      above(wordLine(api, word, it.th, true));
      ask(`${word.rom} · ${word.en}`);
      ui.peek.textContent = `Write the missing kanji: ${it.en}`;
      const sound = say(word.th, v).catch(() => {});
      const r = await trace(it.th, { guide: 'none' });
      await sound;
      const ok = wrote(r);
      above(wordLine(api, word, it.th));
      verdict(ok, ok ? 'Right' : PARTS[it.th] ? 'Not yet. Back to its parts' : 'Not yet. Trace it once more');
      if (ok) { await wait(900); return ok; }
      await wait(900);
      ui.peek.textContent = '';
      await traceParts(it.th);
      ask('Now the whole kanji');
      await trace(it.th, { guide: 'faint' });
      return ok;
    }

    const run = fn => async (...a) => { clean(); try { return await fn(...a); } finally { clean(); } };
    return {
      load,
      handles: it => has(it),
      intro: run(it => (it.kind === 'kanji' ? introKanji(it) : introKana(it))),
      recall: run(async (it, dir) => {
        const card = it.kind === 'kanji' ? (dir === 'r' ? readKanji : writeKanji) : dir === 'r' ? readKana : writeKana;
        return (await card(it)) ? 'good' : 'again';
      }),
    };
  };

  // ---------- Script › Lookalikes ----------
  const ROUND = 16;
  const former = window.PRACTICE;
  window.PRACTICE = api => {
    const before = former?.(api);
    const { ui, h, $, ask, stage, pickChoice, markChoices, verdict, shuffle, weighted, need, tally, tallyOf, runDrill, drillRound, drillEnd, sayHidden, voiceFolder, store } = api;
    const { trace } = tracer(api);
    const key = c => 'al:' + c;
    const known = c => !!store.items[BY_CHAR.get(c).id];
    const open = () => ALIKE.sets.map(s => ({ ...s, chars: s.chars.filter(known) })).filter(s => s.chars.length > 1);

    // The set side by side, each stroke numbered where it starts: that is what tells シ from ツ.
    const NS = 'http://www.w3.org/2000/svg';
    function numbered(c) {
      const d = shapes[c], svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 1024 1024');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', c);
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('transform', 'translate(0 900) scale(1 -1)');
      for (const p of d.strokes) { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', p); g.append(e); }
      svg.append(g);
      d.medians.forEach((m, i) => {
        const dot = document.createElementNS(NS, 'circle'), t = document.createElementNS(NS, 'text');
        dot.setAttribute('cx', m[0][0]); dot.setAttribute('cy', 900 - m[0][1]); dot.setAttribute('r', 58);
        t.setAttribute('x', m[0][0]); t.setAttribute('y', 900 - m[0][1] + 28);
        t.textContent = i + 1;
        svg.append(dot, t);
      });
      return svg;
    }
    function compare(set, c) {
      const row = h('div', 'ja-compare');
      for (const x of set.chars) {
        const cell = h('div', x === c ? 'on' : '');
        cell.append(numbered(x), h('span', null, BY_CHAR.get(x).rom));
        row.append(cell);
      }
      ui.reveal.replaceChildren(row, h('p', 'small', set.tip));
      ui.reveal.hidden = false;
    }

    function start() {
      const sets = open();
      if (!sets.length) return alert('Learn a few kana first. Lookalikes open up as you meet them.');
      return runDrill('Lookalikes', async () => {
        await load();
        if (!shapes) { ask('The stroke shapes could not be loaded. Check your connection and try again.'); await api.waitNext('Done'); return; }
        const pool = sets.flatMap(set => set.chars.map(c => ({ set, c })));
        const trials = [];
        while (trials.length < ROUND) {
          const t = weighted(pool, x => need(key(x.c)));
          if (pool.length > 1 && trials[trials.length - 1]?.c === t.c) continue;
          trials.push({ ...t, kind: ['hear', 'see', 'hear', 'write'][trials.length % 4] });
        }
        const right = await drillRound(trials, async t => {
          const it = BY_CHAR.get(t.c), v = voiceFolder();
          let ok;
          if (t.kind === 'write') {
            stage('speak', 'Write it', '');
            ask(`Write ${it.rom} in ${it.kind}`);
            ok = wrote(await trace(t.c, { guide: 'none' }));
          } else {
            const chars = shuffle(t.set.chars);
            const see = t.kind === 'see';
            stage(see ? 'speak' : 'listen', see ? 'Read it' : 'Listen', '');
            ask(see ? 'Which sound is it?' : `Which one is ${it.rom}?`);
            if (see) ui.reveal.replaceChildren(h('p', 'ja-big', t.c, 'ja')), ui.reveal.hidden = false;
            else await sayHidden(it.name, v);
            const got = await pickChoice(chars.map(c => (see ? BY_CHAR.get(c).rom : h('span', 'ja-pick', c, 'ja'))), 'pair');
            ok = chars[got] === t.c;
            markChoices(chars.indexOf(t.c), got);
          }
          tally(key(t.c), ok);
          return { ok };
        }, async (t, res) => {
          verdict(res.ok, res.ok ? 'Right' : `This is ${BY_CHAR.get(t.c).rom}`);
          compare(t.set, t.c);
          await sayHidden(BY_CHAR.get(t.c).name, voiceFolder());
        });
        await drillEnd(right, trials.length, right === trials.length ? 'All of them. Well done.' : 'The ones you missed will come up more often.');
      });
    }

    function render() {
      before?.render?.();
      const list = $('alikeList');
      if (!list) return;
      const sets = open();
      $('alikeStats').textContent = sets.length ? `${sets.length} of ${ALIKE.sets.length} sets open from the kana you have learned · ${ROUND} questions a round`
        : 'Sets open up as you learn the kana in them under Learn.';
      $('startAlike').disabled = !sets.length;
      list.textContent = '';
      for (const s of ALIKE.sets) {
        const row = h('div', 'ja-set' + (s.chars.filter(known).length > 1 ? '' : ' off'));
        const t = s.chars.map(c => tallyOf(key(c))).reduce((a, b) => ({ n: a.n + b.n, ok: a.ok + b.ok }), { n: 0, ok: 0 });
        row.append(h('span', 'ja-set-chars', s.chars.join(' '), 'ja'), h('span', 'small', s.tip), h('b', 'small', t.n ? Math.round((t.ok / t.n) * 100) + '%' : ''));
        list.append(row);
      }
    }
    if ($('startAlike')) $('startAlike').onclick = start;
    return { ...before, render };
  };
})();
