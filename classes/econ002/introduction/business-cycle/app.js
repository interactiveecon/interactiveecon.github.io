// app.js — The Business Cycle
// One multiple-choice question at a time about a freshly drawn graph of
// output over time (and, for unemployment questions, the unemployment rate).
// Disc mode (?disc=1): 5 questions, all four types, two-attempt flow,
// session score recording. Normal mode: unlimited, no session recording.
// Clicking an answer submits it. A wrong first click is marked ✗ and the
// student gets one more click (the final answer).

(function () {
  'use strict';
  const DISC_MODE = new URLSearchParams(location.search).get('disc') === '1';

  function startApp() {
    // ── DOM refs ────────────────────────────────────────────────────────────
    const $ = (id) => document.getElementById(id);
    const els = {
      newBtn:   $("newBtn"),
      nextBtn:  $("nextBtn"),
      whyBtn:   $("whyBtn"),
      status:   $("status"),
      qTitle:   $("qTitle"),
      qDesc:    $("qDesc"),
      choices:  $("choices"),
      feedback: $("feedback"),
      whyBox:   $("whyBox"),
      score:    $("score"),
      outCanvas: $("outCanvas"), outWrap: $("outWrap"), outDesc: $("outDesc"),
      uCanvas:   $("uCanvas"),   uWrap:   $("uWrap"),   uDesc:   $("uDesc"),
      uBlock:    $("uBlock"),
    };

    const DISC_LIMIT = 5;
    const LAB_ID     = 'business-cycle';
    const LAB_LABEL  = 'The Business Cycle';
    const WEEK_URL   = '/classes/econ002/discussion/week-01/';

    if (DISC_MODE) {
      const crumb = document.querySelector('.crumb-link');
      if (crumb) { crumb.textContent = '← Week 1'; crumb.href = WEEK_URL; }
      // Disc mode runs a fixed set of questions: "Next question" is the only way forward.
      els.newBtn.classList.add('hidden');
    }

    function setStatus(msg) { els.status.textContent = msg; }
    function escapeHtml(s) {
      return String(s ?? "")
        .replaceAll("&","&amp;").replaceAll("<","&lt;")
        .replaceAll(">","&gt;").replaceAll('"',"&quot;");
    }

    const BC = window.BCYCLE;
    if (!BC || typeof BC.buildQuestion !== 'function') {
      setStatus("ERROR: data.js did not load."); return;
    }

    // ── State ────────────────────────────────────────────────────────────────
    let current        = null;
    let queue          = [];
    let queueIdx       = 0;   // questions completed so far
    let phase          = 'idle'; // idle | unanswered | second-try | done
    let firstAnswerIdx = null;
    let firstCorrect   = false;
    let sessionFirstScore = 0;
    let sessionFinalScore = 0;
    let typeBag        = [];

    // Session.rngForLab() is no longer seeded (see session.js), so for the
    // "same questions for every student in a section" guarantee the queue is
    // seeded here from the session code the student typed in.
    function discRng() {
      let seed = '';
      try { seed = (window.Session && Session.getSeed) ? Session.getSeed() : ''; } catch (e) {}
      if (seed) return BC.seededRng(seed + '|' + LAB_ID);
      return window.Session ? Session.rngForLab(LAB_ID) : Math.random;
    }

    function buildQueue() {
      const rng = discRng();
      // All four types at least once, plus one more, in a shuffled order.
      const types = BC.shuffle(rng, [1, 2, 3, 4, 1 + Math.floor(rng() * 4)]);
      queue = types.map(t => BC.buildQuestion(t, rng));
      queueIdx = sessionFirstScore = sessionFinalScore = 0;
    }

    // Normal mode: a shuffle bag, so every type comes up once in each four.
    function nextNormalType() {
      if (!typeBag.length) typeBag = BC.shuffle(Math.random, [1, 2, 3, 4]);
      return typeBag.pop();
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
      banner.setAttribute('role', 'status');
      banner.style.cssText = `
        margin-top:16px; padding:16px 20px; border-radius:16px;
        background:rgba(21,92,56,0.08); border:1.5px solid rgba(21,92,56,0.35);
        display:flex; align-items:center; justify-content:space-between;
        flex-wrap:wrap; gap:12px;
      `;
      banner.innerHTML = `
        <div>
          <div style="font-weight:800;color:#155c38;font-size:0.875rem;">
            ✓ Lab complete — Final score: ${sessionFinalScore} / ${DISC_LIMIT}</div>
          <div style="font-size:0.75rem;color:#596878;margin-top:3px;">
            First-attempt score: ${sessionFirstScore} / ${DISC_LIMIT} &nbsp;·&nbsp;
            Return to Week 1 when your TA is ready.
          </div>
        </div>
        <a href="${WEEK_URL}"
           style="padding:10px 20px;background:#155c38;color:#fff;border-radius:12px;
                  font-weight:800;font-size:0.8125rem;text-decoration:none;white-space:nowrap;">
          ← Return to Week 1
        </a>
      `;
      const scoreBox = els.score.closest('.box') || els.score.parentElement;
      scoreBox.appendChild(banner);
      els.newBtn.disabled = els.nextBtn.disabled = true;
      els.nextBtn.classList.add('hidden');
    }

    // ── Render question ──────────────────────────────────────────────────────
    // Each answer is a <button>: clicking it IS the answer (no Check step).
    // Buttons, not radios, so arrow keys never submit by accident.
    function renderQuestion(q) {
      current        = q;
      phase          = 'unanswered';
      firstAnswerIdx = null;
      firstCorrect   = false;

      els.qTitle.textContent = q.prompt;
      els.qDesc.textContent  = q.hint;
      els.uBlock.classList.toggle('hidden', !q.showU);

      els.choices.innerHTML = q.choices.map((c, k) => `
        <button type="button" class="choice" data-k="${k}">
          <span class="choiceBody">
            <span class="choiceText">${escapeHtml(c.text)}</span>
            <span class="choiceFb hidden"></span>
          </span>
          <span class="choice-indicator" aria-hidden="true"></span>
          <span class="sr-only choice-sr"></span>
        </button>
      `).join("");

      els.feedback.style.display = "none";
      els.feedback.innerHTML     = "";
      els.whyBox.style.display   = "none";
      els.whyBtn.setAttribute("aria-expanded", "false");
      els.nextBtn.classList.add('hidden');

      setStatus(`${DISC_MODE ? `Question ${queueIdx+1} of ${DISC_LIMIT}` : 'New question'} — click the answer you think is right.`);
      updateScoreDisplay();
      redraw();
    }

    function choiceBtn(k) { return els.choices.querySelector(`.choice[data-k="${k}"]`); }
    function correctIdx() { return current.choices.findIndex(c => c.correct); }

    // Mark an answer right (✓) or wrong (✗): border, symbol and screen-reader
    // text, not color alone. A marked answer can't be clicked again.
    function markChoice(k, kind, srText) {
      const b = choiceBtn(k);
      if (!b) return;
      b.classList.add(kind === 'correct' ? 'is-correct' : 'is-wrong');
      const ind = b.querySelector('.choice-indicator');
      ind.className = 'choice-indicator ' + (kind === 'correct' ? 'correct' : 'incorrect');
      ind.textContent = kind === 'correct' ? '✓' : '✗';
      b.querySelector('.choice-sr').textContent = srText;
      b.setAttribute('aria-disabled', 'true');
    }

    function showChoiceFeedback(k) {
      const fb = choiceBtn(k)?.querySelector('.choiceFb');
      if (!fb) return;
      fb.textContent = current.choices[k].feedback;
      fb.classList.remove('hidden');
    }

    // aria-disabled (not disabled) keeps the locked answers readable and keeps
    // keyboard focus where it was.
    function lockChoices() {
      els.choices.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-disabled', 'true'));
    }

    // ── Answer click ─────────────────────────────────────────────────────────
    // First click = first attempt. If it is wrong, it is marked ✗ and the
    // student gets one more click (the final answer).
    function handleChoice(k) {
      if (!current || phase === 'done') return;
      const b = choiceBtn(k);
      if (!b || b.getAttribute('aria-disabled') === 'true') return;
      const isCorrect = current.choices[k].correct;

      if (phase === 'unanswered') {
        firstAnswerIdx = k;
        firstCorrect   = isCorrect;
        if (isCorrect) {
          sessionFirstScore++;
          finishQuestion(k, true);
          return;
        }
        markChoice(k, 'wrong', ' (your first answer, not correct)');
        phase = 'second-try';
        els.feedback.style.display = "block";
        if (DISC_MODE) {
          // Hold the reasoning back until the TA has reviewed it.
          els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>
            Your first answer has been recorded. After your TA reviews it,
            click another answer for your final try.`;
        } else {
          showChoiceFeedback(k);
          els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>
            ${escapeHtml(current.choices[k].feedback)}<br>
            Click another answer for your final try.`;
        }
        setStatus("Not quite. Click another answer for your final try.");
        return;
      }

      // phase === 'second-try'
      finishQuestion(k, isCorrect);
    }

    function finishQuestion(finalIdx, finalCorrect) {
      phase = 'done';
      const cIdx = correctIdx();
      const secondTry = finalIdx !== firstAnswerIdx;
      if (!finalCorrect) markChoice(finalIdx, 'wrong', ' (your answer, not correct)');
      markChoice(cIdx, 'correct', finalCorrect ? ' (your answer, correct)' : ' (correct answer)');
      lockChoices();
      current.choices.forEach((_, k) => showChoiceFeedback(k));

      const correctText = current.choices[cIdx].text;
      const finalText   = current.choices[finalIdx].text;
      const tag = finalCorrect
        ? `<span class="tagOK">${secondTry ? 'Correct on second try ✓' : 'Correct ✓'}</span>`
        : `<span class="tagBad">Not correct ✗</span>You chose: ${escapeHtml(finalText)}<br>`;
      els.feedback.style.display = "block";
      els.feedback.innerHTML = `${tag}
        <strong>Answer:</strong> ${escapeHtml(correctText)}<br>
        <strong>Explanation:</strong> ${escapeHtml(current.explain)}`;

      recordQuestion(finalIdx, finalCorrect);

      if (DISC_MODE && queueIdx >= DISC_LIMIT) {
        setStatus("All done. Your results are recorded.");
        return;
      }
      els.nextBtn.classList.remove('hidden');
      els.nextBtn.focus();
      setStatus(finalCorrect
        ? "Correct. Read the feedback, then click Next question."
        : "Not correct. Read the feedback, then click Next question.");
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
              current.prompt,
              current.choices[firstAnswerIdx].text, firstCorrect,
              current.choices[finalIdx].text,       finalCorrect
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
        if (!queue.length) return;
        renderQuestion(queue[queueIdx]);
      } else {
        renderQuestion(BC.buildQuestion(nextNormalType(), Math.random));
      }
    }

    // ════════════════════════════════════════════════════════════════════════
    // Canvas drawing (CLAUDE.md conventions: HiDPI, _fs font scale, clipping)
    // ════════════════════════════════════════════════════════════════════════
    const COL = {
      ink: '#1f2937', ink2: '#374151', muted: '#596878',
      actual: '#2f5d7c', trend: '#596878', unemp: '#8c4800', guide: '#8c7f72' /* 3.5:1 on white */
    };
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

    // Padding grows with the font scale so axis titles and point letters fit.
    // Left/right are identical on both panels, so the time axes line up.
    function pads(dpr) {
      return { l: (16 + 16 * _fs) * dpr, r: 16 * dpr,
               t: (10 + 16 * _fs) * dpr, b: (12 + 18 * _fs) * dpr };
    }
    function makeCoords(W, H, dpr, G, yMin, yMax) {
      const p = pads(dpr);
      const PW = W - p.l - p.r, PH = H - p.t - p.b;
      return {
        xC: x => p.l + (x - G.xMin) / (G.xMax - G.xMin) * PW,
        yC: y => H - p.b - (y - yMin) / (yMax - yMin) * PH,
        p, PW, PH
      };
    }
    const font = (wt, px, dpr) => `${wt} ${Math.round(px * dpr * _fs)}px "Inter",sans-serif`;

    function drawAxes(ctx, C, W, H, dpr, yLabel, yLabelShort) {
      const { p } = C;
      const x0 = p.l, y0 = H - p.b, x1 = W - p.r, yTop = p.t;
      ctx.strokeStyle = COL.ink2; ctx.lineWidth = 1.5 * dpr; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(x0, yTop); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      // Arrowheads
      const a = 6 * dpr;
      ctx.fillStyle = COL.ink2;
      ctx.beginPath(); ctx.moveTo(x0, yTop - a); ctx.lineTo(x0 - a * 0.6, yTop + a * 0.4); ctx.lineTo(x0 + a * 0.6, yTop + a * 0.4); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x1 + a * 0.2, y0); ctx.lineTo(x1 - a, y0 - a * 0.6); ctx.lineTo(x1 - a, y0 + a * 0.6); ctx.fill();

      ctx.fillStyle = COL.ink2;
      ctx.font = font(700, 12, dpr);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('Time', (x0 + x1) / 2, y0 + 6 * dpr);

      let label = yLabel;
      if (yLabelShort && ctx.measureText(label).width > C.PH * 0.95) label = yLabelShort;
      ctx.save();
      ctx.translate(x0 - 8 * dpr, (yTop + y0) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }

    function clipPlot(ctx, C, W, H) {
      const { p } = C;
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.l, p.t, W - p.l - p.r, H - p.t - p.b);
      ctx.clip();
    }

    function drawGuides(ctx, C, W, H, dpr, G, withLetters) {
      ctx.save();
      ctx.strokeStyle = COL.guide; ctx.lineWidth = 1 * dpr; ctx.setLineDash([3 * dpr, 4 * dpr]);
      G.points.forEach(pt => {
        const x = C.xC(pt.x);
        ctx.beginPath(); ctx.moveTo(x, C.p.t); ctx.lineTo(x, H - C.p.b); ctx.stroke();
      });
      ctx.restore();
      if (withLetters) {
        ctx.fillStyle = COL.ink; ctx.font = font(700, 12, dpr);
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        G.points.forEach(pt => ctx.fillText(pt.label, C.xC(pt.x), C.p.t - 2 * dpr));
      }
    }

    function drawDot(ctx, x, y, dpr) {
      ctx.beginPath(); ctx.arc(x, y, 5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = COL.ink; ctx.fill();
      ctx.lineWidth = 2 * dpr; ctx.strokeStyle = '#fff'; ctx.stroke();
    }

    // Letter with a white halo so it stays legible over lines.
    function haloText(ctx, text, x, y, dpr) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4 * dpr; ctx.strokeStyle = '#fff'; ctx.strokeText(text, x, y);
      ctx.fillStyle = COL.ink; ctx.fillText(text, x, y);
    }

    function drawOutput() {
      const S = setupCanvas(els.outCanvas, els.outWrap);
      if (!S || !current) return;
      const { ctx, dpr, W, H } = S, G = current.graph, M = G.model;
      // Leave room below the lowest trough for its letter at any font scale.
      const PH0 = H - pads(dpr).t - pads(dpr).b;
      const room = Math.min(0.4, (20 * dpr * _fs) / PH0) * (G.yMax - G.yMin);
      const C = makeCoords(W, H, dpr, G, G.yMin - room, G.yMax);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);

      if (current.showU) drawGuides(ctx, C, W, H, dpr, G, false);
      drawAxes(ctx, C, W, H, dpr, 'Output');

      clipPlot(ctx, C, W, H);
      // Trend (dashed)
      ctx.strokeStyle = COL.trend; ctx.lineWidth = 2 * dpr; ctx.setLineDash([8 * dpr, 6 * dpr]);
      ctx.beginPath(); ctx.moveTo(C.xC(G.xMin), C.yC(M.trend(G.xMin))); ctx.lineTo(C.xC(G.xMax), C.yC(M.trend(G.xMax))); ctx.stroke();
      // Actual output (solid)
      ctx.setLineDash([]); ctx.strokeStyle = COL.actual; ctx.lineWidth = 3 * dpr; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i <= 400; i++) {
        const x = G.xMin + (G.xMax - G.xMin) * i / 400;
        const X = C.xC(x), Y = C.yC(M.actual(x));
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke();
      ctx.restore();

      // "Trend" label: try spots along the trend line near either end, on
      // either side of it, and keep the one with the most clearance from the
      // output curve and the labeled points.
      ctx.font = font(600, 11, dpr);
      const tw = ctx.measureText('Trend').width, th = 13 * dpr * _fs, gapPx = 5 * dpr;
      let best = null;
      const spots = [];
      for (let x = G.xMin + 0.1; x <= G.xMin + 2.5; x += 0.1) spots.push({ x, align: 'left' });
      for (let x = G.xMax - 0.1; x >= G.xMax - 2.5; x -= 0.1) spots.push({ x, align: 'right' });
      spots.forEach(s => [true, false].forEach(above => {
        const X = C.xC(s.x);
        const x0 = s.align === 'left' ? X : X - tw, x1 = x0 + tw;
        const toX = px => G.xMin + (px - C.p.l) / C.PW * (G.xMax - G.xMin);
        // The trend slopes, so clear it at both ends of the word.
        const ya = C.yC(M.trend(toX(x0))), yb = C.yC(M.trend(toX(x1)));
        const yTop = above ? Math.min(ya, yb) - gapPx - th : Math.max(ya, yb) + gapPx, yBot = yTop + th;
        if (yTop < C.p.t || yBot > H - C.p.b) return;
        let clear = Infinity;
        for (let k = 0; k <= 10; k++) {       // distance from the curve over the label's width
          const xs = x0 + (x1 - x0) * k / 10;
          const yc = C.yC(M.actual(G.xMin + (xs - C.p.l) / C.PW * (G.xMax - G.xMin)));
          clear = Math.min(clear, yc < yTop ? yTop - yc : yc > yBot ? yc - yBot : 0);
        }
        G.points.forEach(pt => {              // and from the dots and their letters
          const px = C.xC(pt.x), py = C.yC(pt.y);
          const dx = Math.max(x0 - px, 0, px - x1), dy = Math.max(yTop - py, 0, py - yBot);
          clear = Math.min(clear, Math.hypot(dx, dy) - 14 * dpr * _fs);
        });
        const score = Math.min(clear, 24 * dpr) - Math.abs(s.x - (s.align === 'left' ? G.xMin : G.xMax)) * dpr;
        if (!best || score > best.score) best = { score, X, yTop, align: s.align, x0 };
      }));
      if (best) {
        ctx.fillStyle = COL.trend; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('Trend', best.x0, best.yTop);
      }

      // Points A–E
      ctx.font = font(700, 13, dpr);
      G.points.forEach(pt => {
        const X = C.xC(pt.x), Y = C.yC(pt.y);
        drawDot(ctx, X, Y, dpr);
        const off = 9 * dpr;
        if (pt.kind === 'peak')        { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; haloText(ctx, pt.label, X, Y - off, dpr); }
        else if (pt.kind === 'trough') { ctx.textAlign = 'center'; ctx.textBaseline = 'top';    haloText(ctx, pt.label, X, Y + off, dpr); }
        else if (pt.dir === 'falling') { ctx.textAlign = 'left';   ctx.textBaseline = 'bottom'; haloText(ctx, pt.label, X + off * 0.8, Y - off * 0.6, dpr); }
        else                           { ctx.textAlign = 'left';   ctx.textBaseline = 'top';    haloText(ctx, pt.label, X + off * 0.8, Y + off * 0.6, dpr); }
      });
    }

    function drawUnemployment() {
      if (!current || !current.showU) return;
      const S = setupCanvas(els.uCanvas, els.uWrap);
      if (!S) return;
      const { ctx, dpr, W, H } = S, G = current.graph, Ud = G.u;
      const C = makeCoords(W, H, dpr, G, Ud.min, Ud.max);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);

      drawGuides(ctx, C, W, H, dpr, G, true);
      drawAxes(ctx, C, W, H, dpr, 'Unemployment rate', 'Unemployment');

      clipPlot(ctx, C, W, H);
      ctx.strokeStyle = COL.unemp; ctx.lineWidth = 3 * dpr; ctx.setLineDash([]); ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i < Ud.xs.length; i++) {
        const X = C.xC(Ud.xs[i]), Y = C.yC(Ud.ys[i]);
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke();
      ctx.restore();

      G.points.forEach(pt => drawDot(ctx, C.xC(pt.x), C.yC(Ud.at(pt.x)), dpr));
    }

    // ── Text alternatives (WCAG 1.1.1) ──────────────────────────────────────
    function article(kind) { return kind === 'peak' ? 'the peak' : 'the trough'; }

    function updateGraphDesc() {
      if (!current) {
        els.outDesc.textContent = 'Output graph not yet loaded.';
        els.uDesc.textContent = '';
        return;
      }
      const G = current.graph, M = G.model;
      const startDir = M.dActual(G.xMin) > 0 ? 'rising' : 'falling';
      const endDir   = M.dActual(G.xMax) > 0 ? 'rising' : 'falling';
      const parts = G.points.map((pt, i) => {
        const L = pt.label, side = pt.above ? 'above' : 'below';
        if (pt.kind === 'peak')
          return `Point ${L} is a peak: output rises up to ${L} and falls after it. Output is ${side} its trend at ${L}.`;
        if (pt.kind === 'trough')
          return `Point ${L} is a trough: output falls up to ${L} and rises after it. Output is ${side} its trend at ${L}.`;
        const prev = G.points[i - 1], next = G.points[i + 1];
        return `Point ${L} is not a turning point: output is ${pt.dir} at ${L}, between ${article(prev.kind)} at ${prev.label} and ${article(next.kind)} at ${next.label}. Output is ${side} its trend at ${L}.`;
      });
      els.outDesc.textContent =
        'Output graph. Time runs left to right; neither axis has numbers. ' +
        'The dashed line is the trend, which rises steadily. The solid line is actual output, which rises and falls around the trend. ' +
        `Five points are labeled A to E in time order. Before A, output is ${startDir}. ` +
        parts.join(' ') + ` After E, output is ${endDir}.`;

      if (!current.showU) {
        els.uDesc.textContent = 'No unemployment rate graph is shown for this question.';
        return;
      }
      // Unemployment: direction on each stretch between labeled points, merged into runs.
      const bounds = [{ x: G.xMin, name: 'the start' }]
        .concat(G.points.map(pt => ({ x: pt.x, name: pt.label })))
        .concat([{ x: G.xMax, name: 'the end' }]);
      const runs = [];
      for (let i = 0; i < bounds.length - 1; i++) {
        const mid = (bounds[i].x + bounds[i + 1].x) / 2;
        const dir = M.dActual(mid) < 0 ? 'rises' : 'falls';
        const last = runs[runs.length - 1];
        if (last && last.dir === dir) last.to = bounds[i + 1].name;
        else runs.push({ dir, from: bounds[i].name, to: bounds[i + 1].name });
      }
      els.uDesc.textContent =
        'Unemployment rate graph, directly below the output graph on the same time axis, with points A to E marked by vertical guide lines. ' +
        'The unemployment rate turns at the same times output does: it rises while output falls and falls while output rises. ' +
        'It ' + runs.map(r => `${r.dir} from ${r.from} to ${r.to}`).join(', then ') + '.';
    }

    function redraw() {
      _fs = Math.max(0.75, Math.min(2.5,
        parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
      drawOutput();
      drawUnemployment();
      updateGraphDesc();
    }

    let _resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(_resizeTimer);
      _resizeTimer = setTimeout(redraw, 80);
    });

    // ── Wire up ──────────────────────────────────────────────────────────────
    els.newBtn.addEventListener("click",   newQuestion);
    els.nextBtn.addEventListener("click", () => {
      newQuestion();
      // The Next button hides; put keyboard focus on the new question instead.
      if (!$('discFinishBanner')) els.qTitle.focus();
    });
    els.choices.addEventListener("click", (e) => {
      const b = e.target.closest('.choice');
      if (b) handleChoice(Number(b.dataset.k));
    });
    els.whyBtn.addEventListener("click", () => {
      const isVisible = els.whyBox.style.display === "block";
      els.whyBox.style.display = isVisible ? "none" : "block";
      els.whyBtn.setAttribute("aria-expanded", String(!isVisible));
    });

    updateScoreDisplay();

    if (DISC_MODE) {
      els.qTitle.textContent = 'Waiting for session…';
      els.qDesc.textContent  = 'Enter your name and session code to begin.';
      els.choices.innerHTML  = '';
      if (window.DiscussionModal) {
        DiscussionModal.init({
          weekLabel: 'Week 1 — Introduction',
          onReady: function () { buildQueue(); newQuestion(); }
        });
      } else if (window.Session && Session.isActive()) {
        buildQueue(); newQuestion();
      }
    } else {
      newQuestion();
    }
  } // end startApp

  // ── Load session.js if needed, then start ───────────────────────────────
  function domReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  if (DISC_MODE && !window.Session) {
    const scr = document.createElement('script');
    scr.src = '/assets/session.js';
    scr.onload = () => domReady(startApp);
    scr.onerror = () => { console.warn('session.js failed to load'); domReady(startApp); };
    document.head.appendChild(scr);
  } else {
    domReady(startApp);
  }
})();
