// app.js — Hire One More?
// Practice lab: one firm at a time, two tap-to-answer questions, no score,
// unlimited tries. Every answer is computed here from the item's numbers.
//
// The rule: hire one more worker if P × MP_L > W, one fewer if P × MP_L < W,
// stop where P × MP_L = W (the same as MP_L = W/P). Capital: the same with R.
// When no worker breaks even exactly, keep hiring as long as the next
// worker's P × MP_L is at least W.
//
// The model (answers, choices, feedback) is pure and is also exposed as
// HM_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Hire One More?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const TOL = 1e-9;
  const cmp = (a, b) => (a > b + TOL ? 1 : a < b - TOL ? -1 : 0);

  // ── Number formats ─────────────────────────────────────────────────
  const round2 = n => Math.round(n * 100) / 100;
  const isWhole = n => Math.abs(n - Math.round(n)) < TOL;
  const exact2 = n => Math.abs(n - round2(n)) < TOL;
  // Goods: whole numbers as is, others to at most two decimals (4.5, 1.67).
  const num = n => (isWhole(n) ? String(Math.round(n)) : String(round2(n)));
  // Dollars: $8, $0.50, $4.50.
  const money = n => (n < 0 ? '−' : '') + '$' +
    (isWhole(n) ? String(Math.round(Math.abs(n))) : Math.abs(n).toFixed(2));
  // "= 8" when exact, "≈ 1.67" when rounded.
  const eqs = n => (exact2(n) ? '= ' : '≈ ') + num(n);
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th'
    : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));

  // ── Payments ───────────────────────────────────────────────────────
  const isK = it => it.factor === 'K';
  // Nominal payment in dollars: W, R, or P × (W/P).
  const nominalPay = it => (it.W != null ? it.W : it.R != null ? it.R : it.P * it.w);
  // Real payment in goods: W/P (or R/P).
  const realPay = it => (it.w != null ? it.w : nominalPay(it) / it.P);
  // The same item after the Question 2 change.
  const changed = (it, change) => Object.assign({}, it, change);
  function q2Item(it) {
    if (it.kind === 'table') return changed(it, it.W2 != null ? { W: it.W2 } : { w: it.w2 });
    if (it.kind === 'graph' && it.q2.type === 'count') return changed(it, it.q2.change);
    return it;
  }

  // Words that change between labor and capital.
  function terms(it) {
    return isK(it) ? {
      MP: 'MP<sub>K</sub>', pay: 'R', real: 'R/P', realName: 'real rental rate',
      payName: 'rental rate', more: 'Rent one more unit of capital',
      fewer: 'Rent one fewer unit', keep: 'Keep the same amount'
    } : {
      MP: 'MP<sub>L</sub>', pay: 'W', real: 'W/P', realName: 'real wage',
      payName: 'wage', more: 'Hire one more worker',
      fewer: 'Hire one fewer worker', keep: 'Keep the same number'
    };
  }

  // ── Answers ────────────────────────────────────────────────────────
  const DIR = { 1: 'more', '-1': 'fewer', 0: 'keep' };
  // One decision: compare MP with the real payment (same as P × MP with W).
  const stepAnswer = it => DIR[cmp(it.mp, realPay(it))];
  // How many: the last worker whose MP is at least the real payment.
  function howMany(it) {
    const real = realPay(it);
    let n = 0;
    it.mp.forEach((m, i) => { if (cmp(m, real) >= 0) n = i + 1; });
    return n;
  }
  // Profit a worker adds: P × MP − W.
  const profitOf = (it, k) => it.P * it.mp[k - 1] - nominalPay(it);

  function answer(it, qi) {
    if (it.kind === 'step') return stepAnswer(it);
    if (qi === 0) return String(howMany(it));
    if (it.kind === 'graph' && it.q2.type === 'profit') return String(profitOf(it, it.q2.worker));
    return String(howMany(q2Item(it)));
  }

  // Question 1 numbers for tables and graphs: the answer, 1, the answer − 1,
  // and the last row, in ascending order.
  function countChoices(it) {
    const n = howMany(it);
    return [n, 1, n - 1, it.mp.length].sort((a, b) => a - b);
  }

  // ── Feedback text (may contain <sub>) ──────────────────────────────
  const unitWord = it => (isK(it) ? 'unit' : 'worker');

  // What one item brings in and costs, in the item's own form.
  function stepIntro(it) {
    const T = terms(it), u = unitWord(it);
    if (it.form === 'dollars') {
      return `This ${u} brings in P × ${T.MP} = ${money(it.P)} × ${num(it.mp)} = ` +
        `${money(it.P * it.mp)} and costs ${T.pay} = ${money(nominalPay(it))}.`;
    }
    return `This ${u} produces ${T.MP} = ${num(it.mp)} ${it.good} and costs ` +
      `${T.real} ${eqs(realPay(it))} ${it.good}.`;
  }
  function stepEnding(it, key) {
    const verb = isK(it) ? 'Renting' : 'Hiring';
    return {
      more: `${verb} one more adds to profit.`,
      fewer: `${verb} one fewer raises profit.`,
      keep: `This ${unitWord(it)} breaks even: profit is as large as it can be.`
    }[key];
  }
  function stepWrong1(it, key) {
    if (it.trap && it.trap[key]) return it.trap[key];
    const T = terms(it), k = isK(it), u = unitWord(it);
    const benefit = it.form === 'dollars' ? `P × ${T.MP}` : T.MP;
    const cost = it.form === 'dollars' ? T.pay : T.real;
    const they = k ? 'it' : 'they', cost3 = k ? 'costs' : 'cost';
    if (key === 'more') {
      return `Compare what the ${u} brings in, ${benefit}, with what the ${u} costs, ${cost}. ` +
        `Does this ${u} bring in more than ${they} ${cost3}?`;
    }
    if (key === 'fewer') {
      return `Compare ${benefit} with ${cost}. Is this ${u} losing the firm money?`;
    }
    return `Keep the same ${k ? 'amount' : 'number'} only when ${benefit} = ${cost} exactly. Are they equal here?`;
  }

  // Tables and graphs: the right answer explained, for item `it` (which may
  // be the Question 2 version of the item).
  function countRight(it) {
    const T = terms(it), n = howMany(it), m = it.mp[n - 1];
    const dollars = it.form === 'dollars';
    const payStr = dollars ? `${T.pay} = ${money(nominalPay(it))}` : `${T.real} ${eqs(realPay(it))}`;
    const hasNext = n < it.mp.length;
    const nextVal = hasNext ? (dollars ? money(it.P * it.mp[n]) : num(it.mp[n])) : '';
    if (isK(it)) {
      const at = dollars
        ? `P × ${T.MP} = ${money(it.P)} × ${num(m)} = ${money(it.P * m)}, equal to ${payStr}`
        : `${T.MP} (${num(m)}) equals ${payStr}`;
      return `The ${ord(n)} unit's ${at}: it adds exactly what it costs, so the firm rents it and stops.` +
        (hasNext ? ` The ${ord(n + 1)} unit would add only ${nextVal}, less than ${payStr}.` : '');
    }
    const at = dollars
      ? `P × ${T.MP} = ${money(it.P)} × ${num(m)} = ${money(it.P * m)} = ${T.pay}`
      : `${T.MP} = ${T.real} ${eqs(realPay(it))}`;
    return `Worker ${n} brings in exactly what they cost (${at}), so the firm hires them and stops.` +
      (hasNext ? ` Worker ${n + 1} would bring in only ${nextVal}, less than ${payStr}.` : '');
  }

  // The rule "keep going while the next one covers its cost", for item `it`.
  function keepRule(it, isNew) {
    const T = terms(it), dollars = it.form === 'dollars';
    const lhs = dollars ? `P × ${T.MP}` : T.MP;
    const rhs = !isNew ? (dollars ? T.pay : T.real)
      : dollars ? `the new ${T.payName}, ${T.pay} = ${money(nominalPay(it))}`
        : `the new ${T.realName}, ${T.real} ${eqs(realPay(it))}`;
    return `Keep ${isK(it) ? 'renting' : 'hiring'} as long as ${lhs} is at least ${rhs}.`;
  }

  // Wrong taps on a count question, by the kind of mistake.
  function countWrong(it, kind, isNew) {
    const n = howMany(it), k = isK(it);
    if (kind === 'old') {
      return k
        ? 'The rental rate changed, so the break-even unit changed. Compare each unit with the new rental rate.'
        : 'The wage changed, so the break-even worker changed. Compare each worker with the new wage.';
    }
    if (kind === 'before') {
      return (k
        ? `Look at the ${ord(n)} unit: it adds exactly what it costs. It breaks even, so the firm rents it. `
        : `Look at worker ${n}: they bring in exactly what they cost. They break even, so the firm hires them. `) +
        keepRule(it, isNew);
    }
    if (kind === 'first') {
      return k
        ? 'The 1st unit adds the most profit, but the next ones still bring in more than they cost. Keep renting as long as the next unit brings in at least what it costs.'
        : 'The 1st worker adds the most profit, but the next ones still bring in more than they cost. Keep hiring as long as the next worker brings in at least what they cost.';
    }
    if (kind === 'all') {
      return k
        ? 'Renting every unit makes the most output, not the most profit. Does the last unit bring in as much as it costs?'
        : 'Hiring everyone makes the most output, not the most profit. Does the last worker bring in as much as they cost?';
    }
    const T = terms(it);
    return it.form === 'dollars'
      ? `Compare each ${unitWord(it)}'s P × ${T.MP} with the new ${T.payName}, one at a time.`
      : `Compare each ${unitWord(it)}'s ${T.MP} with the new ${T.realName}, one at a time.`;
  }

  // Classify a wrong number on a count question.
  function countKind(it, v, qi) {
    const n = howMany(qi === 0 ? it : q2Item(it)), last = it.mp.length;
    if (qi === 1 && v === howMany(it)) return 'old';
    if (v === n - 1) return 'before';
    if (qi === 0 && v === 1) return 'first';
    if (v === last) return 'all';
    return 'other';
  }

  // ── Questions ──────────────────────────────────────────────────────
  // question(it, qi) → { heading, choices: [{ key, html }], answer }
  function question(it, qi) {
    const T = terms(it), k = isK(it);
    if (it.kind === 'step') {
      if (qi === 0) {
        return {
          heading: k
            ? 'Should the firm rent one more unit of capital, rent one fewer, or keep the same amount?'
            : 'Should the firm hire one more worker, hire one fewer, or keep the same number?',
          choices: ['more', 'fewer', 'keep'].map(key => ({ key, html: T[key] })),
          answer: answer(it, 0)
        };
      }
      const toGoods = it.form === 'dollars';
      const [l, r] = toGoods ? [T.MP, T.real] : [`P × ${T.MP}`, T.pay];
      return {
        heading: toGoods ? 'Now say it in goods. Which is true?'
          : `Now say it in dollars. Output sells for ${money(it.P)} each. Which is true?`,
        choices: [['more', '>'], ['fewer', '<'], ['keep', '=']]
          .map(([key, op]) => ({ key, html: `${l} ${op} ${r}` })),
        answer: answer(it, 1)
      };
    }

    const nums = vals => vals.slice().sort((a, b) => a - b);
    if (qi === 0) {
      const heading = it.kind === 'table'
        ? 'How many workers does the firm hire?'
        : k ? 'Read the graph. How many units of capital does the firm rent?'
          : 'Read the graph. How many workers does the firm hire?';
      return {
        heading,
        choices: countChoices(it).map(v => ({ key: String(v), html: String(v) })),
        answer: answer(it, 0)
      };
    }
    if (it.kind === 'table') {
      const heading = it.W2 != null
        ? `The wage changes to ${money(it.W2)}. How many workers now?`
        : `The real wage changes to W/P = ${num(it.w2)}. How many workers now?`;
      return {
        heading,
        choices: nums(it.q2Choices).map(v => ({ key: String(v), html: String(v) })),
        answer: answer(it, 1)
      };
    }
    const fmt = it.q2.type === 'profit' ? money : String;
    return {
      heading: it.q2.prompt,
      choices: nums(it.q2.choices.map(c => c.value))
        .map(v => ({ key: String(v), html: fmt(v) })),
      answer: answer(it, 1)
    };
  }

  // Feedback for tapping `key` on question `qi` → { correct, html }
  function feedback(it, qi, key) {
    const correct = key === answer(it, qi);
    let html;
    if (it.kind === 'step') {
      if (qi === 0) {
        html = correct ? `${stepIntro(it)} ${stepEnding(it, key)}` : stepWrong1(it, key);
      } else {
        const T = terms(it);
        if (it.form === 'dollars') {
          html = correct
            ? `${T.real} = ${money(nominalPay(it))} ÷ ${money(it.P)} ${eqs(realPay(it))} ${it.good}, and ${T.MP} = ${num(it.mp)} ${it.good}. Comparing in goods gives the same answer as comparing in dollars.`
            : `First find the ${T.realName}, ${T.real} = ${money(nominalPay(it))} ÷ ${money(it.P)}. Then compare it with ${T.MP} = ${num(it.mp)}.`;
        } else {
          const nom = k => (k ? `The nominal rental rate is R = P × (R/P)` : `The nominal wage is W = P × (W/P)`);
          html = correct
            ? `P × ${T.MP} = ${money(it.P)} × ${num(it.mp)} = ${money(it.P * it.mp)}, and ${T.pay} = ${money(it.P)} × ${num(realPay(it))} = ${money(nominalPay(it))}. Same comparison, in dollars.`
            : `${nom(isK(it))} = ${money(it.P)} × ${num(realPay(it))}. Compare it with P × ${T.MP}.`;
        }
      }
    } else if (qi === 0) {
      html = correct ? countRight(it) : countWrong(it, countKind(it, Number(key), 0), false);
    } else if (it.kind === 'table') {
      const it2 = q2Item(it);
      html = correct ? countRight(it2) : countWrong(it2, countKind(it, Number(key), 1), true);
    } else {
      const c = it.q2.choices.find(x => String(x.value) === key);
      html = correct ? it.q2.right
        : (c && c.fb) || countWrong(q2Item(it), countKind(it, Number(key), 1), true);
    }
    return { correct, html };
  }

  root.HM_MODEL = {
    LAB_LABEL, TOL, cmp, num, money, ord, nominalPay, realPay, q2Item,
    stepAnswer, howMany, profitOf, answer, countChoices, question, feedback
  };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    itemCard: $('itemCard'), itemDesc: $('itemDesc'), tableBox: $('tableBox'),
    graphBlock: $('graphBlock'), graphTitle: $('graphTitle'),
    graphWrap: $('graphWrap'), graphCanvas: $('graphCanvas'), graphDesc: $('graphDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn'), status: $('status')
  };

  const DATA = root.HM_DATA;
  if (!DATA || !Array.isArray(DATA.items) || !DATA.items.length) {
    els.itemDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.items;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // item
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly
  let solved = [false, false]; // which questions are answered (for the graph)

  const setStatus = msg => { els.status.textContent = msg; };

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Items: at random, never the one just shown ─────────────────────
  function pickItem() {
    const options = ALL.filter(it => !current || it.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function renderTable(it) {
    const rows = it.mp.map((m, i) =>
      `<tr><th scope="row">${ord(i + 1)}</th><td>${num(m)}</td></tr>`).join('');
    return `<table class="mp-table">
      <caption>What each worker adds: marginal product of labor, in ${it.good}</caption>
      <thead><tr><th scope="col">Worker</th><th scope="col">MP<sub>L</sub> (${it.good})</th></tr></thead>
      <tbody>${rows}</tbody></table>`;
  }

  function newItem(it) {
    current = it || pickItem();
    qi = 0;
    solved = [false, false];
    els.itemDesc.innerHTML = current.desc;

    const isTable = current.kind === 'table', isGraph = current.kind === 'graph';
    els.tableBox.innerHTML = isTable ? renderTable(current) : '';
    els.tableBox.classList.toggle('hidden', !isTable);
    els.graphBlock.classList.toggle('hidden', !isGraph);
    if (isGraph) els.graphTitle.innerHTML = current.graphTitle;
    els.results.classList.add('hidden');
    renderQuestion();
    redraw();
  }

  // Focus goes to the question, but the new firm must be on screen too.
  function showNewItem() {
    newItem();
    els.qHeading.focus({ preventScroll: true });
    els.itemCard.scrollIntoView({ block: 'start' });
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = question(current, qi);
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.innerHTML = q.heading;
    els.choices.innerHTML = q.choices.map(c => `
      <button type="button" class="choice" data-k="${c.key}">
        <span class="choiceText">${c.html}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
    setStatus(`Question ${qi + 1} of 2: tap the answer you think is right.`);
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
    const fb = feedback(current, qi, k);

    if (!fb.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span> ${fb.html}`;
      setStatus('Not quite. Read the hint, then tap another answer.');
      return;
    }

    answered = true;
    solved[qi] = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span> ${fb.html}` +
      (qi === 1 ? '<span class="sr-only"> The takeaway is below.</span>' : '');
    if (qi === 1) {
      els.takeaway.innerHTML = current.takeaway;
      els.results.classList.remove('hidden');
    }
    redraw();

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New firm';
    els.nextBtn.classList.remove('hidden');
    setStatus(qi === 0 ? 'Correct. Tap Next question.' : 'Correct. Read the takeaway, then tap New firm.');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); els.qHeading.focus(); }
    else showNewItem();
  });
  els.newBtn.addEventListener('click', showNewItem);

  // ════════════════════════════════════════════════════════════════════
  //  GRAPH (graph items only)
  // ════════════════════════════════════════════════════════════════════
  const COL = {
    ink: '#1f2937', muted: '#596878', grid: 'rgba(31,41,55,0.08)',
    axis: '#374151', dot: '#2f5d7c', line: '#b42318', line2: '#8c4800',
    guide: 'rgba(55,65,81,0.6)'
  };
  const PAD = { l: 52, r: 16, t: 16, b: 48 }; // CSS px
  let _fs = 1;

  function setupCanvas(canvas, wrap) {
    const dpr = window.devicePixelRatio || 1;
    const rect = wrap.getBoundingClientRect();
    const W = Math.round(rect.width * dpr);
    const H = Math.round(rect.height * dpr);
    if (!W || !H) return null;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W; canvas.height = H;
    }
    return { ctx: canvas.getContext('2d'), dpr, W, H };
  }

  function makeCoords(W, H, dpr, xMax, yMax) {
    // Left and bottom padding grow with the font scale so axis text never collides.
    const g = Math.max(1, _fs);
    const p = { l: PAD.l * dpr * g, r: PAD.r * dpr, t: PAD.t * dpr, b: PAD.b * dpr * g };
    const PW = W - p.l - p.r, PH = H - p.t - p.b;
    return {
      xC: x => p.l + (x / xMax) * PW,
      yC: y => H - p.b - (y / yMax) * PH,
      p, PW, PH
    };
  }

  function snapUp(raw) {
    const s = [5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120,
      150, 200, 250, 300, 400, 500, 600, 800, 1000];
    return s.find(v => v >= raw) || Math.ceil(raw / 100) * 100;
  }
  const font = (n, dpr, w) => `${w || 600} ${Math.round(n * dpr * _fs)}px "Inter",sans-serif`;

  // Text with subscripts: "P × MP_L" draws the L as a subscript.
  function subParts(s) {
    const out = [];
    s.split(/_(\w)/).forEach((t, i) => { if (t) out.push({ t, sub: i % 2 === 1 }); });
    return out;
  }
  function subTextWidth(ctx, parts, n, dpr, w) {
    return parts.reduce((sum, pt) => {
      ctx.font = font(pt.sub ? n * 0.75 : n, dpr, w);
      return sum + ctx.measureText(pt.t).width;
    }, 0);
  }
  function drawSubText(ctx, s, x, y, n, dpr, w, color, align) {
    const parts = subParts(s);
    const tw = subTextWidth(ctx, parts, n, dpr, w);
    let cx = align === 'right' ? x - tw : align === 'center' ? x - tw / 2 : x;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    parts.forEach(pt => {
      ctx.font = font(pt.sub ? n * 0.75 : n, dpr, w);
      const yy = pt.sub ? y + n * 0.3 * dpr * _fs : y;
      ctx.lineWidth = 4 * dpr; ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeText(pt.t, cx, yy);
      ctx.fillStyle = color; ctx.fillText(pt.t, cx, yy);
      cx += ctx.measureText(pt.t).width;
    });
    return tw;
  }

  const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

  // What the graph shows, given which questions are answered.
  function graphModel(it) {
    const dollars = it.form === 'dollars';
    const yOf = m => (dollars ? it.P * m : m);
    const fmt = v => (dollars ? money(v) : num(v));
    const lines = [{ y: dollars ? nominalPay(it) : realPay(it), label: it.lineLabel, color: COL.line, dash: [8, 6] }];
    const rings = [];
    let guide = null;
    if (solved[0]) {
      const n = howMany(it);
      rings.push(n);
      guide = n;
    }
    if (solved[1] && it.q2.type === 'count') {
      const it2 = q2Item(it);
      lines.push({ y: dollars ? nominalPay(it2) : realPay(it2), label: it.q2.lineLabel, color: COL.line2, dash: [3, 4] });
      rings.push(howMany(it2));
    }
    const pts = it.mp.map((m, i) => ({ x: i + 1, y: yOf(m), text: fmt(yOf(m)) }));
    const series = dollars ? `P × MP_${it.factor}` : `MP_${it.factor}`;
    return { dollars, pts, lines, rings, guide, series, fmt };
  }

  function drawGraph() {
    const it = current;
    const S = setupCanvas(els.graphCanvas, els.graphWrap);
    if (!S) return;
    const { ctx, dpr, W, H } = S;
    const G = graphModel(it);
    const xMax = it.mp.length + 1;
    const yMax = snapUp(Math.max(...G.pts.map(pt => pt.y), ...G.lines.map(l => l.y)) * 1.08);
    const { xC, yC, p } = makeCoords(W, H, dpr, xMax, yMax);
    ctx.clearRect(0, 0, W, H);

    // grid + y ticks (about 4–6 ticks)
    const ys = [1, 2, 5, 10, 20, 25, 50, 100, 200].find(v => v >= yMax / 6) || 10;
    ctx.font = font(11, dpr, 400);
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = 0; v <= yMax + 1e-9; v += ys) {
      const y = yC(v);
      ctx.strokeStyle = COL.grid; ctx.lineWidth = 1 * dpr;
      ctx.beginPath(); ctx.moveTo(p.l, y); ctx.lineTo(W - p.r, y); ctx.stroke();
      ctx.fillStyle = COL.muted;
      ctx.fillText(G.dollars ? money(v) : String(v), p.l - 8 * dpr, y);
    }
    // x ticks every whole number
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let v = 0; v <= xMax; v++) {
      const x = xC(v);
      ctx.strokeStyle = COL.axis; ctx.lineWidth = 1 * dpr;
      ctx.beginPath(); ctx.moveTo(x, H - p.b); ctx.lineTo(x, H - p.b + 4 * dpr); ctx.stroke();
      ctx.fillStyle = COL.muted; ctx.fillText(String(v), x, H - p.b + 7 * dpr);
    }
    // axes
    ctx.strokeStyle = COL.axis; ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath(); ctx.moveTo(p.l, p.t); ctx.lineTo(p.l, H - p.b); ctx.lineTo(W - p.r, H - p.b); ctx.stroke();
    // axis labels
    ctx.font = font(11, dpr, 600); ctx.fillStyle = COL.ink;
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(isK(it) ? 'Units of capital (K)' : 'Workers (L)', p.l + (W - p.l - p.r) / 2, H - 4 * dpr);
    ctx.save();
    ctx.translate(4 * dpr, p.t + (H - p.t - p.b) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = 'top';
    ctx.fillText(it.yLabel, 0, 0);
    ctx.restore();

    // Clipped drawing: payment lines and the guide.
    ctx.save();
    ctx.beginPath(); ctx.rect(p.l, p.t, W - p.l - p.r, H - p.t - p.b); ctx.clip();
    G.lines.forEach(l => {
      ctx.strokeStyle = l.color; ctx.lineWidth = 2.5 * dpr;
      ctx.setLineDash(l.dash.map(d => d * dpr));
      ctx.beginPath(); ctx.moveTo(p.l, yC(l.y)); ctx.lineTo(W - p.r, yC(l.y)); ctx.stroke();
    });
    if (G.guide) {
      const pt = G.pts[G.guide - 1];
      ctx.strokeStyle = COL.guide; ctx.lineWidth = 1.5 * dpr;
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath(); ctx.moveTo(xC(pt.x), yC(pt.y)); ctx.lineTo(xC(pt.x), H - p.b); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // Things labels must not cover.
    const lblN = 11, lblH = 15 * dpr * _fs;
    const placed = [];       // label boxes
    const ringed = new Set(G.rings);
    const dots = G.pts.map(pt => {
      const r = (ringed.has(pt.x) ? 13 : 7) * dpr;
      return { x: xC(pt.x) - r, y: yC(pt.y) - r, w: 2 * r, h: 2 * r };
    });
    const lineBands = G.lines.map(l => ({ x: p.l, y: yC(l.y) - 2 * dpr, w: W - p.l - p.r, h: 4 * dpr }));
    // Room for labels: the plot plus the right padding.
    const room = { x: p.l + 2 * dpr, y: 2 * dpr, w: W - p.l - 4 * dpr, h: H - p.b - 4 * dpr };
    const area = (a, b) =>
      Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
      Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    // The candidate box that covers the least: other labels worst, then dots,
    // then lines; leaving the plot is worst of all. Ties go to the earlier one.
    function bestBox(cands, avoidDots) {
      let best = null, bestS = Infinity;
      cands.forEach(b => {
        let sc = (b.w * b.h - area(b, room)) * 50;
        placed.forEach(o => { sc += area(b, o) * 10; });
        avoidDots.forEach(o => { sc += area(b, o) * 5; });
        lineBands.forEach(o => { sc += area(b, o); });
        if (sc < bestS - 1e-6) { best = b; bestS = sc; }
      });
      return best;
    }

    // Line labels at the right end, just above (or below) their line.
    ctx.font = font(12, dpr, 700);
    G.lines.forEach(l => {
      const tw = ctx.measureText(l.label).width, x = W - p.r - 4 * dpr - tw;
      const box = bestBox([yC(l.y) - 4 * dpr - lblH, yC(l.y) + 4 * dpr]
        .map(y => ({ x, y, w: tw, h: lblH })), dots);
      placed.push(box);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4 * dpr; ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeText(l.label, box.x, box.y + lblH / 2);
      ctx.fillStyle = l.color; ctx.fillText(l.label, box.x, box.y + lblH / 2);
    });

    // Series label (the dots), top right.
    const sw = subTextWidth(ctx, subParts(G.series), 12, dpr, 700) + 14 * dpr;
    const sBox = { x: W - p.r - 4 * dpr - sw, y: p.t + 2 * dpr, w: sw, h: lblH };
    if (!placed.some(o => overlaps(sBox, o)) && !dots.some(o => overlaps(sBox, o))) {
      placed.push(sBox);
      ctx.fillStyle = COL.dot;
      ctx.beginPath(); ctx.arc(sBox.x + 4 * dpr, sBox.y + lblH / 2, 4 * dpr, 0, Math.PI * 2); ctx.fill();
      drawSubText(ctx, G.series, sBox.x + 12 * dpr, sBox.y + lblH / 2, 12, dpr, 700, COL.dot, 'left');
    }

    // Rings around the hired point(s).
    G.rings.forEach((n, i) => {
      const pt = G.pts[n - 1];
      ctx.strokeStyle = i === 0 ? COL.ink : COL.line2; ctx.lineWidth = 2 * dpr;
      ctx.setLineDash(i === 0 ? [] : [3 * dpr, 3 * dpr]);
      ctx.beginPath(); ctx.arc(xC(pt.x), yC(pt.y), 11 * dpr, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.setLineDash([]);

    // Dots.
    G.pts.forEach(pt => {
      ctx.fillStyle = COL.dot; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * dpr;
      ctx.beginPath(); ctx.arc(xC(pt.x), yC(pt.y), 5.5 * dpr, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    });

    // Value labels: above the dot if there is room, else the freest spot nearby.
    ctx.font = font(lblN, dpr, 700);
    G.pts.forEach((pt, i) => {
      const X = xC(pt.x), Y = yC(pt.y), tw = ctx.measureText(pt.text).width;
      const gap = (ringed.has(pt.x) ? 15 : 9) * dpr;
      const cands = [
        { x: X - tw / 2, y: Y - gap - lblH },
        { x: X + gap, y: Y - lblH - 2 * dpr },
        { x: X + gap, y: Y - lblH / 2 },
        { x: X - gap - tw, y: Y - lblH / 2 },
        { x: X - tw / 2, y: Y + gap },
        { x: X - gap - tw, y: Y - lblH - 2 * dpr },
        { x: X + gap, y: Y + 2 * dpr },
        { x: X - tw / 2, y: Y - gap - 2 * lblH }
      ].map(c => ({ x: c.x, y: c.y, w: tw, h: lblH }));
      const box = bestBox(cands, dots.filter((_, j) => j !== i));
      placed.push(box);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4 * dpr; ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeText(pt.text, box.x, box.y + lblH / 2);
      ctx.fillStyle = COL.ink; ctx.fillText(pt.text, box.x, box.y + lblH / 2);
    });
  }

  // ── Screen-reader description ───────────────────────────────────────
  function updateGraphDesc() {
    if (!current || current.kind !== 'graph') { els.graphDesc.textContent = ''; return; }
    const it = current, G = graphModel(it), k = isK(it);
    const u = k ? 'unit' : 'worker', U = k ? 'Unit' : 'Worker';
    const mpName = k ? 'MPK, the marginal product of capital' : 'MPL, the marginal product of labor';
    const series = G.dollars ? `P × ${mpName}` : mpName;
    const xMax = it.mp.length + 1;
    let s = `Graph: ${els.graphTitle.textContent}. ` +
      `Horizontal axis: ${k ? 'units of capital (K)' : 'workers (L)'}, 0 to ${xMax}. ` +
      `Vertical axis: ${it.yLabel.toLowerCase()}. ` +
      `One dot per ${u} shows ${series}: ` +
      G.pts.map(pt => `${u} ${pt.x}, ${pt.text}`).join('; ') + '. ' +
      `A dashed horizontal line shows ${it.lineLabel}.`;
    if (solved[0]) {
      const n = howMany(it);
      s += ` Answered: the firm stops at ${u} ${n}, ringed, whose point (${G.pts[n - 1].text}) is on the line.`;
    }
    if (solved[1] && it.q2.type === 'count') {
      const n2 = howMany(q2Item(it));
      s += ` A second dashed line shows ${it.q2.lineLabel}. ${U} ${n2} is ringed: with the new line the firm stops there.`;
    }
    els.graphDesc.textContent = s;
  }

  function redraw() {
    _fs = Math.max(0.75, Math.min(2.5,
      parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
    if (current && current.kind === 'graph') {
      // Large text needs a taller plot so labels keep their room.
      els.graphWrap.style.aspectRatio = _fs > 1.2 ? '0.9 / 1' : '';
      drawGraph();
    }
    updateGraphDesc();
  }

  let _resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(redraw, 80);
  });

  // ── Start: ?item=<id> opens a given item (for instructors) ─────────
  const want = new URLSearchParams(location.search).get('item');
  newItem(ALL.find(it => it.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
