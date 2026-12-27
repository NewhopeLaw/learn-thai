// Characters that are written, not only looked at: the cards of the Characters tab (window.LETTER_CARDS,
// see introLetter in app/app.js), drawn with app/trace.js.
//
//   New character   trace each part (女 woman, then 子 child), then the whole of it, then again on a
//                   fainter guide.
//   Writing card    hear it and see what it means; write it from memory. Missed: back to its parts.
//   Reading card    see it; pick its pinyin, tone included. Then its meaning is shown.
//
// Strokes and parts are in packs/zh/strokes.js and strokes-2.js, -3.js … (made by tools/build_zh_strokes.py),
// fetched when a session first needs them because they are large. Without them the app falls back to its plain cards.
(() => {
  'use strict';
  const V = document.currentScript?.src.split('?')[1];
  const loading = {};
  const fetchOnce = file => (loading[file] ??= new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = 'packs/zh/' + file + (V ? '?' + V : '');
    s.onload = done;
    s.onerror = () => { delete loading[file]; s.remove(); fail(new Error('strokes did not load')); };
    document.body.appendChild(s);
  }));
  // The first 1,710 characters are in strokes.js, every 450 after that in a file of their own.
  const fileOf = new Map(window.LETTERS.groups.flatMap(g => g.items).map((it, n) => [it.th, n < 1710 ? 1 : 2 + Math.floor((n - 1710) / 450)]));
  // Fetches the strokes of these characters.
  const load = async (chars = []) => {
    await fetchOnce('strokes.js');
    await Promise.all([...new Set(chars.map(c => fileOf.get(c)))].filter(n => n > 1).map(n => fetchOnce(`strokes-${n}.js`)));
  };
  window.loadHanziStrokes = load; // for the Levels lessons (packs/zh/levels.js)

  // ---------- pinyin ----------
  const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
  const bare = py => [...py].map(c => Object.keys(MARKS).find(v => MARKS[v].includes(c)) || c).join('');
  function withTone(syl, tone) { // hao, 3 -> hǎo; tone 0 is the light tone
    if (!tone) return syl;
    const at = /[ae]/.test(syl) ? syl.search(/[ae]/) : syl.includes('ou') ? syl.indexOf('o') : Math.max(...['i', 'o', 'u', 'ü'].map(v => syl.lastIndexOf(v)));
    return syl.slice(0, at) + MARKS[syl[at]][tone - 1] + syl.slice(at + 1);
  }

  window.LETTER_CARDS = api => {
    const { ui, $, h, PAUSE, stage, showGlyph, hideLyric, ask, clearDrill, pickChoice, markChoices, verdict, waitNext, sayHidden, en, wait, tick, checkpoint, silence, voiceFolder, shuffle, setCurrent, LETTERS_ALL } = api;
    const strokesOf = it => window.STROKES?.[it.th];
    const missNote = window.TRACE.missNote;
    const whole = d => d.medians.map((_, i) => i);

    // The pad stands where the big character does.
    const place = h('div', 'trace-pad');
    ui.glyphText.after(place);
    let pad = null;
    function closePad() {
      pad?.destroy(); pad = null;
      ui.stageBox.classList.remove('writing');
    }
    function face(it, label, title, sub) {
      $('replay').hidden = false;
      stage('write', label, '', '');
      hideLyric();
      ask(title); ui.peek.textContent = sub;
    }
    // Speech that goes on while the hand works; a newer one, or the end of the step, takes over.
    let talk = 0;
    function say(...lines) {
      const mine = ++talk;
      silence();
      (async () => { for (const f of lines) { if (mine !== talk) return; await f(); } })().catch(() => {});
    }
    // One go on the pad: gives back { misses, hints, strokes } when the last stroke is right.
    async function write(it, opt, { demo = false, help = false } = {}) {
      const d = strokesOf(it);
      let res = null;
      closePad();
      ui.choices.hidden = true;
      showGlyph(opt.guide === 'none' ? '?' : it.th); // what is there while paused, when the pad is away
      ui.stageBox.classList.add('writing');
      pad = window.TRACE.mount(place, { strokes: d.strokes, medians: d.medians, ...opt, ...missNote(ui, opt.hintAfter || 2), onDone: r => { ui.feedback.textContent = ''; res = r; } });
      const row = h('div', 'choices pair');
      const watch = h('button', 'choice', demo ? 'Watch again' : 'Show me the next stroke');
      watch.onclick = () => (demo ? pad?.demo() : pad?.hint());
      if (demo || help) { row.append(watch); place.append(row); }
      if (demo) pad.demo();
      try {
        while (!res) { checkpoint(); await tick(50); }
        await wait(550); // a look at the finished ink
      } finally { row.remove(); }
      return res;
    }
    const partSays = p => (p.sound === 'same' ? `${p.th} is said ${p.rom}: it gives the sound` : p.sound === 'near' ? `${p.th} is said ${p.rom}: it hints at the sound` : '');

    // Its parts one after another, then the whole. `at` keeps the place when the step starts again after a pause.
    async function build(it, at) {
      const d = strokesOf(it), parts = d.parts || [], line = `${it.rom} · ${it.en}`;
      for (; at.k < parts.length; at.k++) {
        const p = parts[at.k], done = parts.slice(0, at.k).flatMap(x => x.strokes);
        face(it, `Trace part ${at.k + 1} of ${parts.length}`, p.th ? `${p.th} · ${p.en}` : `The ${p.en}`, partSays(p));
        if (p.th) say(() => en(p.en));
        await write(it, { only: p.strokes, done }, { demo: true });
      }
      if (at.k === parts.length) {
        face(it, parts.length ? 'Now the whole character' : 'Trace the character', line, it.readings || '');
        say(() => sayHidden(it.name, at.v));
        await write(it, {}, { demo: true });
        at.k++;
      }
    }
    // Where a pause (which starts the step again) picks up: the same card, not finished.
    let going = null;
    const resume = (it, kind) => (going?.id === it.id && going.kind === kind ? going : (going = { id: it.id, kind, k: 0, v: voiceFolder() }));
    const left = e => { if (e !== PAUSE) going = null; throw e; };

    async function intro(it) {
      const at = resume(it, 'intro'), n = (strokesOf(it).parts || []).length;
      try {
        clearDrill();
        if (!at.met) {
          closePad();
          showGlyph(it.th);
          stage('listen', 'New character', '', '');
          hideLyric();
          ask(it.rom); ui.peek.textContent = [it.en, it.readings].filter(Boolean).join(' · ');
          await sayHidden(it.name, at.v);
          await en(it.en);
          at.met = true;
        }
        await build(it, at);
        if (at.k === n + 1) {
          face(it, 'Once more, on a fainter guide', `${it.rom} · ${it.en}`, it.example ? `${it.example.th} ${it.example.rom}, ${it.example.en}` : '');
          say(() => sayHidden(it.name, at.v), ...(it.example ? [() => sayHidden(it.example.th, at.v), () => en(it.example.en)] : []));
          await write(it, { guide: 'faint' }, { help: true });
        }
        going = null;
      } catch (e) { left(e); } finally { talk++; closePad(); }
    }

    // Writing: from its sound and meaning, with the character left out of its example word.
    async function recallWriting(it) {
      const at = resume(it, 'write');
      try {
        clearDrill();
        if (!at.missed) {
          const ex = it.example;
          face(it, 'Write it from memory', `${it.rom} · ${it.en}`, ex && ex.th !== it.th ? `${ex.th.replaceAll(it.th, '＿')} · ${ex.rom}, ${ex.en}` : '');
          setCurrent(it.name, at.v);
          say(() => sayHidden(it.name, at.v), () => en(it.en));
          const r = await write(it, { guide: 'none', hintAfter: 3 }, { help: true });
          if (!r.hints && r.misses <= Math.max(2, Math.round(r.strokes * 0.4))) {
            verdict(true, r.misses ? 'Right' : 'Right, every stroke');
            await wait(900);
            going = null;
            return 'good';
          }
          at.missed = true;
        }
        verdict(false, strokesOf(it).parts ? 'Not yet. Back to its parts' : 'Not yet. Trace it once more');
        await build(it, at);
        going = null;
        return 'again';
      } catch (e) { left(e); } finally { talk++; closePad(); }
    }

    // Reading: which pinyin? The wrong answers are the same syllable in other tones and one from elsewhere.
    function pinyinChoices(it) {
      const syl = bare(it.rom), also = (it.readings || '').split(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜ]+/i);
      const free = r => r !== it.rom && !also.includes(r);
      const tones = shuffle([1, 2, 3, 4].map(t => withTone(syl, t)).filter(free)).slice(0, 2);
      const near = shuffle(LETTERS_ALL.filter(o => free(o.rom) && bare(o.rom) !== syl))
        .sort((a, b) => (bare(b.rom)[0] === syl[0]) - (bare(a.rom)[0] === syl[0]));
      return shuffle([it.rom, ...tones, near[0].rom]);
    }
    async function recallReading(it) {
      const at = resume(it, 'read');
      try {
        closePad(); clearDrill();
        showGlyph(it.th);
        stage('speak', 'Say it, then pick its pinyin', '', '');
        hideLyric();
        ask('How is this character read?');
        setCurrent(null); // Replay would give it away
        const options = at.options ??= pinyinChoices(it);
        const got = at.got ??= await pickChoice(options, 'pair');
        const right = options.indexOf(it.rom), ok = got === right;
        markChoices(right, got);
        verdict(ok, ok ? 'Right' : `It is ${it.rom}`);
        stage('listen', 'Listen', '', '');
        hideLyric();
        ask(`${it.rom} · ${it.en}`);
        ui.peek.textContent = [it.readings, it.example && `${it.example.th} ${it.example.rom}, ${it.example.en}`].filter(Boolean).join(' · ');
        await sayHidden(it.name, at.v);
        await en(it.en);
        if (it.example) await sayHidden(it.example.th, at.v);
        if (ok) await wait(500); else await waitNext();
        going = null;
        return ok ? 'good' : 'again';
      } catch (e) { left(e); } finally { talk++; }
    }

    return {
      load,
      handles: it => !!window.TRACE && !!strokesOf(it),
      intro,
      recall: async (it, dir) => { try { return await (dir === 'r' ? recallReading(it) : recallWriting(it)); } finally { clearDrill(); } },
    };
  };
})();
