// app.js — GDP vs. GNP
// Practice lab: one activity, four tap-to-answer questions, no score,
// unlimited tries. The chain builds after each correct answer, and the
// diagram marks the activity's region after Question 3.
//
// The model (regions, adjustments, questions) is pure and is also exposed
// as GNP_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  // Region of the diagram, from where the production happened and who did it.
  function region(a) {
    if (a.where === 'in')  return a.who === 'us' ? 'both' : 'gdp';
    return a.who === 'us' ? 'gnp' : 'neither';
  }

  // What to do with the amount to get from GDP to GNP.
  //   GDP only → subtract (a factor payment to abroad)
  //   GNP only → add (a factor payment from abroad)
  //   both or neither → nothing
  function adjustment(reg) {
    if (reg === 'gdp') return 'sub';
    if (reg === 'gnp') return 'add';
    return 'none';
  }

  const REGION = {
    gdp:     { short: 'GDP only', chain: 'GDP only', place: 'In the U.S., by non-U.S. citizens' },
    both:    { short: 'Both',     chain: 'both',     place: 'In the U.S., by U.S. citizens' },
    gnp:     { short: 'GNP only', chain: 'GNP only', place: 'Outside the U.S., by U.S. citizens' },
    neither: { short: 'Neither',  chain: 'neither',  place: 'Outside the U.S., by non-U.S. citizens' }
  };

  const FORMULA = 'GNP = GDP + factor payments from abroad − factor payments to abroad';

  // Builds the four questions for an activity. Each choice:
  // { key, html, correct, fb }. Choices are in fixed order (never shuffled).
  function buildQuestions(a) {
    const inUS = a.where === 'in', us = a.who === 'us';
    const reg = region(a), adj = adjustment(reg);

    const q1 = [
      { key: 'in',  html: 'Inside the U.S.' },
      { key: 'out', html: 'Outside the U.S.' }
    ].map(c => {
      const correct = c.key === a.where;
      return Object.assign(c, { correct, fb: correct
        ? 'Right. GDP is about <strong>where</strong> production happens.'
        : 'Read the activity again: where is the factory, office or job located? Where the owner or worker is from is the next question.' });
    });

    const q2 = [
      { key: 'us',      html: 'U.S. citizens or U.S. companies' },
      { key: 'foreign', html: 'Non-U.S. citizens or foreign companies' }
    ].map(c => {
      const correct = c.key === a.who;
      return Object.assign(c, { correct, fb: correct
        ? 'Right. GNP is about <strong>who</strong> does the producing, wherever they are.'
        : 'Look at who earns the income here: the worker’s citizenship, or the country of the company that owns the factory.' });
    });

    const q3Long = { gdp: 'GDP only', gnp: 'GNP only', both: 'both', neither: 'neither' };
    const q3 = [
      { key: 'gdp',     html: 'GDP only' },
      { key: 'gnp',     html: 'GNP only' },
      { key: 'both',    html: 'Both GDP and GNP' },
      { key: 'neither', html: 'Neither' }
    ].map(c => {
      const correct = c.key === reg;
      return Object.assign(c, { correct, fb: correct
        ? `${inUS ? 'In' : 'Outside'} the U.S., by ${us ? 'U.S.' : 'non-U.S.'} citizens: ${q3Long[reg]}.`
        : 'GDP counts production inside the U.S., whoever does it. GNP counts production by U.S. citizens, wherever it happens. ' +
          `You found that it happened ${inUS ? 'inside' : 'outside'} the U.S. and was done by ${us ? 'U.S.' : 'non-U.S.'} citizens. ` +
          'Which measures does that put it in?' });
    });

    const q4Right = {
      sub: 'Right. It is in GDP, but the income goes to non-U.S. citizens, so it is subtracted to get GNP.',
      add: 'Right. It is not in GDP, but U.S. citizens earned it abroad, so it is added to get GNP.',
      none: reg === 'neither'
        ? 'Right. It is in neither measure, so it plays no part.'
        : 'Right. Production in the U.S. by U.S. citizens is already in both measures, so no adjustment is needed.'
    };
    const q4 = [
      { key: 'add',  html: 'Add it: a factor payment <strong>from</strong> abroad' },
      { key: 'sub',  html: 'Subtract it: a factor payment <strong>to</strong> abroad' },
      { key: 'none', html: 'Nothing: it is already in both, or in neither' }
    ].map(c => {
      const correct = c.key === adj;
      return Object.assign(c, { correct, fb: correct
        ? q4Right[adj]
        : 'Start from GDP. Is this amount already in GDP? Does GNP include it? Add what GNP has that GDP lacks; subtract what GDP has that GNP lacks.' });
    });

    const q4Chain = { sub: 'subtract to get GNP', add: 'add to get GNP', none: 'no adjustment' };

    return [
      { heading: 'Where did the production happen?', chain: inUS ? 'in the U.S.' : 'outside the U.S.', choices: q1 },
      { heading: 'Who did the producing?', chain: us ? 'by U.S. citizens' : 'by non-U.S. citizens', choices: q2 },
      { heading: 'So where does it count?', chain: REGION[reg].chain, choices: q3 },
      { heading: 'To get from GDP to GNP, what do we do with this amount?', chain: q4Chain[adj],
        formula: FORMULA, choices: q4 }
    ];
  }

  root.GNP_MODEL = { region, adjustment, buildQuestions, REGION, FORMULA };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    acTitle: $('acTitle'), acDesc: $('acDesc'),
    diagWrap: $('diagWrap'), diagram: $('gnpDiagram'),
    chain: $('chain'), chainNote: $('chainNote'),
    qHeading: $('qHeading'), qNum: $('qNum'), qText: $('qText'), formula: $('formula'),
    choices: $('choices'), feedback: $('feedback'), nextBtn: $('nextBtn')
  };

  const DATA = root.GNP_DATA;
  if (!DATA || !Array.isArray(DATA.activities)) {
    els.acDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.activities;
  const NEITHER = ALL.filter(a => region(a) === 'neither');
  const MAIN = ALL.filter(a => region(a) !== 'neither');

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // activity
  let qset = [];        // its four questions
  let qi = 0;           // current question index (0–3)
  let answered = false; // current question answered correctly
  let marked = false;   // diagram shows the activity's region (after Q3)
  let chainParts = [];

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Activity choice ────────────────────────────────────────────────
  // "Neither" activities about 1 time in 8; never the one just shown.
  function pickActivity() {
    const pool = Math.random() < 1 / 8 ? NEITHER : MAIN;
    const options = pool.filter(a => !current || a.id !== current.id);
    return options[Math.floor(Math.random() * options.length)];
  }

  function newActivity(a) {
    current = a || pickActivity();
    qset = buildQuestions(current);
    qi = 0; chainParts = []; marked = false;

    els.acTitle.textContent = current.title;
    els.acDesc.textContent = current.desc;
    renderChain();
    renderQuestion();
    drawDiagram();
  }

  // ── Chain ──────────────────────────────────────────────────────────
  function renderChain() {
    if (!chainParts.length) {
      els.chain.classList.add('empty');
      els.chain.textContent = 'Your answers build here';
    } else {
      els.chain.classList.remove('empty');
      els.chain.innerHTML = chainParts.join('<span class="arrow"> → </span>');
    }
    const done = chainParts.length === 4;
    els.chainNote.classList.toggle('hidden', !done);
    els.chainNote.textContent = done ? current.takeaway : '';
  }

  // ── Questions ──────────────────────────────────────────────────────
  function renderQuestion() {
    const q = qset[qi];
    answered = false;
    els.qNum.textContent = `Question ${qi + 1} of 4`;
    els.qText.textContent = q.heading;
    els.formula.classList.toggle('hidden', !q.formula);
    els.formula.textContent = q.formula || '';
    els.choices.innerHTML = q.choices.map((c, k) => `
      <button type="button" class="choice" data-k="${k}">
        <span class="choiceText">${c.html}</span>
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
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span>${c.fb}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span>${c.fb}`;

    chainParts.push(qset[qi].chain);
    renderChain();
    if (qi === 2) { marked = true; drawDiagram(); }

    els.nextBtn.textContent = qi < 3 ? 'Next question' : 'New activity';
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(Number(b.dataset.k));
  });
  els.nextBtn.addEventListener('click', () => {
    if (qi < 3) { qi++; renderQuestion(); }
    else newActivity();
    els.qHeading.focus();
  });
  els.newBtn.addEventListener('click', () => { newActivity(); els.qHeading.focus(); });

  // ════════════════════════════════════════════════════════════════════
  //  DIAGRAM (inline SVG, laid out in CSS pixels)
  // ════════════════════════════════════════════════════════════════════
  const COL = { gdp: '#2f5d7c', gnp: '#8c4800', ink: '#1f2937', ink2: '#374151',
                strip: '#8c7f72', mark: '#1f2937' };
  const FONT = '"Inter",ui-sans-serif,system-ui,-apple-system,sans-serif';
  let _fs = 1;
  const measure = document.createElement('canvas').getContext('2d');

  const escX = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function textW(t, size, weight) {
    measure.font = `${weight} ${size}px ${FONT}`;
    return measure.measureText(t).width;
  }
  function wrap(text, maxW, size, weight) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    words.forEach(w => {
      const test = line ? line + ' ' + w : w;
      if (!line || textW(test, size, weight) <= maxW) line = test;
      else { lines.push(line); line = w; }
    });
    if (line) lines.push(line);
    return lines;
  }
  function textBlock(lines, x, y, size, weight, color, anchor) {
    const lh = size * 1.3;
    return lines.map((l, i) =>
      `<text x="${x.toFixed(1)}" y="${(y + size * 0.95 + i * lh).toFixed(1)}" font-family='${FONT}' ` +
      `font-size="${size.toFixed(2)}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escX(l)}</text>`
    ).join('');
  }

  const ARIA_BASE = 'GDP and GNP diagram.';
  const ARIA_IDLE = ARIA_BASE + ' Two overlapping boxes. The GDP box, with a solid outline, is production inside the U.S. ' +
    'The GNP box, with a dashed outline, is production by U.S. citizens. ' +
    'The part of the GDP box outside the overlap is in the U.S., by non-U.S. citizens: GDP only. ' +
    'The overlap is in the U.S., by U.S. citizens: both GDP and GNP. ' +
    'The part of the GNP box outside the overlap is outside the U.S., by U.S. citizens: GNP only. ' +
    'A strip below both boxes is outside the U.S., by non-U.S. citizens: neither. ' +
    'This activity is not marked yet; it is marked after Question 3.';
  const ARIA_MARK = {
    gdp: 'This activity is in the GDP box, outside the overlap: in the U.S., by non-U.S. citizens, so it counts in GDP only.',
    both: 'This activity is in the overlap: in the U.S., by U.S. citizens, so it counts in both GDP and GNP.',
    gnp: 'This activity is in the GNP box, outside the overlap: outside the U.S., by U.S. citizens, so it counts in GNP only.',
    neither: 'This activity is in the strip below both boxes: outside the U.S., by non-U.S. citizens, so it counts in neither GDP nor GNP.'
  };

  function drawDiagram() {
    _fs = Math.max(0.75, Math.min(2.5,
      parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
    const W = Math.max(240, Math.round(els.diagWrap.clientWidth));
    const m = 3;
    const x0 = m, x3 = W - m, total = x3 - x0;
    const colW = total * 0.36, ovW = total - 2 * colW;
    const x1 = x0 + colW, x2 = x1 + ovW;          // GNP box starts at x1, GDP box ends at x2
    const fT = 13 * _fs, fR = 12 * _fs, fTag = 13 * _fs;
    const lhT = fT * 1.3, lhR = fR * 1.3, lhTag = fTag * 1.3;
    const padX = 8, padY = 10, gap = 4;
    const narrow = ovW < 110 * _fs;                // phones: short labels only
    const reg = current ? region(current) : null;
    const showMark = marked && !!reg;

    // Region columns inside the boxes
    const cols = [
      { key: 'gdp',  xa: x0, xb: x1 },
      { key: 'both', xa: x1, xb: x2 },
      { key: 'gnp',  xa: x2, xb: x3 }
    ];
    cols.forEach(c => {
      const inner = c.xb - c.xa - 2 * padX;
      c.desc = narrow ? [] : wrap(REGION[c.key].place, inner, fR, 400);
      c.tag = wrap(REGION[c.key].short, inner, fTag, 800);
      c.pill = wrap('This activity', inner - 8, fR, 800);
      c.h = c.desc.length * lhR + (c.desc.length ? gap : 0) + c.tag.length * lhTag;
    });
    const pillLines = Math.max(...cols.map(c => c.pill.length));
    const pillH = pillLines * lhR + 8;
    const contentH = Math.max(...cols.map(c => c.h));

    const out = [];
    let y = m;

    // GDP title above the boxes, at the GDP box's left edge
    const swatch = 22;
    const gdpTitle = wrap('GDP: production inside the U.S.', x2 - x0 - swatch - 6, fT, 800);
    out.push(`<line x1="${x0}" y1="${y + lhT / 2}" x2="${x0 + swatch}" y2="${y + lhT / 2}" stroke="${COL.gdp}" stroke-width="3"/>`);
    out.push(textBlock(gdpTitle, x0 + swatch + 6, y, fT, 800, COL.gdp, 'start'));
    y += gdpTitle.length * lhT + 6;

    // The two boxes
    const boxTop = y;
    const boxH = padY + contentH + 10 + pillH + padY;
    out.push(`<rect x="${x0}" y="${boxTop}" width="${x2 - x0}" height="${boxH}" rx="12" fill="rgba(47,93,124,0.07)" stroke="${COL.gdp}" stroke-width="2.5"/>`);
    out.push(`<rect x="${x1}" y="${boxTop}" width="${x3 - x1}" height="${boxH}" rx="12" fill="rgba(140,72,0,0.06)" stroke="${COL.gnp}" stroke-width="2.5" stroke-dasharray="8 5"/>`);

    cols.forEach(c => {
      const cx = (c.xa + c.xb) / 2;
      let ty = boxTop + padY;
      if (c.desc.length) {
        out.push(textBlock(c.desc, cx, ty, fR, 400, COL.ink2, 'middle'));
        ty += c.desc.length * lhR + gap;
      }
      out.push(textBlock(c.tag, cx, ty, fTag, 800, COL.ink, 'middle'));
      if (showMark && reg === c.key) {
        out.push(markBox(c.xa + 5, boxTop + 5, c.xb - c.xa - 10, boxH - 10));
        out.push(pill(c.pill, cx, boxTop + boxH - padY - pillH, c.xb - c.xa - 2 * padX));
      }
    });
    y = boxTop + boxH + 6;

    // GNP title below the boxes, at the GNP box's left edge
    const gnpTitle = wrap('GNP: production by U.S. citizens', x3 - x1 - swatch - 6, fT, 800);
    out.push(`<line x1="${x1}" y1="${y + lhT / 2}" x2="${x1 + swatch}" y2="${y + lhT / 2}" stroke="${COL.gnp}" stroke-width="3" stroke-dasharray="6 4"/>`);
    out.push(textBlock(gnpTitle, x1 + swatch + 6, y, fT, 800, COL.gnp, 'start'));
    y += gnpTitle.length * lhT + 12;

    // Neither strip below everything
    const sInner = x3 - x0 - 2 * padX;
    const sDesc = wrap(REGION.neither.place, sInner, fR, 400);
    const sTag = wrap(REGION.neither.short, sInner, fTag, 800);
    const sPill = wrap('This activity', sInner - 8, fR, 800);
    const sPillH = sPill.length * lhR + 8;
    const stripH = padY + sDesc.length * lhR + gap + sTag.length * lhTag + 10 + sPillH + padY;
    const sx = (x0 + x3) / 2;
    out.push(`<rect x="${x0}" y="${y}" width="${x3 - x0}" height="${stripH}" rx="10" fill="rgba(89,104,120,0.06)" stroke="${COL.strip}" stroke-width="1.5"/>`);
    out.push(textBlock(sDesc, sx, y + padY, fR, 400, COL.ink2, 'middle'));
    out.push(textBlock(sTag, sx, y + padY + sDesc.length * lhR + gap, fTag, 800, COL.ink, 'middle'));
    if (showMark && reg === 'neither') {
      out.push(markBox(x0 + 4, y + 4, x3 - x0 - 8, stripH - 8));
      out.push(pill(sPill, sx, y + stripH - padY - sPillH, sInner));
    }
    y += stripH + m;

    const H = Math.ceil(y);
    els.diagram.setAttribute('viewBox', `0 0 ${W} ${H}`);
    els.diagram.setAttribute('height', H);
    els.diagram.innerHTML = out.join('');

    const label = showMark ? `${ARIA_BASE} ${ARIA_MARK[reg]}` : ARIA_IDLE;
    if (els.diagram.getAttribute('aria-label') !== label) els.diagram.setAttribute('aria-label', label);

    // Thick border around the activity's region (with the "This activity" pill: not color alone)
    function markBox(x, yy, w, h) {
      return `<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="8" fill="rgba(31,41,55,0.06)" stroke="${COL.mark}" stroke-width="4"/>`;
    }
    function pill(lines, cx, yy, maxW) {
      const w = Math.min(maxW, Math.max(...lines.map(l => textW(l, fR, 800))) + 16);
      const h = lines.length * lhR + 8;
      return `<rect x="${cx - w / 2}" y="${yy}" width="${w}" height="${h}" rx="${Math.min(h / 2, 12)}" fill="${COL.mark}"/>` +
        textBlock(lines, cx, yy + 4, fR, 800, '#ffffff', 'middle');
    }
  }

  let _resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(drawDiagram, 80);
  });
  // Re-measure the labels once the web font has loaded.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawDiagram);

  // ── Start: ?activity=<id> opens a given activity (for instructors) ──
  const want = new URLSearchParams(location.search).get('activity');
  newActivity(ALL.find(a => a.id === want));
})(typeof window !== 'undefined' ? window : globalThis);
