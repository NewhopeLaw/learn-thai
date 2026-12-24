// Checks the look-alike letters: a letter drawn a bit crooked is accepted, drawn backwards it is refused,
// and its look-alike drawn in its place is noticed. Run: node tools/check_thai_strokes.js
global.window = {};
for (const f of ['trace', 'thai-strokes', 'thai-lookalikes']) require(`../app/${f}.js`);
const { TRACE, THAI_STROKES, LOOKALIKES } = window;
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
// Someone's hand: moved, scaled, tilted, with a slow wobble.
function hand(m, move, wobble) {
  const dx = rnd() * move, dy = rnd() * move, sx = 1 + rnd() * 0.15, sy = 1 + rnd() * 0.15, a = rnd() * 0.08;
  const waves = [1, 2, 3, 4].map(k => [k, rnd() * wobble, rnd() * wobble, rnd() * 3, rnd() * 3]);
  return TRACE.resample(m, 90).map(([x, y], i) => {
    const u = (x - 512) * sx, v = (y - 512) * sy, t = (i / 90) * 2 * Math.PI;
    const wx = waves.reduce((s, [k, p, , q]) => s + p * Math.sin(k * t + q), 0), wy = waves.reduce((s, [k, , p, , q]) => s + p * Math.sin(k * t + q), 0);
    return [512 + dx + u * Math.cos(a) - v * Math.sin(a) + wx + rnd() * 4, 512 + dy + u * Math.sin(a) + v * Math.cos(a) + wy + rnd() * 4];
  });
}
const n = { drawn: 0, refused: 0, twins: 0, missed: 0 }, bad = [];
const all = ch => THAI_STROKES[ch].map(l => l.map(p => p.map(v => (v * 1024) / 260)));
for (const { letters, note } of LOOKALIKES.PAIRS) for (const [ch, twin] of [letters, [...letters].reverse()]) {
  const ms = all(ch), todo = ms.map((_, i) => i);
  if (!note.includes(ch) && !note.includes(twin)) bad.push(`${ch}${twin}: note`);
  for (const loose of [false, true]) {
    for (let k = 0; k < 60; k++) {
      const d = hand(ms[0], loose ? 80 : 45, 12);
      n.drawn++;
      if (!TRACE.judge(d, ms, todo, loose) || LOOKALIKES.isTwin(d, ch, twin)) n.refused++;
      if (all(twin).length !== ms.length) continue; // told apart by the tail, which is its own stroke
      n.twins++;
      const t = hand(all(twin)[0], 60, 12);
      if (TRACE.judge(t, ms, todo, loose) && !LOOKALIKES.isTwin(t, ch, twin)) n.missed++;
    }
    if (TRACE.judge([...ms[0]].reverse(), ms, todo, loose)) bad.push(`${ch} is accepted backwards`);
  }
}
console.log(`good letters refused: ${n.refused} of ${n.drawn}`);
console.log(`look-alike accepted in its place: ${n.missed} of ${n.twins}`);
if (bad.length) console.log(bad.join('\n'));
process.exit(bad.length || n.refused / n.drawn > 0.02 || n.missed / n.twins > 0.03 ? 1 : 0);
