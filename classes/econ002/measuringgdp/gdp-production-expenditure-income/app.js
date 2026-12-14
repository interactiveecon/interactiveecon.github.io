// app.js — Follow the Chain: Value Added, Inventories and Income
// Practice lab in two parts, each one scenario with four tap-to-answer
// questions. No score, unlimited tries.
//
// The model (numbers, questions, feedback) is pure and is also exposed as
// FTC_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const MINUS = '−';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const num = n => (n < 0 ? MINUS : '') + Math.abs(n).toLocaleString('en-US');
  const signed = n => n > 0 ? '+' + num(n) : num(n);   // "+200", "−200", "0"

  // ── Part 1: value added ────────────────────────────────────────────
  // All money is kept in cents so the arithmetic is exact.
  function chainModel(ch) {
    const S = ch.stages.map(s => Math.round(s.sales * 100));
    const VA = S.map((v, i) => i === 0 ? v : v - S[i - 1]);
    const hasCents = S.some(v => v % 100 !== 0);
    const money = c => {
      const a = Math.abs(c) / 100;
      const s = hasCents
        ? a.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : a.toLocaleString('en-US');
      return (c < 0 ? MINUS : '') + '$' + s;
    };
    return {
      S, VA, money, hasCents,
      FIRST: S[0], FINAL: S[3],
      SUM_SALES: S.reduce((a, b) => a + b, 0),
      TOTAL_VA: VA.reduce((a, b) => a + b, 0)
    };
  }

  // A stage named in a sentence: "the Refining stage".
  const stageRef = name => `the ${name} stage`;

  // k: stage index 1–3 for Q1 (stages 2–4); j: stage index 0–3 for Q3.
  function chainQuestions(ch, k, j) {
    const m = chainModel(ch);
    const { S, VA, money: $ } = m;
    const sk = stageRef(ch.stages[k].name), Sk = cap(sk);
    const sj = stageRef(ch.stages[j].name);
    const buyer = ch.buyer, Buyer = cap(ch.buyer);

    const q1 = {
      heading: `What is the value added at ${sk}?`,
      numeric: true, reveal: 'va',
      choices: [
        { value: VA[k], correct: true,
          fb: `Right. ${Sk} sells it for ${$(S[k])} after paying ${$(S[k - 1])} for it, so it adds ${$(VA[k])}.` },
        { value: S[k],
          fb: `${$(S[k])} is what ${sk} sells it for. Part of that was paid to the stage before. What did ${sk} add?` },
        { value: S[k - 1],
          fb: `${$(S[k - 1])} is what ${sk} paid the stage before. Value added is what it adds on top of that.` },
        { value: S[k] + S[k - 1],
          fb: 'Value added subtracts what the stage paid for its inputs. It does not add it.' }
      ]
    };

    const q2 = {
      heading: 'What is the total value added, all four stages together?',
      numeric: true,
      choices: [
        { value: m.FINAL, correct: true,
          fb: `Right. Total value added is ${$(m.FINAL)}, the same as the final sale price. GDP can be measured either way.` },
        { value: m.SUM_SALES,
          fb: 'Adding every stage’s sales counts the early stages again and again, because each price includes everything bought before it. Add up the value-added column instead.' },
        { value: VA[3],
          fb: 'That is only the last stage. Add the value added at every stage.' },
        { value: m.FIRST,
          fb: 'That is only the first stage. Every later stage added value too.' }
      ]
    };

    const q3 = {
      heading: `Who earns the ${$(VA[j])} of value added at ${sj}?`,
      numeric: false,
      choices: [
        { text: `The people at ${sj}: its workers and owners, as wages, rent, interest and profits`,
          correct: true,
          fb: 'Right. What a stage takes in, minus what it pays the stage before, is paid out as income to the people at that stage.' },
        { text: j === 0 ? 'The stage after it, which buys from it'
                        : 'The stage before it, which sold it the inputs',
          fb: `The other stage is paid for its own work, and that is part of its own value added. Who did the work at ${sj}?` },
        { text: `${Buyer}, who buys the final product`,
          fb: `${Buyer} pays the money at the end. Who receives the ${$(VA[j])} added at ${sj}?` },
        { text: 'No one: value added is just an accounting number',
          fb: 'Every dollar a stage takes in and does not pay to the stage before goes to someone: its workers as wages and its owners as profit.' }
      ]
    };

    const q4 = {
      heading: 'How much income is earned along the whole chain?',
      numeric: true,
      choices: [
        { value: m.FINAL, correct: true,
          summary: [
            ['Production (total value added)', $(m.FINAL)],
            [`Expenditure (${buyer} pays)`, $(m.FINAL)],
            ['Income (earned along the chain)', $(m.FINAL)]
          ],
          fb: `Right. Every dollar ${buyer} spends is income for someone along the chain. That is why GDP measures production, expenditure and income at the same time.` },
        { value: m.SUM_SALES,
          fb: 'Each stage’s sales include money it passed on to the stage before. Count only what each stage adds: its value added.' },
        { value: m.FINAL - m.FIRST,
          fb: `The first stage earns income too. It buys no inputs, so all ${$(m.FIRST)} of its sales is its value added, paid out as wages and profits.` },
        { value: 0,
          fb: 'A stage’s sales minus what it pays for inputs is not zero: it is value added, and it is paid out as income.' }
      ]
    };

    return finish([q1, q2, q3, q4], $);
  }

  // ── Part 2: inventories ────────────────────────────────────────────
  function invModel(sc) {
    const end = sc.start + sc.produced - sc.sold;
    const change = end - sc.start;
    return { end, change, gdp: sc.sold + change };
  }

  function invQuestions(sc) {
    const { end, change, gdp } = invModel(sc);
    const { start, produced, sold, good } = sc;
    const omit = new Set(sc.omit || []);
    const keep = (key, c) => omit.has(key) ? null : c;

    const q1 = {
      heading: `How many ${good} are in inventory at the end of the year?`,
      numeric: true, reveal: 'end',
      choices: [
        { value: end, correct: true,
          fb: `Right. ${num(start)} + ${num(produced)} ${MINUS} ${num(sold)} = ${num(end)}.` },
        { value: start + produced,
          fb: `You added what was made, but some of it was sold. Subtract the ${good} sold.` },
        keep('q1.producedMinusSold', { value: produced - sold,
          fb: `Don’t forget the ${num(start)} ${good} already in inventory at the start of the year.` }),
        { value: start,
          fb: 'Inventory stays the same only if firms sell exactly what they make. Did they?' }
      ]
    };

    const q2 = {
      heading: 'What is the change in inventories this year?',
      numeric: true, signed: true,
      choices: [
        { value: change, correct: true,
          fb: `Right. End minus start: ${num(end)} ${MINUS} ${num(start)} = ${signed(change)}.` },
        { value: -change,
          fb: 'Check the order: the change is end minus start.' },
        keep('q2.end', { value: end,
          fb: 'That is the inventory at the end of the year. The change is end minus start.' }),
        { value: produced,
          fb: 'That is this year’s production. The change in inventories is end minus start.' }
      ]
    };

    const q3wrong = `Compare what was sold with what was produced this year. Did sales include ${good} made last year, or leave out ${good} made this year?`;
    const over = change < 0, under = change > 0;
    const q3 = {
      heading: 'If we measured GDP by final sales alone, we would…',
      numeric: false,
      choices: [
        { text: 'Overestimate production', correct: over,
          fb: over ? `Right. Final sales include ${num(-change)} ${good} made last year and sold out of inventory. They don’t belong in this year’s GDP.` : q3wrong },
        { text: 'Underestimate production', correct: under,
          fb: under ? `Right. ${num(change)} ${good} made this year were not sold. They belong in this year’s GDP, but final sales leave them out.` : q3wrong },
        { text: 'Get it exactly right', correct: change === 0, fb: q3wrong }
      ]
    };

    const q4 = {
      heading: `GDP = final sales + change in inventories. What is GDP, in ${good}?`,
      numeric: true,
      choices: [
        { value: gdp, correct: true,
          fb: `Right. ${num(sold)} + (${signed(change)}) = ${num(gdp)}: exactly what was produced this year. That is why we track changes in inventories.` },
        { value: sold,
          fb: 'That is final sales alone. Add the change in inventories.' },
        { value: sold - change,
          fb: `Check the sign: add the change in inventories, which is ${signed(change)} here.` },
        keep('q4.startPlusProduced', { value: start + produced,
          fb: `The ${num(start)} ${good} in inventory at the start were made last year, so they are not part of this year’s production.` })
      ]
    };

    return finish([q1, q2, q3, q4], null);
  }

  // Drop omitted choices, write the label of every number choice, and
  // order number choices from smallest to largest.
  function finish(qs, money) {
    return qs.map(q => {
      let ch = q.choices.filter(Boolean);
      if (q.numeric) {
        ch = ch.map(c => Object.assign({}, c, {
          text: money ? money(c.value) : (q.signed ? signed(c.value) : num(c.value))
        }));
        ch.sort((a, b) => a.value - b.value);
      }
      return Object.assign({}, q, { choices: ch });
    });
  }

  root.FTC_MODEL = { chainModel, chainQuestions, invModel, invQuestions };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    partVA: $('partVA'), partInv: $('partInv'),
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'), whyText: $('whyText'),
    scDesc: $('scDesc'), scTable: $('scTable'), tableNote: $('tableNote'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  const DATA = root.FTC_DATA;
  if (!DATA || !Array.isArray(DATA.chains) || !Array.isArray(DATA.inventories)) {
    els.scDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const POOL = { va: DATA.chains, inv: DATA.inventories };
  const PART_BTNS = [els.partVA, els.partInv];

  const WHY = {
    va: '<strong>Value added</strong> = what a stage sells for minus what it paid for its inputs. Adding up the value added at every stage gives the final sale price. Each stage’s value added is paid out as income (wages, rent, interest and profits), so production, expenditure and income are the same total.',
    inv: '<strong>GDP = final sales + change in inventories.</strong> Final sales alone underestimate production when firms make more than they sell, and overestimate it when they sell goods made in an earlier year.'
  };

  // ── State ──────────────────────────────────────────────────────────
  let part = 'va';
  let current = null;                 // chain or inventory scenario
  const lastId = { va: null, inv: null };
  let qset = [];
  let qi = 0;
  let answered = false;
  let revealed = false;               // value-added column / end-of-year cell

  const rand = n => Math.floor(Math.random() * n);

  // ── Part switcher ──────────────────────────────────────────────────
  function setPart(p) {
    part = p;
    PART_BTNS.forEach(b => {
      const on = b.dataset.part === p;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    els.whyText.innerHTML = WHY[p];
  }
  PART_BTNS.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.part === part) return;
    setPart(b.dataset.part);
    newScenario();
  }));

  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Scenario ───────────────────────────────────────────────────────
  function pickScenario() {
    const options = POOL[part].filter(s => s.id !== lastId[part]);
    return options[rand(options.length)];
  }

  function newScenario(sc) {
    current = sc || pickScenario();
    lastId[part] = current.id;
    qi = 0; revealed = false;
    if (part === 'va') {
      const k = 1 + rand(3), j = rand(4);
      qset = chainQuestions(current, k, j);
    } else {
      qset = invQuestions(current);
    }
    els.tableNote.textContent = '';
    renderScenario();
    renderQuestion();
  }

  const UNKNOWN = '<span aria-hidden="true">?</span><span class="sr-only">not found yet</span>';

  function renderScenario() {
    if (part === 'va') {
      const ch = current, m = chainModel(ch);
      els.scDesc.textContent =
        `${cap(ch.product)} passes through four stages before ${ch.buyer} buys it. ` +
        'The table shows what each stage sells it for. The first stage buys no inputs.';
      const rows = ch.stages.map((s, i) => `
        <tr>
          <th scope="row">${i + 1}. ${esc(s.name)}</th>
          <td class="num">${m.money(m.S[i])}</td>
          ${revealed ? `<td class="num found">${m.money(m.VA[i])}</td>`
                     : `<td class="num unknown">${UNKNOWN}</td>`}
        </tr>`).join('');
      els.scTable.innerHTML = `
        <table class="data-table">
          <caption>${esc(cap(ch.product))}: stage by stage</caption>
          <thead><tr><th scope="col">Stage</th>
            <th scope="col" class="num">Value of sales</th>
            <th scope="col" class="num">Value added</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
    } else {
      const sc = current, { end } = invModel(sc);
      els.scDesc.textContent =
        `At the start of the year, firms have ${num(sc.start)} ${sc.good} in inventory, produced last year. ` +
        `During the year they produce ${num(sc.produced)} ${sc.good} and sell ${num(sc.sold)}.`;
      const row = (label, val) =>
        `<tr><th scope="row">${label}</th><td class="num">${val}</td></tr>`;
      els.scTable.innerHTML = `
        <table class="data-table">
          <caption>Inventory of ${esc(sc.good)}</caption>
          <tbody>
            ${row('Start of year', num(sc.start))}
            ${row('Produced this year', num(sc.produced))}
            ${row('Sold this year', num(sc.sold))}
            <tr><th scope="row">End of year</th>
              ${revealed ? `<td class="num found">${num(end)}</td>`
                         : `<td class="num unknown">${UNKNOWN}</td>`}</tr>
          </tbody>
        </table>`;
    }
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = qset[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 4`;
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
    const q = qset[qi], c = q.choices[k];

    if (!c.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${esc(c.fb)}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));

    let html = '<span class="tagOK">Correct ✓</span>';
    if (c.summary) {
      html += '<div class="summary">' + c.summary.map(([label, v]) =>
        `<div><span>${esc(label)}:</span> <span class="num">${esc(v)}</span></div>`).join('') +
        `</div><p>${esc(c.fb)}</p>`;
    } else {
      html += esc(c.fb);
    }
    els.feedback.innerHTML = html;

    if (q.reveal) {
      revealed = true;
      renderScenario();
      if (q.reveal === 'va') els.tableNote.textContent = 'Here is the value added at every stage.';
    }

    els.nextBtn.textContent = qi < 3 ? 'Next question' : 'New scenario';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(Number(b.dataset.k));
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi < 3) { qi++; renderQuestion(); }
    else newScenario();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newScenario(); els.qHeading.focus(); });

  // ── Start: ?scenario=<id> opens a given scenario (for instructors) ──
  const want = new URLSearchParams(location.search).get('scenario');
  const wantInv = DATA.inventories.find(s => s.id === want);
  setPart(wantInv ? 'inv' : 'va');
  newScenario(wantInv || DATA.chains.find(s => s.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
