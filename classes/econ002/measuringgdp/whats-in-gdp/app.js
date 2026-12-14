// app.js — What Counts in GDP?
// Practice lab: one item at a time, two tap-to-answer questions, no score,
// unlimited tries. A wrong choice is marked ✗ with feedback; a right choice
// is marked ✓, the choices lock, and Next appears.
//
// The question builder is pure and is also exposed as GDP_MODEL so it can be
// checked outside the browser.

(function (root) {
  'use strict';

  const DATA = root.GDP_DATA;
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  // Builds the two questions for an item. Each choice:
  // { key, text, correct, fb }. Choices are in fixed order (never shuffled).
  function buildQuestions(item) {
    const RULES = DATA.RULES;
    const q1 = [
      { key: 'yes', text: 'Yes, it is counted',     correct: item.counted === true },
      { key: 'no',  text: 'No, it is not counted',  correct: item.counted === false }
    ].map(c => Object.assign(c, { fb: c.correct ? 'Right.' : item.hint }));

    // Only the rules that match the correct answer to Q1, in RULES order.
    const q2 = Object.keys(RULES)
      .filter(k => RULES[k].counted === item.counted)
      .map(k => {
        const correct = k === item.rule;
        return { key: k, text: RULES[k].text, correct,
                 fb: correct ? 'Right.' : RULES[k].fb };
      });

    return [
      { heading: 'Is this counted in this year’s U.S. GDP?', choices: q1 },
      { heading: 'Which rule decides it?', choices: q2 }
    ];
  }

  root.GDP_MODEL = { buildQuestions };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    itemTitle: $('itemTitle'), itemDesc: $('itemDesc'), status: $('status'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  if (!DATA || !Array.isArray(DATA.ITEMS) || !DATA.RULES) {
    els.itemDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ITEMS = DATA.ITEMS;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // item
  let qset = [];        // its two questions
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Item choice: random, never the item just shown ─────────────────
  function pickItem() {
    const options = ITEMS.filter(it => !current || it.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newItem(it) {
    current = it || pickItem();
    qset = buildQuestions(current);
    qi = 0;
    els.itemTitle.textContent = current.title;
    els.itemDesc.textContent = current.desc;
    els.status.textContent = `New item: ${current.title}. ${current.desc}`;
    renderQuestion();
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = qset[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.textContent = q.heading;
    els.choices.innerHTML = q.choices.map((c, k) => `
      <button type="button" class="choice" data-k="${k}">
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
    const c = qset[qi].choices[k];

    if (!c.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${esc(c.fb)}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    let html = `<span class="tagOK">Correct ✓</span>${esc(c.fb)}`;
    if (qi === 1) {
      html += `<p class="takeaway"><span class="takeaway-label">Takeaway:</span> ${esc(current.takeaway)}</p>`;
    }
    els.feedback.innerHTML = html;

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New item';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(Number(b.dataset.k));
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); }
    else newItem();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => newItem());

  // ── Start: ?item=<id> opens a given item (for instructors) ─────────
  const want = new URLSearchParams(location.search).get('item');
  newItem(ITEMS.find(it => it.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
