// app.js — CPI, GDP Deflator or PCE?
// Practice lab: one price at a time, two tap-to-answer questions, no
// score, unlimited tries. Below the rounds, a fixed card asks three
// questions about the basket and the PCE.
//
// The model (Question 2 answer, feedback) is pure and is also exposed as
// PL_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'CPI, GDP Deflator or PCE?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Escape, then render **…** as <strong>.
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  const Q1_CHOICES = [
    { key: 'hh-dom', buyer: 'hh', made: 'dom', text: 'Bought by households, made here' },
    { key: 'hh-imp', buyer: 'hh', made: 'imp', text: 'Bought by households, made abroad' },
    { key: 'k-dom',  buyer: 'k',  made: 'dom', text: 'Bought by a business as capital, made here' },
    { key: 'k-imp',  buyer: 'k',  made: 'imp', text: 'Bought by a business as capital, made abroad' }
  ];

  // consumer: the choice includes the CPI and the PCE.
  // gdp: the choice includes the GDP deflator.
  const Q2_CHOICES = [
    { key: 'cpi-pce', consumer: true,  gdp: false, text: 'CPI and PCE only' },
    { key: 'gdp',     consumer: false, gdp: true,  text: 'GDP deflator only' },
    { key: 'all',     consumer: true,  gdp: true,  text: 'All three' },
    { key: 'none',    consumer: false, gdp: false, text: 'None of them' }
  ];

  const q1Answer = item => `${item.buyer}-${item.made}`;

  // The two rules: the CPI and the PCE need a household buyer, and the
  // GDP deflator needs domestic production.
  function q2Answer(item) {
    const consumer = item.buyer === 'hh', gdp = item.made === 'dom';
    return Q2_CHOICES.find(c => c.consumer === consumer && c.gdp === gdp).key;
  }

  function q1Hints(item, key) {
    const c = Q1_CHOICES.find(x => x.key === key), out = [];
    if (c.buyer !== item.buyer)
      out.push('Look at who buys it: a household for its own use, or a business buying equipment or buildings to produce with?');
    if (c.made !== item.made)
      out.push('Look at where it was made: in this country or abroad?');
    return out;
  }

  function q2Hints(item, key) {
    const c = Q2_CHOICES.find(x => x.key === key), out = [];
    if (c.consumer && item.buyer === 'k')
      out.push('The CPI and the PCE deflator cover only consumer spending. Do households buy this?');
    if (!c.consumer && item.buyer === 'hh')
      out.push('Households buy it, so it is part of consumer spending. Which measures cover consumer spending?');
    if (c.gdp && item.made === 'imp')
      out.push('The GDP deflator covers only what is produced in this country. Where was this made?');
    if (!c.gdp && item.made === 'dom')
      out.push('It was produced here, so it is part of GDP. Which measure covers everything produced in this country?');
    return out;
  }

  const QUESTIONS = [
    { heading: 'Who buys it, and where is it made?',
      choices: Q1_CHOICES, answer: q1Answer, why: it => it.why1, hints: q1Hints },
    { heading: 'Which measures of the price level include this price?',
      choices: Q2_CHOICES, answer: q2Answer, why: it => it.why2, hints: q2Hints }
  ];

  // Feedback for tapping `key` on question `qi` → { correct, text }
  function feedback(item, qi, key) {
    const q = QUESTIONS[qi];
    if (key === q.answer(item)) return { correct: true, text: q.why(item) };
    return { correct: false, text: q.hints(item, key).join(' ') };
  }

  root.PL_MODEL = { LAB_LABEL, Q1_CHOICES, Q2_CHOICES, QUESTIONS, q1Answer, q2Answer,
                    feedback, rich };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    itemDesc: $('itemDesc'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    takeawayCard: $('takeawayCard'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn'), basket: $('basketQuestions')
  };

  const DATA = root.PL_DATA;
  if (!DATA || !Array.isArray(DATA.items) || !Array.isArray(DATA.basket)) {
    els.itemDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.items;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // item
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

  // ── Choice buttons (shared by the item rounds and the basket card) ─
  const choicesHtml = list => list.map(c => `
      <button type="button" class="choice" data-k="${esc(c.key)}">
        <span class="choiceText">${esc(c.text)}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');

  const isLocked = b => b.getAttribute('aria-disabled') === 'true';

  // Mark the tapped choice (✓/✗ symbol + screen-reader text: never color
  // alone) and show its feedback. A correct answer locks the group.
  function showResult(btn, group, feedbackEl, fb, extraHtml) {
    const kind = fb.correct ? 'correct' : 'incorrect';
    btn.classList.add(kind);
    const ind = btn.querySelector('.choice-indicator');
    ind.textContent = fb.correct ? '✓' : '✗';
    ind.classList.add(kind);
    btn.querySelector('.choice-sr').textContent =
      fb.correct ? ' (correct answer)' : ' (your answer, not correct)';
    btn.setAttribute('aria-disabled', 'true');
    if (fb.correct)
      group.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    feedbackEl.innerHTML = (fb.correct
      ? '<span class="tagOK">Correct ✓</span> '
      : '<span class="tagBad">Not quite ✗</span> ') + rich(fb.text) + (extraHtml || '');
  }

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

  function newItem(item) {
    current = item || pickItem();
    qi = 0;
    els.itemDesc.textContent = current.desc;
    els.takeawayCard.classList.add('hidden');
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = choicesHtml(q.choices);
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (!b || !current || answered || isLocked(b)) return;
    const fb = feedback(current, qi, b.dataset.k);
    const last = qi === QUESTIONS.length - 1;
    showResult(b, els.choices, els.feedback, fb,
      fb.correct && last ? '<span class="sr-only"> The takeaway is below.</span>' : '');
    if (!fb.correct) return;

    answered = true;
    if (last) {
      els.takeaway.innerHTML = rich(current.takeaway);
      els.takeawayCard.classList.remove('hidden');
    }
    els.nextBtn.textContent = last ? 'New price' : 'Next question';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  });

  els.nextBtn.addEventListener('click', () => {
    if (qi < QUESTIONS.length - 1) { qi++; renderQuestion(); }
    else newItem();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newItem(); els.qHeading.focus(); });

  // ── The basket and the PCE: fixed, independent of the item rounds ──
  DATA.basket.forEach(q => {
    const wrap = document.createElement('div');
    wrap.className = 'basket-q';
    wrap.innerHTML = `
      <h3 class="qHeading" id="${esc(q.id)}-h">${esc(q.q)}</h3>
      <div class="choices" role="group" aria-labelledby="${esc(q.id)}-h">${
        choicesHtml(q.choices.map((c, i) => ({ key: i, text: c.text })))}</div>
      <div class="feedback" aria-live="polite" aria-atomic="true"></div>`;
    const group = wrap.querySelector('.choices');
    const fbEl = wrap.querySelector('.feedback');
    group.addEventListener('click', e => {
      const b = e.target.closest('.choice');
      if (!b || isLocked(b)) return;
      const c = q.choices[Number(b.dataset.k)];
      showResult(b, group, fbEl, { correct: !!c.correct, text: c.fb });
    });
    els.basket.appendChild(wrap);
  });

  // ── Start: ?item=<id> opens a given item (for instructors) ─────────
  const want = new URLSearchParams(location.search).get('item');
  newItem(ALL.find(it => it.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
