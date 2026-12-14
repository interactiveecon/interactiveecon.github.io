/* ECON 002 Review App — engine.
   Rules and the unit file format are in CLAUDE.md, "ECON 002 Review App".
   Adding a unit never needs a change here: add its file to units/ and one
   line to the script block in index.html.

   Everything lives in variables for the current page. Nothing is saved on
   the device and nothing is sent anywhere. */
(function(){
'use strict';

const params    = new URLSearchParams(location.search);
const DEMO      = params.has('demo');
const SELFTEST  = params.has('selftest');
const BASE      = document.currentScript.src.replace(/[^/]*$/, '');
const JSPDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

const SINCE_MAX = 10;
const LENGTHS   = [{ n:10, min:12 }, { n:20, min:25 }, { n:30, min:40 }];
const MODE_NAME = { since:'Since last class', exam:'Exam review', missed:'Missed questions' };

const $app  = document.getElementById('app');
const $live = document.getElementById('live');

/* ═══ Units ═══════════════════════════════════════════════════ */

const registered = [];
window.REVIEW = { registerUnit(u){ registered.push(u); } };

const isLive = q => !q.retired && Object.prototype.hasOwnProperty.call(TYPES, q.type);

/* Turns unit files into lookups. A question is wrapped as an "entry" that
   knows its unit and section. */
function buildCatalog(unitList){
  const units = [];
  unitList.forEach(u => { if(!units.some(v => v.unit === u.unit)) units.push(u); });
  units.sort((a, b) => a.unit - b.unit);
  const liveUnits = new Set(units.map(u => u.unit));
  const sections = new Map();
  units.forEach(u => {
    u.sections.forEach((s, i) => sections.set(s.id, { id:s.id, label:s.label, unit:u, order:i, entries:[] }));
    u.questions.forEach(q => {
      const sec = sections.get(q.section);
      if(!sec || !isLive(q)) return;
      if(q.type === 'connect_units' && !(q.units || []).every(n => liveUnits.has(n))) return;
      sec.entries.push({ q, unit:u, section:sec });
    });
  });
  return { units, sections, of:u => u.sections.map(s => sections.get(s.id)) };
}

let catalog = null;

const unitName = u => `Unit ${u.unit}: ${u.title}`;
const sectionName = s => `Unit ${s.unit.unit} · ${s.label}`;
/* "5.1 What Changes…" → "Unit 9 notes, Section 5.1: What Changes…" */
function notesRef(s){
  const m = /^(\d[\d.]*)\s+(.*)$/.exec(s.label);
  return `Unit ${s.unit.unit} notes, ` + (m ? `Section ${m[1]}: ${m[2]}` : s.label);
}

/* Where a question sends the student, after its own notes section. */
function resourcesOf(entry){
  const r = entry.q.review || {}, res = entry.unit.resources || {};
  const out = [];
  (entry.q.extraNotes || []).forEach(t => out.push({ text:t }));
  (r.ps || []).forEach(t => out.push({ text:t }));
  [['labs', 'Lab'], ['decks', 'Discussion deck']].forEach(([kind, word]) =>
    (r[kind] || []).forEach(key => {
      const x = (res[kind] || {})[key];
      if(x) out.push({ text:x.title, url:x.url, word });
    }));
  return out;
}

/* ═══ Choosing questions ══════════════════════════════════════ */

function shuffle(a){
  a = a.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const isCC = e => e.q.type === 'commit_compare';

function availableCount(cat, sectionIds){
  const all = sectionIds.flatMap(id => cat.sections.get(id).entries);
  const cc = all.filter(isCC).length;
  return all.length - cc + Math.min(1, cc);
}

/* Goes around the chosen sections, one question each, until the session is
   full, so coverage stays even. At most one commit_compare per session. */
function buildSession(cat, sectionIds, length){
  const pools = sectionIds.map(id => cat.sections.get(id))
    .map(s => ({ unit:s.unit.unit, left:shuffle(s.entries) }));
  const picked = [], typeCount = {};
  let usedCC = false;
  const open   = p => p.left.filter(e => !(usedCC && isCC(e)));
  const onlyCC = p => p.left.every(isCC);

  /* Random section order that alternates between units, so a session too
     short to reach every section still reaches every unit it can. */
  function roundOrder(){
    const byUnit = new Map();
    shuffle(pools.filter(p => open(p).length)).forEach(p => {
      if(!byUnit.has(p.unit)) byUnit.set(p.unit, []);
      byUnit.get(p.unit).push(p);
    });
    const groups = shuffle([...byUnit.values()]), out = [];
    for(let i = 0; groups.some(g => g.length > i); i++)
      groups.forEach(g => { if(g[i]) out.push(g[i]); });
    return out;
  }

  while(picked.length < length){
    const round = roundOrder().slice(0, length - picked.length);
    if(!round.length) break;
    /* A section whose only questions are commit_compare goes first, before
       another section can use up the one allowed. */
    round.sort((a, b) => onlyCC(b) - onlyCC(a));
    round.forEach(p => {
      const options = open(p);
      if(!options.length) return;
      const fewest = Math.min(...options.map(e => typeCount[e.q.type] || 0));
      const e = options.find(x => (typeCount[x.q.type] || 0) === fewest);
      p.left.splice(p.left.indexOf(e), 1);
      typeCount[e.q.type] = fewest + 1;
      if(isCC(e)) usedCC = true;
      picked.push(e);
    });
  }
  return shuffle(picked);
}

/* ═══ Page helpers ════════════════════════════════════════════ */

function el(tag, attrs, ...kids){
  const n = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if(v === null || v === undefined || v === false) return;
    if(k === 'on') Object.entries(v).forEach(([ev, fn]) => n.addEventListener(ev, fn));
    else if(k === 'rich') n.innerHTML = rich(v);
    else if(v === true) n.setAttribute(k, '');
    else n.setAttribute(k, v);
  });
  n.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return n;
}

function svgEl(tag, attrs, text){
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  if(text !== undefined) n.textContent = text;
  return n;
}

/* Unit text may use <sub>, <sup>, <strong> and <em>. All else is escaped. */
function rich(s){
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/&lt;(\/?)(sub|sup|strong|em)&gt;/gi, '<$1$2>')
    .replace(/(\p{L})([\u0302\u0304])/gu, (_, c, m) => {      // m̂: fonts put the hat off to the side
      const name = m === '\u0302' ? 'hat' : 'bar';
      return `<span class="over ${name}${c === c.toUpperCase() ? ' cap' : ''}" role="img" aria-label="${c}-${name}">${c}</span>`;
    });
}
const plain = s => String(s).replace(/<\/?(sub|sup|strong|em)>/gi, '');
const same  = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

const press = (b, on) => b.setAttribute('aria-pressed', on ? 'true' : 'false');

function announce(text){
  $live.textContent = '';
  setTimeout(() => { $live.textContent = text; }, 60);
}

function mark(good, text){
  return el('span', { class:'mark ' + (good ? 'good' : 'bad') }, (good ? '✓ ' : '✗ ') + text);
}

function resourceList(items){
  return el('ul', { class:'res-list' }, items.map(r => el('li', {},
    /* A new tab, so tapping a link never ends the session or loses the report. */
    r.url ? el('a', { href:r.url, target:'_blank', rel:'noopener' }, `${r.word}: ${r.text} ↗`,
        el('span', { class:'sr-only' }, ' (opens in a new tab)'))
      : el('span', { rich:r.text }))));
}

/* ═══ Question types ══════════════════════════════════════════
   Each type has mount(q, host, ctx), which draws the controls and returns
   { check() }. check() marks the controls and calls
   ctx.finish({ score, notes, solution, heading, tone }).
   ctx.ready(bool) turns the Check button on and off. */

/* A list where exactly one thing is picked. */
function choiceList(host, ctx, label, items, numbered){
  let picked = -1;
  const btns = items.map((it, i) => el('button', { type:'button', class:'choice', 'aria-pressed':'false',
      on:{ click(){
        picked = i;
        btns.forEach((b, j) => press(b, j === i));
        ctx.ready(true);
      } } },
    el('span', { class:'dot', 'aria-hidden':'true' }),
    numbered ? el('span', { class:'num' }, `${i + 1}.`) : null,
    el('span', { class:'body' }, el('span', { rich:it.text }))));
  host.append(el('div', { class:'stack', role:'group', 'aria-label':label }, btns));
  return {
    picked:() => picked,
    tag(i, good, text){
      btns[i].classList.add(good ? 'is-right' : 'is-wrong');
      btns[i].querySelector('.body').append(mark(good, text));
    }
  };
}

