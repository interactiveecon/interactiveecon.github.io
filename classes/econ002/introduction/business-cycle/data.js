// data.js — The Business Cycle
// Graph generator and question templates. No DOM access, so the same file
// runs in the browser (window.BCYCLE) and in Node (module.exports) for the
// generator check.
//
// Model on the time axis [0, 10]:
//   trend(x)  = 1 + g·x                                (dashed line)
//   cycle(x)  = A1·sin(w·x + φ1) + A2·sin(2w·x + φ2)   (A2 small)
//   actual(x) = trend(x) + cycle(x)                    (solid line)
// Turning points are the zeros of actual'(x), found by sign change and
// bisection, never placed by eye. A graph is accepted only if it has exactly
// two peaks and two troughs inside the plot.
//
// Unemployment rate: u'(x) = −actual'(x) × (r on falling stretches, 1 on
// rising ones). It turns at exactly the same times output does, rises
// whenever output falls and falls whenever output rises. The weight r is
// set so unemployment ends roughly where it started (no long-run drift).

(function (root) {
  'use strict';

  const X_MIN = 0, X_MAX = 10;
  const EDGE    = 0.45;  // turning points at least this far from either edge
  const MIN_GAP = 1.2;   // minimum time between consecutive turning points
  const U_N     = 600;   // grid size for the unemployment path

  // ── RNG helpers ─────────────────────────────────────────────────────────
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seededRng(str) { return mulberry32(hashStr(String(str))); }

  const U = (rng, a, b) => a + (b - a) * rng();
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  function shuffle(rng, a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }

  // ── Model ───────────────────────────────────────────────────────────────
  function makeModel(p) {
    const trend  = x => p.b0 + p.g * x;
    const cycle  = x => p.A1 * Math.sin(p.w * x + p.ph1) + p.A2 * Math.sin(2 * p.w * x + p.ph2);
    const dCycle = x => p.A1 * p.w * Math.cos(p.w * x + p.ph1) + 2 * p.A2 * p.w * Math.cos(2 * p.w * x + p.ph2);
    const actual = x => trend(x) + cycle(x);
    const dActual = x => p.g + dCycle(x);
    return { p, trend, cycle, dCycle, actual, dActual };
  }

  // Zeros of f on [a, b], by sign change on a fine grid then bisection.
  // kind: 'peak' if f goes + → − (for f = actual'), 'trough' if − → +.
  function zeros(f, a, b, N) {
    const out = [];
    let x0 = a, f0 = f(a);
    for (let i = 1; i <= N; i++) {
      const x1 = a + (b - a) * i / N, f1 = f(x1);
      if ((f0 > 0 && f1 <= 0) || (f0 < 0 && f1 >= 0)) {
        let lo = x0, hi = x1, flo = f0;
        for (let k = 0; k < 60; k++) {
          const m = (lo + hi) / 2, fm = f(m);
          if ((flo > 0 && fm > 0) || (flo < 0 && fm < 0)) { lo = m; flo = fm; } else hi = m;
        }
        out.push({ x: (lo + hi) / 2, kind: f0 > 0 ? 'peak' : 'trough' });
      }
      x0 = x1; f0 = f1;
    }
    return out;
  }

  function randomParams(rng) {
    const g     = U(rng, 0.06, 0.12);
    const P     = U(rng, 3.6, 4.8);              // period of the main cycle
    const w     = 2 * Math.PI / P;
    const ratio = U(rng, 3.5, 6.5);              // A1·w / g: cycle slope ≫ trend slope
    const A1    = ratio * g / w;
    return { b0: 1, g, w, A1,
             A2: A1 * U(rng, 0, 0.2),
             ph1: U(rng, 0, 2 * Math.PI),
             ph2: U(rng, 0, 2 * Math.PI) };
  }

  // Known-good fallback (never expected to be needed; the check reports it).
  const FALLBACK = { b0: 1, g: 0.09, w: 2 * Math.PI / 4.2, A1: 0.32, A2: 0.03, ph1: 0.9, ph2: 2.0 };

  // Returns null if the parameters fail any requirement.
  function tryGraph(p, rng, mode) {
    const M = makeModel(p);

    // Steepest cycle slope must exceed the trend slope (so output really falls).
    let maxDC = 0;
    for (let i = 0; i <= 400; i++) maxDC = Math.max(maxDC, Math.abs(M.dCycle(X_MIN + (X_MAX - X_MIN) * i / 400)));
    if (maxDC < 2.5 * p.g) return null;

    const ext = zeros(M.dActual, X_MIN, X_MAX, 4000);
    if (ext.length !== 4) return null;
    for (let i = 0; i < 4; i++) {
      const e = ext[i];
      if (e.x < X_MIN + EDGE || e.x > X_MAX - EDGE) return null;
      if (i > 0 && ext[i - 1].kind === e.kind) return null;
      if (i > 0 && e.x - ext[i - 1].x < MIN_GAP) return null;
      e.y = M.actual(e.x);
    }
    if (ext.filter(e => e.kind === 'peak').length !== 2) return null;

    // Vertical range covering both lines, with padding.
    let yLo = Infinity, yHi = -Infinity;
    for (let i = 0; i <= 400; i++) {
      const x = X_MIN + (X_MAX - X_MIN) * i / 400;
      const a = M.actual(x), t = M.trend(x);
      yLo = Math.min(yLo, a, t); yHi = Math.max(yHi, a, t);
    }
    const span = yHi - yLo;
    // Each rise and fall must be clearly visible.
    for (let i = 1; i < 4; i++) {
      if (Math.abs(ext[i].y - ext[i - 1].y) < 0.12 * span) return null;
    }

    // ── The fifth (non-turning) point ────────────────────────────────────
    let extra;
    if (mode === 'mid') {
      // Where output is halfway between the two turning points (output is
      // monotonic on the stretch, so bisection finds it), kept clear of both ends.
      const i = Math.floor(rng() * 3);
      const a = ext[i], b = ext[i + 1], half = (a.y + b.y) / 2;
      let lo = a.x, hi = b.x;
      for (let k = 0; k < 60; k++) {
        const m = (lo + hi) / 2;
        if ((M.actual(m) - half) * (a.y - half) > 0) lo = m; else hi = m;
      }
      const x = Math.min(b.x - 0.4, Math.max(a.x + 0.4, (lo + hi) / 2));
      extra = { x };
    } else {
      // trapA: falling stretch (peak → trough), output still ABOVE trend.
      // trapB: rising stretch (trough → peak), output still BELOW trend.
      const wantFall = mode === 'trapA';
      const gapMin   = Math.max(0.35 * p.A1, 0.10 * span);
      const options  = [];
      for (let i = 0; i < 3; i++) {
        const a = ext[i], b = ext[i + 1];
        if (wantFall ? a.kind !== 'peak' : a.kind !== 'trough') continue;
        // Where the curve crosses the trend inside this stretch.
        const cross = zeros(M.cycle, a.x, b.x, 400).map(z => z.x);
        let maxSlope = 0;
        for (let k = 0; k <= 200; k++) maxSlope = Math.max(maxSlope, Math.abs(M.dActual(a.x + (b.x - a.x) * k / 200)));
        const cands = [];
        for (let k = 1; k < 200; k++) {
          const x = a.x + (b.x - a.x) * k / 200;
          if (x - a.x < 0.35 || b.x - x < 0.35) continue;
          if (cross.some(c => Math.abs(c - x) < 0.2)) continue;
          const c = M.cycle(x), d = M.dActual(x);
          const sideOK  = wantFall ? c >= gapMin : c <= -gapMin;
          const slopeOK = wantFall ? d <= -0.4 * maxSlope : d >= 0.4 * maxSlope;
          if (sideOK && slopeOK) cands.push(x);
        }
        if (cands.length) options.push(cands);
      }
      if (!options.length) return null;
      const cands = pick(rng, options);
      extra = { x: cands[Math.floor(cands.length / 2)] };  // centre of the valid window
    }
    extra.kind = 'mid';
    extra.y = M.actual(extra.x);

    // ── Labeled points A–E in time order ────────────────────────────────
    const points = ext.concat([extra]).sort((u, v) => u.x - v.x);
    points.forEach((pt, i) => {
      pt.label = 'ABCDE'[i];
      pt.above = M.cycle(pt.x) > 0;
      if (pt.kind === 'mid') pt.dir = M.dActual(pt.x) < 0 ? 'falling' : 'rising';
    });

    // ── Unemployment rate path ──────────────────────────────────────────
    const ux = [], ud = [];
    for (let i = 0; i <= U_N; i++) { const x = X_MIN + (X_MAX - X_MIN) * i / U_N; ux.push(x); ud.push(M.dActual(x)); }
    let rise = 0, fall = 0;
    for (let i = 1; i <= U_N; i++) {
      const dm = (ud[i - 1] + ud[i]) / 2;
      if (dm > 0) rise += dm; else fall -= dm;
    }
    const r = Math.max(1, Math.min(4, fall > 0 ? rise / fall : 1));
    const du = d => -d * (d < 0 ? r : 1);
    const uy = [0];
    for (let i = 1; i <= U_N; i++) {
      uy.push(uy[i - 1] + (du(ud[i - 1]) + du(ud[i])) / 2 * (ux[i] - ux[i - 1]));
    }
    let uLo = Math.min(...uy), uHi = Math.max(...uy);
    const uPad = 0.12 * (uHi - uLo);

    return {
      model: M,
      xMin: X_MIN, xMax: X_MAX,
      yMin: yLo - 0.1 * span, yMax: yHi + 0.12 * span,
      turning: ext,
      extra,
      points,
      u: { xs: ux, ys: uy, min: uLo - uPad, max: uHi + uPad, weight: r,
           at: x => {  // linear interpolation on the grid
             const t = (x - X_MIN) / (X_MAX - X_MIN) * U_N;
             const i = Math.max(0, Math.min(U_N - 1, Math.floor(t)));
             return uy[i] + (uy[i + 1] - uy[i]) * (t - i);
           } },
      fallback: false
    };
  }

  function generateGraph(rng, mode) {
    for (let tries = 0; tries < 3000; tries++) {
      const G = tryGraph(randomParams(rng), rng, mode);
      if (G) { G.tries = tries + 1; return G; }
    }
    for (let tries = 0; tries < 50; tries++) {
      const G = tryGraph(FALLBACK, rng, mode);
      if (G) { G.fallback = true; return G; }
    }
    throw new Error('Business cycle generator failed for mode ' + mode);
  }

  // ── Questions ───────────────────────────────────────────────────────────
  const TYPE_NAMES = {
    1: 'Name the turning point',
    2: 'Name the period',
    3: 'Recession or not?',
    4: 'Unemployment over the cycle'
  };

  function buildQuestion(type, rng) {
    let G, prompt, hint, explain, choices, focus;

    if (type === 1) {
      G = generateGraph(rng, 'mid');
      const kind = pick(rng, ['peak', 'trough']);
      const X = pick(rng, G.turning.filter(e => e.kind === kind)).label;
      focus = [X];
      prompt = `What is point ${X}?`;
      hint = 'Use the output graph.';
      if (kind === 'peak') {
        explain = `${X} is the highest point of output before it starts falling: a peak. Expansion and recession are periods between turning points, not single points.`;
        choices = [
          { text: 'A peak', correct: true,
            feedback: `Correct. Output rises up to ${X} and falls after it, so ${X} is the highest point before output falls.` },
          { text: 'A trough', correct: false,
            feedback: `A trough is a low point, where output stops falling and starts rising. Output falls after ${X}, so ${X} is a high point.` },
          { text: 'An expansion', correct: false,
            feedback: `An expansion is a period: the rising stretch from a trough to the next peak. ${X} is a single point.` },
          { text: 'A recession', correct: false,
            feedback: `A recession is a period: the falling stretch from a peak to the next trough. ${X} is a single point.` }
        ];
      } else {
        explain = `${X} is the lowest point of output before it starts rising again: a trough. Expansion and recession are periods between turning points, not single points.`;
        choices = [
          { text: 'A peak', correct: false,
            feedback: `A peak is a high point, where output stops rising and starts falling. Output rises after ${X}, so ${X} is a low point.` },
          { text: 'A trough', correct: true,
            feedback: `Correct. Output falls up to ${X} and rises after it, so ${X} is the lowest point before output rises again.` },
          { text: 'An expansion', correct: false,
            feedback: `An expansion is a period: the rising stretch from a trough to the next peak. ${X} is a single point.` },
          { text: 'A recession', correct: false,
            feedback: `A recession is a period: the falling stretch from a peak to the next trough. ${X} is a single point.` }
        ];
      }

    } else if (type === 2) {
      G = generateGraph(rng, 'mid');
      const i = Math.floor(rng() * 3);
      const a = G.turning[i], b = G.turning[i + 1];
      const X = a.label, Y = b.label;
      focus = [X, Y];
      prompt = `The period from ${X} to ${Y} is …`;
      hint = 'Use the output graph. Choose the answer that completes the sentence.';
      if (a.kind === 'peak') {
        explain = `${X} is a peak and ${Y} is a trough. Output falls from a peak to the next trough: that period is a recession.`;
        choices = [
          { text: 'A recession', correct: true,
            feedback: `Correct. Output falls from the peak at ${X} to the trough at ${Y}: a recession.` },
          { text: 'An expansion', correct: false,
            feedback: `An expansion is a rising stretch, from a trough to a peak. Output falls from ${X} to ${Y}.` },
          { text: 'A peak', correct: false,
            feedback: `A peak is a single point, not a period. ${X} is a peak, but the question asks about the whole period from ${X} to ${Y}.` },
          { text: 'A trough', correct: false,
            feedback: `A trough is a single point, not a period. ${Y} is a trough, but the question asks about the whole period from ${X} to ${Y}.` }
        ];
      } else {
        explain = `${X} is a trough and ${Y} is a peak. Output rises from a trough to the next peak: that period is an expansion.`;
        choices = [
          { text: 'A recession', correct: false,
            feedback: `A recession is a falling stretch, from a peak to a trough. Output rises from ${X} to ${Y}.` },
          { text: 'An expansion', correct: true,
            feedback: `Correct. Output rises from the trough at ${X} to the peak at ${Y}: an expansion.` },
          { text: 'A peak', correct: false,
            feedback: `A peak is a single point, not a period. ${Y} is a peak, but the question asks about the whole period from ${X} to ${Y}.` },
          { text: 'A trough', correct: false,
            feedback: `A trough is a single point, not a period. ${X} is a trough, but the question asks about the whole period from ${X} to ${Y}.` }
        ];
      }

    } else if (type === 3) {
      const falling = rng() < 0.5;            // (a) falling & above trend, (b) rising & below
      G = generateGraph(rng, falling ? 'trapA' : 'trapB');
      const Z = G.extra.label;
      focus = [Z];
      prompt = `Is the economy in a recession at point ${Z}?`;
      hint = `Use the output graph: the solid line is actual output, the dashed line is its trend.`;
      const dir = falling ? 'falling' : 'rising';
      const side = falling ? 'above' : 'below';
      explain = `A recession is the period from a peak to a trough, when output is falling. ` +
                `At ${Z}, output is ${dir}, so the economy ${falling ? 'is' : 'is not'} in a recession, ` +
                `even though output is ${side} its trend. Whether output is above or below trend does not decide it.`;
      choices = falling ? [
        { text: 'Yes: output is falling between a peak and a trough', correct: true,
          feedback: `Correct. Output is falling at ${Z}, on the way from a peak down to a trough, so the economy is in a recession.` },
        { text: 'No: output is rising between a trough and a peak', correct: false,
          feedback: `Look again at which way the solid line is heading at ${Z}: output is falling, not rising.` },
        { text: 'No: output is above its trend', correct: false,
          feedback: `This is the trend trap. Output is above its trend at ${Z}, but it is falling, so the economy is in a recession.` },
        { text: 'Yes: output is below its trend', correct: false,
          feedback: `Right conclusion, wrong reason. Output is above its trend at ${Z}, and the trend does not decide it anyway. It is a recession because output is falling.` }
      ] : [
        { text: 'Yes: output is falling between a peak and a trough', correct: false,
          feedback: `Look again at which way the solid line is heading at ${Z}: output is rising, not falling.` },
        { text: 'No: output is rising between a trough and a peak', correct: true,
          feedback: `Correct. Output is rising at ${Z}, on the way from a trough up to a peak, so the economy is in an expansion, not a recession.` },
        { text: 'No: output is above its trend', correct: false,
          feedback: `Right conclusion, wrong reason. Output is below its trend at ${Z}, and the trend does not decide it anyway. It is not a recession because output is rising.` },
        { text: 'Yes: output is below its trend', correct: false,
          feedback: `This is the trend trap. Output is below its trend at ${Z}, but it is rising, so the economy is in an expansion, not a recession.` }
      ];

    } else if (type === 4) {
      G = generateGraph(rng, 'mid');
      const pairs = [];
      for (let i = 0; i < 3; i++) if (G.turning[i].kind === 'peak') pairs.push(i);
      const i = pick(rng, pairs);
      const X = G.turning[i].label, Y = G.turning[i + 1].label;
      focus = [X, Y];
      prompt = `During the recession from ${X} to ${Y}, the unemployment rate …`;
      hint = 'Use both graphs. The unemployment rate graph is below the output graph.';
      explain = `During a recession, output falls and firms need fewer workers, so the unemployment rate rises. ` +
                `You can see it on the unemployment panel: it climbs from ${X} to ${Y}, then falls during the expansion that follows.`;
      choices = [
        { text: 'Rises', correct: true,
          feedback: `Correct. Output falls from ${X} to ${Y}, firms need fewer workers, and the unemployment rate climbs all the way to ${Y}.` },
        { text: 'Falls', correct: false,
          feedback: `That is what happens in an expansion. From ${X} to ${Y} output is falling, so firms need fewer workers and unemployment goes up.` },
        { text: 'Stays the same', correct: false,
          feedback: `Output falls from ${X} to ${Y}, so firms need fewer workers. The unemployment rate does change: it rises.` },
        { text: `Rises, then falls back before ${Y}`, correct: false,
          feedback: `The unemployment rate keeps rising all the way to the trough at ${Y}. It starts to fall only after ${Y}, when the expansion begins.` }
      ];
    } else {
      throw new Error('Unknown question type ' + type);
    }

    return {
      type, typeName: TYPE_NAMES[type],
      prompt, hint, explain,
      choices: shuffle(rng, choices),
      showU: type === 4,
      focus,
      graph: G
    };
  }

  const API = { buildQuestion, generateGraph, seededRng, shuffle, TYPE_NAMES,
                _internal: { makeModel, zeros, X_MIN, X_MAX } };
  root.BCYCLE = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
