// Checks the Japanese kanji levels (packs/ja/levels.js): every kanji and part has its stories, words and
// strokes, nothing is needed before it is taught, answers can be typed, and the course can be finished.
// Run:  node tools/check_ja_levels.js      (tools/check_levels.js checks the rules themselves)
const path = require('path'), root = path.join(__dirname, '..');
global.window = {};
for (const f of ['app/levels.js', 'packs/ja/course.js', 'packs/ja/kana.js', 'packs/ja/kanji.js', 'packs/ja/parts.js', 'packs/ja/levels.js', 'packs/ja/strokes.js', 'packs/ja/strokes-11-20.js', 'packs/ja/strokes-21-30.js', 'packs/ja/strokes-31-40.js', 'packs/ja/strokes-41-50.js', 'packs/ja/strokes-51-60.js', 'packs/ja/strokes-61-70.js', 'packs/ja/strokes-71-80.js']) require(path.join(root, f));
const { GAPS, KNOWN, nextStage, openLevel, lessonsOf, meansIt, readsIt } = window.LEVEL_RULES, { items, reading } = window.LEVELS;
let bad = 0;
const no = (...what) => { bad++; console.log(...what); };

// ---------- romaji ----------
for (const [typed, want] of Object.entries({ gakkou: 'がっこう', 'gakkō': 'がっこう', onna: 'おんな', "ten'in": 'てんいん', hon: 'ほん', honn: 'ほん', zasshi: 'ざっし', matcha: 'まっちゃ', shinyuu: 'しにゅう',
  "kin'youbi": 'きんようび', kyuu: 'きゅう', ギュウ: 'ぎゅう', 'ko-hi-mame': 'こーひーまめ', juu: 'じゅう', jyuu: 'じゅう', tsuki: 'つき', tuki: 'つき', sannen: 'さんねん', みず: 'みず', shinbun: 'しんぶん' }))
  if (reading.normalize(typed) !== want) no(typed, 'became', reading.normalize(typed), 'not', want);

// ---------- data ----------
const ids = new Map();
for (const i of items) { if (ids.has(i.id)) no('twice', i.id); ids.set(i.id, i); }
const inWord = new Set(items.filter(i => i.kind === 'word').flatMap(i => i.needs));
for (const i of items) {
  if (!i.en.length || i.en.some(e => !meansIt(e, i.en))) no('a meaning that cannot be typed', i.id, i.en);
  for (const n of i.needs) if (!ids.has(n) || ids.get(n).level > i.level) no(i.id, 'needs', n, 'which is not taught by then');
  for (const r of i.read || []) if (!/^[ぁ-ゖー]+$/.test(r) || readsIt(r, i, reading) !== 'right') no(i.id, 'reading', r);
  if (i.kind !== 'word' && !i.story) no('no story', i.id);
  if (i.kind === 'char' && !(i.readStory && inWord.has(i.id) && window.STROKES[i.th])) no('no sound story, word or strokes', i.id);
}

// ---------- someone who never misses gets to the end ----------
const stage = new Map(), due = new Map(), stageOf = i => stage.get(i) || 0;
let hours = 0;
for (; hours < 24 * 2000 && items.some(i => stageOf(i) < KNOWN); hours += 4) {
  for (const i of lessonsOf(items, stageOf)) { stage.set(i, 1); due.set(i, hours + GAPS[1] / 3600000); }
  for (const i of items) if (stage.get(i) && stage.get(i) < 9 && due.get(i) <= hours) { stage.set(i, nextStage(stage.get(i), 0)); due.set(i, hours + (GAPS[stage.get(i)] || 1e9) / 3600000); }
}
const stuck = items.filter(i => stageOf(i) < KNOWN);
if (stuck.length) no('the course cannot be finished:', stuck.slice(0, 10).map(i => i.id));
const count = k => items.filter(i => i.kind === k).length;
console.log(`${count('part')} parts, ${count('char')} kanji, ${count('word')} words in ${Math.max(...items.map(i => i.level))} levels; at best all known in ${Math.round(hours / 24)} days` + (bad ? ` · ${bad} problems` : ' · all good'));
process.exit(bad ? 1 : 0);
