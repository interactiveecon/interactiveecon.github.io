// app.js — Movement Along vs. Shift: Supply and Demand
// Practice lab: one scenario, four tap-to-answer questions, no score,
// unlimited tries. The graph and the chain update after each correct answer.
//
// The model (curves, equilibria, questions) is pure and is also exposed as
// SD_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  // Demand P = a − 0.8Q, supply P = c + 0.7Q, axes 0–100.
  const A0 = 90, C0 = 10, SLOPE_D = 0.8, SLOPE_S = 0.7, SHIFT = 12, OWN_GAP = 15;

  function eq(a, c) { const Q = (a - c) / (SLOPE_D + SLOPE_S); return { Q, P: c + SLOPE_S * Q }; }
  function qd(a, P) { return (a - P) / SLOPE_D; }
  function qs(c, P) { return (P - c) / SLOPE_S; }

  // Curve parameters after the scenario's shift (own-price: no shift).
  function curves(sc) {
    let a = A0, c = C0;
    if (sc.type !== 'own') {
      if (sc.side === 'D') a = A0 + (sc.dir === 'R' ? SHIFT : -SHIFT);
      else                 c = C0 + (sc.dir === 'R' ? -SHIFT : SHIFT);
    }
    return { a0: A0, c0: C0, a, c };
  }

  function geometry(sc) {
    const k = curves(sc);
    const e1 = eq(A0, C0);
    if (sc.type === 'own') {
      const P0 = e1.P + (sc.pos === 'above' ? OWN_GAP : -OWN_GAP);
      return { k, e1, Pb: P0, qD: qd(A0, P0), qS: qs(C0, P0) };
    }
    return { k, e1, e2: eq(k.a, k.c), Pb: e1.P, qD: qd(k.a, e1.P), qS: qs(k.c, e1.P) };
  }

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const QD = 'Q<sup>D</sup>', QS = 'Q<sup>S</sup>';

  const Q1_SHIFT_CHOICES = [
    { key: 'D-R', g: 'D', d: 'R', html: 'Buyers want to buy more' },
    { key: 'D-L', g: 'D', d: 'L', html: 'Buyers want to buy less' },
    { key: 'S-R', g: 'S', d: 'R', html: 'Sellers want to sell more' },
    { key: 'S-L', g: 'S', d: 'L', html: 'Sellers want to sell less' }
  ];
  const Q2_CHOICES = [
    { key: 'D-R', g: 'D', d: 'R', html: 'Demand shifts right' },
    { key: 'D-L', g: 'D', d: 'L', html: 'Demand shifts left' },
    { key: 'S-R', g: 'S', d: 'R', html: 'Supply shifts right' },
    { key: 'S-L', g: 'S', d: 'L', html: 'Supply shifts left' }
  ];
  const Q2_NONE = { key: 'none', html: 'Neither, we move along the curves' };
  const Q3_CHOICES = [
    { key: 'shortage', html: `A shortage (${QD} &gt; ${QS})` },
    { key: 'surplus',  html: `A surplus (${QS} &gt; ${QD})` }
  ];

  // Builds the four questions for a scenario. Each choice:
  // { key, html, correct, fb }. Choices are in fixed order (never shuffled).
  function buildQuestions(sc) {
    return sc.type === 'own' ? ownQuestions(sc) : shiftQuestions(sc);
  }

  function shiftQuestions(sc) {
    const D = sc.side === 'D', R = sc.dir === 'R';
    const who = D ? 'buyers' : 'sellers', verb = D ? 'buy' : 'sell', curve = D ? 'demand' : 'supply';
    const oWho = D ? 'sellers' : 'buyers', oVerb = D ? 'sell' : 'buy', oCurve = D ? 'supply' : 'demand';
    const More = R ? 'More' : 'Less';
    const shortage = (D && R) || (!D && !R);
    const gap = shortage ? 'shortage' : 'surplus';
    const pUp = shortage;   // a shortage pushes the price up
    const qUp = R;          // a rightward shift raises the equilibrium quantity
    const T = `“${esc(sc.title.toLowerCase())}”`;

    const q1 = Q1_SHIFT_CHOICES.map(c => {
      const correct = c.g === sc.side && c.d === sc.dir;
      let fb;
      if (correct) fb = esc(sc.reason);
      else if (c.g !== sc.side) fb = `Who does ${T} affect directly: buyers or sellers? Think about whose decisions it changes.`;
      else fb = `Right group, wrong direction. At the same price, would ${who} now want to ${verb} more, or less?`;
      return { key: c.key, html: c.html, correct, fb };
    });
    q1.push({ key: 'none', html: 'Nothing changes at the same price', correct: false,
      fb: 'Would buyers or sellers choose a different amount than before at the same price? If either would, something changes.' });

    const q2 = Q2_CHOICES.map(c => {
      const correct = c.g === sc.side && c.d === sc.dir;
      let fb;
      if (correct) fb = `${More} at every price moves ${curve} to the ${R ? 'right' : 'left'}.`;
      else if (c.g !== sc.side) fb = `You said ${who} changed. Which curve shows what ${who} want?`;
      else fb = `Right curve, wrong direction. ${More} at every price means the curve moves toward ${R ? 'larger' : 'smaller'} quantities.`;
      return { key: c.key, html: c.html, correct, fb };
    });
    q2.push({ key: 'none', html: Q2_NONE.html, correct: false,
      fb: `We move along a curve only when the good’s own price changes. Is ${T} a change in this good’s own price?` });

    const q3 = Q3_CHOICES.map(c => {
      const correct = c.key === gap;
      const fb = correct
        ? (shortage ? 'At P₁, buyers now want more than sellers offer.'
                    : 'At P₁, sellers now offer more than buyers want.')
        : `At P₁, read ${QD} on the demand curve and ${QS} on the supply curve, using the new curve for the one that moved. Which is bigger?`;
      return { key: c.key, html: c.html, correct, fb };
    });
    q3.push({ key: 'neither', html: 'Neither: P₁ is still the equilibrium', correct: false,
      fb: 'P₁ was the equilibrium before the curve moved. Do the curves still cross at P₁?' });

    const q4 = [[true, true], [true, false], [false, true], [false, false]].map(([pu, qu]) => {
      const html = `Price ${pu ? 'rises' : 'falls'}, quantity ${qu ? 'rises' : 'falls'}`;
      const correct = pu === pUp && qu === qUp;
      let fb;
      if (correct) fb = `The ${gap} pushes the price ${pUp ? 'up' : 'down'} to P₂. ${cap(oWho)} move along the ${oCurve} curve, which did not shift, so the quantity ${qUp ? 'rises' : 'falls'} to Q₂.`;
      else if (pu !== pUp) fb = `There is a ${gap} at P₁. Does a ${gap} push the price up or down?`;
      else fb = `The price direction is right. As the price ${pUp ? 'rises' : 'falls'}, ${oWho} move along the ${oCurve} curve, which did not shift. Do they ${oVerb} more or less?`;
      return { key: `P${pu ? '↑' : '↓'}Q${qu ? '↑' : '↓'}`, html, correct, fb };
    });

    return [
      { heading: 'At the same price, what changes?', chain: esc(sc.chain), choices: q1 },
      { heading: 'So which curve shifts?', chain: `${sc.side} shifts ${R ? 'right' : 'left'}`, choices: q2 },
      { heading: 'At the old price P₁, is there a shortage or a surplus?', chain: `${gap} at P₁`, choices: q3 },
      { heading: 'What happens to the equilibrium price and quantity?',
        chain: `P${pUp ? '↑' : '↓'}, Q${qUp ? '↑' : '↓'}`, choices: q4 }
    ];
  }

  function ownQuestions(sc) {
    const above = sc.pos === 'above';
    const gap = above ? 'surplus' : 'shortage';

    const q1 = Q1_SHIFT_CHOICES.map(c => {
      const w = c.g === 'D' ? 'buyers' : 'sellers', v = c.g === 'D' ? 'buy' : 'sell';
      return { key: c.key, html: c.html, correct: false,
        fb: `${cap(w)} may ${v} a different amount at P₀ than at P₁, but that is a different price. At any one price, has anything changed for ${w}?` };
    });
    q1.push({ key: 'none', html: 'Nothing changes at the same price; only this good’s own price changed', correct: true,
      fb: 'Incomes, costs and every other price are the same. Only this good’s own price is different.' });

    const q2 = Q2_CHOICES.map(c => {
      const w = c.g === 'D' ? 'buyers' : 'sellers', cv = c.g === 'D' ? 'Demand' : 'Supply';
      return { key: c.key, html: c.html, correct: false,
        fb: `${cv} shifts only if ${w} want a different amount at the same price. Has anything besides this good’s own price changed?` };
    });
    q2.push({ key: 'none', html: Q2_NONE.html, correct: true,
      fb: 'A change in the good’s own price moves us along both curves. Neither curve shifts.' });

    const q3 = Q3_CHOICES.map(c => {
      const correct = c.key === gap;
      const fb = correct
        ? (above ? 'At P₀, sellers offer more than buyers want.' : 'At P₀, buyers want more than sellers offer.')
        : `At P₀, read ${QD} on the demand curve and ${QS} on the supply curve. Which is bigger?`;
      return { key: c.key, html: c.html, correct, fb };
    });
    q3.push({ key: 'neither', html: 'Neither', correct: false,
      fb: 'Equilibrium is where the curves cross. Do they cross at P₀?' });

    // Canonical options 1–4 (1 is correct), shown in the order 2, 4, 1, 3.
    const opt = above ? {
      1: { key: 'slide', correct: true,
           html: `The price falls; ${QD} rises and ${QS} falls until they are equal.`,
           fb: 'Sellers cut the price to sell what is left over, and both quantities slide along the curves until they meet at P₁.' },
      2: { key: 'shift', html: 'The price falls, and demand shifts right until the surplus is gone.',
           fb: 'The price direction is right. When the price changes, does a curve move, or do we move along the curves?' },
      3: { key: 'wrongP', html: 'The price rises, so sellers can cover the units they could not sell.',
           fb: 'Would that make the surplus bigger or smaller?' },
      4: { key: 'bothQ', html: `The price falls; ${QD} and ${QS} both rise.`,
           fb: `The price direction is right. Apply the law of supply: when the price falls, what happens to ${QS}?` }
    } : {
      1: { key: 'slide', correct: true,
           html: `The price rises; ${QD} falls and ${QS} rises until they are equal.`,
           fb: 'Buyers want more than is available, so sellers raise the price, and both quantities slide along the curves until they meet at P₁.' },
      2: { key: 'shift', html: 'The price rises, and supply shifts right until the shortage is gone.',
           fb: 'The price direction is right. When the price changes, does a curve move, or do we move along the curves?' },
      3: { key: 'wrongP', html: 'The price falls, so that more buyers can afford it.',
           fb: 'Would that make the shortage bigger or smaller?' },
      4: { key: 'bothQ', html: `The price rises; ${QD} and ${QS} both fall.`,
           fb: `The price direction is right. Apply the law of supply: when the price rises, what happens to ${QS}?` }
    };
    const q4 = [2, 4, 1, 3].map(n => Object.assign({ correct: false }, opt[n]));

    return [
      { heading: 'At the same price, what changes?', chain: `P₀ ${above ? 'above' : 'below'} P₁`, choices: q1 },
      { heading: 'So which curve shifts?', chain: 'no shift', choices: q2 },
      { heading: 'At P₀, is there a shortage or a surplus?', chain: `${gap} at P₀`, choices: q3 },
      { heading: 'What happens next?',
        chain: above ? `P↓, ${QD}↑, ${QS}↓` : `P↑, ${QD}↓, ${QS}↑`, choices: q4 }
    ];
  }

  root.SD_MODEL = { A0, C0, SHIFT, OWN_GAP, eq, qd, qs, curves, geometry, buildQuestions };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    skipBtn: $('skipBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    scTitle: $('scTitle'), scDesc: $('scDesc'), scStretch: $('scStretch'),
    canvas: $('sdCanvas'), wrap: $('sdWrap'), desc: $('sdGraphDesc'),
    chain: $('chain'), chainNote: $('chainNote'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  const DATA = root.SD_DATA;
  if (!DATA || !Array.isArray(DATA.shift) || !Array.isArray(DATA.own)) {
    els.scDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.shift.concat(DATA.own);

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // scenario
  let qset = [];        // its four questions
  let qi = 0;           // current question index (0–3)
  let step = 0;         // number of questions answered correctly (graph stage)
  let answered = false; // current question answered correctly
  let chainParts = [];

  // ── Why? box ───────────────────────────────────────────────────────
  function fillWhyList(ul, side, items) {
    ul.innerHTML = items.map(f =>
      `<li data-side="${side}" data-factor="${esc(f)}">${esc(f)}<span class="hl-mark hidden"> ← this one</span></li>`
    ).join('');
  }
  fillWhyList($('whyDNotes'),   'D', DATA.factors.D.notes);
  fillWhyList($('whyDStretch'), 'D', DATA.factors.D.stretch);
  fillWhyList($('whySNotes'),   'S', DATA.factors.S.notes);
  fillWhyList($('whySStretch'), 'S', DATA.factors.S.stretch);

  function highlightFactor(side, factor) {
    els.whyBox.querySelectorAll('li[data-factor]').forEach(li => {
      const on = !!side && li.dataset.side === side && li.dataset.factor === factor;
      li.classList.toggle('hl', on);
      li.querySelector('.hl-mark').classList.toggle('hidden', !on);
    });
  }

  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Scenario choice ────────────────────────────────────────────────
  function pickScenario() {
    const pool = Math.random() < 0.2 ? DATA.own : DATA.shift;
    const options = pool.filter(s => !current || s.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newScenario(sc) {
    current = sc || pickScenario();
    qset = buildQuestions(current);
    qi = 0; step = 0; chainParts = [];

    els.scTitle.textContent = current.title;
    els.scDesc.textContent = current.desc;
    els.scStretch.classList.toggle('hidden', !current.stretch);
    highlightFactor(null);
    renderChain();
    renderQuestion();
    redraw();
  }

  // ── Chain ──────────────────────────────────────────────────────────
  function renderChain() {
    if (!chainParts.length) {
      els.chain.classList.add('empty');
      els.chain.textContent = 'Your chain builds here';
    } else {
      els.chain.classList.remove('empty');
      els.chain.innerHTML = chainParts.join('<span class="arrow"> → </span>');
    }
    const done = chainParts.length === 4;
    els.chainNote.classList.toggle('hidden', !done);
    els.chainNote.textContent = !done ? '' : (current.type === 'own'
      ? 'Only the price changed, so quantity demanded and quantity supplied changed; demand and supply did not.'
      : current.reason);
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = qset[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 4`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = q.choices.map((c, k) => `
      <button type="button" class="choice" data-k="${k}">
        <span class="choiceText">${c.html}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
    els.skipBtn.classList.remove('hidden');
  }

  function choiceBtn(k) { return els.choices.querySelector(`.choice[data-k="${k}"]`); }

  // ✓/✗ symbol + screen-reader text: never color alone.
  function markChoice(k, kind) {
    const b = choiceBtn(k);
    b.classList.add(kind);
    const ind = b.querySelector('.choice-indicator');
    ind.textContent = kind === 'correct' ? '✓' : '✗';
    ind.classList.add(kind);
    b.querySelector('.choice-sr').textContent =
      kind === 'correct' ? ' (correct answer)' : ' (your answer, not correct)';
    b.setAttribute('aria-disabled', 'true');
  }

  function handleChoice(k) {
    if (!current || answered) return;
    const b = choiceBtn(k);
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const c = qset[qi].choices[k];

    if (!c.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${c.fb}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span>${c.fb}`;

    step = qi + 1;
    chainParts.push(qset[qi].chain);
    renderChain();
    if (qi === 1 && current.type !== 'own') highlightFactor(current.side, current.factor);
    redraw();
    // After question 4, Next starts a new scenario, so Skip is not needed.
    els.skipBtn.classList.toggle('hidden', qi === 3);

    els.nextBtn.textContent = qi < 3 ? 'Next question →' : 'New scenario →';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(Number(b.dataset.k));
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi < 3) { qi++; renderQuestion(); }
    else newScenario();
    els.qHeading.focus();
  });
  els.skipBtn.addEventListener('click', () => { newScenario(); els.qHeading.focus(); });

  // ════════════════════════════════════════════════════════════════════
  //  GRAPH
  // ════════════════════════════════════════════════════════════════════
  const COL = { D: '#2f5d7c', S: '#8c4800', old: '#596878', guide: '#596878',
                ink: '#1f2937', ink2: '#374151', halo: 'rgba(251,249,245,0.95)' };
  const PAD = { l: 52, r: 16, t: 16, b: 48 };
  let _fs = 1;

  function setupCanvas(canvas, wrap) {
    const dpr = window.devicePixelRatio || 1;
    const rect = wrap.getBoundingClientRect();
    const W = Math.round(rect.width * dpr);
    const H = Math.round(rect.height * dpr);
    if (!W || !H) return null;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    return { ctx: canvas.getContext('2d'), dpr, W, H };
  }

  function makeCoords(W, H, dpr, xMax, yMax) {
    const p = { l: PAD.l * dpr, r: PAD.r * dpr, t: PAD.t * dpr, b: PAD.b * dpr };
    const PW = W - p.l - p.r, PH = H - p.t - p.b;
    return {
      xC: x => p.l + (x / xMax) * PW,
      yC: y => H - p.b - (y / yMax) * PH,
      p, PW, PH
    };
  }

  function redraw() {
    _fs = Math.max(0.75, Math.min(2.5,
      parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
    drawGraph();
    updateGraphDesc();
  }

  // Segment of a curve inside the 0–100 box, in data units.
  function segD(a) { return { q0: Math.max(0, (a - 100) / SLOPE_D), q1: Math.min(100, a / SLOPE_D), f: q => a - SLOPE_D * q }; }
  function segS(c) { return { q0: Math.max(0, -c / SLOPE_S), q1: Math.min(100, (100 - c) / SLOPE_S), f: q => c + SLOPE_S * q }; }

  function drawGraph() {
    const s = setupCanvas(els.canvas, els.wrap);
    if (!s) return;
    const { ctx, dpr, W, H } = s;
    const { xC, yC, p } = makeCoords(W, H, dpr, 100, 100);
    const px = n => n * dpr;
    const fpx = n => Math.round(n * dpr * _fs);
    const font = (w, n) => `${w} ${fpx(n)}px "Inter",sans-serif`;
    const right = W - p.r, bottom = H - p.b;

    ctx.clearRect(0, 0, W, H);

    // ── Axes and titles ──
    ctx.strokeStyle = COL.ink2; ctx.lineWidth = px(1.5); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(p.l, p.t); ctx.lineTo(p.l, bottom); ctx.lineTo(right, bottom); ctx.stroke();
    ctx.fillStyle = COL.ink2; ctx.font = font(700, 12);
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText('Quantity', (p.l + right) / 2, H - px(4));
    ctx.save();
    ctx.translate(px(4), (p.t + bottom) / 2); ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = 'top'; ctx.fillText('Price', 0, 0);
    ctx.restore();

    if (!current) return;
    const g = geometry(current);
    const own = current.type === 'own';
    const { k, e1 } = g;
    const shifted = !own && step >= 2;
    const xLabels = [], yLabels = [], texts = [];

    function dashed(x1, y1, x2, y2) {
      ctx.save();
      ctx.strokeStyle = COL.guide; ctx.lineWidth = px(1.2); ctx.setLineDash([px(5), px(4)]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.restore();
    }
    function guideToAxes(Q, P, qLab, pLab) {
      dashed(p.l, yC(P), xC(Q), yC(P));
      dashed(xC(Q), yC(P), xC(Q), bottom);
      if (pLab) yLabels.push({ lab: pLab, pos: yC(P) });
      if (qLab) xLabels.push({ lab: qLab, pos: xC(Q) });
    }
    function arrow(x1, y1, x2, y2, color, w) {
      const ang = Math.atan2(y2 - y1, x2 - x1), hs = px(9);
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = px(w); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(x1, y1);
      ctx.lineTo(x2 - Math.cos(ang) * hs * 0.6, y2 - Math.sin(ang) * hs * 0.6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hs * Math.cos(ang - 0.45), y2 - hs * Math.sin(ang - 0.45));
      ctx.lineTo(x2 - hs * Math.cos(ang + 0.45), y2 - hs * Math.sin(ang + 0.45));
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    function drawCurve(seg, color, isDashed, width) {
      ctx.save();
      ctx.strokeStyle = color; ctx.lineWidth = px(width);
      ctx.setLineDash(isDashed ? [px(7), px(5)] : []);
      ctx.beginPath(); ctx.moveTo(xC(seg.q0), yC(seg.f(seg.q0))); ctx.lineTo(xC(seg.q1), yC(seg.f(seg.q1)));
      ctx.stroke(); ctx.restore();
    }
    // Curve label near the curve's end, on the side away from its partner curve.
    function curveLabel(seg, text, color, side) {
      const ex = xC(seg.q1), ey = yC(seg.f(seg.q1));
      const sx = xC(seg.q0), sy = yC(seg.f(seg.q0));
      const len = Math.hypot(sx - ex, sy - ey) || 1;
      const ux = (sx - ex) / len, uy = (sy - ey) / len;
      let nx = -uy, ny = ux;
      if ((side > 0 && nx < 0) || (side < 0 && nx > 0)) { nx = -nx; ny = -ny; }
      let cx = ex + ux * px(30) + nx * px(13) * _fs;
      let cy = ey + uy * px(30) + ny * px(13) * _fs;
      cx = Math.min(right - px(10), Math.max(p.l + px(10), cx));
      cy = Math.min(bottom - px(9), Math.max(p.t + px(9), cy));
      texts.push({ text, x: cx, y: cy, color, font: font(700, 14), align: 'center' });
    }

    const segD0 = segD(k.a0), segS0 = segS(k.c0);
    const segDn = segD(k.a), segSn = segS(k.c);

    // ── Plot area (clipped) ──
    ctx.save();
    ctx.beginPath(); ctx.rect(p.l, p.t, right - p.l, bottom - p.t); ctx.clip();

    // Shortage / surplus band
    const showGap = step >= 3;
    if (showGap) {
      const qLo = Math.min(g.qD, g.qS), qHi = Math.max(g.qD, g.qS);
      const isShortage = g.qD > g.qS;
      const y = yC(g.Pb), hh = px(5);
      ctx.fillStyle = isShortage ? 'rgba(180,35,24,0.20)' : 'rgba(21,92,56,0.20)';
      ctx.fillRect(xC(qLo), y - hh, xC(qHi) - xC(qLo), hh * 2);
      ctx.strokeStyle = isShortage ? 'rgba(180,35,24,0.55)' : 'rgba(21,92,56,0.55)';
      ctx.lineWidth = px(1);
      ctx.strokeRect(xC(qLo), y - hh, xC(qHi) - xC(qLo), hh * 2);
      // Price guide across to the far end of the gap
      dashed(p.l, y, xC(qHi), y);
      // Vertical guides from each end, unless that quantity already has the Q₁ guide
      const qDdup = !own && Math.abs(g.qD - e1.Q) < 0.01;
      const qSdup = !own && Math.abs(g.qS - e1.Q) < 0.01;
      if (!qDdup) { dashed(xC(g.qD), y, xC(g.qD), bottom); xLabels.push({ lab: { base: 'Q', sup: 'D' }, pos: xC(g.qD) }); }
      if (!qSdup) { dashed(xC(g.qS), y, xC(g.qS), bottom); xLabels.push({ lab: { base: 'Q', sup: 'S' }, pos: xC(g.qS) }); }
      texts.push({ text: isShortage ? 'Shortage' : 'Surplus',
        x: (xC(qLo) + xC(qHi)) / 2,
        y: isShortage ? y + hh + px(11) * _fs : y - hh - px(11) * _fs,
        color: isShortage ? '#b42318' : '#155c38', font: font(700, 12), align: 'center' });
    }

    // Equilibrium guides (P₁, Q₁)
    guideToAxes(e1.Q, e1.P, { base: 'Q₁' }, { base: 'P₁' });

    // Own-price: P₀ guide from the start
    if (own) {
      dashed(p.l, yC(g.Pb), xC(Math.max(g.qD, g.qS)), yC(g.Pb));
      yLabels.push({ lab: { base: 'P₀' }, pos: yC(g.Pb) });
    }

    // New equilibrium guides (P₂, Q₂)
    if (!own && step >= 4) guideToAxes(g.e2.Q, g.e2.P, { base: 'Q₂' }, { base: 'P₂' });

    // Curves
    if (shifted) {
      const isD = current.side === 'D', R = current.dir === 'R';
      if (isD) {
        drawCurve(segD0, COL.old, true, 2);
        drawCurve(segDn, COL.D, false, 3);
        drawCurve(segS0, COL.S, false, 3);
        curveLabel(segD0, 'D', COL.old, R ? -1 : 1);
        curveLabel(segDn, 'D′', COL.D, R ? 1 : -1);
        curveLabel(segS0, 'S', COL.S, 1);
      } else {
        drawCurve(segS0, COL.old, true, 2);
        drawCurve(segSn, COL.S, false, 3);
        drawCurve(segD0, COL.D, false, 3);
        curveLabel(segS0, 'S', COL.old, R ? -1 : 1);
        curveLabel(segSn, 'S′', COL.S, R ? 1 : -1);
        curveLabel(segD0, 'D', COL.D, 1);
      }
      // Arrow from old curve to new curve
      const Pa = isD ? 72 : 30;
      const qOld = isD ? qd(k.a0, Pa) : qs(k.c0, Pa);
      const qNew = isD ? qd(k.a, Pa) : qs(k.c, Pa);
      const dirSign = qNew > qOld ? 1 : -1;
      arrow(xC(qOld) + dirSign * px(5), yC(Pa), xC(qNew) - dirSign * px(5), yC(Pa), COL.ink, 2);
    } else {
      drawCurve(segD0, COL.D, false, 3);
      drawCurve(segS0, COL.S, false, 3);
      curveLabel(segD0, 'D', COL.D, 1);
      curveLabel(segS0, 'S', COL.S, 1);
    }

    // Equilibrium points
    function dot(Q, P, hollow, ring) {
      const x = xC(Q), y = yC(P);
      ctx.save(); ctx.setLineDash([]);
      if (ring) {
        ctx.strokeStyle = COL.ink; ctx.lineWidth = px(2.5);
        ctx.beginPath(); ctx.arc(x, y, px(10), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(x, y, px(5), 0, Math.PI * 2);
      if (hollow) { ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = px(2); ctx.stroke(); }
      else { ctx.fillStyle = COL.ink; ctx.fill(); }
      ctx.restore();
    }
    dot(e1.Q, e1.P, shifted, own && step >= 4);
    if (!own && step >= 4) dot(g.e2.Q, g.e2.P, false, false);

    // Own-price: arrow along the price axis from P₀ to P₁
    if (own && step >= 4) {
      const ax = p.l + px(12);
      const dirSign = e1.P > g.Pb ? -1 : 1; // pixel direction toward P₁
      arrow(ax, yC(g.Pb), ax, yC(e1.P) - dirSign * px(3), COL.ink, 2.5);
    }

    // In-plot text (curve labels, Shortage/Surplus) with a light halo
    texts.forEach(t => {
      ctx.font = t.font; ctx.textAlign = t.align; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.strokeStyle = COL.halo; ctx.lineWidth = px(4);
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color; ctx.fillText(t.text, t.x, t.y);
    });
    ctx.restore(); // end clip

    // ── Axis labels, nudged apart (≥18 CSS px) ──
    const labFont = n => font(700, n);
    function labWidth(lab) {
      ctx.font = labFont(12);
      let w = ctx.measureText(lab.base).width;
      if (lab.sup) { ctx.font = labFont(8.5); w += ctx.measureText(lab.sup).width; }
      return w;
    }
    function drawLab(lab, x, y, align) {
      const w = labWidth(lab);
      let x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = COL.ink;
      ctx.font = labFont(12); ctx.fillText(lab.base, x0, y);
      if (lab.sup) {
        const bw = ctx.measureText(lab.base).width;
        ctx.font = labFont(8.5); ctx.fillText(lab.sup, x0 + bw + px(0.5), y - fpx(5));
      }
    }
    function spread(items, lo, hi, gapFn) {
      items.sort((a, b) => a.pos - b.pos);
      items.forEach(it => { it.at = it.pos; });
      for (let iter = 0; iter < 40; iter++) {
        let moved = false;
        for (let i = 1; i < items.length; i++) {
          const need = gapFn(items[i - 1], items[i]) - (items[i].at - items[i - 1].at);
          if (need > 0.5) { items[i - 1].at -= need / 2; items[i].at += need / 2; moved = true; }
        }
        items.forEach(it => { it.at = Math.min(hi, Math.max(lo, it.at)); });
        if (!moved) break;
      }
    }
    const minGap = px(18);
    spread(yLabels, p.t + fpx(6), bottom - fpx(6), () => Math.max(minGap, fpx(15)));
    spread(xLabels, p.l + px(4), right, (a, b) => Math.max(minGap, (labWidth(a.lab) + labWidth(b.lab)) / 2 + px(6)));
    yLabels.forEach(l => drawLab(l.lab, p.l - px(6), l.at, 'right'));
    xLabels.forEach(l => drawLab(l.lab, l.at, bottom + px(6) + fpx(7), 'center'));
  }

  // ── Plain-language description of what the graph shows ──
  let lastDesc = '';
  function updateGraphDesc() {
    let t;
    if (!current) {
      t = 'Supply and demand graph. No scenario is loaded yet.';
    } else {
      const g = geometry(current);
      const own = current.type === 'own';
      const parts = ['The graph shows a downward-sloping demand curve D in blue and an upward-sloping supply curve S in amber, with price on the vertical axis and quantity on the horizontal axis.',
        'They cross at the equilibrium, price P₁ and quantity Q₁, with dashed guides to both axes.'];
      if (own) {
        parts.push(`A dashed horizontal line marks the price P₀, ${current.pos} P₁.`);
        if (step >= 3) {
          const sh = g.qD > g.qS;
          parts.push(`At P₀, quantity ${sh ? 'demanded' : 'supplied'} is larger than quantity ${sh ? 'supplied' : 'demanded'}, so there is a ${sh ? 'shortage' : 'surplus'}, shown as a shaded band labeled “${sh ? 'Shortage' : 'Surplus'}”, with dashed guides down to quantity demanded and quantity supplied on the quantity axis. No curve has moved.`);
        }
        if (step >= 4) {
          const up = g.Pb < g.e1.P;
          parts.push(`An arrow on the price axis points from P₀ ${up ? 'up' : 'down'} to P₁: the price ${up ? 'rises' : 'falls'} back to the equilibrium, which is circled where D and S cross.`);
        }
      } else {
        const isD = current.side === 'D', R = current.dir === 'R';
        const cv = isD ? 'Demand' : 'Supply', L = isD ? 'D' : 'S', other = isD ? 'Supply curve S' : 'Demand curve D';
        if (step >= 2) {
          parts.push(`${cv} has shifted ${R ? 'right' : 'left'}: the original curve ${L} is now a dashed gray line and the new curve ${L}′ is solid, with an arrow pointing ${R ? 'right' : 'left'} from ${L} to ${L}′. ${other} has not moved. The old equilibrium is now an open circle.`);
        }
        if (step >= 3) {
          const sh = g.qD > g.qS;
          parts.push(`At the old price P₁, quantity demanded on ${isD ? 'D′' : 'D'} is ${sh ? 'larger' : 'smaller'} than quantity supplied on ${isD ? 'S' : 'S′'}, so there is a ${sh ? 'shortage' : 'surplus'}, shown as a shaded band labeled “${sh ? 'Shortage' : 'Surplus'}” at P₁.`);
        }
        if (step >= 4) {
          const e2 = g.e2, e1 = g.e1;
          parts.push(`The new equilibrium is where ${isD ? 'D′ crosses S' : 'D crosses S′'}, at price P₂, ${e2.P > e1.P ? 'above' : 'below'} P₁, and quantity Q₂, ${e2.Q > e1.Q ? 'larger' : 'smaller'} than Q₁. The P₁ and Q₁ guides stay for comparison.`);
        }
      }
      t = parts.join(' ');
    }
    if (t !== lastDesc) { els.desc.textContent = t; lastDesc = t; }
  }

  let _resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(redraw, 80);
  });

  // ── Start: ?scenario=<id> opens a given scenario (for instructors) ──
  const want = new URLSearchParams(location.search).get('scenario');
  newScenario(ALL.find(s => s.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
