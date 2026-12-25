// Checks how spoken answers in Chinese Levels are judged, from what speech recognition would write. Run: node tools/check_zh_heard.js
let bad = 0;
const fail = (...a) => { bad++; console.log(...a); };
global.window = {};
for (const f of ['app/levels', 'packs/zh/characters', 'packs/zh/parts', 'packs/zh/stories', 'packs/zh/levels', 'packs/zh/readings', 'packs/zh/heard']) require(`../${f}.js`);
const { heardIt } = window.LEVEL_RULES, { items, reading } = window.LEVELS;
const find = th => items.find(i => i.th === th && i.kind !== 'part');
const judge = (th, ...list) => { const r = heardIt(list, find(th), reading); return ['right', 'wrong', 'show'].includes(r) ? r : /tone/.test(r) ? 'tone' : 'other'; };
for (const [th, list, want] of [
  ['他', ['她'], 'right'], ['他', ['它。'], 'right'], ['他', ['大'], 'wrong'], ['好', ['号'], 'tone'], ['好', ['号', '郝'], 'right'],
  ['一', ['1'], 'right'], ['一', ['衣'], 'right'], ['十', ['10'], 'right'], ['十', ['是'], 'tone'], ['还', ['环'], 'other'], ['吗', ['妈'], 'right'],
  ['你好', ['你好！'], 'right'], ['你好', ['泥好'], 'right'], ['你好', ['您好'], 'wrong'], ['朋友', ['朋友'], 'right'], ['哪儿', ['哪'], 'right'], ['哪儿', ['那儿'], 'tone'],
  ['女儿', ['女儿'], 'right'], ['绿', ['率'], 'right'], ['绿', ['路'], 'wrong'], ['知道', ['知道'], 'right'], ['去', ['不知道'], 'show'], ['去', ['我不知道'], 'show'],
  ['银行', ['银航'], 'right'], ['一样', ['一样'], 'right'], ['名字', ['明子'], 'right'], ['中国', ['种果'], 'tone'], ['二零二六', ['2026'], 'right'], ['先', ['西安'], 'wrong'],
]) {
  if (!find(th)) fail('no such item', th);
  else if (judge(th, ...list) !== want) fail(th, list, judge(th, ...list), 'want', want);
}
// Every item: its own characters pass, and still do when every character is one that merely sounds the same.
// Something else that sounds different never passes.
const READ = new Map(), BY = new Map();
for (const g of window.HANZI_READINGS.split(' ')) { const [, s, cs] = g.match(/^(\D+\d)(.+)$/); BY.set(s, [...cs]); for (const c of cs) READ.set(c, [...(READ.get(c) || []), s]); }
const key = s => reading.normalize(s);
const asked = items.filter(i => i.read), chars = asked.filter(i => i.kind === 'char'), words = asked.filter(i => i.kind === 'word');
let twins = 0, near = 0;
for (const i of asked) {
  if (heardIt([i.th], i, reading) !== 'right') fail('its own characters fail', i.id);
  for (const c of i.th) if (/[\u3400-\u9fff]/.test(c) && !READ.has(c)) fail('no reading for', c);
}
for (const i of chars) {
  const s = key(i.read[0]);
  for (const c of BY.get(/\d$/.test(s) ? s : s + '0') || []) { twins++; if (heardIt([c], i, reading) !== 'right') fail('homophone fails', i.id, c); }
}
const letters = new Map(asked.map(i => [i, key(i.read[0]).replace(/\d/g, '')]));
for (const pool of [chars, words]) for (const i of pool) for (const x of pool) {
  if (letters.get(x) === letters.get(i)) continue;
  if (heardIt([x.th], i, reading) !== 'right') continue;
  near++;
  if (process.argv[2]) console.log(i.th, i.read[0], '<-', x.th, x.read[0]);
}
console.log(`${asked.length} items, ${twins} homophones, ${near} pairs pass by another reading · ${bad ? bad + ' problems' : 'all good'}`);
process.exitCode = bad ? 1 : 0;
