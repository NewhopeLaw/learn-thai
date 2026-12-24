// Builds packs/ja/strokes.json, the stroke shapes for every character of the Japanese Script tab, and
// checks packs/ja/parts.js against them.
//
//   npm pack @k1low/hanzi-writer-data-jp @k1low/kakitori-data     (then unpack both)
//   node tools/build_ja_strokes.js <hanzi-writer-data-jp folder> <kakitori-data folder>
//   node tools/build_ja_strokes.js            only checks what is already built
//
// strokes.json: { "あ": { strokes: [svg path, …], medians: [[[x, y], …], …] }, … }, one entry per stroke in
// writing order, in the Make Me a Hanzi box (1024 wide, y upwards, baseline at 900). The source splits some
// strokes in two to animate them (あ has 4 pieces for 3 strokes); kakitori-data says which belong together.
// Licences: packs/ja/licenses/STROKES.txt
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), ja = f => path.join(root, 'packs/ja', f);
global.window = {};
for (const f of ['course', 'kana', 'kanji', 'parts']) (0, eval)(fs.readFileSync(ja(f + '.js'), 'utf8'));
const items = window.LETTERS.groups.flatMap(g => g.items);
const chars = [...new Set(items.flatMap(i => [...i.th]))];
const [shapes, groups] = process.argv.slice(2);

if (shapes) {
  const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
  const out = { about: 'Changed from @k1low/hanzi-writer-data-jp by tools/build_ja_strokes.js. Sources and licences: packs/ja/licenses/STROKES.txt' };
  for (const c of chars) {
    const d = read(path.join(shapes, c + '.json'));
    if (!d) throw new Error('No shapes for ' + c);
    const join = read(path.join(groups, 'data', c + '.json'))?.strokeGroups || d.strokes.map((_, i) => [i]);
    out[c] = {
      strokes: join.map(g => g.map(i => d.strokes[i]).join('')),
      medians: join.map(g => g.flatMap(i => d.medians[i]).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])),
    };
  }
  fs.writeFileSync(ja('strokes.json'), '{\n' + Object.entries(out).map(([c, d]) => JSON.stringify(c) + ':' + JSON.stringify(d)).join(',\n') + '\n}\n');
}

const data = JSON.parse(fs.readFileSync(ja('strokes.json'), 'utf8'));
const errors = [];
for (const c of chars) if (!data[c]) errors.push(`${c}: no strokes`);
for (const [c, parts] of Object.entries(window.KANJI_PARTS)) {
  if (!data[c]) { errors.push(`${c}: has parts but is not taught`); continue; }
  const used = parts.flatMap(p => p.strokes).sort((a, b) => a - b).join(), all = data[c].strokes.map((_, i) => i).join();
  if (used !== all) errors.push(`${c}: parts use strokes ${used}, it has ${data[c].strokes.length}`);
}
errors.forEach(e => console.error(e));
const kanji = items.filter(i => i.kind === 'kanji');
console.log(`${chars.length} characters, ${kanji.length} kanji, ${kanji.filter(k => window.KANJI_PARTS[k.th]).length} in parts, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
