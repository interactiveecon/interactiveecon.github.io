// app.js — Positive vs. Normative Economics
// One statement at a time.
//   Step 1: Positive or Normative?
//   Step 2 (normative only): Efficiency, Equity, Growth or Stability?
// Disc mode (?disc=1): 5 statements (at least 2 positive, 2 normative),
//   two-attempt flow across the whole statement, session score recording.
// Normal mode: unlimited, draws without repeats until the bank is used up.

(function () {
  'use strict';
  const DISC_MODE = new URLSearchParams(location.search).get('disc') === '1';

  function startApp() {
    // ── DOM refs ────────────────────────────────────────────────────────────
    const $ = (id) => document.getElementById(id);
    const els = {
      newBtn:    $("newBtn"),
      nextBtn:   $("nextBtn"),
      step2Head: $("step2Head"),
      whyBtn:    $("whyBtn"),
      status:    $("status"),
      stmtCount: $("stmtCount"),
      stmt:      $("stmt"),
      step1:     $("step1"),
      step2:     $("step2"),
      feedback:  $("feedback"),
      whyBox:    $("whyBox"),
      score:     $("score"),
    };
    const STEP_BTNS = {
      1: Array.from(document.querySelectorAll('#step1Btns .choiceBtn')),
      2: Array.from(document.querySelectorAll('#step2Btns .choiceBtn')),
    };

    const DISC_LIMIT = 5;
    const LAB_ID     = 'positive-normative';
    const LAB_LABEL  = 'Positive vs. Normative Economics';
    const WEEK_URL   = '/classes/econ002/discussion/week-01/';

    const LABELS = {
      POS: 'Positive', NORM: 'Normative',
      EFF: 'Efficiency', EQT: 'Equity', GRW: 'Growth', STB: 'Stability',
    };

    if (DISC_MODE) {
      const crumb = document.querySelector('.crumb-link');
      if (crumb) { crumb.textContent = '← Week 1'; crumb.href = WEEK_URL; }
    }

    function setStatus(msg) { els.status.textContent = msg; }
    function escapeHtml(s) {
      return String(s ?? "")
        .replaceAll("&","&amp;").replaceAll("<","&lt;")
        .replaceAll(">","&gt;").replaceAll('"',"&quot;");
    }

    if (!window.POSNORM_DATA || !Array.isArray(window.POSNORM_DATA.statements)) {
      setStatus("ERROR: data.js did not load."); return;
    }
    const ALL = window.POSNORM_DATA.statements;
    const NORM_STEP1_EXPLAIN = window.POSNORM_DATA.NORM_STEP1_EXPLAIN;

    // ── State ────────────────────────────────────────────────────────────────
    let current     = null;
    let phase       = 'idle';   // 'step1' | 'step2' | 'done'
    let btnMode     = 'check';  // 'check' | 'final' (answering) | 'revise' | 'next'
    let sel1        = null;     // chosen value at Step 1
    let sel2        = null;     // chosen value at Step 2
    let attemptNo   = 1;        // disc mode: 1 or 2
    let reviseStep  = 1;        // disc mode: which step reopens on Revise
    let missed      = false;    // any miss on this statement
    let counted     = false;    // normal mode: counted as attempted
    let firstAnswer = '';       // disc mode: text of first-attempt answer
    let firstCorrect = false;

    // Disc mode
    let queue = [];
    let queueIdx = 0;           // statements completed so far
    let sessionFirstScore = 0;
    let sessionFinalScore = 0;

    // Normal mode
    let bag = [];
    let lastId = null;
    let normAttempted = 0;
    let normCorrect   = 0;

    function shuffleWith(rng, a) {
      const b = a.slice();
      for (let i = b.length-1; i > 0; i--) {
        const j = Math.floor(rng() * (i+1));
        [b[i],b[j]] = [b[j],b[i]];
      }
      return b;
    }

    // Disc mode: 5 statements, at least 2 positive and 2 normative.
    function buildQueue() {
      const rng = (window.Session) ? Session.rngForLab(LAB_ID) : Math.random.bind(Math);
      const pos  = shuffleWith(rng, ALL.filter(s => s.type === 'POS'));
      const norm = shuffleWith(rng, ALL.filter(s => s.type === 'NORM'));
      const picked = pos.slice(0, 2).concat(norm.slice(0, 2));
      const rest = shuffleWith(rng, pos.slice(2).concat(norm.slice(2)));
      picked.push(rest[0]);
      queue = shuffleWith(rng, picked);
      queueIdx = sessionFirstScore = sessionFinalScore = 0;
    }

    // Normal mode: draw without repeats until the bank is used up.
    function drawNext() {
      if (!bag.length) {
        bag = shuffleWith(Math.random.bind(Math), ALL);
        // Avoid showing the same statement twice in a row across a reshuffle
        if (bag.length > 1 && bag[bag.length-1].id === lastId) {
          [bag[0], bag[bag.length-1]] = [bag[bag.length-1], bag[0]];
        }
      }
      const s = bag.pop();
      lastId = s.id;
      return s;
    }

    function answerText(type, crit) {
      if (type === 'NORM' && crit) return `Normative — ${LABELS[crit]}`;
      return LABELS[type] || '—';
    }
    function correctText(s) { return answerText(s.type, s.criterion); }

    // ── Score display ────────────────────────────────────────────────────────
    function updateScoreDisplay() {
      if (DISC_MODE) {
        els.score.textContent = queueIdx === 0
          ? `Statement 1 of ${DISC_LIMIT}`
          : `${queueIdx} of ${DISC_LIMIT} done  |  Score: ${sessionFinalScore} / ${queueIdx}`;
      } else {
        els.score.textContent =
          `${normCorrect} correct on the first try out of ${normAttempted} attempted`;
      }
    }

    // ── Choice buttons ───────────────────────────────────────────────────────
    function setMark(btn, kind) {
      const mark = btn.querySelector('.cbMark');
      btn.classList.remove('is-right', 'is-wrong');
      mark.className = 'cbMark';
      mark.textContent = '';
      if (kind === 'right') {
        btn.classList.add('is-right'); mark.classList.add('right');
        mark.textContent = '✓ Correct';
      } else if (kind === 'wrong') {
        btn.classList.add('is-wrong'); mark.classList.add('wrong');
        mark.textContent = '✗ Not quite';
      }
    }
    function resetStep(step) {
      STEP_BTNS[step].forEach(b => {
        b.disabled = false;
        b.setAttribute('aria-pressed', 'false');
        setMark(b, null);
      });
    }
    function lockStep(step) { STEP_BTNS[step].forEach(b => { b.disabled = true; }); }
    function unlockStep(step) { STEP_BTNS[step].forEach(b => { b.disabled = false; }); }
    function btnFor(step, val) { return STEP_BTNS[step].find(b => b.dataset.val === val); }
    function pressOnly(step, val) {
      STEP_BTNS[step].forEach(b =>
        b.setAttribute('aria-pressed', b.dataset.val === val ? 'true' : 'false'));
    }

    function onChoice(ev) {
      const btn = ev.currentTarget;
      const step = Number(btn.dataset.step);
      if (btn.disabled) return;
      if (!((phase === 'step1' && step === 1) || (phase === 'step2' && step === 2))) return;
      if (btnMode === 'revise' || btnMode === 'next') return;
      pressOnly(step, btn.dataset.val);
      if (step === 1) sel1 = btn.dataset.val; else sel2 = btn.dataset.val;
      handleCheck();          // a click submits the answer right away
    }

    // The one button under the feedback: Next → (or Revise in disc mode).
    // Disabled while the student is still answering.
    function setCheckBtn(mode) {
      btnMode = mode;
      els.nextBtn.textContent = mode === 'revise' ? 'Revise' : 'Next →';
      els.nextBtn.disabled = !(mode === 'revise' || mode === 'next');
    }

    // Answered choice buttons get disabled; move keyboard focus on so it is
    // never stranded on a disabled button.
    function moveFocusFromChoices(el) {
      const a = document.activeElement;
      if (!a || a === document.body || a.classList.contains('choiceBtn') ||
          a === els.nextBtn) {
        el.focus();
      }
    }

    function setFeedback(html) { els.feedback.innerHTML = html; }
    const OK  = (t) => `<span class="tagOK">${t || 'Correct'} ✓</span>`;
    const BAD = (t) => `<span class="tagBad">${t || 'Not quite'} ✗</span>`;

    // ── Finish banner (disc mode) ────────────────────────────────────────────
    function showFinishBanner() {
      if ($('discFinishBanner')) return;

      if (DISC_MODE && window.Session) {
        try {
          if (Session.isActive()) {
            Session.recordLabDone(LAB_ID, LAB_LABEL,
              sessionFirstScore, sessionFinalScore, DISC_LIMIT);
          }
        } catch(e) { console.warn('Session.recordLabDone failed:', e); }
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
    }

    // ── Render statement ─────────────────────────────────────────────────────
    function renderStatement(s) {
      current      = s;
      phase        = 'step1';
      sel1 = sel2  = null;
      attemptNo    = 1;
      reviseStep   = 1;
      missed       = false;
      counted      = false;
      firstAnswer  = '';
      firstCorrect = false;

      els.stmt.textContent = `“${s.text}”`;
      els.stmtCount.textContent = DISC_MODE ? `Statement ${queueIdx+1} of ${DISC_LIMIT}` : '';
      resetStep(1);
      resetStep(2);
      els.step2.classList.add('hidden');
      setFeedback('');
      setCheckBtn('check');

      setStatus(`${DISC_MODE ? `Statement ${queueIdx+1} of ${DISC_LIMIT}` : 'New statement'}. Click Positive or Normative.`);
      updateScoreDisplay();
    }

    function showStep2() {
      els.step2.classList.remove('hidden');
      phase = 'step2';
    }

    // ── Statement finished ───────────────────────────────────────────────────
    function finish(finalCorrect) {
      phase = 'done';
      setCheckBtn('next');
      lockStep(1); lockStep(2);
      moveFocusFromChoices(els.nextBtn);

      if (DISC_MODE) {
        const finalAnswer = answerText(sel1, sel1 === 'NORM' ? sel2 : null);
        if (attemptNo === 1) {           // finished on the first attempt with no miss
          firstAnswer  = finalAnswer;
          firstCorrect = finalCorrect;
          if (firstCorrect) sessionFirstScore++;
        }
        if (finalCorrect) sessionFinalScore++;
        queueIdx++;
        updateScoreDisplay();
        if (window.Session) {
          try {
            if (Session.isActive()) {
              Session.recordQuestion(
                LAB_ID, queueIdx - 1,
                current.text,
                firstAnswer, firstCorrect,
                finalAnswer, finalCorrect
              );
            }
          } catch(e) { console.warn('Session.recordQuestion failed:', e); }
        }
        if (queueIdx >= DISC_LIMIT) {
          showFinishBanner();
          setStatus(`All ${DISC_LIMIT} statements done. Final score: ${sessionFinalScore} / ${DISC_LIMIT}.`);
        } else {
          setStatus(`${queueIdx} of ${DISC_LIMIT} done — click Next → to continue.`);
        }
      } else {
        if (!missed) normCorrect++;
        updateScoreDisplay();
        setStatus("Click Next → for a new statement.");
      }
    }

    // Explanation block shown once the statement is finished.
    function fullExplanation() {
      if (current.type === 'POS') {
        return `<p><strong>Answer:</strong> Positive</p>
                <p><strong>Explanation:</strong> ${escapeHtml(current.explain)}</p>`;
      }
      return `<p><strong>Answer:</strong> ${escapeHtml(correctText(current))}</p>
              <p><strong>Step 1:</strong> ${escapeHtml(NORM_STEP1_EXPLAIN)}</p>
              <p><strong>Step 2:</strong> ${escapeHtml(current.explain)}</p>`;
    }

    // ── Check handler ────────────────────────────────────────────────────────
    function handleCheck() {
      if (!current) return;
      const step = phase === 'step1' ? 1 : phase === 'step2' ? 2 : 0;
      if (!step) return;
      const sel = step === 1 ? sel1 : sel2;
      if (!sel) { setStatus("Pick an answer first."); return; }

      if (!DISC_MODE && !counted) { normAttempted++; counted = true; updateScoreDisplay(); }
      const isFinalAttempt = DISC_MODE && attemptNo === 2;
      const label = isFinalAttempt ? 'Correct after revision' : 'Correct';

      // ── Step 1 ──────────────────────────────────────────────────────────
      if (step === 1) {
        const right = sel1 === current.type;
        if (right) {
          STEP_BTNS[1].forEach(b => setMark(b, null));
          setMark(btnFor(1, sel1), 'right');
          lockStep(1);
          if (current.type === 'POS') {
            setFeedback(`<p>${OK(label)}</p>
              <p><strong>Explanation:</strong> ${escapeHtml(current.explain)}</p>`);
            finish(true);
          } else {
            showStep2();
            setFeedback(`<p>${OK()} ${escapeHtml(NORM_STEP1_EXPLAIN)}</p>
              <p>Now <strong>Step 2</strong>: which criterion does it appeal to?</p>`);
            setStatus("Correct: it is normative. Step 2: click Efficiency, Equity, Growth or Stability.");
            moveFocusFromChoices(els.step2Head);
          }
          return;
        }

        // Step 1 wrong
        missed = true;
        if (DISC_MODE) {
          setMark(btnFor(1, sel1), 'wrong');
          lockStep(1);
          if (attemptNo === 1) {
            firstAnswer = answerText(sel1, null);
            firstCorrect = false;
            reviseStep = 1;
            setFeedback(`<p>${BAD()} Your answer has been marked. After your TA reviews
              the correct answer, click <strong>Revise</strong> to update your answer.</p>`);
            setCheckBtn('revise');
            moveFocusFromChoices(els.nextBtn);
            setStatus("Not quite. Click Revise after TA review.");
          } else {
            setMark(btnFor(1, current.type), 'right');
            setFeedback(`<p>${BAD()} You chose: ${escapeHtml(LABELS[sel1])}</p>${fullExplanation()}`);
            finish(false);
          }
        } else {
          setMark(btnFor(1, sel1), 'wrong');
          pressOnly(1, null);
          sel1 = null;
          const why = current.type === 'POS' ? current.explain : NORM_STEP1_EXPLAIN;
          setFeedback(`<p>${BAD()} ${escapeHtml(why)}</p><p>Try again.</p>`);
          setStatus("Not quite. Click another answer.");
        }
        return;
      }

      // ── Step 2 ──────────────────────────────────────────────────────────
      const right = sel2 === current.criterion;
      if (right) {
        STEP_BTNS[2].forEach(b => setMark(b, null));
        setMark(btnFor(2, sel2), 'right');
        setFeedback(`<p>${OK(label)}</p>${fullExplanation()}`);
        finish(true);
        return;
      }

      missed = true;
      if (DISC_MODE) {
        setMark(btnFor(2, sel2), 'wrong');
        lockStep(2);
        if (attemptNo === 1) {
          firstAnswer = answerText('NORM', sel2);
          firstCorrect = false;
          reviseStep = 2;
          setFeedback(`<p>${OK()} Step 1: it is normative.</p>
            <p>${BAD()} Step 2: your criterion has been marked. After your TA reviews
            the correct answer, click <strong>Revise</strong> to update your answer.</p>`);
          setCheckBtn('revise');
          moveFocusFromChoices(els.nextBtn);
          setStatus("Not quite on Step 2. Click Revise after TA review.");
        } else {
          setMark(btnFor(2, current.criterion), 'right');
          setFeedback(`<p>${BAD()} You chose: ${escapeHtml(answerText('NORM', sel2))}</p>${fullExplanation()}`);
          finish(false);
        }
      } else {
        setMark(btnFor(2, sel2), 'wrong');
        pressOnly(2, null);
        sel2 = null;
        setFeedback(`<p>${BAD()} ${escapeHtml(current.explain)}</p><p>Try again.</p>`);
        setStatus("Not quite. Click another criterion.");
      }
    }

    // ── Disc mode: reopen the step that was missed ──────────────────────────
    function openRevision() {
      attemptNo = 2;
      setCheckBtn('final');
      if (reviseStep === 1) {
        phase = 'step1';
        unlockStep(1);        // wrong pick stays marked ✗
      } else {
        phase = 'step2';
        unlockStep(2);
      }
      setFeedback(`<p><em>Click your final answer. It is checked as soon as you click.</em></p>`);
      setStatus(`Revising Step ${reviseStep}. Click your final answer.`);
      moveFocusFromChoices(STEP_BTNS[reviseStep][0]);
    }

    // ── Next statement ───────────────────────────────────────────────────────
    function nextStatement() {
      if (DISC_MODE) {
        if (queueIdx >= DISC_LIMIT) { showFinishBanner(); return; }
        renderStatement(queue[queueIdx]);
      } else {
        renderStatement(drawNext());
      }
    }

    function newStatement() {
      if (DISC_MODE && current && phase !== 'done') {
        setStatus("Finish this statement first.");
        return;
      }
      nextStatement();
    }

    // ── Wire up ──────────────────────────────────────────────────────────────
    STEP_BTNS[1].concat(STEP_BTNS[2]).forEach(b => b.addEventListener('click', onChoice));
    els.newBtn.addEventListener("click",   newStatement);
    els.nextBtn.addEventListener("click", () => {
      if (btnMode === 'revise') { openRevision(); return; }
      if (btnMode === 'next') {
        nextStatement();
        // Next → is disabled again while answering: put focus on the new statement
        if (!els.nextBtn.disabled) return;
        els.stmt.focus();
      }
    });
    els.whyBtn.addEventListener("click", () => {
      const open = els.whyBox.classList.toggle('hidden') === false;
      els.whyBtn.setAttribute("aria-expanded", String(open));
    });

    updateScoreDisplay();

    if (DISC_MODE) {
      els.stmt.textContent = 'Waiting for session…';
      els.stmtCount.textContent = '';
      lockStep(1);
      setStatus('Enter your name and session code to begin.');
      if (window.DiscussionModal) {
        DiscussionModal.init({
          weekLabel: 'Week 1 — Introduction',
          onReady: function() { buildQueue(); nextStatement(); }
        });
      } else if (window.Session && Session.isActive()) {
        buildQueue(); nextStatement();
      }
    } else {
      nextStatement();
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
