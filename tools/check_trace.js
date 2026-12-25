// Checks app/trace.js against a pack's strokes: every stroke, drawn a bit crooked, is accepted; drawn
// backwards, or with a later stroke drawn in its place, it is refused.
//   node tools/check_trace.js [packs/zh/strokes.js]
const path = require('path');
global.window = {};
require('../app/trace.js');
window.STROKES = {}; // the later files of a pack add to it
require(path.resolve(process.argv[2] || path.join(__dirname, '../packs/zh/strokes.js')));
const { judge } = window.TRACE;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
// Someone's hand: moved, scaled, tilted, wobbling.
function hand(m, move) {
  const dx = rnd() * move, dy = rnd() * move, sx = 1 + rnd() * 0.15, sy = 1 + rnd() * 0.15, a = rnd() * 0.12;
  const pts = window.TRACE.resample(m, 40), cx = pts[20][0], cy = pts[20][1];
  return pts.map(([x, y]) => {
    const u = (x - cx) * sx, v = (y - cy) * sy;
    return [cx + dx + u * Math.cos(a) - v * Math.sin(a) + rnd() * 8, cy + dy + u * Math.sin(a) + v * Math.cos(a) + rnd() * 8];
  });
}
const n = { good: 0, goodMiss: 0, back: 0, backTaken: 0, other: 0, otherTaken: 0 };
const taken = [];
for (const [ch, d] of Object.entries(window.STROKES)) {
  const ms = d.medians.map(m => m.map(([x, y]) => [x, 900 - y]));
  ms.forEach((m, i) => {
    const todo = ms.map((_, k) => k).slice(i);
    for (const loose of [false, true]) {
      for (let t = 0; t < 5; t++) { n.good++; if (!judge(hand(m, loose ? 90 : 45), ms, todo, loose)) n.goodMiss++; }
      n.back++; if (judge(hand([...m].reverse(), 30), ms, todo, loose)) { n.backTaken++; taken.push(`${ch}${i + 1} backwards`); }
      if (i + 1 < ms.length) { n.other++; if (judge(hand(ms[i + 1], 30), ms, todo, loose)) { n.otherTaken++; } }
    }
  });
}
const pct = (a, b) => `${a} of ${b} (${((a / b) * 100).toFixed(1)}%)`;
console.log(`good strokes refused: ${pct(n.goodMiss, n.good)}`);
console.log(`backwards strokes accepted: ${pct(n.backTaken, n.back)}`, taken.slice(0, 12).join(', '));
console.log(`next stroke accepted in place of this one: ${pct(n.otherTaken, n.other)}`);
process.exit(n.goodMiss / n.good > 0.02 || n.backTaken / n.back > 0.01 || n.otherTaken / n.other > 0.03 ? 1 : 0);
