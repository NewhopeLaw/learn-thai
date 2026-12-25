// Checks the whole Thai course: unique ids, every unit with a Talk lesson and new sentences, Thai lines cut
// into the same pieces as their romanization (the app builds lines up piece by piece), placeholders that
// match, the same romanization for the same word everywhere, and texts whose questions are complete.
// Run:  node tools/check_course.js
global.window = {};
require('./thai-files.js').load();
const { COURSE, DIALOGUES, SENTENCES, TEXTS } = window;
let bad = 0;
const fail = (...m) => { bad++; console.log(...m); };
const marks = s => (s.match(/\{\w+\}/g) || []).join(' ');
// The space after a doubled word (ช้าๆ หน่อย) may be a pause or only spelling: either count is right.
const pieces = (t, cut) => t.split(cut).filter(p => p && !/^\{\w+\}$/.test(p)).length;
const romPieces = r => r.split(/(?<=[,.…!?])\s+/).filter(Boolean).length;
const THAI = /[฀-๿]/, ROM = /^[a-zɛɔɑàáâǎèéêěìíîǐòóôǒùúûǔ̀́̂̌ ,.\-–'"?!…{}IPbq/]+$/i;
const line = (where, th, rom, en, cut) => {
  if (!th || !rom || !en) return fail('missing text:', where, th, rom, en);
  if (!THAI.test(th) && !/\{/.test(th)) fail('no Thai:', where, th);
  if (!ROM.test(rom)) fail('odd romanization:', where, rom);
  if (marks(th) !== marks(rom)) fail('placeholders differ:', where, th, '|', rom);
  if (cut && /,/.test(rom) && ![/\s+/, /(?<!ๆ)\s+/].some(c => pieces(th, c) === romPieces(rom))) fail('pieces differ:', where, th, '|', rom);
};
const ids = new Set(), keys = new Set();
for (const u of COURSE.units) {
  if (keys.has(u.key)) fail('duplicate unit', u.key);
  keys.add(u.key);
  for (const it of u.items) {
    if (ids.has(it.id)) fail('duplicate id', it.id);
    ids.add(it.id);
    if (!u.song) line(it.id, it.th, it.rom, it.en);
  }
  if (u.song) continue;
  if (!DIALOGUES[u.key]) fail('no Talk lesson:', u.key);
  if (!SENTENCES.some(s => s.unit === u.key)) fail('no new sentences:', u.key);
}
const phrases = new Set(COURSE.units.flatMap(u => u.items.map(i => i.th)));
for (const [k, d] of Object.entries(DIALOGUES)) {
  if (!keys.has(k)) fail('Talk lesson for no unit:', k);
  for (const l of d.lines) { line('talk ' + k, l.th, l.rom, l.en, true); if (!/^[AB]$/.test(l.who)) fail('who?', k, l.th); }
  for (const l of d.lines) if (l.who === 'A' ? /\{\w+b\w*\}/.test(l.th) : /\{(P|Pq|I)\}/.test(l.th)) fail('wrong speaker form:', k, l.who, l.th);
}
for (const s of SENTENCES) {
  if (!keys.has(s.unit)) fail('sentences for no unit:', s.unit);
  if (s.items.length < 4) fail('fewer than 4 sentences:', s.unit);
  if (new Set(s.items.map(i => i[2])).size !== s.items.length) fail('two sentences with one meaning:', s.unit);
  for (const [th, rom, en] of s.items) { line('sentence ' + s.unit, th, rom, en); if (phrases.has(th)) fail('already taught:', s.unit, th); }
}
for (const t of TEXTS) {
  for (const [th, rom, en] of t.lines) line('text ' + t.key, th, rom, en);
  for (const q of t.questions) if (q.length < 4 || new Set(q).size !== q.length) fail('question:', t.key, q[0]);
}
console.log(`${COURSE.units.filter(u => !u.song).length} units, ${COURSE.units.filter(u => !u.song).reduce((a, u) => a + u.items.length, 0)} phrases, ` +
  `${Object.keys(DIALOGUES).length} Talk lessons, ${SENTENCES.reduce((a, s) => a + s.items.length, 0)} new sentences, ${TEXTS.length} texts` + (bad ? ` · ${bad} problems` : ' · all good'));
process.exit(bad ? 1 : 0);
