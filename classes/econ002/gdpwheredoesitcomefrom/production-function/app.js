// app.js — What Does One More Add?
// Practice lab: one small table at a time, two tap-to-answer questions,
// no score, unlimited tries. For "one more" items every answer and wrong
// choice is computed from the table; "scale up" items carry their choices.
//
// The model (marginal products, choices, answers, feedback) is pure and is
// also exposed as PF_MODEL so it can be checked outside the browser.
// Strings may hold <sub> (MP<sub>L</sub>), so text is set as HTML; all of it
// comes from this file and data.js.

(function (root) {
  'use strict';

  const LAB_LABEL = 'What Does One More Add?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  // Round to two decimals, as the notes do (6.665 → 6.67).
  const round2 = v => Math.round(v * 100 + 1e-9) / 100;
  // 0.83, 7.5, 1,000 — no trailing zeros, thousands separators.
  const num = v => round2(v).toLocaleString('en-US', { maximumFractionDigits: 2 });

  function ordinal(n) {
    const s = n % 100;
    if (s >= 11 && s <= 13) return n + 'th';
    return n + ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
  }

  const mpLabel = it => it.input === 'L' ? 'MP<sub>L</sub>' : 'MP<sub>K</sub>';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // Marginal products along the table: what each unit adds.
  const marginals = it => it.y.slice(1).map((v, i) => round2(v - it.y[i]));

  // Question 1 values for a "more" item.
  function q1Values(it) {
    const n = it.n, y = it.y;
    return {
      right:   round2(y[n] - y[n - 1]),
      total:   round2(y[n]),
      average: round2(y[n] / n),
      next:    round2(y[n + 1] - y[n])
    };
  }

  // Number choices are shown in ascending order.
  const ascending = list => list.slice().sort((a, b) => a.value - b.value);

  const PATTERN_CHOICES = [
    { key: 'up',   text: 'rises: each one adds more than the one before' },
    { key: 'down', text: 'falls: each one adds less than the one before' },
    { key: 'same', text: 'stays the same' },
    { key: 'neg',  text: 'turns negative: total output falls' }
  ];
  const TOTAL_CHOICES = [
    { key: 't', text: 'True' },
    { key: 'f', text: 'False' }
  ];

  // ── "One more" questions ────────────────────────────────────────────
  const MORE = [
    { heading: it => `What is the marginal product of the ${ordinal(it.n)} ${it.unitWord}?`,
      choices: it => {
        const v = q1Values(it);
        return ascending(['right', 'total', 'average', 'next']
          .map(k => ({ key: k, value: v[k], text: num(v[k]) })));
      },
      answer: () => 'right',
      right: it => {
        const n = it.n;
        return `${mpLabel(it)} = ΔY ÷ Δ${it.input} = ${num(it.y[n])} − ${num(it.y[n - 1])} = ` +
          `${num(q1Values(it).right)}: the extra output from the ${ordinal(n)} ${it.unitWord}, holding ${it.fixed}.`;
      },
      wrong: (it, key) => {
        const n = it.n;
        if (key === 'total') return `That is total output with ${n} ${it.unitsWord}. The marginal product is the extra output from adding the ${ordinal(n)} one: Y(${n}) − Y(${n - 1}).`;
        if (key === 'average') return `That is output per ${it.unitWord} (Y ÷ ${n}). The marginal product is the change in output when the ${ordinal(n)} one is added.`;
        return `That is what the ${ordinal(n + 1)} ${it.unitWord} adds. Which two rows of the table show the ${ordinal(n)} one being added?`;
      } },

    { heading: it => it.q2 === 'pattern'
        ? `Holding ${it.fixed}, as more ${it.unitsWord} are added, the marginal product…`
        : `True or false: because each ${it.unitWord} adds less than the one before, adding the last ${it.unitWord} in the table lowers total output.`,
      choices: it => it.q2 === 'pattern' ? PATTERN_CHOICES : TOTAL_CHOICES,
      answer: it => it.q2 === 'pattern' ? 'down' : 'f',
      right: it => {
        if (it.q2 === 'pattern') return `This is diminishing marginal product: holding ${it.fixed}, each extra ${it.unitWord} adds less output than the one before.`;
        const L = it.y.length - 1;
        return `Total output still rises, from ${num(it.y[L - 1])} to ${num(it.y[L])}. It just rises by less each time. Adding less is not the same as subtracting.`;
      },
      wrong: (it, key) => {
        if (it.q2 === 'total') return 'Compare the last two numbers in the output column. Did output go down, or did it go up by a smaller amount?';
        if (key === 'neg') return 'Check the output column: does total output ever go down? What happens to how much each one adds?';
        return `Work out what each ${it.unitWord} adds, row by row. Is the extra output growing, shrinking or steady?`;
      } }
  ];

  // ── "Scale up" questions: choices and feedback come from data.js ────
  const scaleQ = (it, qi) => qi === 0 ? it.q1 : it.q2;
  const SCALE = [0, 1].map(qi => ({
    heading: it => scaleQ(it, qi).prompt,
    choices: it => {
      const list = scaleQ(it, qi).choices.map((c, i) => ({
        key: String(i), value: c.value,
        text: c.value !== undefined ? num(c.value) : c.text }));
      return qi === 0 ? ascending(list) : list;
    },
    answer: it => String(scaleQ(it, qi).choices.findIndex(c => c.correct)),
    right: it => scaleQ(it, qi).choices.find(c => c.correct).fb,
    wrong: (it, key) => scaleQ(it, qi).choices[+key].fb
  }));

  const questionsFor = it => it.kind === 'more' ? MORE : SCALE;

  // Feedback for tapping `key` on question `qi` → { correct, text }
  function feedback(it, qi, key) {
    const q = questionsFor(it)[qi];
    const correct = key === q.answer(it);
    return { correct, text: correct ? q.right(it) : q.wrong(it, key) };
  }

  // The item's table → { caption, xLabel, yLabel, x, y } or null.
  function table(it) {
    if (it.kind === 'more') {
      return {
        caption: `Output as ${it.unitsWord} are added, holding ${it.fixed}`,
        xLabel: `${cap(it.unitsWord)} (${it.input})`, yLabel: 'Output (Y)',
        x: it.x, y: it.y };
    }
    return it.table || null;
  }

  root.PF_MODEL = { LAB_LABEL, round2, num, ordinal, marginals, q1Values,
                    questionsFor, feedback, table };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    itemCard: $('itemCard'), itemDesc: $('itemDesc'), tableWrap: $('tableWrap'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'),
    results: $('results'), takeaway: $('takeaway'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.PF_DATA;
  if (!DATA || !Array.isArray(DATA.items) || !DATA.items.length) {
    els.itemDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.items;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // item
  let qi = 0;           // current question index (0–1)
  let answered = false; // current question answered correctly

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

  function renderTable(t) {
    if (!t) { els.tableWrap.innerHTML = ''; els.tableWrap.classList.add('hidden'); return; }
    const rows = t.x.map((x, i) =>
      `<tr><th scope="row">${num(x)}</th><td>${num(t.y[i])}</td></tr>`).join('');
    els.tableWrap.innerHTML =
      `<table class="data-table"><caption>${t.caption}</caption>` +
      `<thead><tr><th scope="col">${t.xLabel}</th><th scope="col">${t.yLabel}</th></tr></thead>` +
      `<tbody>${rows}</tbody></table>`;
    els.tableWrap.classList.remove('hidden');
  }

  function newItem(it) {
    current = it || pickItem();
    qi = 0;
    els.itemDesc.innerHTML = current.desc;
    renderTable(table(current));
    els.results.classList.add('hidden');
    renderQuestion();
  }

  // Focus goes to the question, but the new table must be on screen too.
  function showNewItem() {
    newItem();
    els.qHeading.focus({ preventScroll: true });
    els.itemCard.scrollIntoView({ block: 'start' });
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = questionsFor(current)[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 2`;
    els.qText.innerHTML = q.heading(current);
    els.choices.innerHTML = q.choices(current).map(c => `
      <button type="button" class="choice" data-k="${c.key}">
        <span class="choiceText">${c.text}</span>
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
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span> ${fb.text}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span> ${fb.text}` +
      (qi === 1 ? '<span class="sr-only"> The takeaway is below.</span>' : '');
    if (qi === 1) {
      els.takeaway.innerHTML = current.takeaway;
      els.results.classList.remove('hidden');
    }

    els.nextBtn.textContent = qi === 0 ? 'Next question' : 'New table';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi === 0) { qi = 1; renderQuestion(); els.qHeading.focus(); }
    else showNewItem();
  });
  els.newBtn.addEventListener('click', showNewItem);

  // ── Start: ?item=<id> opens a given item (for instructors) ─────────
  const want = new URLSearchParams(location.search).get('item');
  newItem(ALL.find(it => it.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
