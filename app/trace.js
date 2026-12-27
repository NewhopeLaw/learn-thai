// Tracing: a square to write in, which checks each stroke as it is drawn. It knows nothing about any
// language, lesson or schedule; it is given strokes and says how the writing went.
//
//   const pad = TRACE.mount(el, options)      puts a pad in el (which sets its width)
//     medians   – one per stroke, in writing order: the line the brush follows, [[x, y], …]
//     strokes   – optional, one per stroke: its outline as an SVG path. Without it the median is drawn thick.
//     box       – the coordinates: { w, h, top, up }. `up`: y grows upwards and `top` is the y of the top
//                 edge; otherwise y grows downwards from `top`. Default: Make Me a Hanzi / Hanzi Writer data.
//     width     – how thick a stroke without an outline is drawn
//     only      – the strokes to write, as indexes (one part of a character); all of them when left out
//     done      – strokes already there, drawn as finished ink
//     guide     – 'full' (the shape to trace), 'faint' (barely visible) or 'none' (from memory)
//     hintAfter – misses on one stroke before it is shown
//     grid      – false for no centre lines
//     accept(points, index)                a last say on a stroke found right, given what was drawn (in a
//                                          1024-wide box, y down): false makes it a miss (look-alike letters)
//     onStroke({ index, left })            a stroke was right
//     onMiss({ index, misses })            a stroke was wrong (misses: on this stroke)
//     onDone({ misses, hints, strokes })   all written. hints: how many strokes had to be shown
//   pad.demo()     plays the strokes in order, then clears them (a promise). Drawing stops it.
//   pad.hint()     shows the next stroke; it counts in `hints`
//   pad.destroy()  removes the pad
//
// Styles: .trace in app/style.css. Checked by tools/check_trace.js.
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const HANZI = { w: 1024, h: 1024, top: 900, up: true };
  const N = 32; // points a line is compared at

  // ---------- geometry (all in a 1024-wide box, y down) ----------
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const lengthOf = pts => pts.reduce((n, p, i) => (i ? n + dist(p, pts[i - 1]) : 0), 0);
  // The same line as n points, evenly spaced along it.
  function resample(pts, n = N) {
    const total = lengthOf(pts);
    if (!total) return Array.from({ length: n }, () => pts[0]);
    const out = [pts[0]];
    let i = 1, from = pts[0], gone = 0;
    for (let k = 1; k < n - 1; k++) {
      const want = (total * k) / (n - 1);
      while (i < pts.length - 1 && gone + dist(from, pts[i]) < want) { gone += dist(from, pts[i]); from = pts[i++]; }
      const d = dist(from, pts[i]) || 1, t = Math.min(1, (want - gone) / d);
      from = [from[0] + (pts[i][0] - from[0]) * t, from[1] + (pts[i][1] - from[1]) * t];
      gone = want;
      out.push(from);
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  // Without the shake of a hand, which makes a line longer than it is.
  const steady = pts => { const out = [pts[0]]; for (const p of pts) if (dist(p, out[out.length - 1]) > 28) out.push(p); if (out.length < 2) out.push(pts[pts.length - 1]); return out; };
  const centre = pts => [0, 1].map(k => pts.reduce((n, p) => n + p[k], 0) / pts.length);
  function extent(pts) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  }
  // Mean distance between two lines walked in order from start to end. A little slack along the way
  // (one may linger where the other doesn't), but never enough to match a line drawn backwards.
  function walk(a, b, slack = 4) {
    let prev = new Array(N).fill(Infinity), steps = new Array(N).fill(0);
    for (let i = 0; i < N; i++) {
      const cur = new Array(N).fill(Infinity), st = new Array(N).fill(0);
      for (let j = Math.max(0, i - slack); j <= Math.min(N - 1, i + slack); j++) {
        const d = dist(a[i], b[j]);
        if (!i && !j) { cur[j] = d; st[j] = 1; continue; }
        const from = [[prev[j], steps[j]], [j ? cur[j - 1] : Infinity, j ? st[j - 1] : 0], [j ? prev[j - 1] : Infinity, j ? steps[j - 1] : 0]];
        const best = from.reduce((x, y) => (y[0] < x[0] ? y : x));
        cur[j] = best[0] + d; st[j] = best[1] + 1;
      }
      prev = cur; steps = st;
    }
    return prev[N - 1] / steps[N - 1];
  }
  // How a drawn line compares with a stroke: { ok, off } (off: how far away it is, for telling strokes apart).
  function compare(drawn, median, loose) {
    const long = lengthOf(median), size = extent(median), got = lengthOf(steady(drawn));
    const a = resample(drawn), b = resample(median);
    const off = walk(a, b);
    const place = loose ? 190 : 130; // from memory there is nothing to line it up with
    if (long < 260 && got < 60) return { ok: dist(centre(a), centre(b)) < place, off }; // a dot, tapped
    if (off > place) return { ok: false, off };
    if (got < long * 0.45 - 20 || got > long * 1.8 + 110) return { ok: false, off };
    // The shape by itself, wherever it was put.
    const ca = centre(a), cb = centre(b), move = (p, c) => [p[0] - c[0], p[1] - c[1]];
    const shape = walk(a.map(p => move(p, ca)), b.map(p => move(p, cb)));
    if (shape > Math.max(50, size * 0.2)) return { ok: false, off };
    // From start to end it must head the same way (a loop, which ends where it began, has no such heading).
    const u = move(a[N - 1], a[0]), v = move(b[N - 1], b[0]), lu = Math.hypot(...u), lv = Math.hypot(...v);
    if (lv > size * 0.5 && (lu < 1 || (u[0] * v[0] + u[1] * v[1]) / (lu * lv) < (long < 260 ? 0.35 : 0.72))) return { ok: false, off };
    return { ok: true, off };
  }
  // Is `drawn` the stroke `next` of those still to write? Not when it fits a later one clearly better.
  function judge(drawn, medians, todo, loose) {
    const r = compare(drawn, medians[todo[0]], loose);
    if (!r.ok) return false;
    return !todo.slice(1).some(k => { const o = compare(drawn, medians[k], loose); return o.ok && o.off < r.off * 0.55 && r.off > 45; });
  }

  // ---------- the pad ----------
  let uid = 0;
  const make = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent?.appendChild(e);
    return e;
  };
  const line = pts => 'M' + pts.map(p => p.map(n => Math.round(n * 10) / 10).join(' ')).join('L');

  function mount(el, opt) {
    const box = { ...HANZI, ...(opt.box || {}) };
    const k = 1024 / box.w, H = box.h * k;
    const flat = ([x, y]) => [x * k, (box.up ? box.top - y : y - box.top) * k];
    const medians = opt.medians.map(m => m.map(flat));
    const outline = opt.strokes;
    const place = `scale(${k} ${box.up ? -k : k}) translate(0 ${-box.top})`;
    const only = opt.only || medians.map((_, i) => i);
    const todo = only.slice(), inked = new Set(opt.done || []);
    const guide = opt.guide || 'full', width = (opt.width || 70) * k;
    const id = `trace${++uid}`;
    let missed = 0, misses = 0, hints = 0, hinted = false, dead = false, play = 0, timers = new Set();

    const svg = make('svg', { viewBox: `0 0 1024 ${H}`, class: 'trace', role: 'img', 'aria-label': 'Write here with a finger, pen or mouse' });
    const defs = make('defs', {}, svg);
    if (opt.grid !== false) make('path', { class: 'trace-grid', d: `M512 0V${H}M0 ${H / 2}H1024` }, svg);
    const under = make('g', {}, svg), ink = make('g', {}, svg), show = make('g', {}, svg), pen = make('g', {}, svg);

    // One stroke's shape: its outline, or its median drawn thick.
    const shape = (i, cls, parent) => (outline
      ? make('path', { d: outline[i], transform: place, class: `trace-fill ${cls}` }, parent)
      : make('path', { d: line(medians[i]), class: `trace-line ${cls}`, 'stroke-width': width }, parent));
    if (guide !== 'none') medians.forEach((_, i) => {
      if (!inked.has(i)) shape(i, todo.includes(i) ? `guide ${guide}` : 'rest', under);
    });
    for (const i of inked) shape(i, 'ink', ink);
    el.appendChild(svg);

    const later = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms); timers.add(t); });
    const stopShow = () => { play++; show.replaceChildren(); defs.replaceChildren(); };
    // Draws stroke i as a brush would, along its median.
    async function brush(i, mine) {
      const long = Math.max(60, lengthOf(medians[i])), ms = 200 + long * 0.75;
      const a = { d: line(medians[i]), class: 'trace-line show', 'stroke-width': width };
      if (outline) {
        const c = make('clipPath', { id: `${id}-${mine}-${i}` }, defs);
        make('path', { d: outline[i], transform: place }, c);
        a['clip-path'] = `url(#${id}-${mine}-${i})`;
        a['stroke-width'] = 210; // wide enough to fill the outline it is cut to
      }
      const p = make('path', a, show);
      // The round end of the brush sticks out before it has moved: hold it back by that much.
      p.style.strokeDasharray = `${long + 1} ${long + 500}`;
      p.animate([{ strokeDashoffset: long + 1 }, { strokeDashoffset: 0 }], { duration: ms, easing: 'ease-in-out', fill: 'both' });
      await later(ms + 40);
      if (mine === play && outline) { p.remove(); shape(i, 'show', show); }
    }
    async function demo() {
      stopShow();
      const mine = play;
      for (const i of only) { await brush(i, mine); if (mine !== play || dead) return; await later(120); if (mine !== play || dead) return; }
      await later(450);
      if (mine === play) stopShow();
    }
    async function reveal() {
      if (!todo.length || dead) return;
      stopShow();
      const mine = play;
      await brush(todo[0], mine);
      if (mine !== play || dead) return;
      await later(350);
      if (mine === play) stopShow();
    }
    function hint() {
      if (!hinted) { hinted = true; hints++; }
      return reveal();
    }

    // ---------- drawing ----------
    let points = null, trail = null, pointer = null;
    const at = e => {
      const r = svg.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 1024, ((e.clientY - r.top) / r.height) * H];
    };
    svg.addEventListener('pointerdown', e => {
      if (dead || !todo.length || pointer != null || (e.pointerType === 'mouse' && e.button)) return;
      e.preventDefault();
      stopShow();
      pointer = e.pointerId;
      try { svg.setPointerCapture(pointer); } catch {}
      points = [at(e)];
      trail = make('path', { class: 'trace-pen', d: line([points[0], points[0]]) }, pen);
    });
    svg.addEventListener('pointermove', e => {
      if (e.pointerId !== pointer) return;
      for (const m of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        const p = at(m);
        if (dist(p, points[points.length - 1]) > 5) points.push(p);
      }
      trail.setAttribute('d', line(points.length > 1 ? points : [points[0], points[0]]));
    });
    const lift = e => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      const drawn = points, mark = trail;
      points = trail = null;
      if (e.type === 'pointercancel') return mark.remove();
      const i = todo[0];
      if (judge(drawn, medians, todo, guide === 'none') && opt.accept?.(drawn, i) !== false) {
        mark.remove();
        todo.shift();
        inked.add(i);
        shape(i, 'ink new', ink);
        missed = 0; hinted = false;
        opt.onStroke?.({ index: i, left: todo.length });
        if (!todo.length) { svg.classList.add('done'); opt.onDone?.({ misses, hints, strokes: only.length }); }
        return;
      }
      misses++; missed++;
      mark.classList.add('wrong');
      later(350).then(() => mark.remove());
      opt.onMiss?.({ index: i, misses: missed });
      if (missed >= (opt.hintAfter || 2)) hint();
    };
    svg.addEventListener('pointerup', lift);
    svg.addEventListener('pointercancel', lift);

    return {
      demo, hint,
      destroy() { dead = true; stopShow(); for (const t of timers) clearTimeout(t); timers.clear(); svg.remove(); },
    };
  }

  // Words for a stroke that missed, in the session's feedback line, and cleared when one goes right.
  // Spread into mount's options: { ...TRACE.missNote(ui, hintAfter) }.
  const missNote = (ui, after = 2) => ({
    onMiss: ({ misses }) => {
      ui.feedback.textContent = misses >= after ? '✗ Watch the stroke as it is shown, then trace it.' : '✗ Not that stroke. Check where it starts and which way it goes, then try again.';
      ui.feedback.classList.remove('ok'); ui.feedback.classList.add('bad');
    },
    onStroke: () => { ui.feedback.textContent = ''; },
  });
  window.TRACE = { mount, compare, judge, resample, missNote };
})();
