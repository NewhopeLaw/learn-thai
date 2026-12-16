// Checks the Chinese pack (packs/zh): unique ids, pinyin present, every unit has a Talk lesson, and every
// Talk line, drill sentence and phrase splits into the same number of pieces in Chinese and in pinyin
// (the app builds lines up from the end piece by piece).  Run:  node tools/check_zh.js
const fs = require('fs'), path = require('path');
global.window = {};
const dir = path.join(__dirname, '..', 'packs', 'zh');
for (const f of ['course.js', 'dialogues.js', 'drills.js', 'tones.js', 'characters.js'])
  if (fs.existsSync(path.join(dir, f))) require(path.join(dir, f));
let bad = 0;
const fail = (...m) => { bad++; console.log(...m); };
const zhPieces = t => t.split(/\s+|(?<=[，。？！；：])/).filter(Boolean).length;
const romPieces = r => r.split(/(?<=[,.…!?])\s+/).filter(Boolean).length;
const HAN = /[㐀-鿿]/;
const ids = new Set(), units = window.COURSE.units;
for (const u of units) for (const it of u.items) {
  if (ids.has(it.id)) fail('duplicate id', it.id);
  ids.add(it.id);
  if (!it.rom || !it.en || !HAN.test(it.th)) fail('missing text', it.id);
  for (const p of it.parts || []) if (!it.th.includes(p.th)) fail('part not in phrase', it.id, p.th);
}
for (const u of units) if (!window.DIALOGUES?.[u.key]) fail('no Talk lesson for', u.key);
for (const [k, d] of Object.entries(window.DIALOGUES || {})) {
  if (!units.some(u => u.key === k)) fail('Talk lesson for no unit', k);
  for (const l of d.lines) if (zhPieces(l.th) !== romPieces(l.rom)) fail('pieces differ', k, l.th, '|', l.rom);
}
for (const s of window.SENTENCES || []) {
  if (!units.some(u => u.key === s.unit)) fail('sentences for no unit', s.unit);
  if (s.items.length < 4) fail('fewer than 4 sentences', s.unit);
  for (const [th, rom] of s.items) if (zhPieces(th) !== romPieces(rom)) fail('pieces differ', s.unit, th, '|', rom);
}
if (window.TONES?.check) {
  for (const set of [...window.TONES.CONTRASTS, ...window.TONES.SOUNDS]) for (const [th, rom] of set.words)
    if (!window.TONES.check(th, rom)) fail('no tone for', th, rom);
}
for (const g of window.LETTERS?.groups || []) for (const c of g.items) if (!c.example || !c.example.th.includes(c.th)) fail('example without its character', c.th);
const n = units.reduce((a, u) => a + u.items.length, 0);
console.log(`${units.length} units, ${n} phrases, ${Object.keys(window.DIALOGUES || {}).length} Talk lessons, ` +
  `${(window.SENTENCES || []).length} sentence sets, ${(window.LETTERS?.groups || []).reduce((a, g) => a + g.items.length, 0)} characters` +
  (bad ? ` · ${bad} problems` : ' · all good'));
process.exit(bad ? 1 : 0);
