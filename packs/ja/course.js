// Japanese: the spoken course. Units are written in units-a1.js and units-a2.js with JA.unit(); this file
// turns them into the shapes the app reads, the same as Thai's:
//   window.COURSE.units    – Words (app/course.js)
//   window.DIALOGUES       – Talk, one conversation per unit (app/dialogues.js)
//   window.SENTENCES       – Listen › New sentences, one set per unit (app/drills.js)
//
// JA.unit(key, level, title, words, talk, sentences)
//   words      one phrase per line:   meaning | Japanese | romaji [| parts [| note]]
//              parts (optional): pieces taught end-first before a long phrase,  日本語=nihongo ; 話せます=hanasemasu
//              note (optional): what the narrator adds after teaching it
//   talk       { scene, you, lines }, lines one per line:   A: Japanese | romaji | meaning
//              A is the learner, B the other person.
//   sentences  one per line:   Japanese | romaji | meaning   (unheard sentences made of this unit's words)
//
// Japanese is written with natural punctuation. Talk repeats a long line from its end backwards, split at
// spaces, so a space is put after every 、 and 。 inside a line; the romaji has a comma or full stop at the
// same places, so each piece finds its own romaji. Polite です/ます forms throughout.
(() => {
  const C = window.COURSE = window.COURSE || { units: [] };
  const D = window.DIALOGUES = window.DIALOGUES || {};
  const S = window.SENTENCES = window.SENTENCES || [];
  const space = t => t.trim().replace(/([、。！？])(?=\S)/g, '$1 ');
  const rows = text => text.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(x => x.trim()));
  const seen = new Set();
  window.JA = {
    unit(key, level, title, words, talk, sentences) {
      const n = C.units.length + 1;
      const items = rows(words).map(([en, th, rom, parts, note]) => {
        th = space(th);
        let id = 'ja:' + th;
        while (seen.has(id)) id += '+';
        seen.add(id);
        const it = { id, en, th, rom };
        if (parts) it.parts = parts.split(';').map(p => { const [pth, prom] = p.split('='); return { th: space(pth), rom: prom.trim() }; });
        if (note) it.note = [{ en: note }];
        return it;
      });
      C.units.push({ key, level, title: `Unit ${n} · ${title}`, items });
      if (talk) {
        D[key] = { scene: talk.scene, you: talk.you, lines: rows(talk.lines).map(([a, rom, en]) => {
          const [who, th] = [a.slice(0, 1), a.slice(2)];
          return { who, th: space(th), rom, en };
        }) };
      }
      if (sentences) S.push({ unit: key, items: rows(sentences).map(([th, rom, en]) => [space(th), rom, en]) });
    },
  };
})();
