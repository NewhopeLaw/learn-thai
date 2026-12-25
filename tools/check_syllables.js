// Checks app/syllables.js, which feeds Letters › Build: every word it accepts must rebuild its own
// spelling from its pieces, and known words must come apart the right way. Run: node tools/check_syllables.js
global.window = {};
for (const f of ['course', 'letters', 'etymology', 'lexicon', 'audio-manifest', 'tones', 'syllables']) require(`../app/${f}.js`);
const { TONES: T, SYLLABLES: S, COURSE, ETYMOLOGY, LETTERS } = window;
const words = new Map(), add = (th, rom) => { if (th && rom && !/[{\s]/.test(th) && !words.has(th)) words.set(th, rom); };
for (const u of COURSE.units) for (const it of u.items) { add(it.th, it.rom); for (const p of it.parts || []) add(p.th, p.rom); }
for (const e of Object.values(ETYMOLOGY)) for (const [th, rom] of e.parts || []) add(th, rom);
for (const g of LETTERS.groups) for (const it of g.items) if (it.example) add(it.example.th, it.example.rom);
for (const set of T.CONTRASTS) for (const [th, rom] of set.words) add(th, rom);
const levels = {}, bad = [];
for (const [th, rom] of words) {
  const p = S.split(th, rom);
  if (!p) continue;
  levels[p.level] = (levels[p.level] || 0) + 1;
  if (S.join(p) !== th) bad.push(`${th}: rebuilt as ${S.join(p)}`);
  if (T.analyze(S.join(p)).tone !== T.toneOfRom(rom)) bad.push(`${th}: tone`);
}
// first consonant(s), vowel pattern, ending, mark
const KNOWN = { 'ข้าว|khâao': 'ข Cา ว ้', 'เดี๋ยว|dǐao': 'ด เCีย ว ๋', 'สวย|sǔai': 'ส CวF ย ', 'หมา|mǎa': 'หม Cา  ', 'ใกล้|klâi': 'กล ใC  ้',
  'หก|hòk': 'ห CF ก ', 'เกาะ|kɔ̀': 'ก เCาะ  ', 'เงิน|ngoen': 'ง เCิF น ', 'อยาก|yàak': 'อย CาF ก ' };
for (const [k, want] of Object.entries(KNOWN)) {
  const [th, rom] = k.split('|'), p = S.split(th, rom);
  const got = p && [p.first, p.vowel, p.final, p.mark].join(' ');
  if (got !== want && got !== want.replace('Cา ว', 'CาF ว').replace('Cีย ว', 'CียF ว')) bad.push(`${th}: got ${got}, want ${want}`);
}
// Written one way and said another: these must be left out.
for (const [th, rom] of [['น้ำ', 'náam'], ['ไม้', 'máai'], ['เก้า', 'kâao'], ['ทรง', 'song']]) if (S.split(th, rom)) bad.push(`${th} should be left out`);
console.log('Words by level:', levels);
if (bad.length) { console.log('Wrong:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log('All good');
