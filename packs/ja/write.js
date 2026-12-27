// Japanese: the Script tab's own cards, in place of the app's listening flashcards (window.LETTER_CARDS,
// called from introLetter and recallLetter in app/app.js), and Script › Lookalikes (window.PRACTICE).
//
//   Kana   new: hear it, trace it, trace it with a fainter guide, meet it in a word.
//          reading card: see it, pick its sound, quickly.   writing card: hear it, write it from memory.
//   Kanji  new: trace each part, trace the whole, trace it with a fainter guide, meet it in a word.
//          reading card: pick how a word written with it is read; the word changes from review to review.
//          writing card: write the kanji missing from a word, from memory. A miss goes back to the parts.
//
// Tracing is app/trace.js; the shapes are packs/ja/strokes.js, fetched when a session first needs them
// because it is large. Without it the app falls back to its listening cards.
(() => {
  'use strict';
  const V = document.currentScript?.src.split('?')[1];
  const loading = {};
  const fetchOnce = file => (loading[file] ??= new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = 'packs/ja/' + file + (V ? '?' + V : '');
    s.onload = done;
    s.onerror = () => { delete loading[file]; s.remove(); fail(new Error('strokes did not load')); };
    document.body.appendChild(s);
  }));
  // Kana, the Script tab's kanji and levels 1 to 10 are in strokes.js, each ten levels after that in a file of their own.
  const load = async (level = 1) => {
    await fetchOnce('strokes.js');
    const n = Math.floor((level - 1) / 10) * 10 + 1;
    if (n > 1) await fetchOnce(`strokes-${n}-${n + 9}.js`);
  };

  const PARTS = window.KANJI_PARTS, READ = window.JA_READ, ALIKE = window.LOOKALIKES;
  const has = it => !!window.TRACE && !!window.STROKES && [...it.th].every(c => STROKES[c]);
  const SIGNS = { っ: 'It doubles the next sound', ッ: 'It doubles the next sound', ー: 'It makes the vowel before it long' };
  const SIGN_WRONG = ['It is read tsu', 'It is read ichi', 'It makes the word a question', ...Object.values(SIGNS)];
  const KANA = window.LETTERS.groups.flatMap(g => g.items).filter(i => i.kind !== 'kanji');
  const BY_CHAR = new Map(KANA.map(i => [i.th, i]));
  // A slip or two is still knowing it; a long kanji is allowed a few more.
  const wrote = r => !r.hints && r.misses <= 1 + Math.floor(r.strokes / 4);

  // ---------- tracing, shared by the cards and the drill ----------
  const tracer = api => {
    const { ui, h, checkpoint, tick, wait } = api;
    // Writes `text` (one character, or two side by side: きゃ). Resolves to { misses, hints, strokes }.
    async function trace(text, { guide, only, done, demo } = {}) {
      const row = h('div', 'ja-trace' + ([...text].length > 1 ? ' pair' : ''));
      const cells = [...text].map(() => { const c = h('div', 'ja-cell'); row.append(c); return c; });
      const help = h('button', 'choice ja-help', demo ? 'Watch again' : 'Show me the next stroke');
      ui.reveal.replaceChildren(row, help);
      ui.reveal.hidden = false;
      ui.stageBox.classList.add('ja-on');
      const total = { misses: 0, hints: 0, strokes: 0 }, open = [];
      try {
        for (const [k, c] of [...text].entries()) {
          let res = null;
          const after = guide === 'none' ? 3 : 2;
          const t = TRACE.mount(cells[k], { ...STROKES[c], guide, only, done, hintAfter: after, ...window.TRACE.missNote(ui, after), onDone: r => { ui.feedback.textContent = ''; res = r; } });
          open.push(t);
          help.onclick = () => (demo ? t.demo() : t.hint());
          if (demo) t.demo();
          while (!res) { checkpoint(); await tick(50); }
          total.misses += res.misses; total.hints += res.hints;
          total.strokes += only ? only.length : STROKES[c].strokes.length;
        }
        help.hidden = true;
        await wait(500);
      } catch (e) { open.forEach(t => t.destroy()); throw e; } // done: the ink stays up until the next screen
      return total;
    }
    return trace;
  };
  // A word with one kanji marked, or left out as an empty box.
  const wordLine = (api, word, c, blank) => {
    const p = api.h('p', 'ja-word', null, 'ja');
    for (const x of word.th) p.append(x === c ? api.h('span', blank ? 'blank' : 'mark', blank ? '' : x) : x);
    return p;
  };

  // ---------- the cards ----------
  window.LETTER_CARDS = api => {
    const { ui, h, PAUSE, ask, stage, showGlyph, hideLyric, sayHidden, voiceFolder, pickChoice, markChoices, verdict, waitNext, shuffle, wait, clearDrill, stored, setCurrent } = api;
    const trace = tracer(api);
    const seen = it => !!stored(it.id);
    const en = it => it.en.replace(/;/g, ',');
    const dropAbove = () => ui.stageBox.querySelector('.ja-above')?.remove();
    const above = node => { const box = h('div', 'ja-above'); box.append(node); dropAbove(); ui.reveal.before(box); };
    const clean = () => { dropAbove(); clearDrill(); ui.stageBox.classList.remove('ja-on'); };
    // One screen: what is asked, a line under it, and the character or word (or nothing) above the pad.
    function face(kind, title, sub, node) {
      showGlyph(null);
      stage(kind, '', '', '');
      hideLyric();
      ui.feedback.textContent = ''; ui.reveal.hidden = true; ui.choices.hidden = true;
      ui.stageBox.classList.add('ja-on');
      ask(title); ui.peek.textContent = sub || '';
      if (node) above(node); else dropAbove();
    }
    // The kana in the square it is written in, so that small っ looks small.
    const big = it => h('p', 'ja-big framed', it.th, 'ja');

    // A pause starts a card again (step in app/app.js). Each finished part of it is kept, so that it goes on
    // where it was: `part` gives back what it gave the first time.
    let going = null;
    const card = (kind, fn) => async it => {
      const at = going?.id === it.id && going.kind === kind ? going : (going = { id: it.id, kind, done: [], v: voiceFolder() });
      let i = 0;
      const part = async f => { const k = i++; if (!(k in at.done)) at.done[k] = await f(); return at.done[k]; };
      clean();
      try { const r = await fn(it, part, at.v); going = null; return r; }
      catch (e) { if (e !== PAUSE) going = null; throw e; }
      finally { clean(); }
    };

    // The words a kanji is tested in: ones whose other kanji have been met, a different one each time.
    function wordFor(it, cid) {
      const met = w => [...w.th].every(c => !READ.KANJI.has(c) || c === it.th || seen(READ.KANJI.get(c)));
      const list = READ.words(it.th).filter(met), from = list.length ? list : [it.example];
      return from[(stored(cid)?.reps || 0) % from.length];
    }
    async function inWord(it, word, v) {
      face('listen', `${word.rom} · ${word.en}`, it.kind === 'kanji' ? `${it.th}: ${en(it)} · ${it.readings}` : '', wordLine(api, word, it.th));
      setCurrent(word.th, v);
      await sayHidden(word.th, v);
      await waitNext();
    }

    const introKana = card('intro', async (it, part, v) => {
      await part(async () => {
        face('listen', it.rom, it.say + '.', big(it));
        setCurrent(it.name, v);
        await sayHidden(it.name, v);
        await wait(1200);
      });
      await part(async () => { face('write', `${it.rom}: trace it`); await trace(it.th, { guide: 'full', demo: true }); await sayHidden(it.name, v); });
      await part(async () => { face('write', `${it.rom}: once more, on a fainter guide`); await trace(it.th, { guide: 'faint' }); });
      await part(() => inWord(it, it.example, v));
    });
    const introKanji = card('intro', async (it, part, v) => {
      await part(async () => {
        face('listen', en(it), it.readings, big(it));
        setCurrent(it.name, v);
        await sayHidden(it.name, v);
        await wait(1200);
      });
      await build(it, part);
      await part(async () => { face('write', `${en(it)}: once more, on a fainter guide`); await trace(it.th, { guide: 'faint' }); });
      await part(() => inWord(it, it.example, v));
    });
    // Its parts one after another, each inked on top of the ones before, then the whole.
    async function build(it, part, missed) {
      const parts = PARTS[it.th] || [];
      for (const [k, p] of parts.entries()) await part(async () => {
        face('write', `Part ${k + 1} of ${parts.length}: ${p.name}`, missed);
        await trace(it.th, { guide: 'full', only: p.strokes, done: parts.slice(0, k).flatMap(x => x.strokes), demo: true });
      });
      await part(async () => { face('write', `${en(it)}: ${parts.length ? 'now the whole kanji' : 'trace it'}`); await trace(it.th, { guide: 'full', demo: true }); });
    }

    // See it, pick the sound. The wrong answers are its lookalikes first, then kana already met.
    const readKana = card('read', async (it, part, v) => {
      const sign = SIGNS[it.th], answer = sign || it.rom;
      const options = await part(() => {
        if (sign) return shuffle([sign, ...shuffle(SIGN_WRONG.filter(x => x !== sign)).slice(0, 3)]);
        const near = (ALIKE.of(it.th)?.chars || []).map(c => BY_CHAR.get(c));
        const same = KANA.filter(k => k.kind === it.kind && !SIGNS[k.th]);
        const pool = [...near, ...shuffle(same.filter(seen)), ...shuffle(same)].map(k => k.rom);
        return shuffle([...new Set([it.rom, ...pool])].slice(0, 4));
      });
      face('speak', sign ? 'What does this sign do?' : 'Which sound is it?', '', big(it));
      setCurrent(null); // Replay would give it away
      const { got, slow } = await part(async () => { const t0 = Date.now(); return { got: await pickChoice(options, sign ? 'list' : 'pair'), slow: Date.now() - t0 > 5000 }; });
      if (ui.choices.hidden) return options[got] === answer; // paused after the answer: it has been seen
      const ok = options[got] === answer;
      markChoices(options.indexOf(answer), got);
      verdict(ok, ok ? (slow ? 'Right. Next time, try to know it at a glance' : 'Right') : sign ? 'Not quite' : `This is ${it.rom}`);
      setCurrent(it.name, v);
      if (!ok) ui.peek.textContent = ALIKE.of(it.th)?.tip || it.say + '.';
      await sayHidden(it.name, v);
      if (ok) await wait(300); else await waitNext();
      return ok;
    });
    const readKanji = card('read', async (it, part, v) => {
      const { word, options, right } = await part(() => {
        const w = wordFor(it, it.id + '~r'), o = READ.options(w);
        return { word: w, options: shuffle([o.right, ...o.wrong]), right: o.right };
      });
      face('speak', 'How is this word read?', '', wordLine(api, word, it.th));
      setCurrent(null);
      const got = await part(() => pickChoice(options, 'pair'));
      const ok = options[got] === right;
      if (ui.choices.hidden) return ok;
      markChoices(options.indexOf(right), got);
      verdict(ok, ok ? 'Right' : `Here it is read ${word.rom}`);
      ask(`${word.rom} · ${word.en}`);
      ui.peek.textContent = `${it.th}: ${en(it)} · ${it.readings}`;
      setCurrent(word.th, v);
      await sayHidden(word.th, v);
      await waitNext();
      return ok;
    });

    const writeKana = card('write', async (it, part, v) => {
      const ok = await part(async () => {
        face('write', `Write ${it.rom} in ${it.kind}`);
        setCurrent(it.name, v);
        sayHidden(it.name, v).catch(() => {}); // goes on while the hand works
        const good = wrote(await trace(it.th, { guide: 'none' }));
        verdict(good, good ? 'Right' : 'Not yet. Trace it once more');
        await wait(900);
        return good;
      });
      if (!ok) await part(async () => { face('write', `${it.rom}: trace it`); await trace(it.th, { guide: 'full', demo: true }); });
      return ok;
    });
    const writeKanji = card('write', async (it, part, v) => {
      const word = await part(() => wordFor(it, it.id));
      const ok = await part(async () => {
        face('write', `${word.rom} · ${word.en}`, `Write the missing kanji: ${en(it)}`, wordLine(api, word, it.th, true));
        setCurrent(word.th, v);
        sayHidden(word.th, v).catch(() => {});
        const good = wrote(await trace(it.th, { guide: 'none' }));
        above(wordLine(api, word, it.th));
        verdict(good, good ? 'Right' : PARTS[it.th] ? 'Not yet. Back to its parts' : 'Not yet. Trace it once more');
        await wait(1200);
        return good;
      });
      if (!ok) await build(it, part);
      return ok;
    });

    return {
      load: () => load(),
      handles: has,
      intro: it => (it.kind === 'kanji' ? introKanji : introKana)(it),
      recall: async (it, dir) => {
        const ask = it.kind === 'kanji' ? (dir === 'r' ? readKanji : writeKanji) : dir === 'r' ? readKana : writeKana;
        return (await ask(it)) ? 'good' : 'again';
      },
    };
  };

  // ---------- Script › Levels: what packs/ja/levels.js leaves to this file ----------
  const NS = 'http://www.w3.org/2000/svg';
  const svgOf = (c, label) => {
    const svg = document.createElementNS(NS, 'svg'), g = document.createElementNS(NS, 'g');
    svg.setAttribute('viewBox', '0 0 1024 1024');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
    g.setAttribute('transform', 'translate(0 900) scale(1 -1)');
    for (const d of STROKES[c].strokes) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); g.append(p); }
    svg.append(g);
    return svg;
  };
  if (window.LEVELS) {
    // A part is shown inside a kanji that has it, with its strokes in colour: most parts are not characters
    // of their own, and phones have no letter for them.
    LEVELS.draw = async (item, el) => {
      if (!item.from) { el.textContent = item.th; return; }
      await load(item.from.level);
      const svg = svgOf(item.from.th, `The coloured part of ${item.from.th}`);
      svg.setAttribute('class', 'ja-part');
      item.from.strokes.forEach(i => svg.querySelectorAll('path')[i].setAttribute('class', 'on'));
      el.replaceChildren(svg);
    };
    // A new kanji is traced once: its parts, then the whole. A pause starts again at the part it was in.
    let at = { id: null, k: 0 };
    LEVELS.trace = async (item, api) => {
      await load(item.level).catch(() => {});
      if (!window.TRACE || !has(item)) return; // offline: no tracing this time
      if (at.id !== item.id) at = { id: item.id, k: 0 };
      const { ui, ask, stage, showGlyph } = api, trace = tracer(api), split = PARTS[item.th] || [], parts = split.length > 1 ? split : [];
      showGlyph(null);
      stage('write', '', '', '');
      try {
        for (; at.k <= parts.length; at.k++) {
          const p = parts[at.k];
          ask(p ? `Part ${at.k + 1} of ${parts.length}: ${p.name}` : `${item.en[0]}: ${parts.length ? 'now the whole kanji' : 'trace it'}`);
          await trace(item.th, { guide: 'full', demo: true, ...(p && { only: p.strokes, done: parts.slice(0, at.k).flatMap(x => x.strokes) }) });
        }
        at = { id: null, k: 0 };
      } finally { ui.stageBox.classList.remove('ja-on'); }
    };
  }

  // ---------- Script › Lookalikes ----------
  const ROUND = 16;
  window.PRACTICE = api => {
    const { ui, h, $, ask, stage, pickChoice, markChoices, verdict, shuffle, weighted, need, tally, tallyOf, runDrill, drillRound, drillEnd, sayHidden, voiceFolder, store } = api;
    const trace = tracer(api);
    const key = c => 'al:' + c;
    const known = c => !!store.items[BY_CHAR.get(c).id];
    const open = () => ALIKE.sets.map(s => ({ ...s, chars: s.chars.filter(known) })).filter(s => s.chars.length > 1);

    // The set side by side, each stroke numbered where it starts: that is what tells シ from ツ.
    function numbered(c) {
      const d = STROKES[c], svg = svgOf(c, c);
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
        await load().catch(() => {});
        if (!window.STROKES) { ask('The stroke shapes could not be loaded. Check your connection and try again.'); await api.waitNext('Done'); return; }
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
            api.setSound(null);
            try { ok = wrote(await trace(t.c, { guide: 'none' })); } finally { ui.stageBox.classList.remove('ja-on'); }
          } else {
            const chars = shuffle(t.set.chars);
            const see = t.kind === 'see';
            stage(see ? 'speak' : 'listen', see ? 'Read it' : 'Listen', '');
            ask(see ? 'Which sound is it?' : `Which one is ${it.rom}?`);
            if (see) api.setSound(null), ui.reveal.replaceChildren(h('p', 'ja-big framed', t.c, 'ja')), ui.reveal.hidden = false;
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

    const levels = window.LEVELS_PANE?.(api);
    function render() {
      levels?.render();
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
    return { render };
  };
})();