const multipleChoice = {
  mount(q, host, ctx){
    const items = shuffle(q.choices);
    const list = choiceList(host, ctx, 'Choose one answer', items);
    return { check(){
      const i = list.picked(), right = items.findIndex(c => c.correct);
      list.tag(right, true, i === right ? 'Your answer is right' : 'Right answer');
      if(i !== right) list.tag(i, false, 'Your answer');
      ctx.finish({ score:i === right ? 1 : 0, notes:[items[i].feedback] });
    } };
  }
};

/* Rows that each have their own set of buttons (classify, predict). */
function buttonRows(host, ctx, rows, options){
  const answers = rows.map(() => null);
  const built = rows.map((r, ri) => {
    const id = ctx.uid('row');
    const label = el('div', { class:'group-label', id },
      el('span', { rich:r.label }));
    const btns = options.map(o => el('button', { type:'button', class:'option-btn', 'aria-pressed':'false',
      on:{ click(){
        answers[ri] = o.value;
        btns.forEach((b, j) => press(b, options[j].value === o.value));
        ctx.ready(answers.every(a => a !== null));
      } } }, el('span', { rich:o.label })));
    return { label, btns, node:el('div', { class:'group-row' }, label,
      el('div', { class:'seg', role:'group', 'aria-labelledby':id }, btns)) };
  });
  host.append(el('div', {}, built.map(b => b.node)));
  return {
    grade(){
      const right = rows.map((r, i) => answers[i] === r.answer);
      rows.forEach((r, i) => {
        built[i].btns.forEach((b, j) => {
          const v = options[j].value;
          if(v === r.answer) b.classList.add('is-right');
          else if(v === answers[i]) b.classList.add('is-wrong');
          if(v === r.answer) b.prepend('✓ ');
          else if(v === answers[i]) b.prepend('✗ ');
        });
        built[i].label.append(mark(right[i], right[i] ? 'Right' : 'Not quite'));
      });
      return right;
    }
  };
}

const ARROWS = [
  { value:'up', label:'↑ Up' }, { value:'down', label:'↓ Down' }, { value:'same', label:'— No change' }
];

const TYPES = {

  fill_blank:{
    mount(q, host, ctx){
      const n = q.blanks.length, useBank = Array.isArray(q.bank);
      const fields = [];
      const $prompt = el('div', { class:'prompt' });
      q.prompt.split(/(\{\d+\})/).forEach(part => {
        const m = /^\{(\d+)\}$/.exec(part);
        if(!m){ $prompt.append(el('span', { rich:part })); return; }
        const i = Number(m[1]) - 1;
        fields[i] = useBank
          ? el('button', { type:'button', class:'slot', on:{ click:() => empty(i) } })
          : el('input', { type:'text', class:'blank-input', autocomplete:'off', autocapitalize:'off',
              spellcheck:'false', 'aria-label':`Blank ${i + 1}`,
              on:{ input:update, keydown:ctx.enterChecks } });
        $prompt.append(fields[i]);
      });
      ctx.replacePrompt($prompt);

      const bank = useBank ? shuffle(q.bank) : [];
      const inSlot = new Array(n).fill(-1);      // index into bank, or -1
      let words = [];

      function update(){
        if(useBank){
          fields.forEach((f, i) => {
            const w = inSlot[i] < 0 ? '' : bank[inSlot[i]];
            f.innerHTML = w ? rich(w) : '';
            f.classList.toggle('filled', !!w);
            f.setAttribute('aria-label', w ? `Blank ${i + 1}: ${plain(w)}. Tap to empty.` : `Blank ${i + 1}, empty`);
          });
          words.forEach((b, j) => press(b, inSlot.includes(j)));
          ctx.ready(inSlot.every(x => x >= 0));
        } else {
          ctx.ready(fields.every(f => f.value.trim()));
        }
      }
      function empty(i){ inSlot[i] = -1; update(); }
      function tapWord(j){
        const at = inSlot.indexOf(j);
        if(at >= 0){ empty(at); return; }
        let i = inSlot.indexOf(-1);
        if(i < 0 && n === 1) i = 0;             // one blank: swap the word
        if(i < 0){ announce('All the blanks are full. Tap a blank to empty it.'); return; }
        inSlot[i] = j;
        update();
        announce(`${plain(bank[j])} is in blank ${i + 1}.`);
      }
      if(useBank){
        words = bank.map((w, j) => el('button', { type:'button', class:'option-btn', 'aria-pressed':'false',
          rich:w, on:{ click:() => tapWord(j) } }));
        host.append(el('p', { class:'hint' }, n === 1 ? 'Tap the word that fills the blank.' : 'Tap words to fill the blanks in order.'),
          el('div', { class:'bank', role:'group', 'aria-label':'Word bank' }, words));
      }
      update();

      return { check(){
        const given = fields.map((f, i) => useBank ? bank[inSlot[i]] : f.value);
        const notes = [];
        let right = 0;
        q.blanks.forEach((b, i) => {
          const ok = b.accept.some(a => same(a, given[i]));
          fields[i].classList.add(ok ? 'is-right' : 'is-wrong');
          fields[i].disabled = true;
          fields[i].after(el('span', { class:'blank-mark mark ' + (ok ? 'good' : 'bad'), style:'display:inline' }, ok ? '✓' : '✗'));
          if(useBank) fields[i].setAttribute('aria-label', `Blank ${i + 1}: ${plain(given[i])}, ${ok ? 'right' : 'not right'}`);
          if(ok){ right++; return; }
          const hit = Object.keys(q.wrong || {}).find(k => same(k, given[i]));
          if(hit) notes.push(q.wrong[hit]);
          notes.push(n === 1 ? `The answer is <strong>${b.accept[0]}</strong>.`
                             : `Blank ${i + 1} is <strong>${b.accept[0]}</strong>.`);
        });
        ctx.finish({ score:right === n ? 1 : 0, notes });
      } };
    }
  },

  classify:{
    mount(q, host, ctx){
      const rows = buttonRows(host, ctx,
        q.items.map(it => ({ label:it.text, answer:it.answer })),
        q.categories.map(c => ({ value:c, label:c })));
      return { check(){
        const right = rows.grade(), n = right.filter(Boolean).length;
        const all = n === right.length;
        ctx.finish({ score:all ? 1 : 0,
          notes:all ? [] : [`You placed ${n} of ${right.length} correctly.`],
          list:q.items.filter((it, i) => !right[i])
            .map(it => `<strong>${it.text}</strong>: ${it.answer}.${it.why ? ' ' + it.why : ''}`) });
      } };
    }
  },

  predict_direction:{
    mount(q, host, ctx){
      const rows = buttonRows(host, ctx, q.rows, ARROWS);
      return { check(){
        const right = rows.grade(), n = right.filter(Boolean).length;
        const all = n === right.length;
        ctx.finish({ score:all ? 1 : 0,
          notes:all ? [] : [`You got ${n} of ${right.length} right.`],
          list:q.rows.filter((r, i) => !right[i])
            .map(r => `<strong>${r.label}</strong>: ${ARROWS.find(a => a.value === r.answer).label}.${r.why ? ' ' + r.why : ''}`) });
      } };
    }
  },

  calculation:{
    mount(q, host, ctx){
      const errId = ctx.uid('err');
      const input = el('input', { type:'text', inputmode:'decimal', autocomplete:'off',
        'aria-label':'Your answer, a number', 'aria-describedby':errId,
        on:{ input(){ $err.textContent = ''; ctx.ready(input.value.trim() !== ''); }, keydown:ctx.enterChecks } });
      /* Phone number pads often have no minus key. */
      const sign = el('button', { type:'button', class:'option-btn', 'aria-label':'Change the sign, plus or minus',
        on:{ click(){
          const v = input.value.trim();
          input.value = /^[-−]/.test(v) ? v.slice(1) : '-' + v;
          input.dispatchEvent(new Event('input'));
          input.focus();
        } } }, '+/−');
      const $err = el('p', { class:'error', id:errId, role:'alert' });
      host.append(el('div', { class:'calc-row' }, q.prefix ? el('span', {}, q.prefix) : null, input,
        q.suffix ? el('span', {}, q.suffix) : null, sign), $err);
      return { check(){
        const t = input.value.replace(/[,$%\s]/g, '').replace(/−/g, '-');
        if(!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)){
          $err.textContent = 'Type your answer as a number.';
          input.focus();
          return;
        }
        const x = Number(t), near = v => Math.abs(x - v) <= (q.tolerance || 0) + 1e-9;
        const ok = near(q.answer), notes = [];
        if(!ok){
          const hit = (q.commonWrong || []).find(w => near(w.value));
          if(hit) notes.push(hit.feedback);
          const shown = q.answer.toLocaleString('en-US', { maximumFractionDigits:6 });
          notes.push(`The answer is <strong>${q.prefix || ''}${shown}${q.suffix || ''}</strong>.`);
        }
        $err.after(mark(ok, ok ? 'Your answer is right' : 'Your answer'));
        ctx.finish({ score:ok ? 1 : 0, notes, solution:q.solution });
      } };
    }
  },

  name_type:multipleChoice,
  connect_units:multipleChoice,

  tap_graph:{
    mount(q, host, ctx){
      const G = drawGraph(q);
      let picked = null;
      const btns = q.targets.map(t => {
        const [left, top] = G.percent(t.at);
        return el('button', { type:'button', class:'pt-btn', 'aria-pressed':'false', 'aria-label':`Point ${t.id}`,
          style:`left:${left}%;top:${top}%`,
          on:{ click(){
            picked = t;
            btns.forEach((b, i) => press(b, q.targets[i] === t));
            ctx.ready(true);
          } } });
      });
      host.append(el('div', { class:'graph-wrap' }, G.svg,
        el('div', { role:'group', 'aria-label':'Points on the graph' }, btns)));
      return { check(){
        const ok = picked.id === q.answer;
        q.targets.forEach((t, i) => {
          const isRight = t.id === q.answer;
          if(!isRight && t !== picked) return;
          btns[i].classList.add(isRight ? 'is-right' : 'is-wrong');
          btns[i].append(el('span', { class:'pt-mark', 'aria-hidden':'true' }, isRight ? '✓' : '✗'));
          btns[i].setAttribute('aria-label', `Point ${t.id}, ${isRight ? 'the right answer' : 'your answer, not right'}`);
        });
        ctx.finish({ score:ok ? 1 : 0,
          notes:[picked.feedback, ok ? null : `The right point is <strong>${q.answer}</strong>.`] });
      } };
    }
  },

  spot_flaw:{
    mount(q, host, ctx){
      /* Never shuffled: explanations refer to statements by number. */
      const list = choiceList(host, ctx, 'Choose the statement with flawed reasoning', q.statements, true);
      return { check(){
        const i = list.picked(), bad = q.statements.findIndex(s => s.flawed);
        list.tag(bad, false, i === bad ? 'Flawed reasoning. You found it.' : 'Flawed reasoning');
        if(i !== bad) list.tag(i, true, 'You chose this one, but its reasoning is right');
        ctx.finish({ score:i === bad ? 1 : 0, notes:[q.statements[i].feedback] });
      } };
    }
  },

  commit_compare:{
    button:'Show answer',
    mount(q, host, ctx){
      const id = ctx.uid('ta');
      const box = el('textarea', { id, rows:'5', on:{ input:() => ctx.ready(box.value.trim() !== '') } });
      host.append(el('label', { class:'field-label', for:id }, 'Your answer (only you see this; it isn’t saved)'), box);
      return { check(){
        ctx.started();
        ctx.hideCheck();
        box.disabled = true;
        const head = el('h3', { tabindex:'-1' }, 'Compare your answer');
        const rate = (score, word, symbol, tone) => el('button', { type:'button', class:'option-btn', 'aria-pressed':'false',
          on:{ click(e){
            press(e.currentTarget, true);
            ctx.finish({ score, heading:`You marked this: ${word} ${symbol}`, tone });
          } } }, `${word} ${symbol}`);
        host.append(
          el('div', { class:'model-answer' }, head, el('p', { rich:q.modelAnswer }),
            el('fieldset', {}, el('legend', {}, 'Tick what your answer said:'),
              q.lookFor.map(t => el('label', { class:'check-row' }, el('input', { type:'checkbox' }), el('span', { rich:t }))))),
          el('div', { class:'field-label', style:'margin-top:16px', id:id + 'r' }, 'How did you do?'),
          el('div', { class:'rate', role:'group', 'aria-labelledby':id + 'r' },
            rate(1, 'Got it', '✓', 'good'), rate(0.5, 'Partly', '~', 'mid'), rate(0, 'Missed it', '✗', 'bad')));
        announce('The model answer is below.');
        focusHeading(head);
      } };
    }
  }
};

