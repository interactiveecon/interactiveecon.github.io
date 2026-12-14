// app.js — Employed, Unemployed or Out of the Labor Force?
// Practice lab: one person, up to two tap-to-answer questions, no score,
// unlimited tries.
//   Q1: Is this person in the working-age population?  (Yes / No)
//   Q2: Which group is this person in?  (E / U / N; only when Q1 is Yes)
//
// The model (questions, feedback) is pure and is also exposed as EU_MODEL
// so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Employed, Unemployed or Out of the Labor Force?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Escape, then render **…** as <strong>.
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  const Q1_CHOICES = [
    { key: 'yes', text: 'Yes' },
    { key: 'no',  text: 'No' }
  ];

  const Q2_CHOICES = [
    { key: 'E', text: 'Employed' },
    { key: 'U', text: 'Unemployed' },
    { key: 'N', text: 'Out of the labor force' }
  ];

  const Q2_WRONG = {
    E: 'To be employed, a person must have a full-time job, or do part-time or temporary work, during the survey week. Did this person work?',
    U: 'To be unemployed, all three must be true: no job, available to work, and actively looked for a job in the last four weeks. Which one is not true here?',
    N: 'Out of the labor force means of working age, without a job and not looking for one. Is this person working, or actively looking?'
  };

  // Feedback → { correct, html, last } (last: the person is finished)
  function q1Feedback(p, key) {
    const right = p.wap ? 'yes' : 'no';
    if (key !== right) return { correct: false, html: esc(p.hint1), last: false };
    if (p.wap) return { correct: true, html: 'Right.', last: false };
    return { correct: true, html: 'Right. ' + rich(p.takeaway), last: true };
  }

  function q2Feedback(p, key) {
    if (key !== p.group) return { correct: false, html: esc(Q2_WRONG[key]), last: false };
    return { correct: true, html: 'Right. ' + rich(p.takeaway), last: true };
  }

  function buildQuestions(p) {
    return [
      { heading: 'Is this person in the working-age population?', choices: Q1_CHOICES,
        feedback: k => q1Feedback(p, k) },
      { heading: 'Which group is this person in?', choices: Q2_CHOICES,
        feedback: k => q2Feedback(p, k) }
    ];
  }

  root.EU_MODEL = { LAB_LABEL, Q1_CHOICES, Q2_CHOICES, Q2_WRONG, rich,
                    q1Feedback, q2Feedback, buildQuestions };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    title: $('personTitle'), desc: $('personDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  const DATA = root.EU_DATA;
  if (!DATA || !Array.isArray(DATA.people)) {
    els.desc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.people;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // person
  let qset = [];        // their questions
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly
  let finished = false; // the person is done (Next reads "New person")

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Person: at random, never the one just shown ────────────────────
  function pickPerson() {
    const options = ALL.filter(p => !current || p.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newPerson(p) {
    current = p || pickPerson();
    qset = buildQuestions(current);
    qi = 0;
    finished = false;
    els.title.textContent = current.title;
    els.desc.textContent = current.desc;
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = qset[qi];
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
    const fb = qset[qi].feedback(k);

    if (!fb.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${fb.html}`;
      return;
    }

    answered = true;
    finished = fb.last;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span>${fb.html}`;

    els.nextBtn.textContent = finished ? 'New person' : 'Next question';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (finished) newPerson();
    else { qi = 1; renderQuestion(); }
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newPerson(); els.qHeading.focus(); });

  // ── Start: ?item=<id> opens a given person (for instructors) ───────
  const want = new URLSearchParams(location.search).get('item');
  newPerson(ALL.find(p => p.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
