// Letters › Sounds › Look-alikes: write two letters that are easy to mix up, one after the other, first
// over a guide and then from memory. Uses the writing pad (app/trace.js) and the pen lines in
// app/thai-strokes.js; app/thai-practice.js starts it.
//
// The pad forgives a shaky hand, so it would take a ด for a ต. LOOKALIKES.isTwin settles that: it lays
// the drawing over both letters and sees which it fits. Checked by tools/check_thai_strokes.js.
(() => {
  // The two letters, and what tells them apart.
  const PAIRS = [
    ['ด', 'ต', 'ต has a notch in its top. ด is smooth.'],
    ['ถ', 'ภ', 'Look at the loop at the foot: inside the letter for ถ, outside for ภ.'],
    ['ด', 'ค', 'The line leaves the loop from below for ด, and from the side for ค.'],
    ['บ', 'ป', 'ป has a tall right side.'],
    ['ผ', 'พ', 'ผ has its loop inside and a low middle. พ has its loop outside and a middle that reaches the top.'],
    ['ผ', 'ฝ', 'ฝ has a tall right side.'],
    ['พ', 'ฟ', 'ฟ has a tall right side.'],
    ['น', 'ม', 'The second loop is on the right for น, and on the left for ม.'],
    ['ข', 'ช', 'ช ends in a small tail to the right. ข ends straight.'],
    ['ช', 'ซ', 'ซ has a notch in its head. ช is smooth.'],
    ['ค', 'ศ', 'ศ is ค with a tail through the top.'],
    ['ล', 'ส', 'ส is ล with a tail through the top.'],
    ['ก', 'ถ', 'ก has no loop.'],
  ].map(([a, b, note]) => ({ key: a + b, letters: [a, b], note }));

  const BOX = { w: 260, h: 260, top: 0, up: false }, WIDTH = 24, N = 64, SLACK = 6;
  const strokes = () => window.THAI_STROKES;
  const mean = (pts, k) => pts.reduce((s, p) => s + p[k], 0) / pts.length;
  // Moves and stretches line a to lie over line b as well as it can.
  function layOver(a, b) {
    const fit = [0, 1].map(k => {
      const ma = mean(a, k), mb = mean(b, k);
      let n = 0, d = 0;
      a.forEach((p, i) => { n += (p[k] - ma) * (b[i][k] - mb); d += (p[k] - ma) ** 2; });
      return { ma, mb, s: d ? Math.max(0.7, Math.min(1.4, n / d)) : 1 };
    });
    return a.map(p => fit.map((f, k) => (p[k] - f.ma) * f.s + f.mb));
  }
  // How far a drawn line is from a letter's, both walked from start to end.
  function gap(drawn, line) {
    const { resample } = window.TRACE, b = resample(line, N), a = layOver(resample(drawn, N), b);
    let prev = new Array(N).fill(Infinity);
    for (let i = 0; i < N; i++) {
      const cur = new Array(N).fill(Infinity);
      for (let j = Math.max(0, i - SLACK); j <= Math.min(N - 1, i + SLACK); j++) {
        const d = Math.hypot(a[i][0] - b[j][0], a[i][1] - b[j][1]);
        cur[j] = !i && !j ? d : d + Math.min(prev[j], j ? cur[j - 1] : Infinity, j ? prev[j - 1] : Infinity);
      }
      prev = cur;
    }
    return prev[N - 1] / N;
  }
  const line = ch => strokes()[ch][0].map(p => p.map(v => (v * 1024) / BOX.w)); // in the pad's own units
  // Did they write the other letter? `points` is the first stroke, as the pad saw it.
  const isTwin = (points, want, twin) => gap(points, line(twin)) < gap(points, line(want)) * 0.9;

  function mount(el, ch, twin, opt) {
    return window.TRACE.mount(el, {
      medians: strokes()[ch], box: BOX, width: WIDTH, grid: false, ...opt,
      accept: (points, i) => { if (i || !isTwin(points, ch, twin)) return true; opt.onTwin?.(); return false; },
    });
  }
  window.LOOKALIKES = { PAIRS, mount, isTwin, line };
})();