/* ── Graph drawing ──────────────────────────────────────────── */

/* Left and bottom margins leave room for the values written on the axes. */
const GRAPH = { W:440, H:480, L:50, T:46, B:66, FS:17 };

/* An axis starts at 0 unless it gives a min, which zooms the graph in so
   points that are close together can still be tapped apart. */
const axisMin = a => Number.isFinite(a.min) ? a.min : 0;

const arr = x => Array.isArray(x) ? x : [];
const round2 = v => Math.round(v * 100) / 100;

/* Every point drawn on a graph: the tap targets, then the marked points
   (labeled dots a question refers to, which are not answer choices). */
const graphPoints = q => [...arr(q.targets).map(t => t.at), ...arr(q.graph.marks).map(m => m.at)];

/* Values written on each axis: where each point sits (unless the graph says
   values:false, for axes with no meaningful numbers), plus any listed ticks. */
function axisValues(g, pts){
  const show = g.values !== false;
  const uniq = a => [...new Set(a.map(round2))].sort((a, b) => a - b);
  return { x:uniq([...(show ? pts.map(p => p[0]) : []), ...arr(g.x.ticks)]),
           y:uniq([...(show ? pts.map(p => p[1]) : []), ...arr(g.y.ticks)]) };
}

/* The slopes (as signs) of the curves that pass through a point. */
function slopesAt(g, pt){
  const out = new Set();
  graphPaths(g).forEach(c => c.points.slice(1).forEach((b, i) => {
    const a = c.points[i];
    if(a[0] === b[0] || pt[0] < Math.min(a[0], b[0]) || pt[0] > Math.max(a[0], b[0])) return;
    const y = a[1] + (pt[0] - a[0]) * (b[1] - a[1]) / (b[0] - a[0]);
    if(Math.abs(y - pt[1]) < 1e-6 * Math.max(1, Math.abs(g.y.max))) out.add(Math.sign((b[1] - a[1]) * (b[0] - a[0])));
  }));
  return out;
}

function graphScale(g){
  const { W, H, L, T, B } = GRAPH, pw = W - L - 14, ph = H - T - B;
  const x0 = axisMin(g.x), y0 = axisMin(g.y);
  return { pw, ph,
    x:v => L + (v - x0) / (g.x.max - x0) * pw,
    y:v => H - B - (v - y0) / (g.y.max - y0) * ph };
}

/* A curve's label goes at its right end: beside it if there's room, or else
   just above it, high enough to clear the curve. */
function labelSpot(c, s){
  const { W, FS } = GRAPH, e = rightEnd(c), x = s.x(e[0]), y = s.y(e[1]);
  if(isVertical(c)) return { x, y:y - 10, 'text-anchor':'middle' };
  const w = plain(c.label).replace(/\p{M}/gu, '').length * FS * 0.6;
  if(x + 8 + w <= W - 4) return { x:x + 8, y:y + 5 };
  const left = W - 4 - w;
  const tops = c.points.map(p => [s.x(p[0]), s.y(p[1])]).sort((a, b) => a[0] - b[0]);
  let top = y;
  for(let i = 1; i < tops.length; i++){
    const [[x1, y1], [x2, y2]] = [tops[i - 1], tops[i]];
    if(x2 > left) top = Math.min(top, y2, x1 >= left || x1 === x2 ? y1 : y1 + (y2 - y1) * (left - x1) / (x2 - x1));
  }
  return { x:W - 4, y:top - 8, 'text-anchor':'end' };
}
const isVertical = c => c.points.every(p => p[0] === c.points[0][0]);
const rightEnd = c => isVertical(c)
  ? c.points.reduce((a, b) => b[1] > a[1] ? b : a)
  : c.points.reduce((a, b) => b[0] > a[0] ? b : a);

