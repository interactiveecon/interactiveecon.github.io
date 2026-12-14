// app.js — Which Component? C, I, G or NX
// Practice lab: one purchase, two tap-to-answer questions, no score,
// unlimited tries. The chain under the purchase builds as the student answers.
//
// The model (questions, feedback, chain) is pure and is also exposed as
// WC_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const money = n => '$' + Number(n).toLocaleString('en-US');
  // "the car was" / "the buses were"
  const plural = good => /[^s]s$/.test(good);
  const was = good => plural(good) ? 'were' : 'was';
  const Was = good => plural(good) ? 'Were' : 'Was';

  const Q1_CHOICES = [
    { key: 'C',    text: 'Consumption (C)' },
    { key: 'I',    text: 'Investment (I)' },
    { key: 'G',    text: 'Government purchases (G)' },
    { key: 'EX',   text: 'Exports (part of NX)' },
    { key: 'none', text: 'Not part of GDP at all' }
  ];

  const Q1_FIXED = {
    C:    'Consumption is household spending on goods and services: durable goods, nondurable goods and services. Who is buying here, and what?',
    I:    'Investment is spending on new capital: equipment, buildings, new houses and changes in inventories. Is new capital being added here?',
    G:    'G is a government buying goods and services. Is a government buying a good or service here?',
    EX:   'Exports are goods and services produced in the U.S. and bought by someone abroad. Is the buyer abroad?',
    none: 'Only used goods, paper assets and transfer payments are left out. Was something newly produced here?'
  };
  const Q1_IMP = {
    none: 'Spending on foreign-made goods is still part of C, I or G; Question 2 is where it gets subtracted. Who is doing the buying?',
    EX:   'Exports are U.S.-made goods sold abroad. This is the reverse: a foreign-made good bought here.'
  };

  const Q2_ANSWER = { dom: 'adds', ex: 'adds', imp: 'import', none: 'notprod' };

  function q2Choices(item) {
    const amt = money(item.amount);
    return [
      { key: 'adds',    text: `Counted in U.S. GDP: +${amt}` },
      { key: 'import',  text: 'Not counted: it is in C, I or G, but is subtracted again as an import' },
      { key: 'notprod', text: 'Not counted: nothing new was produced' },
      { key: 'lowers',  text: `It lowers U.S. GDP by ${amt}` }
    ];
  }

  // Feedback for tapping `key` on question 1 → { correct, text }
  function q1Feedback(item, key) {
    if (key === item.comp) return { correct: true, text: 'Right. ' + item.why1 };
    if (item.trap && item.trap.choice === key) return { correct: false, text: item.trap.feedback };
    if (item.type === 'imp' && Q1_IMP[key]) return { correct: false, text: Q1_IMP[key] };
    return { correct: false, text: Q1_FIXED[key] };
  }

  // Feedback for tapping `key` on question 2 → { correct, text }
  function q2Feedback(item, key) {
    const amt = money(item.amount), t = item.type, g = item.good, comp = item.comp;
    if (key === Q2_ANSWER[t]) {
      const text = {
        dom:  'Right. It was produced in the U.S. this year, so it is counted in U.S. GDP.',
        ex:   'Right. It was produced in the U.S., so it counts in U.S. GDP, through exports.',
        imp:  `Right. ${comp} includes spending on foreign-made goods, so it rises by ${amt}. ` +
              `But the ${g} ${was(g)} made abroad, so imports rise by ${amt} too. ` +
              'In Y = C + I + G + NX the two cancel: U.S. production did not change.',
        none: 'Right. ' + item.why1
      }[t];
      return { correct: true, text };
    }
    const DOMEX = {
      import:  'Imports are goods produced abroad. Where was this produced?',
      notprod: 'Something new was produced this year. Where was it produced?',
      lowers:  'Nothing here takes away from U.S. production. It was made in the U.S. this year.'
    };
    const WRONG = {
      dom: DOMEX, ex: DOMEX,
      imp: {
        adds:    `${Was(g)} the ${g} produced in the U.S.? Spending on foreign-made goods is counted in C, I or G and then subtracted again as an import.`,
        notprod: 'Something new was produced, just not in the U.S. Which part of Y = C + I + G + NX takes it back out?',
        lowers:  `Buying imports does not lower U.S. production. The purchase is counted in ${comp} and subtracted as an import, so the two cancel.`
      },
      none: {
        adds:    'Was anything newly produced? Used goods, paper assets and transfer payments are not counted.',
        import:  "Nothing here was produced abroad. Why isn't it counted?",
        lowers:  'Nothing here takes away from U.S. production. Is anything being produced at all?'
      }
    };
    return { correct: false, text: WRONG[t][key] };
  }

  // Chain parts after `done` questions answered correctly (0, 1 or 2).
  function chainParts(item, done) {
    if (done < 1) return [];
    const amt = money(item.amount);
    const parts = [item.who];
    if (item.type === 'ex')        parts.push(`EX↑ ${amt}`, `NX↑ ${amt}`);
    else if (item.type === 'none') parts.push('not new production');
    else                           parts.push(`${item.comp}↑ ${amt}`);
    if (done < 2) return parts;
    if (item.type === 'imp')       parts.push(`IM↑ ${amt}`, 'U.S. GDP unchanged');
    else if (item.type === 'none') parts.push('U.S. GDP unchanged');
    else                           parts.push(`U.S. GDP +${amt}`);
    return parts;
  }

  function buildQuestions(item) {
    return [
      { heading: 'Which part of spending does it go in?', choices: Q1_CHOICES,
        feedback: k => q1Feedback(item, k) },
      { heading: 'How does it show up in U.S. GDP?', choices: q2Choices(item),
        feedback: k => q2Feedback(item, k) }
    ];
  }

  root.WC_MODEL = { money, Q1_CHOICES, Q2_ANSWER, q2Choices, q1Feedback, q2Feedback,
                    chainParts, buildQuestions };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    desc: $('purchaseDesc'), chain: $('chain'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  const DATA = root.WC_DATA;
  if (!DATA || !Array.isArray(DATA.items)) {
    els.desc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.items;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // purchase
  let qset = [];        // its two questions
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Purchase choice: imports about 1 time in 4, never a repeat ─────
  function pickItem() {
    const wantImp = Math.random() < 0.25;
    const options = ALL.filter(it => (it.type === 'imp') === wantImp &&
                                     (!current || it.id !== current.id));
    return options[Math.floor(Math.random() * options.length)];
  }

  function newPurchase(item) {
    current = item || pickItem();
    qset = buildQuestions(current);
    qi = 0;
    els.desc.textContent = current.desc;
    renderChain();
    renderQuestion();
  }

  // ── Chain ──────────────────────────────────────────────────────────
  function renderChain() {
    const parts = chainParts(current, qi + (answered ? 1 : 0));
    if (!parts.length) {
      els.chain.classList.add('empty');
      els.chain.textContent = 'Your chain builds here';
    } else {
      els.chain.classList.remove('empty');
      els.chain.innerHTML = parts.map(p => `<span class="link">${esc(p)}</span>`)
                                 .join('<span class="arrow"> → </span>');
    }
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
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${esc(fb.text)}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span>${esc(fb.text)}`;
    renderChain();

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New purchase';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); }
    else newPurchase();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newPurchase(); els.qHeading.focus(); });

  // ── Start: ?item=<id> opens a given purchase (for instructors) ─────
  const want = new URLSearchParams(location.search).get('item');
  newPurchase(ALL.find(it => it.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
