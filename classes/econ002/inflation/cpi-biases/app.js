// app.js — Is the CPI Overstating Inflation?
// Practice lab: one story at a time, two tap-to-answer questions, no
// score, unlimited tries. The takeaway appears after Question 2.
//
// The model (answers and feedback) is pure and is also exposed as
// CPI_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Is the CPI Overstating Inflation?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Escape, then render **…** as <strong>.
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Choices appear in this order every time (never shuffled).
  const QUESTIONS = [
    { heading: 'Which problem with the CPI is this?',
      choices: [
        { key: 'sub',  text: 'Substitution bias' },
        { key: 'new',  text: 'Introduction of new goods' },
        { key: 'qual', text: 'Unmeasured changes in quality' },
        { key: 'none', text: 'No problem: prices really rose' }
      ],
      answer: st => st.problem,
      why: st => st.why1,
      hint: (st, key) => ({
        sub:  st.problem === 'new'
          ? 'Substitution bias is about consumers switching between goods that already existed, because a relative price changed. Could anyone buy this product when the basket was chosen?'
          : 'Substitution bias is about consumers switching toward goods whose relative price fell. Did anyone switch to a different good here?',
        new:  'The new-goods problem is about a product that was not in the base-year basket at all. Is this a brand-new kind of product?',
        qual: 'Unmeasured quality changes are about a product getting better for a similar price. Did the product itself change?',
        none: 'Something here makes consumers better off than the price change alone suggests. What does the fixed basket miss?'
      })[key] },

    { heading: 'Compared with the true change in the cost of living, the CPI…',
      choices: [
        { key: 'over',  text: 'Overstates it' },
        { key: 'under', text: 'Understates it' },
        { key: 'right', text: 'Gets it right' }
      ],
      // All three problems push the same way.
      answer: st => st.problem === 'none' ? 'right' : 'over',
      why: st => st.why2,
      hint: (st, key) => st.problem === 'none'
        ? 'Nothing changed except the price: the same product, bought the same way. Does the fixed basket miss anything here?'
        : ({
            under: "Consumers end up better off than the CPI shows. Does that make the CPI's rise too big or too small?",
            right: "The fixed basket misses something that helps consumers. Is the CPI's rise too big or too small?"
          })[key] }
  ];

  // Feedback for tapping `key` on question `qi` → { correct, html }
  function feedback(st, qi, key) {
    const q = QUESTIONS[qi];
    const correct = key === q.answer(st);
    return { correct, html: rich(correct ? q.why(st) : q.hint(st, key)) };
  }

  root.CPI_MODEL = { LAB_LABEL, rich, QUESTIONS, feedback };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    storyCard: $('storyCard'), storyDesc: $('storyDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.CPI_DATA;
  if (!DATA || !Array.isArray(DATA.stories)) {
    els.storyDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.stories;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // story
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Stories: at random, never the one just shown ───────────────────
  function pickStory() {
    const options = ALL.filter(st => !current || st.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newStory(st) {
    current = st || pickStory();
    qi = 0;
    els.storyDesc.innerHTML = rich(current.desc);
    els.results.classList.add('hidden');
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = q.choices.map(c => `
      <button type="button" class="choice" data-k="${c.key}">
        <span class="choiceText">${esc(c.text)}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
  }

  // Focus the new question, keeping the story it asks about on screen.
  function focusQuestion() {
    els.qHeading.focus({ preventScroll: true });
    els.storyCard.scrollIntoView({ block: 'nearest' });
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
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span> ${fb.html}` +
      (qi === 1 ? '<span class="sr-only"> The takeaway is below.</span>' : '');
    if (qi === 1) {
      els.takeaway.innerHTML = rich(current.takeaway);
      els.results.classList.remove('hidden');
    }

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New story';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); }
    else newStory();
    focusQuestion();
  });
  els.newBtn.addEventListener('click', () => { newStory(); focusQuestion(); });

  // ── Start: ?item=<id> opens a given story (for instructors) ────────
  const want = new URLSearchParams(location.search).get('item');
  newStory(ALL.find(st => st.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