function drawGraph(q){
  const { W, H, L, T, B } = GRAPH, g = q.graph, s = graphScale(g);
  const svg = svgEl('svg', { viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':describeGraph(q) });
  const ink = '#374151', line = '#2f5d7c', guide = '#8c7f72';
  const pts = graphPoints(q), vals = axisValues(g, pts), x0 = axisMin(g.x), y0 = axisMin(g.y);
  /* Dashed guides from each point to its values on both axes. */
  if(g.values !== false) pts.forEach(([px, py]) => {
    const d = (py > y0 ? `M${s.x(px)} ${s.y(py)}V${H - B}` : '') + (px > x0 ? `M${s.x(px)} ${s.y(py)}H${L}` : '');
    if(d) svg.append(svgEl('path', { d, fill:'none', stroke:guide, 'stroke-width':1.5, 'stroke-dasharray':'5 5' }));
  });
  vals.x.forEach(v => svg.append(
    svgEl('path', { d:`M${s.x(v)} ${H - B}v7`, stroke:ink, 'stroke-width':2 }),
    svgEl('text', { x:s.x(v), y:H - B + 31, fill:ink, 'text-anchor':'middle' }, String(v))));
  vals.y.forEach(v => svg.append(
    svgEl('path', { d:`M${L} ${s.y(v)}h-7`, stroke:ink, 'stroke-width':2 }),
    svgEl('text', { x:L - 11, y:s.y(v) + 6, fill:ink, 'text-anchor':'end' }, String(v))));
  svg.append(
    svgEl('path', { d:`M${L} ${T - 10}V${H - B}H${L + s.pw + 8}`, fill:'none', stroke:ink, 'stroke-width':2.5 }),
    /* A break mark (two short slashes) on any axis that doesn't start at 0. */
    axisMin(g.x) ? svgEl('path', { d:`M${L + 14} ${H - B + 7}l5 -14M${L + 21} ${H - B + 7}l5 -14`,
      fill:'none', stroke:ink, 'stroke-width':2 }) : '',
    axisMin(g.y) ? svgEl('path', { d:`M${L - 7} ${H - B - 12}l14 -5M${L - 7} ${H - B - 19}l14 -5`,
      fill:'none', stroke:ink, 'stroke-width':2 }) : '',
    svgEl('text', { x:4, y:20, fill:ink }, plain(g.y.label)),
    svgEl('text', { x:L + s.pw / 2, y:H - 14, fill:ink, 'text-anchor':'middle' }, plain(g.x.label)));
  const paths = graphPaths(g);
  paths.forEach(c => svg.append(svgEl('polyline', {
    points:c.points.map(p => `${s.x(p[0])},${s.y(p[1])}`).join(' '), fill:'none', stroke:line,
    'stroke-width':3.5, 'stroke-linecap':'round', 'stroke-linejoin':'round',
    'stroke-dasharray':c.style === 'dashed' ? '9 8' : 'none' })));
  paths.filter(c => plain(c.label).trim())
    .forEach(c => svg.append(svgEl('text', { ...labelSpot(c, s), fill:line }, plain(c.label))));
  /* Marked points: a small dark dot, its letter placed clear of the curves
     through it (upper right of a falling curve, upper left of a rising one,
     straight above a crossing). */
  arr(g.marks).forEach(m => {
    const cx = s.x(m.at[0]), cy = s.y(m.at[1]), sl = slopesAt(g, m.at);
    svg.append(svgEl('circle', { cx, cy, r:7, fill:ink, stroke:'#fff', 'stroke-width':2 }));
    if(!m.id) return;
    const spot = sl.size === 1 && sl.has(-1) ? { x:cx + 10, y:cy - 10, 'text-anchor':'start' }
      : sl.size === 1 && sl.has(1) ? { x:cx - 10, y:cy - 10, 'text-anchor':'end' }
      : { x:cx, y:cy - 15, 'text-anchor':'middle' };
    svg.append(svgEl('text', { ...spot, fill:ink }, m.id));
  });
  arr(q.targets).forEach(t => svg.append(
    svgEl('circle', { cx:s.x(t.at[0]), cy:s.y(t.at[1]), r:15, fill:'#8c4800', stroke:'#fff', 'stroke-width':2 }),
    svgEl('text', { class:'pt-letter', x:s.x(t.at[0]), y:s.y(t.at[1]) + 6, fill:'#fff', 'text-anchor':'middle' }, t.id)));
  return { svg, percent:p => [s.x(p[0]) / W * 100, s.y(p[1]) / H * 100] };
}

/* A path that bends is written as several curves in a row, each with the same
   label and style, each starting where the one before it ends. They are drawn
   and described as one curve. */
function graphPaths(g){
  const same = (p, q) => p[0] === q[0] && p[1] === q[1];
  const paths = [];
  g.curves.forEach(c => {
    const last = paths[paths.length - 1];
    if(last && last.label === c.label && (last.style === 'dashed') === (c.style === 'dashed')
       && same(last.points[last.points.length - 1], c.points[0]))
      last.points.push(...c.points.slice(1));
    else paths.push({ label:c.label, style:c.style, points:c.points.slice() });
  });
  return paths;
}

/* Words that let a student who can't see the graph answer the question. */
function describeGraph(q){
  const g = q.graph, r = v => Math.round(v * 10) / 10, at = p => `(${r(p[0])}, ${r(p[1])})`;
  const name = c => plain(c.label).trim();
  const out = [`Graph. Horizontal axis: ${plain(g.x.label)}, from ${axisMin(g.x)} to ${g.x.max}. Vertical axis: ${plain(g.y.label)}, from ${axisMin(g.y)} to ${g.y.max}.`];
  const paths = graphPaths(g);
  const leg = (a, b) => a[0] === b[0]
    ? (b[1] > a[1] ? 'goes straight up' : 'goes straight down')
    : b[1] === a[1] ? 'stays flat' : b[1] > a[1] ? 'rises' : 'falls';
  paths.forEach(c => {
    const a = c.points[0], b = c.points[c.points.length - 1];
    const head = `${name(c) ? `Curve ${name(c)}` : 'An unlabeled curve'}, ${c.style === 'dashed' ? 'dashed' : 'solid'}: `;
    if(c.points.length > 2){
      out.push(head + c.points.slice(1).map((p, i) =>
        i ? `${leg(c.points[i], p)} to ${at(p)}` : `${leg(a, p)} from ${at(a)} to ${at(p)}`).join(', ') + '.');
      return;
    }
    out.push(head + (isVertical(c)
      ? `a vertical line at ${r(a[0])}, from ${at(a)} to ${at(b)}.`
      : `${b[1] === a[1] ? 'a flat line' : (b[1] - a[1]) * (b[0] - a[0]) < 0 ? 'slopes down' : 'slopes up'}, from ${at(a)} to ${at(b)}.`));
  });
  const called = c => name(c) || 'an unlabeled curve';
  paths.forEach((c, i) => paths.slice(i + 1).forEach(d => {
    const p = crossing(c, d);
    if(p){ const t = `${called(c)} and ${called(d)} cross at ${at(p)}.`; out.push(t[0].toUpperCase() + t.slice(1)); }
  }));
  const marks = arr(g.marks);
  if(marks.length) out.push(`Marked point${marks.length > 1 ? 's' : ''}${arr(q.targets).length ? ' (not answer choices)' : ''}: `
    + marks.map(m => (m.id ? `${m.id} at ` : '') + at(m.at)).join('; ') + '.');
  if(arr(q.targets).length) out.push('Points: ' + q.targets.map(t => `${t.id} at ${at(t.at)}`).join('; ') + '.');
  [['x', 'horizontal'], ['y', 'vertical']].forEach(([k, w]) => {
    if(arr(g[k].ticks).length) out.push(`The ${w} axis is marked at ${arr(g[k].ticks).join(', ')}.`);
  });
  return out.join(' ');
}

function crossing(c, d){
  for(let i = 1; i < c.points.length; i++) for(let j = 1; j < d.points.length; j++){
    const [[x1, y1], [x2, y2]] = [c.points[i - 1], c.points[i]];
    const [[x3, y3], [x4, y4]] = [d.points[j - 1], d.points[j]];
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if(!den) continue;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    const u = ((x1 - x3) * (y1 - y2) - (y1 - y3) * (x1 - x2)) / den;
    if(t >= 0 && t <= 1 && u >= 0 && u <= 1) return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  }
  return null;
}

/* ═══ Moving between screens ══════════════════════════════════
   Each screen is one entry in the browser's history, so the phone's Back
   button works. The entries hold only a screen name and a number. */

const loadId = Date.now();          // tells this page load's entries from an earlier load's
let screen = { name:'home' };
const sessions = new Map();         // id → session, for this page load
let active = null;                  // the unfinished session, if any
let nextId = 1;

function go(to, replace){
  history[replace ? 'replaceState' : 'pushState']({ ...to, loadId }, '');
  show(to, true);
}

window.addEventListener('popstate', e => {
  const st = e.state;
  if(!st){                          // a #link, not a screen change
    history.replaceState({ ...screen, loadId }, '');
    return;
  }
  const fresh = st.loadId === loadId;
  if(fresh || ['since', 'exam'].includes(st.name)) show({ name:st.name, id:fresh ? st.id : undefined }, true);
  else { history.replaceState({ name:'home', loadId }, ''); show({ name:'home' }, true); }
});

function show(to, moveFocus){
  const s = sessions.get(to.id);
  if(to.name === 'session' && s && s.ended) to = { name:'report', id:to.id };
  if((to.name === 'session' || to.name === 'report') && !s) to = { name:'home' };
  screen = to;
  const view = ({
    home:homeScreen, since:sinceScreen, notes:notesScreen, exam:examScreen,
    session:() => questionScreen(s), report:() => reportScreen(s)
  })[to.name]();
  mountView(view, moveFocus);
}

function mountView(view, moveFocus){
  document.body.classList.toggle('in-session', screen.name === 'session');
  $live.textContent = '';
  $app.replaceChildren(view);
  if(!moveFocus) return;
  const h = view.querySelector('h2');
  if(h){ h.setAttribute('tabindex', '-1'); h.focus({ preventScroll:true }); }
  if(screen.name === 'session') $app.scrollIntoView({ block:'start' });
  else window.scrollTo(0, 0);
}

function focusHeading(h){
  h.focus({ preventScroll:true });
  h.scrollIntoView({ block:'center' });
}

/* The browser's own "Leave this page?" question, on only mid-session. */
function askBeforeLeaving(e){ e.preventDefault(); e.returnValue = ''; }
function guard(on){
  if(on) window.addEventListener('beforeunload', askBeforeLeaving);
  else window.removeEventListener('beforeunload', askBeforeLeaving);
}

/* ═══ Home and set-up screens ═════════════════════════════════ */

let sinceSetup = null, examSetup = null;

function resumeCard(){
  if(!active) return null;
  const s = active;
  return el('div', { class:'card resume' },
    el('p', {}, 'You’re in the middle of some questions.'),
    el('button', { type:'button', class:'primary-btn', on:{ click:() => go({ name:'session', id:s.id }) } }, 'Keep going'));
}

function homeScreen(){
  if(!catalog.units.length)
    return el('div', { class:'screen' }, el('p', {}, 'Review questions will appear here as units are added.'));
  const mode = (name, sub, onclick) => el('button', { type:'button', class:'mode-btn', on:{ click:onclick } },
    el('span', { class:'mode-name' }, name), el('span', { class:'mode-sub' }, sub));
  return el('div', { class:'screen' },
    el('h2', { class:'sr-only' }, 'Home'),
    resumeCard(),
    el('p', {}, 'Answer a few quick questions and we’ll tell you exactly which notes sections, labs and problems to review.'),
    el('div', { class:'mode-row' },
      mode('Since last class', 'Up to 10 questions on what you just covered.', () => { sinceSetup = null; go({ name:'since' }); }),
      mode('Exam review', '10, 20 or 30 questions across units.', () => { examSetup = null; go({ name:'exam' }); })),
    el('p', { class:'small' }, 'Nothing is saved. When you leave this page your answers are gone, so save or share your report at the end if you want to keep it.'));
}

function tickRow(text, opts){
  const input = el('input', { type:'checkbox', disabled:opts.disabled, on:{ change:() => opts.change(input.checked) } });
  input.checked = !!opts.checked;
  return { input, node:el('label', { class:'check-row' + (opts.disabled ? ' off' : '') }, input, el('span', { rich:text })) };
}

function sectionRow(s, ticked, change){
  const none = !s.entries.length;
  return tickRow(s.label + (none ? ' (no questions yet)' : ''), {
    disabled:none, checked:ticked.has(s.id),
    change(on){ if(on) ticked.add(s.id); else ticked.delete(s.id); change(); } });
}

function startButton(onclick){
  return el('button', { type:'button', class:'primary-btn big', on:{ click:onclick } }, 'Start');
}

const countText = (n, max) => !n ? '' : `${Math.min(n, max)} question${Math.min(n, max) === 1 ? '' : 's'}`;

function sinceScreen(){
  if(!catalog.units.length) return homeScreen();
  const st = sinceSetup = sinceSetup || { unit:catalog.units[catalog.units.length - 1].unit, ticked:new Set() };
  const $list = el('fieldset', {}), $count = el('span', { class:'small', role:'status' });
  const start = startButton(() => go({ name:'notes' }));
  function update(){
    start.disabled = !st.ticked.size;
    $count.textContent = countText(availableCount(catalog, [...st.ticked]), SINCE_MAX);
  }
  function list(){
    const u = catalog.units.find(x => x.unit === st.unit);
    $list.replaceChildren(el('legend', {}, 'What did your last class cover?'),
      ...catalog.of(u).map(s => sectionRow(s, st.ticked, update).node));
    update();
  }
  const id = 'unitPick';
  const pick = el('select', { id, on:{ change(){ st.unit = Number(pick.value); st.ticked.clear(); list(); } } },
    catalog.units.map(u => el('option', { value:u.unit }, plain(unitName(u)))));
  pick.value = st.unit;
  list();
  return el('div', { class:'screen' }, resumeCard(),
    el('h2', {}, 'Since last class'),
    el('div', { class:'card' }, el('label', { class:'field-label', for:id }, 'Unit'), pick, $list),
    el('div', { class:'actions' }, start, $count));
}

/* Since last class: before the questions, a reminder to reread the notes
   sections the student ticked. Back returns to the ticked sections. */
function notesScreen(){
  const st = sinceSetup;
  const u = st && catalog.units.find(x => x.unit === st.unit);
  const picked = u ? catalog.of(u).filter(s => st.ticked.has(s.id)) : [];
  if(!picked.length) return sinceScreen();
  return el('div', { class:'screen' },
    el('h2', {}, 'Before you start: review your notes'),
    el('div', { class:'card' },
      el('p', {}, 'The questions work best right after you look over your lecture notes. Take a few minutes to reread these sections first:'),
      el('ul', { class:'res-list' }, picked.map(s => el('li', { rich:notesRef(s) }))),
      el('p', { class:'small' }, 'The lecture notes are on Canvas.')),
    el('div', { class:'actions' },
      el('button', { type:'button', class:'primary-btn big',
        on:{ click:() => startSession('since', buildSession(catalog, [...st.ticked], SINCE_MAX)) } },
        'I’m ready. Start'),
      el('button', { type:'button', class:'link-btn', on:{ click:() => history.back() } }, 'Change sections')));
}

function examScreen(){
  if(!catalog.units.length) return homeScreen();
  const st = examSetup = examSetup || { ticked:new Set(), length:20 };
  const $count = el('span', { class:'small', role:'status' });
  const start = startButton(() => startSession('exam', buildSession(catalog, [...st.ticked], st.length)));
  function update(){
    start.disabled = !st.ticked.size;
    $count.textContent = countText(availableCount(catalog, [...st.ticked]), st.length);
  }
  const blocks = catalog.units.map(u => {
    const usable = catalog.of(u).filter(s => s.entries.length);
    const summary = el('summary', {});
    const unit = tickRow(unitName(u), { disabled:!usable.length, change(on){
      usable.forEach(s => { if(on) st.ticked.add(s.id); else st.ticked.delete(s.id); });
      rows.forEach(r => { if(!r.input.disabled) r.input.checked = on; });
      sync();
    } });
    const rows = catalog.of(u).map(s => sectionRow(s, st.ticked, sync));
    function sync(){
      const n = usable.filter(s => st.ticked.has(s.id)).length;
      unit.input.checked = n > 0 && n === usable.length;
      unit.input.indeterminate = n > 0 && n < usable.length;
      summary.replaceChildren('Choose sections ', el('span', { class:'small' }, n ? `${n} of ${usable.length} ticked` : ''));
      summary.append(el('span', { class:'sr-only' }, ` for Unit ${u.unit}`));
      update();
    }
    sync();
    return el('div', { class:'unit-block' }, unit.node, el('details', {}, summary, rows.map(r => r.node)));
  });
  const lens = LENGTHS.map(o => el('button', { type:'button', class:'option-btn', 'aria-pressed':String(o.n === st.length),
    on:{ click(){ st.length = o.n; lens.forEach((b, i) => press(b, LENGTHS[i].n === o.n)); update(); } } },
    `${o.n} questions · about ${o.min} min`));
  return el('div', { class:'screen' }, resumeCard(),
    el('h2', {}, 'Exam review'),
    el('div', { class:'card' }, el('fieldset', {}, el('legend', {}, 'Which units are on the exam?'), blocks)),
    el('div', { class:'card' }, el('div', { class:'field-label' }, 'How many questions?'),
      el('div', { class:'length-group', role:'group', 'aria-label':'How many questions?' }, lens)),
    el('div', { class:'actions' }, start, $count));
}

/* ═══ A session ═══════════════════════════════════════════════
   main: the scored questions. first: question id → first-try score.
   retry: missed questions, asked once more at the end, unscored. */

const isMissed = score => score < 0.5;

function startSession(mode, entries){
  if(!entries.length) return;
  guard(false);
  const s = { id:nextId++, mode, main:entries, first:new Map(), retry:[], phase:'main', pos:0, view:null, ended:false };
  sessions.set(s.id, s);
  active = s;
  go({ name:'session', id:s.id });
}

function nextQuestion(s){
  s.view = null;
  s.pos++;
  const list = s.phase === 'main' ? s.main : s.retry;
  if(s.pos >= list.length){
    if(s.phase === 'main' && s.retry.length){ s.phase = 'retry'; s.pos = 0; }
    else { endSession(s); return; }
  }
  show({ name:'session', id:s.id }, true);
}

function endSession(s){
  s.ended = true;
  s.view = null;
  s.report = makeReport(s);
  if(active === s) active = null;
  guard(false);
  go({ name:'report', id:s.id }, true);
}

/* The screen is kept while the question is open, so Back and Forward return
   to it just as it was. */
function questionScreen(s){ return s.view || (s.view = buildQuestion(s)); }

let uidCount = 0;

function buildQuestion(s){
  const retrying = s.phase === 'retry';
  const list = retrying ? s.retry : s.main;
  const entry = list[s.pos], q = entry.q, n = list.length, i = s.pos;

  const fill = el('div', { class:'progress-fill' });
  const bar = el('div', { class:'progress', role:'progressbar', 'aria-label':'Progress', 'aria-valuemin':'0', 'aria-valuemax':n }, fill);
  function progress(done){
    fill.style.width = `${done / n * 100}%`;
    bar.setAttribute('aria-valuenow', done);
    bar.setAttribute('aria-valuetext', `${done} of ${n} done`);
  }
  progress(i);

  let $prompt = el('div', { class:'prompt', rich:q.prompt });
  const host = el('div', { class:'controls' });
  const after = el('div', {});
  const check = el('button', { type:'button', class:'primary-btn big', disabled:true, on:{ click:() => type.check() } },
    TYPES[q.type].button || 'Check');
  const checkRow = el('div', { class:'actions' }, check);
  let done = false;

  const ctx = {
    uid:k => `${k}${++uidCount}`,
    ready:on => { check.disabled = !on; },
    enterChecks:e => { if(e.key === 'Enter' && !check.disabled && !done){ e.preventDefault(); check.click(); } },
    replacePrompt(node){ $prompt = node; },
    hideCheck(){ checkRow.remove(); },
    started:() => guard(true),
    finish(r){
      if(done) return;
      done = true;
      if(!retrying){
        s.first.set(q.id, r.score);
        if(isMissed(r.score)) s.retry.push(entry);
      }
      guard(true);
      host.classList.add('locked');
      host.querySelectorAll('button,input,textarea').forEach(x => { x.disabled = true; });
      checkRow.remove();
      progress(i + 1);
      const last = i === n - 1 && (retrying || !s.retry.length);
      const toRetry = i === n - 1 && !retrying && s.retry.length;
      const head = el('h3', { tabindex:'-1' }, r.heading || (r.score === 1 ? 'Correct ✓' : 'Not quite ✗'));
      after.append(
        el('div', { class:'feedback ' + (r.tone || (r.score === 1 ? 'good' : 'bad')) }, head,
          (r.notes || []).filter(Boolean).map(t => el('p', { rich:t })),
          (r.list || []).length ? el('ul', {}, r.list.map(t => el('li', { rich:t }))) : null,
          (r.solution || []).length ? [el('p', {}, el('strong', {}, 'Worked solution')),
            el('ol', {}, r.solution.map(t => el('li', { rich:t })))] : null,
          el('p', { rich:q.explanation }),
          el('div', { class:'review-line' }, el('h4', {}, 'Review'),
            resourceList([{ text:notesRef(entry.section) }, ...resourcesOf(entry)]))),
        el('div', { class:'actions' },
          el('button', { type:'button', class:'primary-btn big', on:{ click:() => nextQuestion(s) } }, last ? 'See my results' : 'Next'),
          toRetry ? el('span', { class:'small' }, 'Next: another try at the ones you missed.') : null));
      announce(head.textContent);
      focusHeading(head);
    }
  };

  const type = TYPES[q.type].mount(q, host, ctx);
  /* Any question may carry a graph as a figure; only tap_graph has targets. */
  const figure = q.graph && q.type !== 'tap_graph' ? el('div', { class:'graph-wrap figure' }, drawGraph(q).svg) : null;

  return el('div', { class:'screen' },
    el('h2', { class:'q-head' }, retrying ? `Second try: ${i + 1} of ${n} (not scored)` : `Question ${i + 1} of ${n}`),
    bar,
    el('div', { class:'card' },
      el('div', { class:'where', rich:sectionName(entry.section) }),
      $prompt, figure, host, checkRow, after),
    el('div', {}, el('button', { type:'button', class:'link-btn', on:{ click:() => endSession(s) } }, 'End session')));
}

/* ═══ Report ══════════════════════════════════════════════════ */

function strength(avg){
  if(avg >= 0.8 - 1e-9) return { word:'Strong', symbol:'✓', css:'strong' };
  if(avg >= 0.5 - 1e-9) return { word:'Getting there', symbol:'~', css:'middle' };
  return { word:'Review this', symbol:'✗', css:'weak' };
}

function makeReport(s){
  const answered = s.main.filter(e => s.first.has(e.q.id));
  const tally = (key, entries, extra) => {
    const score = entries.reduce((t, e) => t + s.first.get(e.q.id), 0), n = entries.length;
    return { key, score, n, avg:score / n, strength:strength(score / n), entries, ...extra };
  };
  const group = (keysOf, extraOf) => {
    const m = new Map();
    answered.forEach(e => keysOf(e).forEach(k => { if(!m.has(k)) m.set(k, []); m.get(k).push(e); }));
    return [...m].map(([k, es]) => tally(k, es, extraOf(k, es[0])));
  };
  const sections = group(e => [e.section.id], (k, e) => ({ section:e.section }))
    .sort((a, b) => a.section.unit.unit - b.section.unit.unit || a.section.order - b.section.order);
  const goals = group(e => e.q.goals, (k, e) => ({ goal:e.unit.goals.find(g => g.id === k) })).filter(g => g.goal);

  /* Every section practiced, weakest first (ties keep notes order), so even a
     strong section gets its study resources. Within a section, resources from
     missed questions come first. Each thing to study is listed once, under the
     weakest section that points to it. */
  const seen = new Set();
  const missedFirst = es => [...es.filter(e => s.first.get(e.q.id) < 1), ...es.filter(e => s.first.get(e.q.id) >= 1)];
  const review = sections.slice()
    .sort((a, b) => a.avg - b.avg)
    .map(x => ({ ...x, notes:notesRef(x.section),
      items:missedFirst(x.entries).flatMap(resourcesOf).filter(r => {
        const key = r.url || r.text;
        return !seen.has(key) && seen.add(key);
      }) }));

  return {
    date:new Date(), mode:MODE_NAME[s.mode], n:answered.length,
    score:answered.reduce((t, e) => t + s.first.get(e.q.id), 0),
    sections, goals, review,
    missed:answered.filter(e => isMissed(s.first.get(e.q.id)))
  };
}

const rightOf = x => `${x.score} of ${x.n} right`;
const REVIEW_ORDER = 'Every section you practiced, starting with the ones that need the most work.';
const percent = x => `${Math.round(x.score / x.n * 100)}%`;

function reportScreen(s){
  const r = s.report;
  const home = el('button', { type:'button', class:'option-btn', on:{ click:() => go({ name:'home' }) } }, 'Home');
  if(!r.n)
    return el('div', { class:'screen' }, el('h2', {}, 'Your results'),
      el('p', {}, 'You didn’t answer any questions this time.'), el('div', { class:'actions' }, home));

  const strengthTag = x => el('span', { class:x.strength.css }, `${x.strength.word} ${x.strength.symbol}`);
  const strengthList = (rows, name) => el('ul', { class:'strength-list' }, rows.map(x => el('li', {},
    el('span', { class:'name', rich:name(x) }), el('span', {}, strengthTag(x), ` · ${rightOf(x)}`))));
  const $msg = el('p', { class:'small', role:'status' });

  return el('div', { class:'screen' },
    el('h2', {}, 'Your results'),
    el('div', { class:'card resume' },
      el('button', { type:'button', class:'primary-btn big', on:{ click:() => saveReport(r, $msg) } }, 'Save / Share report'),
      el('p', { style:'margin:12px 0 0' }, 'This report disappears when you leave this page.'), $msg),
    el('div', { class:'card' }, el('h3', {}, 'Score'),
      el('p', { class:'score' }, rightOf(r)),
      el('p', { class:'small', style:'margin:0' }, `${percent(r)} on your first try · ${r.mode} · ${longDate(r.date)}`)),
    el('div', { class:'card' }, el('h3', {}, 'Section by section'),
      strengthList(r.sections, x => sectionName(x.section)),
      el('details', { class:'goals' }, el('summary', {}, '▸ See your results by learning goal'),
        strengthList(r.goals, x => x.goal.text))),
    el('div', { class:'card' }, el('h3', {}, 'What to review'),
      el('p', { class:'small' }, REVIEW_ORDER),
      el('ol', { class:'study' }, r.review.map(x => el('li', {},
        el('div', {}, el('strong', { rich:x.notes })),
        el('div', {}, strengthTag(x), ` · ${rightOf(x)}`),
        x.items.length ? resourceList(x.items) : null)))),
    el('div', { class:'actions' },
      r.missed.length ? el('button', { type:'button', class:'primary-btn',
        on:{ click:() => startSession('missed', shuffle(r.missed)) } }, 'Practice my missed questions') : null,
      home));
}

/* ── Report as a PDF ────────────────────────────────────────── */

const longDate = d => d.toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
const fileDate = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-');

/* The PDF's built-in font covers plain English text only. */
const PDF_SWAP = { '→':'->', '↑':' up', '↓':' down', '−':'-', '≤':'<=', '≥':'>=', '≠':'not equal to',
  'Δ':'change in ', 'π':'pi', 'Ȳ':'Y-bar', '₀':'0', '₁':'1', '₂':'2', '₃':'3', '₄':'4', '′':"'" };
function pdfSafe(s){
  return plain(s).replace(/m̂/g, 'm-hat').normalize('NFC')
    .replace(/[→↑↓−≤≥≠ΔπȲ₀₁₂₃₄′]/g, c => PDF_SWAP[c])
    .replace(/[^\x20-\x7E\xA0-\xFF–—‘’“”•…]/g, '');
}

function buildPdf(r){
  const doc = new window.jspdf.jsPDF({ unit:'pt', format:'letter' });
  doc.setProperties({ title:'ECON 002 Review Report' });
  const L = 54, R = 541, TOP = 60, BOT = 730, LEAD = 1.35;   // fits Letter and A4
  let y = TOP;
  const font = (size, bold) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); };
  const room = h => { if(y + h > BOT){ doc.addPage(); y = TOP; } };
  /* Wrapped text; keep = extra space that must fit on the same page. */
  function text(s, o){
    o = o || {};
    const size = o.size || 11, x = L + (o.indent || 0);
    font(size, o.bold);
    const lines = doc.splitTextToSize(pdfSafe(s), (o.right || R) - x);
    room(lines.length * size * LEAD + (o.keep || 0));
    if(o.lead) doc.text(o.lead, o.leadX, y);
    lines.forEach(l => { doc.text(l, x, y); y += size * LEAD; });
  }
  /* "Strong ✓": the symbol comes from the built-in dingbats font. */
  function strengthWords(x, st, after){
    doc.text(st.word + ' ', x, y);
    x += doc.getTextWidth(st.word + ' ');
    const size = doc.getFontSize(), f = doc.getFont();
    const ding = { '✓':'3', '✗':'7' }[st.symbol];
    if(ding) doc.setFont('zapfdingbats', 'normal');
    doc.text(ding || st.symbol, x, y);
    x += doc.getTextWidth(ding || st.symbol);
    doc.setFont(f.fontName, f.fontStyle); doc.setFontSize(size);
    if(after) doc.text(after, x, y);
  }
  const rule = () => { doc.setDrawColor(120); doc.setLineWidth(0.5); doc.line(L, y, R, y); };

  text('ECON 002 Review Report', { size:20, bold:true });
  y += 6;
  text(`Date: ${longDate(r.date)}`);
  text(`Mode: ${r.mode}`);
  text(`Score: ${rightOf(r)} (${percent(r)}), first try`);
  const byUnit = new Map();
  r.sections.forEach(x => {
    const u = x.section.unit;
    if(!byUnit.has(u)) byUnit.set(u, []);
    byUnit.get(u).push((/^\d[\d.]*(?=\s)/.exec(x.section.label) || [x.section.label])[0]);   // just the number
  });
  text('Practiced:');
  byUnit.forEach((labels, u) => text(`${unitName(u)}. Sections: ${labels.join(', ')}`, { indent:14 }));

  const C2 = 350, C3 = 470;
  y += 16;
  text('Section by section', { size:14, bold:true, keep:60 });
  y += 4;
  font(11, true);
  doc.text('Section', L, y); doc.text('Result', C2, y); doc.text('Questions', C3, y);
  y += 6; rule(); y += 15;
  r.sections.forEach(x => {
    font(11);
    const lines = doc.splitTextToSize(pdfSafe(sectionName(x.section)), C2 - L - 14);
    room(lines.length * 15 + 12);
    strengthWords(C2, x.strength);
    doc.text(rightOf(x), C3, y);
    lines.forEach(l => { doc.text(l, L, y); y += 15; });
    y -= 8; rule(); y += 15;
  });

  y += 12;
  text('What to review', { size:14, bold:true, keep:50 });
  y += 4;
  text(REVIEW_ORDER);
  y += 4;
  r.review.forEach((x, i) => {
    text(x.notes, { bold:true, indent:22, lead:`${i + 1}.`, leadX:L, keep:34 });
    font(11);
    room(15);
    strengthWords(L + 22, x.strength, `  (${rightOf(x)})`);
    y += 15;
    x.items.forEach(it => text(it.url ? `${it.word}: ${it.text} (${location.origin}${it.url})` : it.text,
      { indent:36, lead:'•', leadX:L + 24 }));
    y += 8;
  });
  return doc;
}

