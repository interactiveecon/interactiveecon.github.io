// app.js — Why Did the Unemployment Rate Change?
// Practice lab: one town, one event at a time, two tap-to-answer
// questions, no score, unlimited tries. Every event starts from the same
// starting town. After Question 2 the Before / After table is computed
// from the event's move.
//
// The model (town arithmetic, directions, feedback) is pure and is also
// exposed as RC_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Why Did the Unemployment Rate Change?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Escape, then render **…** as <strong>.
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const num = n => Number(n).toLocaleString('en-US');
  const pct = x => x.toFixed(1) + '%';

  // Town = { E, U, N } → every number the lab shows.
  function stats(t) {
    const lf = t.E + t.U, wap = lf + t.N;
    return { E: t.E, U: t.U, N: t.N, wap, lf,
             u: 100 * t.U / lf, p: 100 * lf / wap };
  }

  // n people leave `from` (null = new to the working-age population)
  // and join `to`. Returns a new town; the starting town is untouched.
  function applyMove(t, move) {
    const out = { E: t.E, U: t.U, N: t.N };
    if (move.from) out[move.from] -= move.n;
    out[move.to] += move.n;
    return out;
  }

  const direction = (a, b) => Math.abs(b - a) < 1e-9 ? 'same' : (b > a ? 'up' : 'down');

  const CHOICES = [
    { key: 'up',   text: 'Rises' },
    { key: 'down', text: 'Falls' },
    { key: 'same', text: 'Stays the same' }
  ];

  const QUESTIONS = [
    { heading: 'What happens to the unemployment rate?',
      answer: ev => ev.u, hint: ev => ev.hintU },
    { heading: 'What happens to the labor force participation rate?',
      answer: ev => ev.p, hint: ev => ev.hintP }
  ];

  // Feedback for tapping `key` on question `qi` → { correct, html }
  function feedback(ev, qi, key) {
    const q = QUESTIONS[qi];
    if (key === q.answer(ev)) return { correct: true, html: 'Right.' };
    return { correct: false, html: rich(q.hint(ev)) };
  }

  // Rows of the Before / After table.
  const ROWS = [
    { key: 'E',   label: 'Employed',                fmt: num },
    { key: 'U',   label: 'Unemployed',              fmt: num },
    { key: 'N',   label: 'Out of the labor force',  fmt: num },
    { key: 'wap', label: 'Working-age population',  fmt: num },
    { key: 'lf',  label: 'Labor force',             fmt: num },
    { key: 'u',   label: 'Unemployment rate',       fmt: pct },
    { key: 'p',   label: 'Participation rate',      fmt: pct }
  ];

  function beforeAfter(start, ev) {
    const b = stats(start), a = stats(applyMove(start, ev.move));
    return ROWS.map(r => ({
      label: r.label, before: r.fmt(b[r.key]), after: r.fmt(a[r.key]),
      changed: Math.abs(a[r.key] - b[r.key]) > 1e-9
    }));
  }

  root.RC_MODEL = { LAB_LABEL, stats, applyMove, direction, pct, num, rich, CHOICES, QUESTIONS,
                    feedback, ROWS, beforeAfter };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    townBody: $('townBody'),
    evTitle: $('eventTitle'), evDesc: $('eventDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), baBody: $('baBody'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.RC_DATA;
  if (!DATA || !Array.isArray(DATA.events) || !DATA.start) {
    els.evDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const START = DATA.start;
  const ALL = DATA.events;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // event
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

  // ── The town (always the same starting town) ───────────────────────
  (function renderTown() {
    const s = stats(START);
    const rows = [
      ['Employed (E)', num(s.E)],
      ['Unemployed (U)', num(s.U)],
      ['Out of the labor force (N)', num(s.N)],
      ['Working-age population', num(s.wap)],
      ['Labor force (E + U)', num(s.lf)],
      [`Unemployment rate (${num(s.U)} ÷ ${num(s.lf)})`, pct(s.u)],
      [`Participation rate (${num(s.lf)} ÷ ${num(s.wap)})`, pct(s.p)]
    ];
    els.townBody.innerHTML = rows.map(([label, val], i) =>
      `<tr${i === 4 ? ' class="sep"' : ''}><th scope="row">${esc(label)}</th><td>${esc(val)}</td></tr>`
    ).join('');
  })();

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Events: at random, never the one just shown ────────────────────
  function pickEvent() {
    const options = ALL.filter(ev => !current || ev.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newEvent(ev) {
    current = ev || pickEvent();
    qi = 0;
    els.evTitle.textContent = current.title;
    els.evDesc.textContent = current.desc;
    els.results.classList.add('hidden');
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = CHOICES.map(c => `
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

  // ── Before / After ─────────────────────────────────────────────────
  function renderResults() {
    els.baBody.innerHTML = beforeAfter(START, current).map(r => `
      <tr${r.changed ? ' class="changed"' : ''}>
        <th scope="row">${esc(r.label)}${r.changed ? '<span class="sr-only"> (changed)</span>' : ''}</th>
        <td>${esc(r.before)}</td><td>${esc(r.after)}</td>
      </tr>`).join('');
    els.takeaway.textContent = current.takeaway;
    els.results.classList.remove('hidden');
  }

  function handleChoice(k) {
    if (!current || answered) return;
    const b = choiceBtn(k);
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const fb = feedback(current, qi, k);

    if (!fb.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${fb.html}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span>${fb.html}` +
      (qi === 1 ? '<span class="sr-only"> The Before and After numbers and the takeaway are below.</span>' : '');
    if (qi === 1) renderResults();

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New event';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); }
    else newEvent();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newEvent(); els.qHeading.focus(); });

  // ── Start: ?item=<id> opens a given event (for instructors) ────────
  const want = new URLSearchParams(location.search).get('item');
  newEvent(ALL.find(ev => ev.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
