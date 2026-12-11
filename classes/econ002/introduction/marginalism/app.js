// app.js — Marginal Benefit and Marginal Cost
// One multiple-choice question at a time about a three-panel graph
// (totals, net benefit, marginals).
// Disc mode (?disc=1): 5 questions of five different types, two-attempt flow,
// session score recording. Normal mode: unlimited questions.

(function () {
  'use strict';

  const DISC_MODE = new URLSearchParams(location.search).get('disc') === '1';

  function startApp() {
    // ── DOM refs ────────────────────────────────────────────────────────────
    const $ = (id) => document.getElementById(id);
    const els = {
      newBtn:   $('newBtn'),
      nextBtn:  $('nextBtn'),
      whyBtn:   $('whyBtn'),
      status:   $('status'),
      ctxTitle: $('ctxTitle'),
      ctxSetup: $('ctxSetup'),
      qKicker:  $('qKicker'),
      qTitle:   $('qTitle'),
      choices:  $('choices'),
      feedback: $('feedback'),
      whyBox:   $('whyBox'),
      score:    $('score'),
      totTitle: $('totTitle'),
      nbTitle:  $('nbTitle'),
      mgTitle:  $('mgTitle'),
      totDesc:  $('totDesc'),
      nbDesc:   $('nbDesc'),
      mgDesc:   $('mgDesc'),
    };
    const panels = {
      totals: { canvas: $('totCanvas'), wrap: $('totWrap') },
      nb:     { canvas: $('nbCanvas'),  wrap: $('nbWrap')  },
      marg:   { canvas: $('mgCanvas'),  wrap: $('mgWrap')  },
    };

    const DISC_LIMIT = 5;
    const LAB_ID     = 'marginalism';
    const LAB_LABEL  = 'Marginal Benefit and Marginal Cost';
    const WEEK_URL   = '/classes/econ002/discussion/week-01/';

    if (DISC_MODE) {
      const crumb = document.querySelector('.crumb-link');
      if (crumb) { crumb.textContent = '← Week 1'; crumb.href = WEEK_URL; }
    }

    function setStatus(msg) { els.status.textContent = msg; }
    function escapeHtml(s) {
      return String(s ?? '')
        .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
    }

    const D = window.MARGINALISM_MCQ;
    if (!D || !Array.isArray(D.SETS)) { setStatus('ERROR: data.js did not load.'); return; }

    // ── State ────────────────────────────────────────────────────────────────
    let current        = null;   // { q, set, ctx, m, opts, correctPos }
    let queue          = [];     // disc mode: prebuilt questions
    let queueIdx       = 0;      // questions completed so far
    let phase          = 'idle'; // idle | unanswered | first-wrong | revising | done
    let firstAnswerIdx = null;
    let firstCorrect   = false;
    let sessionFirstScore = 0;
    let sessionFinalScore = 0;
    let typeBag        = [];     // normal mode: every type appears once per 7
    let lastCombo      = '';

    function shuffle(a, rng) {
      rng = rng || Math.random;
      const b = a.slice();
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    }
    const pick = (arr, rng) => arr[Math.floor((rng || Math.random)() * arr.length)];

    function makeQuestion(typeId, rng) {
      let set, ctx, tries = 0;
      do {
        set = pick(D.SETS, rng);
        ctx = pick(D.CONTEXTS, rng);
      } while (`${set.id}/${ctx.id}` === lastCombo && ++tries < 10);
      lastCombo = `${set.id}/${ctx.id}`;
      const q = D.build(typeId, set, ctx, rng);
      return { q, set, ctx, m: D.model(set) };
    }

    function buildQueue() {
      const rng = (window.Session && Session.rngForLab) ? Session.rngForLab(LAB_ID) : Math.random;
      const types = shuffle(D.TYPES.map(t => t.id), rng).slice(0, DISC_LIMIT);
      queue = types.map(t => makeQuestion(t, rng));
      queueIdx = sessionFirstScore = sessionFinalScore = 0;
    }

    // ── Score display ────────────────────────────────────────────────────────
    function updateScoreDisplay() {
      if (DISC_MODE) {
        els.score.textContent = queueIdx === 0
          ? `Question 1 of ${DISC_LIMIT}`
          : `${queueIdx} of ${DISC_LIMIT} done  |  Score: ${sessionFinalScore} / ${queueIdx}`;
      } else {
        els.score.textContent = `${sessionFinalScore} correct out of ${queueIdx} attempted`;
      }
    }

    // ── Finish banner ────────────────────────────────────────────────────────
    function showFinishBanner() {
      if ($('discFinishBanner')) return;
      if (DISC_MODE && window.Session) {
        try {
          if (Session.isActive()) {
            Session.recordLabDone(LAB_ID, LAB_LABEL,
              sessionFirstScore, sessionFinalScore, DISC_LIMIT);
          }
        } catch (e) { console.warn('Session.recordLabDone failed:', e); }
      }
      const banner = document.createElement('div');
      banner.id = 'discFinishBanner';
      banner.className = 'finish-banner';
      banner.setAttribute('role', 'status');
      banner.innerHTML = `
        <div>
          <div class="finish-title">✓ Lab complete — Final score: ${sessionFinalScore} / ${DISC_LIMIT}</div>
          <div class="finish-sub">First-attempt score: ${sessionFirstScore} / ${DISC_LIMIT} &nbsp;·&nbsp;
            Return to Week 1 when your TA is ready.</div>
        </div>
        <a class="finish-link" href="${WEEK_URL}">← Return to Week 1</a>`;
      const scoreBox = els.score.closest('.box') || els.score.parentElement;
      scoreBox.appendChild(banner);
      els.newBtn.disabled = els.nextBtn.disabled = true;
      els.nextBtn.classList.add('hidden');
    }

    // ── Choices ─────────────────────────────────────────────────────────────
    // Each answer is a <button>: clicking it IS the answer (no Check step).
    // Buttons, not radios, so arrow keys never submit by accident.
    function renderChoices() {
      els.choices.innerHTML = current.opts.map((o, k) => `
        <button type="button" class="choice" data-k="${k}">
          <span class="choiceText">${escapeHtml(o.text)}</span>
          <span class="choice-indicator" aria-hidden="true"></span>
          <span class="sr-only choice-sr"></span>
        </button>`).join('');
    }

    function choiceBtn(k) { return els.choices.querySelector(`.choice[data-k="${k}"]`); }

    // Mark an answer right (✓) or wrong (✗): symbol + screen-reader text, not color alone.
    function markChoice(k, kind) {
      const b = choiceBtn(k);
      if (!b) return;
      b.classList.add(kind);
      b.querySelector('.choice-indicator').textContent = kind === 'correct' ? '✓' : '✗';
      b.querySelector('.choice-indicator').classList.add(kind);
      b.querySelector('.choice-sr').textContent =
        kind === 'correct' ? ' (correct answer)' : ' (your answer, not correct)';
      b.setAttribute('aria-disabled', 'true');
    }

    // aria-disabled (not disabled) keeps locked answers readable and keeps
    // keyboard focus where it was.
    function lockChoices() {
      els.choices.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-disabled', 'true'));
    }

    // ── Render a question ────────────────────────────────────────────────────
    function renderQuestion(item) {
      const q = item.q;
      const opts = shuffle(q.choices);
      current = Object.assign({}, item, { opts, correctPos: opts.findIndex(o => o.correct) });
      phase          = 'unanswered';
      firstAnswerIdx = null;
      firstCorrect   = false;

      els.ctxTitle.textContent = item.ctx.title;
      els.ctxSetup.textContent = item.ctx.setup;
      els.qKicker.textContent  = DISC_MODE
        ? `Question ${queueIdx + 1} of ${DISC_LIMIT} · ${q.typeTitle}`
        : q.typeTitle;
      els.qTitle.textContent   = q.prompt;

      const meas = item.ctx.measure;
      els.totTitle.textContent = `Totals: TB and TC (${meas})`;
      els.nbTitle.textContent  = `Net benefit: NB = TB − TC (${meas})`;
      els.mgTitle.textContent  = `Marginals: MB and MC (${meas} per ${item.ctx.unit})`;

      renderChoices();
      els.feedback.style.display = 'none';
      els.feedback.innerHTML     = '';
      els.nextBtn.classList.add('hidden');

      setStatus(`${DISC_MODE ? `Question ${queueIdx + 1} of ${DISC_LIMIT}` : 'New question'}: read the graphs, then click the answer you think is right.`);
      updateScoreDisplay();
      redraw();
    }

    function feedbackFor(idx) { return current.opts[idx].feedback; }

    // ── Answer click ─────────────────────────────────────────────────────────
    // First click = first attempt. If it is wrong, it is marked ✗ and the
    // student gets one more click (the final answer).
    function handleChoice(k) {
      if (!current || phase === 'done') return;
      const b = choiceBtn(k);
      if (!b || b.getAttribute('aria-disabled') === 'true') return;
      const isCorrect = k === current.correctPos;

      if (phase === 'unanswered') {
        firstAnswerIdx = k;
        firstCorrect   = isCorrect;
        if (isCorrect) { sessionFirstScore++; finishQuestion(k, true); return; }
        markChoice(k, 'incorrect');
        phase = 'second-try';
        els.feedback.style.display = 'block';
        els.feedback.innerHTML = DISC_MODE
          ? `<span class="tagBad">Not quite ✗</span>
             Your first answer has been recorded. After your TA reviews it,
             click another answer for your final try.`
          : `<span class="tagBad">Not quite ✗</span>${escapeHtml(feedbackFor(k))}
             <p class="explain">Click another answer for your final try.</p>`;
        setStatus('Not quite. Click another answer for your final try.');
        return;
      }
      finishQuestion(k, isCorrect);   // phase === 'second-try'
    }

    function finishQuestion(finalIdx, finalCorrect) {
      phase = 'done';
      if (!finalCorrect) markChoice(finalIdx, 'incorrect');
      markChoice(current.correctPos, 'correct');
      lockChoices();

      const secondTry = finalIdx !== firstAnswerIdx;
      const explain = `<p class="explain"><strong>Why:</strong> ${escapeHtml(current.q.explanation)}</p>`;
      els.feedback.style.display = 'block';
      els.feedback.innerHTML = finalCorrect
        ? `<span class="tagOK">${secondTry ? 'Correct on second try ✓' : 'Correct ✓'}</span>${escapeHtml(feedbackFor(finalIdx))}${explain}`
        : `<span class="tagBad">Not correct ✗</span>${escapeHtml(feedbackFor(finalIdx))}<br>
           <strong>Correct answer:</strong> ${escapeHtml(current.opts[current.correctPos].text)}${explain}`;

      recordQuestion(finalIdx, finalCorrect);

      if (DISC_MODE && queueIdx >= DISC_LIMIT) {
        setStatus('All done. Your results are recorded.');
        return;
      }
      els.nextBtn.classList.remove('hidden');
      els.nextBtn.focus();
      setStatus(finalCorrect
        ? 'Correct. Read the explanation, then click Next question.'
        : 'Not correct. Read the explanation, then click Next question.');
    }

    // ── Record question ──────────────────────────────────────────────────────
    function recordQuestion(finalIdx, finalCorrect) {
      if (finalCorrect) sessionFinalScore++;
      queueIdx++;
      updateScoreDisplay();
      if (DISC_MODE && window.Session) {
        try {
          if (Session.isActive()) {
            Session.recordQuestion(
              LAB_ID, queueIdx - 1,
              current.q.prompt,
              current.opts[firstAnswerIdx].text, firstCorrect,
              current.opts[finalIdx].text,       finalCorrect
            );
          }
        } catch (e) { console.warn('Session.recordQuestion failed:', e); }
      }
      if (DISC_MODE && queueIdx >= DISC_LIMIT) showFinishBanner();
    }

    // ── New question ─────────────────────────────────────────────────────────
    function newQuestion() {
      if (DISC_MODE) {
        if (queueIdx >= DISC_LIMIT) { showFinishBanner(); return; }
        renderQuestion(queue[queueIdx]);
      } else {
        if (!typeBag.length) typeBag = shuffle(D.TYPES.map(t => t.id));
        renderQuestion(makeQuestion(typeBag.pop()));
      }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // Canvas drawing
    // ═════════════════════════════════════════════════════════════════════════
    const COL = {
      ink: '#1f2937', muted: '#596878', grid: 'rgba(31,41,55,0.08)',
      axis: '#374151', benefit: '#2f5d7c', cost: '#b42318', net: '#155c38',
      guide: 'rgba(55,65,81,0.55)'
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

    function tickStep(mx) {
      if (mx <= 10) return 1; if (mx <= 20) return 2; if (mx <= 50) return 5;
      if (mx <= 100) return 10; if (mx <= 200) return 20; if (mx <= 500) return 50;
      return 100;
    }
    function snapUp(raw) {
      const s = [5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120,
        150, 200, 250, 300, 400, 500, 600, 800, 1000];
      return s.find(v => v >= raw) || Math.ceil(raw / 100) * 100;
    }
    const font = (n, dpr, w) => `${w || 600} ${Math.round(n * dpr * _fs)}px "Inter",sans-serif`;

    // Spread labels so none overlap (sorted by pixel y, min gap g).
    function spread(labels, g, top, bottom) {
      labels.sort((a, b) => a.py - b.py);
      labels.forEach((l, i) => {
        l.ly = l.py;
        if (i > 0 && l.ly < labels[i - 1].ly + g) l.ly = labels[i - 1].ly + g;
      });
      const over = labels.length ? labels[labels.length - 1].ly - bottom : 0;
      if (over > 0) labels.forEach(l => { l.ly -= over; });
      labels.forEach(l => { l.ly = Math.max(top, l.ly); });
      return labels;
    }

    // Generic panel draw.
    // curves: [{ f, color, dash, label, labelAt, labelSide }]
    // points: [{ x, y, color, value, showValue }]
    function drawPanel(panel, xMax, yMax, curves, points, xLabel) {
      const S = setupCanvas(panel.canvas, panel.wrap);
      if (!S) return;
      const { ctx, dpr, W, H } = S;
      const { xC, yC, p } = makeCoords(W, H, dpr, xMax, yMax);
      ctx.clearRect(0, 0, W, H);

      // Value labels at the y-axis (computed first so overlapping ticks can be hidden)
      const lblH = 16 * dpr * _fs;
      const valueLabels = spread(points.filter(pt => pt.showValue)
        .map(pt => ({ py: yC(pt.y), text: String(pt.y), color: pt.color })), lblH + 2 * dpr,
        p.t, H - p.b);

      // grid + y ticks (about 4–6 ticks so the narrow panels stay readable)
      const ys = [1, 2, 5, 10, 20, 25, 50, 100, 200].find(v => v >= yMax / 6) || tickStep(yMax);
      ctx.font = font(11, dpr, 400);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (let v = 0; v <= yMax + 1e-9; v += ys) {
        const y = yC(v);
        ctx.strokeStyle = COL.grid; ctx.lineWidth = 1 * dpr;
        ctx.beginPath(); ctx.moveTo(p.l, y); ctx.lineTo(W - p.r, y); ctx.stroke();
        const clash = valueLabels.some(l => Math.abs(l.ly - y) < lblH);
        if (!clash) { ctx.fillStyle = COL.muted; ctx.fillText(String(v), p.l - 8 * dpr, y); }
      }
      // x ticks every whole number
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (let v = 0; v <= xMax; v++) {
        const x = xC(v);
        ctx.strokeStyle = COL.grid; ctx.lineWidth = 1 * dpr;
        ctx.beginPath(); ctx.moveTo(x, p.t); ctx.lineTo(x, H - p.b); ctx.stroke();
        ctx.strokeStyle = COL.axis;
        ctx.beginPath(); ctx.moveTo(x, H - p.b); ctx.lineTo(x, H - p.b + 4 * dpr); ctx.stroke();
        ctx.fillStyle = COL.muted; ctx.fillText(String(v), x, H - p.b + 7 * dpr);
      }
      // axes
      ctx.strokeStyle = COL.axis; ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath(); ctx.moveTo(p.l, p.t); ctx.lineTo(p.l, H - p.b); ctx.lineTo(W - p.r, H - p.b); ctx.stroke();
      // x-axis label
      ctx.font = font(11, dpr, 600); ctx.fillStyle = COL.ink;
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(xLabel, p.l + (W - p.l - p.r) / 2, H - 4 * dpr);

      // clipped curve + guide drawing
      ctx.save();
      ctx.beginPath(); ctx.rect(p.l, p.t, W - p.l - p.r, H - p.t - p.b); ctx.clip();

      // guides (dashed, to the y-axis)
      points.forEach(pt => {
        ctx.strokeStyle = COL.guide; ctx.lineWidth = 1 * dpr;
        ctx.setLineDash([4 * dpr, 4 * dpr]);
        ctx.beginPath(); ctx.moveTo(xC(pt.x), yC(pt.y)); ctx.lineTo(p.l, yC(pt.y)); ctx.stroke();
      });
      ctx.setLineDash([]);

      curves.forEach(cv => {
        ctx.strokeStyle = cv.color; ctx.lineWidth = 2.5 * dpr;
        ctx.setLineDash(cv.dash ? [8 * dpr, 6 * dpr] : []);
        ctx.beginPath();
        const N = 200;
        for (let i = 0; i <= N; i++) {
          const x = xMax * i / N;
          const X = xC(x), Y = yC(cv.f(x));
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();

      // curve labels
      ctx.font = font(13, dpr, 700);
      curves.forEach(cv => {
        const x = cv.labelAt * xMax;
        let X = xC(x), Y = yC(cv.f(x));
        const off = 12 * dpr * _fs;
        ctx.textAlign = cv.align || 'center';
        ctx.textBaseline = 'middle';
        Y += cv.labelSide === 'below' ? off : -off;
        Y = Math.max(p.t + off * 0.6, Math.min(H - p.b - off * 0.6, Y));
        ctx.lineWidth = 4 * dpr; ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.strokeText(cv.label, X, Y);
        ctx.fillStyle = cv.color; ctx.fillText(cv.label, X, Y);
      });

      // dots
      points.forEach(pt => {
        ctx.fillStyle = pt.color; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * dpr;
        ctx.beginPath(); ctx.arc(xC(pt.x), yC(pt.y), 5 * dpr, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      });

      // value labels at the y-axis
      ctx.font = font(11, dpr, 700);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      valueLabels.forEach(l => {
        const tw = ctx.measureText(l.text).width;
        const bx = p.l - 6 * dpr - tw - 6 * dpr, bw = tw + 8 * dpr;
        ctx.fillStyle = '#fff'; ctx.strokeStyle = l.color; ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, l.ly - lblH / 2, bw, lblH, 4 * dpr);
        else ctx.rect(bx, l.ly - lblH / 2, bw, lblH);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = COL.ink; ctx.fillText(l.text, p.l - 8 * dpr, l.ly);
        if (Math.abs(l.ly - l.py) > 1) {   // leader from nudged label to true value
          ctx.strokeStyle = l.color; ctx.lineWidth = 1 * dpr;
          ctx.beginPath(); ctx.moveTo(p.l - 2 * dpr, l.ly); ctx.lineTo(p.l, l.py); ctx.stroke();
        }
      });
    }

    function drawAll() {
      if (!current) return;
      const { set, m, ctx: cx, q } = current;
      const xMax = set.xMax;
      const unit = cx.xLabel;

      // Totals
      const totMax = snapUp(Math.max(m.TB(xMax), m.TC(xMax), m.TB(Math.min(xMax, set.a / set.b))) * 1.08);
      const totPts = [];
      q.marks.totals.forEach(mk => {
        totPts.push({ x: mk.x, y: m.TB(mk.x), color: COL.benefit, showValue: mk.label });
        totPts.push({ x: mk.x, y: m.TC(mk.x), color: COL.cost, showValue: mk.label });
      });
      drawPanel(panels.totals, xMax, totMax, [
        { f: m.TB, color: COL.benefit, dash: false, label: 'TB', labelAt: 0.86, labelSide: 'above' },
        { f: m.TC, color: COL.cost, dash: true, label: 'TC', labelAt: 0.86, labelSide: 'below', align: 'left' }
      ], totPts, unit);

      // Net benefit
      const nbMax = snapUp(m.NB(m.xStar) * 1.12);
      const nbPts = q.marks.nb.map(mk => ({ x: mk.x, y: m.NB(mk.x), color: COL.net, showValue: mk.label }));
      drawPanel(panels.nb, xMax, nbMax, [
        { f: m.NB, color: COL.net, dash: false, label: 'NB', labelAt: 0.2, labelSide: 'above', align: 'right' }
      ], nbPts, unit);

      // Marginals
      const mgMax = snapUp(Math.max(set.a, m.MC(xMax)) * 1.05);
      const mgPts = [];
      q.marks.marg.forEach(mk => {
        mgPts.push({ x: mk.x, y: m.MB(mk.x), color: COL.benefit, showValue: mk.label });
        mgPts.push({ x: mk.x, y: m.MC(mk.x), color: COL.cost, showValue: mk.label });
      });
      drawPanel(panels.marg, xMax, mgMax, [
        { f: m.MB, color: COL.benefit, dash: false, label: 'MB', labelAt: 0.1, labelSide: 'above', align: 'left' },
        { f: m.MC, color: COL.cost, dash: true, label: 'MC', labelAt: 0.9, labelSide: 'above', align: 'right' }
      ], mgPts, unit);
    }

    // ── Screen-reader descriptions ──────────────────────────────────────────
    function updateGraphDesc() {
      if (!current) return;
      const { set, m, ctx: cx, q } = current;
      const xMax = set.xMax, u = cx.units, meas = cx.measure;
      const at = (list, fn) => list.length
        ? ' Marked: ' + list.map(mk => fn(mk)).join('; ') + '.'
        : ' No points are marked.';

      els.totDesc.textContent =
        `Totals panel. Horizontal axis: ${cx.xLabel.toLowerCase()}, 0 to ${xMax}. ` +
        `TB (solid line) rises from 0 and gets flatter, reaching ${m.TB(xMax)} ${meas} at ${xMax} ${u}. ` +
        `TC (dashed line) rises from 0 and gets steeper, reaching ${m.TC(xMax)} at ${xMax} ${u}. TB is never below TC.` +
        at(q.marks.totals, mk => `at ${mk.x} ${u}, TB = ${m.TB(mk.x)} and TC = ${m.TC(mk.x)}`);

      els.nbDesc.textContent =
        `Net benefit panel. NB = TB − TC (solid line) starts at 0, rises to a peak of ${m.NB(m.xStar)} at ${m.xStar} ${u}, then falls, ending at ${m.NB(xMax)} at ${xMax} ${u}.` +
        at(q.marks.nb, mk => mk.label
          ? `at ${mk.x} ${u}, NB = ${m.NB(mk.x)}`
          : `a dot on the NB line at ${mk.x} ${u}, with no value shown`);

      els.mgDesc.textContent =
        `Marginals panel. MB (solid line) falls in a straight line from ${set.a} at 0 to ${m.MB(xMax)} at ${xMax} ${u}. ` +
        `MC (dashed line) rises in a straight line from 0 to ${m.MC(xMax)} at ${xMax} ${u}. The two lines cross at ${m.xStar} ${u}, where MB = MC = ${m.MB(m.xStar)}.` +
        at(q.marks.marg, mk => `at ${mk.x} ${u}, MB = ${m.MB(mk.x)} and MC = ${m.MC(mk.x)}`);
    }

    function redraw() {
      _fs = Math.max(0.75, Math.min(2.5,
        parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
      drawAll();
      updateGraphDesc();
    }

    let _resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(_resizeTimer);
      _resizeTimer = setTimeout(redraw, 80);
    });

    // ── Wire up ──────────────────────────────────────────────────────────────
    els.newBtn.addEventListener('click', () => { newQuestion(); els.qTitle.focus(); });
    els.nextBtn.addEventListener('click', () => {
      newQuestion();
      // The Next button hides; put keyboard focus on the new question instead.
      if (!$('discFinishBanner')) els.qTitle.focus();
    });
    els.choices.addEventListener('click', (e) => {
      const b = e.target.closest('.choice');
      if (b) handleChoice(Number(b.dataset.k));
    });
    els.whyBtn.addEventListener('click', () => {
      const open = els.whyBtn.getAttribute('aria-expanded') === 'true';
      els.whyBox.hidden = open;
      els.whyBtn.setAttribute('aria-expanded', String(!open));
    });

    updateScoreDisplay();

    if (DISC_MODE) {
      els.qTitle.textContent    = 'Waiting for session…';
      els.ctxSetup.textContent  = 'Enter your name and session code to begin.';
      els.choices.innerHTML     = '';
      // Disc mode runs a fixed set of questions: "Next question" is the only way forward.
      els.newBtn.classList.add('hidden');
      const begin = () => {
        buildQueue();
        renderQuestion(queue[0]);
      };
      if (window.DiscussionModal) {
        DiscussionModal.init({ weekLabel: 'Week 1 — Introduction', onReady: begin });
      } else if (window.Session && Session.isActive()) {
        begin();
      }
    } else {
      if (!typeBag.length) typeBag = shuffle(D.TYPES.map(t => t.id));
      renderQuestion(makeQuestion(typeBag.pop()));
    }
  } // end startApp

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp, { once: true });
  } else {
    startApp();
  }
})();
