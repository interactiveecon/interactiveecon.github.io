// app.js — Nominal vs. Real Interest Rates
// Practice lab: one savings account or loan at a time, two tap-to-answer
// questions, no score, unlimited tries. The real rate and the answers to
// Question 2 are computed from the story's numbers.
//
// The model (real rate, choices, answers, feedback) is pure and is also
// exposed as NR_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Nominal vs. Real Interest Rates';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Percent with a true minus sign: −2%
  const pct = n => (n < 0 ? '−' : '') + Math.abs(n) + '%';

  // r = i − π, with the inflation that actually happened.
  const realRate = st => st.i - st.pi;

  // Question 1: feedback for each wrong value, by the kind of mistake.
  const TRAP_FEEDBACK = {
    'i+pi': 'The real rate subtracts inflation: r = i − π.',
    'i': 'That is the nominal rate, the rate the bank pays. The real rate is the increase in purchasing power: subtract inflation.',
    'pi-i': 'Order matters: r = i − π, the nominal rate minus inflation.',
    'expected': 'That is the real rate they expected when they signed. Use the inflation that actually happened.'
  };

  const SAVE_CHOICES = [
    { key: 'up',   text: 'It rose' },
    { key: 'down', text: 'It fell' },
    { key: 'same', text: 'It stayed the same' }
  ];
  const LOAN_CHOICES = [
    { key: 'borrower', text: 'The borrower' },
    { key: 'lender',   text: 'The lender' },
    { key: 'neither',  text: 'Neither: it turned out as expected' }
  ];

  // Question 2: savings → the sign of r; loans → actual vs. expected inflation.
  function answer2(st) {
    if (st.kind === 'save') {
      const r = realRate(st);
      return r > 0 ? 'up' : r < 0 ? 'down' : 'same';
    }
    return st.pi > st.expected ? 'borrower' : st.pi < st.expected ? 'lender' : 'neither';
  }

  const QUESTIONS = [
    { heading: () => 'What real interest rate did they actually get?',
      // The right value and the three traps, in ascending order.
      choices: st => [{ key: 'r', value: realRate(st) }]
        .concat(st.traps.map(t => ({ key: t.type, value: t.value })))
        .sort((a, b) => a.value - b.value)
        .map(c => ({ key: c.key, value: c.value, text: pct(c.value) })),
      answer: () => 'r',
      right: st => `r = i − π = ${pct(st.i)} − ${pct(st.pi)} = ${pct(realRate(st))}.`,
      wrong: (st, key) => TRAP_FEEDBACK[key] },

    { heading: st => st.kind === 'save'
        ? "What happened to the saver's purchasing power?"
        : 'Compared with what both sides expected, who came out ahead?',
      choices: st => st.kind === 'save' ? SAVE_CHOICES : LOAN_CHOICES,
      answer: answer2,
      right: st => st.why2,
      wrong: st => st.kind === 'save'
        ? `The real rate is ${pct(realRate(st))}. A positive real rate means the saver can buy more than before; a negative one means less.`
        : st.hint2 }
  ];

  // Feedback for tapping `key` on question `qi` → { correct, text }
  function feedback(st, qi, key) {
    const q = QUESTIONS[qi];
    const correct = key === q.answer(st);
    return { correct, text: correct ? q.right(st) : q.wrong(st, key) };
  }

  // The fact list under the story.
  function facts(st) {
    const rows = [['Nominal interest rate (i)', pct(st.i)]];
    if (st.kind === 'loan') rows.push(['Inflation they expected', pct(st.expected)]);
    rows.push(['Inflation that actually happened (π)', pct(st.pi)]);
    return rows;
  }

  root.NR_MODEL = { LAB_LABEL, pct, realRate, answer2, QUESTIONS, feedback, facts };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    storyCard: $('storyCard'), storyDesc: $('storyDesc'), facts: $('facts'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.NR_DATA;
  if (!DATA || !Array.isArray(DATA.stories) || !DATA.stories.length) {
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
    els.storyDesc.textContent = current.desc;
    els.facts.innerHTML = facts(current).map(([label, val]) =>
      `<div class="fact"><dt>${esc(label)}</dt><dd>${esc(val)}</dd></div>`).join('');
    els.results.classList.add('hidden');
    renderQuestion();
  }

  // Focus goes to the question, but the new story must be on screen too.
  function showNewStory() {
    newStory();
    els.qHeading.focus({ preventScroll: true });
    els.storyCard.scrollIntoView({ block: 'start' });
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading(current);
    els.choices.innerHTML = q.choices(current).map(c => `
      <button type="button" class="choice" data-k="${esc(c.key)}">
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
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span> ${esc(fb.text)}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span> ${esc(fb.text)}` +
      (qi === 1 ? '<span class="sr-only"> The takeaway is below.</span>' : '');
    if (qi === 1) {
      els.takeaway.textContent = current.takeaway;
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
    if (qi === 0) { qi = 1; renderQuestion(); els.qHeading.focus(); }
    else showNewStory();
  });
  els.newBtn.addEventListener('click', showNewStory);

  // ── Start: ?item=<id> opens a given story (for instructors) ────────
  const want = new URLSearchParams(location.search).get('item');
  newStory(ALL.find(st => st.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
