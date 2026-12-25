// More units, written in a compact form: the words, the Talk conversation and the new sentences of a
// unit stand together. Used by app/more-a1.js and app/more-a2.js; the result is the same as writing
// them out in app/course.js, app/dialogues.js and app/drills.js, which must be loaded first.
//
//   MORE.unit(after, key, level, title, words, talk, sentences)
//     after      key of the unit it follows, so a new unit can stand where it belongs without
//                renumbering the others (Unit 13b comes after Unit 13)
//     words      one per line:  id | English | Thai | romanization | note
//                "/" in the Thai and the romanization marks where it is cut for building it up from the
//                end; a note may hold Thai in [square brackets], which the Thai voice says
//     talk       first line:  scene | who you are;  then  A or B | Thai | romanization | English
//                (A is the learner; spaces in the Thai match commas in the romanization)
//     sentences  Thai | romanization | English   (at least four, close to each other)
//   MORE.sentences(key, sentences)  adds a set to a unit that has none
// {P} {Pq} {I} and, for B, {Pb} {Pbq} {Ib} are filled in as in app/course.js. Item ids are
// "<unit key>:<id>" and hold the learner's progress: never change one.
window.MORE = (() => {
  const rows = text => text.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(c => c.trim()));
  const whole = t => t.replace(/\//g, '');
  const wholeRom = r => r.replace(/\s*\/\s*/g, m => (/\s/.test(m) ? ' ' : ''));
  const bare = t => t.replace(/\s*\{Pq?\}/g, '').trim();
  function item(key, [id, en, th, rom, note]) {
    const it = { id: `${key}:${id}`, en, th: whole(th), rom: wholeRom(rom) };
    const ths = th.split('/'), roms = rom.split('/');
    if (ths.length > 1) {
      it.parts = [];
      for (let k = ths.length - 1; k > 0; k--) it.parts.push({ th: bare(ths.slice(k).join('')), rom: bare(wholeRom(roms.slice(k).join('/'))) });
    }
    if (note) it.note = note.split(/(\[[^\]]+\])/).map(s => s.trim()).filter(Boolean).map(s => (s[0] === '[' ? { th: s.slice(1, -1) } : { en: s }));
    return it;
  }
  const sentences = (key, text) => { window.SENTENCES.push({ unit: key, items: rows(text) }); };
  function unit(after, key, level, title, words, talk, sents) {
    const units = window.COURSE.units;
    units.splice(units.findIndex(u => u.key === after) + 1, 0, { key, level, title: `Unit ${title}`, items: rows(words).map(r => item(key, r)) });
    const [[scene, you], ...lines] = rows(talk);
    window.DIALOGUES[key] = { scene, you, lines: lines.map(([who, th, rom, en]) => ({ who, th, rom, en })) };
    sentences(key, sents);
  }
  return { unit, sentences };
})();