function loadPdfLibrary(){
  if(window.jspdf) return Promise.resolve();
  return new Promise((ok, fail) => {
    const sc = el('script', { src:JSPDF_URL });
    sc.onload = ok; sc.onerror = fail;
    document.head.append(sc);
  });
}

function download(file){
  const url = URL.createObjectURL(file);
  const a = el('a', { href:url, download:file.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function saveReport(r, $msg){
  $msg.textContent = '';
  try { if(!window.jspdf) await loadPdfLibrary(); }
  catch(err){
    $msg.textContent = 'The report couldn’t be made. Check your internet connection, then tap the button again.';
    return;
  }
  const name = `ECON002-review-${fileDate(r.date)}.pdf`;
  const file = new File([buildPdf(r).output('blob')], name, { type:'application/pdf' });
  if(navigator.canShare && navigator.canShare({ files:[file] })){
    try { await navigator.share({ files:[file], title:'ECON 002 Review Report' }); return; }
    catch(err){ if(err && err.name === 'AbortError') return; }   // closed the share sheet
  }
  download(file);
  $msg.textContent = `Your report is downloading as ${name}.`;
}

/* ═══ Self-test: index.html?selftest ══════════════════════════ */

const at2 = p => `(${p[0]}, ${p[1]})`;

function runSelfTest(unitList){
  const problems = [], ids = new Set(), unitNumbers = new Set();
  const CHOICE = { name_type:'choices', connect_units:'choices', spot_flaw:'statements' };
  unitList.forEach(u => {
    const bad = (where, msg) => problems.push(`Unit ${u.unit}, ${where}: ${msg}`);
    if(unitNumbers.has(u.unit)) bad('unit file', 'this unit number is registered twice.');
    unitNumbers.add(u.unit);
    const once = (id, where) => { if(ids.has(id)) bad(where, `the ID ${id} is used more than once.`); ids.add(id); };
    const goals = u.goals || [], sections = u.sections || [], res = u.resources || {};
    goals.forEach(g => once(g.id, 'goals'));
    sections.forEach(s => once(s.id, 'sections'));
    const goalIds = goals.map(g => g.id), sectionIds = sections.map(s => s.id);
    const live = (u.questions || []).filter(q => !q.retired);

    (u.questions || []).forEach(q => once(q.id, q.id || 'a question with no ID'));
    live.forEach(q => {
      const p = msg => bad(q.id, msg), list = x => Array.isArray(x) ? x : [];
      if(!new RegExp(`^U${u.unit}-Q\\d{3,}$`).test(q.id || '')) p(`the ID should look like U${u.unit}-Q001.`);
      if(!Object.prototype.hasOwnProperty.call(TYPES, q.type)) p(`"${q.type}" is not a question type.`);
      if(!q.prompt) p('no prompt.');
      if(!q.explanation) p('no explanation.');
      if(!sectionIds.includes(q.section)) p(`the section "${q.section}" doesn't exist.`);
      if(!list(q.goals).length) p('no goals listed.');
      list(q.goals).forEach(g => { if(!goalIds.includes(g)) p(`the goal "${g}" doesn't exist.`); });
      ['labs', 'decks'].forEach(kind => list((q.review || {})[kind]).forEach(k => {
        if(!(res[kind] || {})[k]) p(`the ${kind} key "${k}" isn't in resources.`);
      }));
      if(CHOICE[q.type]){
        const flaw = q.type === 'spot_flaw', opts = list(q[CHOICE[q.type]]);
        const n = opts.filter(c => flaw ? c.flawed : c.correct).length;
        if(n !== 1) p(`needs exactly one ${flaw ? 'flawed statement' : 'correct choice'}, but has ${n}.`);
        if(!flaw) opts.filter(c => !c.correct && !c.feedback).forEach(c => p(`the wrong choice "${plain(c.text)}" has no feedback.`));
      }
      if(q.type === 'connect_units' && !list(q.units).length) p('no units listed.');
      if(q.type === 'fill_blank'){
        const nums = (String(q.prompt).match(/\{\d+\}/g) || []).map(x => Number(x.slice(1, -1))).sort((a, b) => a - b);
        if(!nums.length || nums.length !== list(q.blanks).length || nums.some((x, i) => x !== i + 1))
          p('the numbered blanks in the prompt don’t match the blanks list.');
        list(q.blanks).forEach((b, i) => {
          if(!list(b.accept).length) p(`blank ${i + 1} accepts no answer.`);
          else if(q.bank && !list(b.accept).some(a => q.bank.some(w => same(a, w)))) p(`the answer to blank ${i + 1} isn't in the word bank.`);
        });
      }
      if(q.type === 'calculation'){
        if(!Number.isFinite(q.answer)) p('the answer isn’t a number.');
        list(q.commonWrong).forEach(w => { if(!Number.isFinite(w.value)) p('a common wrong value isn’t a number.'); });
      }
      if(q.type === 'classify'){
        if(!list(q.items).length) p('no items.');
        list(q.items).forEach(it => { if(!list(q.categories).includes(it.answer)) p(`the answer for "${plain(it.text)}" isn't one of the categories.`); });
      }
      if(q.type === 'predict_direction'){
        if(!list(q.rows).length) p('no rows.');
        list(q.rows).forEach(r => { if(!ARROWS.some(a => a.value === r.answer)) p(`the answer for "${plain(r.label)}" isn't up, down or same.`); });
      }
      if(q.type === 'tap_graph'){
        if(!list(q.targets).some(t => t.id === q.answer)) p(`the answer "${q.answer}" isn't one of the targets.`);
        if(!q.graph || !list(q.graph.curves).length) p('no graph.');
      }
      if(q.graph && list(q.graph.curves).length){
        const g = q.graph, s = graphScale(g), ts = q.type === 'tap_graph' ? list(q.targets) : [];
        const inside = pt => pt[0] >= axisMin(g.x) && pt[0] <= g.x.max && pt[1] >= axisMin(g.y) && pt[1] <= g.y.max;
        if(!(axisMin(g.x) < g.x.max) || !(axisMin(g.y) < g.y.max)) p('an axis min isn’t below its max.');
        list(g.curves).forEach(c => { if(!list(c.points).every(inside)) p(`curve "${plain(c.label)}" goes outside the axes.`); });
        ts.forEach(t => { if(!inside(t.at)) p(`point ${t.id} is outside the axes.`); });
        list(g.marks).forEach(m => { if(!inside(m.at)) p(`marked point ${m.id || at2(m.at)} is outside the axes.`); });
        if(q.type !== 'tap_graph' && list(q.targets).length) p('only tap_graph questions can have targets; use marks.');
        /* Values written on an axis must not run into each other. */
        const vals = axisValues(g, graphPoints({ graph:g, targets:ts }));
        [['x', 34, 'horizontal'], ['y', 22, 'vertical']].forEach(([k, gap, w]) => {
          vals[k].forEach(v => { if(v < axisMin(g[k]) || v > g[k].max) p(`the value ${v} is off the ${w} axis.`); });
          vals[k].slice(1).forEach((v, i) => {
            if(Math.abs(s[k](v) - s[k](vals[k][i])) < gap) p(`the values ${vals[k][i]} and ${v} on the ${w} axis are too close to read.`);
          });
        });
        /* 270 px: the width of the graph on the narrowest phone we support. */
        const k = 270 / GRAPH.W;
        ts.forEach((a, i) => ts.slice(i + 1).forEach(b => {
          if(Math.abs(s.x(a.at[0]) - s.x(b.at[0])) * k < 44 && Math.abs(s.y(a.at[1]) - s.y(b.at[1])) * k < 44)
            p(`points ${a.id} and ${b.id} are too close together to tap on a phone.`);
        }));
      }
      if(q.type === 'commit_compare' && (!q.modelAnswer || !list(q.lookFor).length)) p('needs a model answer and a "look for" list.');
    });
    goals.forEach(g => { if(!live.some(q => (q.goals || []).includes(g.id))) bad(g.id, 'this goal has no questions.'); });
    sections.forEach(s => { if(!live.some(q => q.section === s.id)) bad(s.id, 'this section has no questions.'); });
  });
  return problems;
}

/* A unit listed in index.html whose file is missing or has a typo. */
function missingUnits(){
  return [...document.querySelectorAll('script[src^="units/"]')].filter(x => {
    const m = /unit-(\d+)/.exec(x.getAttribute('src'));
    return m && !registered.some(u => u.unit === Number(m[1]));
  }).map(x => `${x.getAttribute('src')} is listed in index.html but didn't load. Check the file name, and check the file for typos.`);
}

function selfTestScreen(){
  const problems = [...missingUnits(), ...runSelfTest(registered)];
  return el('div', { class:'screen' },
    el('h2', {}, 'Self-test'),
    el('div', { class:'card' },
      el('h3', { class:problems.length ? 'weak' : 'strong' },
        problems.length ? `${problems.length} problem${problems.length === 1 ? '' : 's'} found ✗` : 'No problems found ✓'),
      problems.length ? el('ul', { id:'selftest-problems' }, problems.map(t => el('li', {}, t))) : null),
    el('div', { class:'card' }, el('h3', {}, 'Units loaded'),
      registered.length
        ? el('ul', {}, registered.map(u => el('li', {}, `${plain(unitName(u))}: ${u.sections.length} sections, ${u.questions.filter(isLive).length} live questions`)))
        : el('p', {}, 'None.')));
}

/* ═══ Start ═══════════════════════════════════════════════════ */

function start(){
  catalog = buildCatalog(registered);
  /* For testing in the browser console. */
  Object.assign(window.REVIEW, { registered, buildCatalog, buildSession, runSelfTest });
  history.scrollRestoration = 'manual';
  history.replaceState({ name:'home', loadId }, '');
  /* Keep the skip link from adding its own history entry. */
  document.querySelector('.skip-link').addEventListener('click', e => {
    e.preventDefault();
    const main = document.getElementById('main-content');
    main.focus({ preventScroll:true });
    main.scrollIntoView();
  });
  if(SELFTEST) mountView(selfTestScreen(), false);
  else show({ name:'home' }, false);
}

document.addEventListener('DOMContentLoaded', () => {
  if(!DEMO){ start(); return; }
  const sc = el('script', { src:BASE + 'units/unit-00-demo.js' });
  sc.onload = sc.onerror = start;
  document.head.append(sc);
});

})();
