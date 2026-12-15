// app.js — What Does Inflation Cost?
// Practice lab: one story at a time, two tap-to-answer questions, no
// score, unlimited tries. Question 1 asks when the cost arises; the
// choices for Question 2 are the costs that belong to that answer.
//
// The model (choices and feedback) is pure and is also exposed as
// IC_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'What Does Inflation Cost?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Escape, then render **…** as <strong>.
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Question 1 choices, in display order.
  const WHEN = [
    { key: 'exp',   text: 'Expected inflation: everyone sees it coming' },
    { key: 'unexp', text: 'Unexpected inflation: higher or lower than people expected' },
    { key: 'defl',  text: 'Deflation: prices are falling' }
  ];

  // Question 1 hints: WHEN_HINTS[tapped][right answer].
  const WHEN_HINTS = {
    exp: {
      unexp: 'Did inflation turn out different from what people expected? The surprise is what matters here.',
      defl:  'Are prices rising in this story, or falling?'
    },
    unexp: {
      exp:   'Everyone in this story sees the inflation coming. Would this cost happen anyway?',
      defl:  'Are prices rising in this story, or falling?'
    },
    defl: {
      exp:   'Are prices falling in this story, or rising?',
      unexp: 'Are prices falling in this story, or rising?'
    }
  };

  // Question 2 choices, in display order, by the answer to Question 1.
  // `def` is the feedback when the choice is tapped and wrong.
  const COSTS = {
    exp: [
      { key: 'shoe', text: 'Shoe-leather cost',
        def: 'The shoe-leather cost is the inconvenience of holding less money because inflation erodes its value.' },
      { key: 'menu', text: 'Menu cost',
        def: 'Menu costs are the costs of changing prices.' },
      { key: 'tax', text: 'Tax cost: taxes on gains that only reflect rising prices',
        def: "Tax laws that don't account for inflation can tax gains that only reflect rising prices." }
    ],
    unexp: [
      { key: 'borrow', text: 'Borrowers gain and lenders lose',
        def: 'When inflation is unexpectedly high, borrowers repay in less valuable dollars, so borrowers gain and lenders lose.' },
      { key: 'lend', text: 'Lenders gain and borrowers lose',
        def: 'When inflation is unexpectedly low, borrowers repay in more valuable dollars, so lenders gain and borrowers lose.' },
      { key: 'pens-lose', text: 'People on fixed pensions lose',
        def: 'People on a fixed pension lose when inflation is unexpectedly high: the payment is fixed, but the cost of living rises.' },
      { key: 'pens-gain', text: 'People on fixed pensions gain',
        def: 'People on a fixed pension gain when inflation is unexpectedly low: the payment is fixed, and the cost of living rises less than expected.' }
    ],
    defl: [
      { key: 'postpone', text: 'Spending gets postponed',
        def: 'When prices are falling, buyers have a reason to wait, so spending gets postponed.' },
      { key: 'debt', text: 'The debt burden grows in real terms',
        def: 'When prices fall, each dollar of debt is worth more, so the burden of a fixed debt grows in real terms.' },
      { key: 'wages', text: 'Wages are hard to cut',
        def: 'Wages are hard to cut, even when prices and revenue fall.' },
      { key: 'profits', text: 'Profits shrink',
        def: 'Falling prices lower revenue, but costs were incurred ahead of time, so profits shrink.' }
    ]
  };

  const QUESTIONS = [
    { heading: 'When does this cost arise?',
      choices: () => WHEN,
      answer: st => st.when,
      why: st => st.why1,
      hint: (st, key) => WHEN_HINTS[key][st.when] },
    { heading: 'Which cost is it?',
      choices: st => COSTS[st.when],
      answer: st => st.cost,
      why: st => st.why2,
      hint: (st, key) => COSTS[st.when].find(c => c.key === key).def +
                         ' Is that what happens in this story?' }
  ];

  // Feedback for tapping `key` on question `qi` → { correct, html }
  function feedback(st, qi, key) {
    const q = QUESTIONS[qi];
    if (key === q.answer(st)) return { correct: true, html: rich(q.why(st)) };
    return { correct: false, html: rich(q.hint(st, key)) };
  }

  root.IC_MODEL = { LAB_LABEL, rich, WHEN, WHEN_HINTS, COSTS, QUESTIONS, feedback };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    stDesc: $('storyDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.IC_DATA;
  if (!DATA || !Array.isArray(DATA.stories) || !DATA.stories.length) {
    els.stDesc.textContent = 'ERROR: data.js did not load.';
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
    els.stDesc.textContent = current.desc;
    els.results.classList.add('hidden');
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = q.choices(current).map(c => `
      <button type="button" class="choice" data-k="${c.key}">
        <span class="choiceText">${esc(c.text)}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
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
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newStory(); els.qHeading.focus(); });

  // ── Start: ?item=<id> opens a given story (for instructors) ────────
  const want = new URLSearchParams(location.search).get('item');
  newStory(ALL.find(st => st.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
