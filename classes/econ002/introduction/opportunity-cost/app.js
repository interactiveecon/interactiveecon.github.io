// app.js — Opportunity Cost
// Clicking an answer submits it. A wrong first click is marked ✗ and the
// student gets one more click (the final answer).
// Disc mode (?disc=1): 5 questions, two-attempt flow, session score recording.
// Normal mode: unlimited, no session recording.

(function () {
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
    };

    const DISC_LIMIT = 5;
    const LAB_ID     = 'opportunity-cost';
    const LAB_LABEL  = 'Opportunity Cost';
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

    if (!window.OPPCOST_MCQ || !Array.isArray(window.OPPCOST_MCQ.scenarios)) {
      setStatus("ERROR: data.js did not load."); return;
    }
    const ALL = window.OPPCOST_MCQ.scenarios;

    // ── State ────────────────────────────────────────────────────────────────
    let current        = null;
    let queue          = [];
    let queueIdx       = 0;   // questions completed so far
    let phase          = 'unanswered';
    let firstAnswerIdx = null;
    let firstCorrect   = false;
    let sessionFirstScore = 0;
    let sessionFinalScore = 0;

    function shuffle(a) {
      const b = a.slice();
      for (let i = b.length-1; i > 0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [b[i],b[j]] = [b[j],b[i]];
      }
      return b;
    }

    function buildQueue() {
      // In disc mode use the session seed so all students get identical questions
      const rng = (DISC_MODE && window.Session) ? Session.rngForLab(LAB_ID) : Math.random.bind(Math);
      function seededShuffle(a) {
        const b = a.slice();
        for (let i = b.length-1; i > 0; i--) {
          const j = Math.floor(rng() * (i+1));
          [b[i],b[j]] = [b[j],b[i]];
        }
        return b;
      }
      queue = seededShuffle(ALL.slice()).slice(0, DISC_LIMIT);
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

      // Write to session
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
      banner.style.cssText = `
        margin-top:16px; padding:16px 20px; border-radius:16px;
        background:rgba(27,127,75,0.08); border:1.5px solid rgba(27,127,75,0.35);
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
    // Each answer is a <button>: clicking it IS the answer (no Submit step).
    // Buttons, not radios, so arrow keys never submit by accident.
    function renderScenario(sc) {
      current        = sc;
      phase          = 'unanswered';
      firstAnswerIdx = null;
      firstCorrect   = false;

      els.qTitle.textContent = sc.title;
      els.qDesc.textContent  = sc.desc;

      const idxs = shuffle([0,1,2,3]);
      const opts = idxs.map(i => ({ text: sc.options[i], origIndex: i }));
      current._opts       = opts;
      current._correctPos = opts.findIndex(o => o.origIndex === sc.correct);

      els.choices.innerHTML = opts.map((o, k) => `
        <button type="button" class="choice" data-k="${k}">
          <span class="choiceText">${escapeHtml(o.text)}</span>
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
    }

    function choiceBtn(k) { return els.choices.querySelector(`.choice[data-k="${k}"]`); }

    // Mark an answer right (✓) or wrong (✗): symbol + screen-reader text, not color alone.
    function markChoice(k, kind) {
      const b = choiceBtn(k);
      if (!b) return;
      b.classList.add(kind);
      b.querySelector('.choice-indicator').textContent = kind === 'correct' ? '✓' : '✗';
      b.querySelector('.choice-sr').textContent =
        kind === 'correct' ? ' (correct answer)' : ' (your answer, not correct)';
      b.setAttribute('aria-disabled', 'true');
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
      const isCorrect = k === current._correctPos;

      if (phase === 'unanswered') {
        firstAnswerIdx = k;
        firstCorrect   = isCorrect;
        if (isCorrect) {
          sessionFirstScore++;
          finishQuestion(k, true);
          return;
        }
        markChoice(k, 'incorrect');
        phase = 'second-try';
        els.feedback.style.display = "block";
        els.feedback.innerHTML = DISC_MODE
          ? `<span class="tagBad">Not quite ✗</span>
             Your first answer has been recorded. After your TA reviews it,
             click another answer for your final try.`
          : `<span class="tagBad">Not quite ✗</span>
             Click another answer for your final try.`;
        setStatus("Not quite. Click another answer for your final try.");
        return;
      }

      // phase === 'second-try'
      finishQuestion(k, isCorrect);
    }

    function finishQuestion(finalIdx, finalCorrect) {
      phase = 'done';
      if (!finalCorrect) markChoice(finalIdx, 'incorrect');
      markChoice(current._correctPos, 'correct');
      lockChoices();

      const secondTry   = finalIdx !== firstAnswerIdx;
      const correctText = current._opts[current._correctPos].text;
      const finalText   = current._opts[finalIdx].text;
      const tag = finalCorrect
        ? `<span class="tagOK">${secondTry ? 'Correct on second try ✓' : 'Correct ✓'}</span>`
        : `<span class="tagBad">Not correct ✗</span>You chose: ${escapeHtml(finalText)}<br>`;
      els.feedback.style.display = "block";
      els.feedback.innerHTML = `${tag}
        <strong>Opportunity cost:</strong> ${escapeHtml(correctText)}<br>
        <strong>Explanation:</strong> ${escapeHtml(current.explain)}`;

      recordQuestion(finalIdx, finalCorrect);

      if (DISC_MODE && queueIdx >= DISC_LIMIT) {
        setStatus("All done. Your results are recorded.");
        return;
      }
      els.nextBtn.classList.remove('hidden');
      els.nextBtn.focus();
      setStatus(finalCorrect
        ? "Correct. Read the explanation, then click Next question."
        : "Not correct. Read the explanation, then click Next question.");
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
              current.title,
              current._opts[firstAnswerIdx].text, firstCorrect,
              current._opts[finalIdx].text,       finalCorrect
            );
          }
        } catch(e) { console.warn('Session.recordQuestion failed:', e); }
      }

      // Show finish banner when all questions done
      if (DISC_MODE && queueIdx >= DISC_LIMIT) {
        showFinishBanner();
      }
    }

    // ── New scenario ─────────────────────────────────────────────────────────
    function newScenario() {
      if (DISC_MODE) {
        if (queueIdx >= DISC_LIMIT) { showFinishBanner(); return; }
        renderScenario(queue[queueIdx]);
      } else {
        renderScenario(ALL[Math.floor(Math.random() * ALL.length)]);
      }
    }

    // ── Wire up ──────────────────────────────────────────────────────────────
    els.newBtn.addEventListener("click",  newScenario);
    els.nextBtn.addEventListener("click", () => {
      newScenario();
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
      // Show placeholder until student enters code — then build seeded queue
      els.qTitle.textContent = 'Waiting for session…';
      els.qDesc.textContent  = 'Enter your name and session code to begin.';
      els.choices.innerHTML  = '';
      if (window.DiscussionModal) {
        DiscussionModal.init({
          weekLabel: 'Week 1 — Introduction',
          onReady: function() { buildQueue(); newScenario(); }
        });
      } else if (window.Session && Session.isActive()) {
        buildQueue(); newScenario();
      }
    } else {
      newScenario();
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
    // Inject session.js, then wait for DOM, then start
    const scr = document.createElement('script');
    scr.src = '/assets/session.js';
    scr.onload = () => domReady(startApp);
    scr.onerror = () => { console.warn('session.js failed to load'); domReady(startApp); };
    document.head.appendChild(scr);
  } else {
    domReady(startApp);
  }
})();
