// data.js — Marginal Benefit and Marginal Cost
// Parameter sets, scenario contexts and the seven question builders.
//
// Model (straight-line marginals):
//   MB = a − b·x        MC = c·x
//   TB = a·x − (b/2)·x² TC = (c/2)·x²     NB = TB − TC
//   Best choice x* = a / (b + c), where MB = MC.
//
// Do NOT add a = 40, b = 4, c = 4: Problem Set 1 uses it.

(function (global) {
  'use strict';

  const SETS = [
    { id: 'S1', a: 32, b: 4, c: 4, xMax: 8 },
    { id: 'S2', a: 48, b: 8, c: 4, xMax: 6 },
    { id: 'S3', a: 60, b: 4, c: 8, xMax: 10 },
    { id: 'S4', a: 36, b: 4, c: 2, xMax: 9 },
    { id: 'S5', a: 24, b: 2, c: 2, xMax: 10 },
    { id: 'S6', a: 42, b: 4, c: 2, xMax: 10 },
    { id: 'S7', a: 30, b: 2, c: 4, xMax: 10 }
  ];

  // name / pronouns / phrases are used to fill in the question templates.
  const CONTEXTS = [
    {
      id: 'study', title: 'Studying for a midterm',
      name: 'Maya', they: 'she', their: 'her',
      xLabel: 'Hours of study', unit: 'hour', units: 'hours',
      measure: 'exam points',
      doesMore: 'she studies more',
      setup: 'Maya is deciding how many hours to study for her midterm. Her total benefit is her exam score; her total cost is the opportunity cost of that time: what she gives up, in exam points she would trade for it.'
    },
    {
      id: 'piano', title: 'Practicing piano before a recital',
      name: 'Diego', they: 'he', their: 'his',
      xLabel: 'Hours of practice', unit: 'hour', units: 'hours',
      measure: 'scorecard points',
      doesMore: 'he practices more',
      setup: "Diego is deciding how many hours to practice piano before his recital. His total benefit is his score on the judges' scorecard; his total cost is the opportunity cost of that time: what he gives up, in scorecard points he would trade for it."
    },
    {
      id: 'truck', title: 'Keeping a food truck open',
      name: 'Sam', they: 'they', their: 'their',
      xLabel: 'Hours open', unit: 'hour', units: 'hours',
      measure: 'dollars',
      doesMore: 'they keep the truck open longer',
      setup: 'Sam is deciding how many hours to keep their food truck open today. Their total benefit is the sales they bring in; their total cost is the opportunity cost of staying open: everything they give up for those hours, in dollars.'
    },
    {
      id: 'tutor', title: 'Tutoring for extra income',
      name: 'Priya', they: 'she', their: 'her',
      xLabel: 'Hours of tutoring per week', unit: 'hour', units: 'hours',
      measure: 'dollars',
      doesMore: 'she tutors more hours',
      setup: 'Priya is deciding how many hours a week to tutor for extra income. Her total benefit is what she earns; her total cost is the opportunity cost of that time: what she gives up, valued in dollars.'
    },
    {
      id: 'race', title: 'Training for a race',
      name: 'Marcus', they: 'he', their: 'his',
      xLabel: 'Hours of training per week', unit: 'hour', units: 'hours',
      measure: 'fitness points',
      doesMore: 'he trains more',
      setup: 'Marcus is deciding how many hours a week to train for a race. His total benefit is his fitness score; his total cost is the opportunity cost of that time: what he gives up, in fitness points he would trade for it.'
    },
    {
      id: 'project', title: 'Working on a group project',
      name: 'Kai', they: 'he', their: 'his',
      xLabel: 'Hours on the project', unit: 'hour', units: 'hours',
      measure: 'grade points',
      doesMore: 'he works more on the project',
      setup: 'Kai is deciding how many hours to put into a group project. His total benefit is his project grade; his total cost is the opportunity cost of that time: what he gives up, in grade points he would trade for it.'
    }
  ];

  // ── Model ─────────────────────────────────────────────────────────────────
  function model(set) {
    const { a, b, c } = set;
    const MB = x => a - b * x;
    const MC = x => c * x;
    const TB = x => a * x - (b / 2) * x * x;
    const TC = x => (c / 2) * x * x;
    const NB = x => TB(x) - TC(x);
    const xStar = a / (b + c);
    return { MB, MC, TB, TC, NB, xStar };
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ── Question types ────────────────────────────────────────────────────────
  // Each builder returns:
  //   { type, title, prompt, choices:[{text, correct, feedback}], explanation,
  //     marks:{ totals:[{x, label}], nb:[{x, label}], marg:[{x, label}] } }
  // label:true writes the value(s) at the y-axis; label:false draws the dot only.

  const TYPES = [
    { id: 'Q1', title: 'Read MB and MC' },
    { id: 'Q2', title: 'More or less?' },
    { id: 'Q3', title: 'Best choice' },
    { id: 'Q4', title: 'Net benefit at the best choice' },
    { id: 'Q5', title: 'Going past the best choice' },
    { id: 'Q6', title: 'What falling MB means' },
    { id: 'Q7', title: 'TB and TC at the best choice' }
  ];

  function build(typeId, set, ctx, rng) {
    rng = rng || Math.random;
    const m = model(set);
    const xs = m.xStar;
    const N = ctx.name;
    const u = n => `${n} ${n === 1 ? ctx.unit : ctx.units}`;
    const marks = { totals: [], nb: [], marg: [] };
    let q;

    switch (typeId) {

      case 'Q1': {
        const k = (xs - 2 >= 1) ? xs - 2 : xs - 1;
        marks.totals.push({ x: k, label: true });
        marks.marg.push({ x: k, label: true });
        q = {
          prompt: `At ${u(k)}, what are the marginal benefit and marginal cost?`,
          choices: [
            { text: `MB = ${m.MB(k)}, MC = ${m.MC(k)}`, correct: true,
              feedback: `Right. Straight up from ${k} on the marginals panel, MB is ${m.MB(k)} and MC is ${m.MC(k)}.` },
            { text: `MB = ${m.TB(k)}, MC = ${m.TC(k)}`, correct: false,
              feedback: 'Those are the totals. MB and MC are on the marginals panel: how much TB and TC rise, not how high they are.' },
            { text: `MB = ${m.MC(k)}, MC = ${m.MB(k)}`, correct: false,
              feedback: 'You swapped them. MB is the falling line; MC is the rising one.' },
            { text: `MB = ${m.MB(xs)}, MC = ${m.MC(xs)}`, correct: false,
              feedback: `That is where the lines cross, at ${xs}. Read straight up from ${k}.` }
          ],
          explanation: `Read straight up from ${k} to each line on the marginals panel. MB is how much total benefit rises from a little more; MC is how much total cost rises.`,
          k
        };
        break;
      }

      case 'Q2': {
        const below = rng() < 0.5;
        const lo = below ? 1 : xs + 1;
        const hi = below ? xs - 1 : set.xMax;
        const k = lo + Math.floor(rng() * (hi - lo + 1));
        const mb = m.MB(k), mc = m.MC(k);
        marks.marg.push({ x: k, label: true });
        const more = mb > mc;
        q = {
          prompt: `At ${u(k)}, MB = ${mb} and MC = ${mc}. Should ${N} do a little more or a little less?`,
          choices: more ? [
            { text: 'A little more', correct: true,
              feedback: `Right. MB (${mb}) is above MC (${mc}), so a little more raises net benefit.` },
            { text: 'A little less', correct: false,
              feedback: `MB (${mb}) is above MC (${mc}). Cutting back would give up more benefit than it saves in cost, so net benefit would fall.` },
            { text: 'Stay exactly here', correct: false,
              feedback: `Staying put is best only where MB = MC. Here MB = ${mb} and MC = ${mc}, so a little more still adds to net benefit.` },
            { text: 'A little less, because MB is falling', correct: false,
              feedback: 'MB falls the whole way, so falling MB is not the reason to stop. Compare MB with MC.' }
          ] : [
            { text: 'A little more', correct: false,
              feedback: `MC (${mc}) is above MB (${mb}). A little more adds more to total cost than to total benefit, so net benefit would fall.` },
            { text: 'A little less', correct: true,
              feedback: `Right. MC (${mc}) is above MB (${mb}), so cutting back saves more cost than it gives up in benefit.` },
            { text: 'Stay exactly here', correct: false,
              feedback: `Staying put is best only where MB = MC. Here MC = ${mc} is above MB = ${mb}, so net benefit is falling at this point.` },
            { text: 'A little less, because MB is falling', correct: false,
              feedback: 'Right direction, wrong reason. MB falls the whole way, so falling MB is not the reason to stop. Compare MB with MC.' }
          ],
          explanation: more
            ? 'MB > MC, so a little more adds more to total benefit than to total cost, and net benefit rises. Keep going until MB = MC.'
            : 'MB < MC, so the last bit added more to total cost than to total benefit, and net benefit fell. Do a little less, back toward MB = MC.',
          k, direction: more ? 'more' : 'less'
        };
        break;
      }

      case 'Q3': {
        q = {
          prompt: `How many ${ctx.units} gives ${N} the largest net benefit?`,
          choices: [
            { text: u(xs), correct: true,
              feedback: `Right. At ${xs}, MB = MC and the net benefit panel peaks.` },
            { text: u(xs - 1), correct: false,
              feedback: `At ${xs - 1}, MB is still above MC, so a little more would raise net benefit.` },
            { text: u(xs + 1), correct: false,
              feedback: `At ${xs + 1}, MC is above MB, so net benefit is already falling.` },
            { text: u(set.xMax), correct: false,
              feedback: 'Total benefit keeps rising, but net benefit does not. Look for the highest point on the net benefit panel, or where MB = MC.' }
          ],
          explanation: `Net benefit is highest at ${xs}, where the MB and MC lines cross (MB = MC = ${m.MB(xs)}) and the net benefit panel peaks.`
        };
        break;
      }

      case 'Q4': {
        marks.totals.push({ x: xs, label: true });
        marks.nb.push({ x: xs, label: false });
        const tb = m.TB(xs), tc = m.TC(xs), nb = m.NB(xs);
        q = {
          prompt: `At ${u(xs)}, what is ${N}'s net benefit?`,
          choices: [
            { text: String(nb), correct: true,
              feedback: `Right. ${tb} − ${tc} = ${nb}.` },
            { text: String(tb), correct: false,
              feedback: 'That is total benefit. Net benefit subtracts total cost.' },
            { text: String(m.MB(xs)), correct: false,
              feedback: 'That is marginal benefit, the rise from a little more, not the net benefit of the whole amount.' },
            { text: String(tb + tc), correct: false,
              feedback: 'Net benefit subtracts total cost; it does not add it.' }
          ],
          explanation: `NB = TB − TC = ${tb} − ${tc} = ${nb}: the vertical gap between the curves on the totals panel, which is widest here.`
        };
        break;
      }

      case 'Q5': {
        const k = (xs + 2 <= set.xMax) ? xs + 2 : xs + 1;
        marks.totals.push({ x: xs, label: true }, { x: k, label: true });
        marks.nb.push({ x: xs, label: true }, { x: k, label: true });
        q = {
          prompt: `If ${N} goes from ${xs} to ${u(k)}, net benefit…`,
          choices: [
            { text: 'Falls, even though total benefit still rises', correct: true,
              feedback: `Right. Net benefit falls from ${m.NB(xs)} to ${m.NB(k)}.` },
            { text: 'Rises, because total benefit still rises', correct: false,
              feedback: `Total benefit does rise, from ${m.TB(xs)} to ${m.TB(k)}, but total cost rises more, from ${m.TC(xs)} to ${m.TC(k)}. Net benefit falls.` },
            { text: `Stays the same, because MB = MC at ${xs}`, correct: false,
              feedback: `MB = MC at ${xs} is what makes ${xs} the best choice. Past it, MC is above MB, so net benefit falls, from ${m.NB(xs)} to ${m.NB(k)}.` },
            { text: 'Becomes negative, because MC is above MB', correct: false,
              feedback: `MC > MB means net benefit is falling, not that it is below zero. It is still ${m.NB(k)} at ${k}.` }
          ],
          explanation: `Past ${xs}, MC is above MB, so each extra bit adds more to total cost than to total benefit. Net benefit falls from ${m.NB(xs)} to ${m.NB(k)}, even though total benefit rises from ${m.TB(xs)} to ${m.TB(k)}.`,
          k
        };
        break;
      }

      case 'Q6': {
        q = {
          prompt: `${N}'s marginal benefit falls as ${ctx.doesMore}. This means…`,
          choices: [
            { text: 'Total benefit keeps rising, but more and more slowly', correct: true,
              feedback: 'Right. Each extra bit adds less than the one before, but it still adds something.' },
            { text: 'Total benefit falls', correct: false,
              feedback: 'Total benefit falls only if MB drops below zero. While MB is positive, each extra bit still adds to total benefit, just less than before.' },
            { text: 'Total cost rises more and more quickly', correct: false,
              feedback: 'That describes rising MC, not falling MB.' },
            { text: `${N} should stop as soon as MB starts to fall`, correct: false,
              feedback: 'MB falls from the start. Stop where MB = MC.' }
          ],
          explanation: 'Falling MB means the TB curve gets flatter: each extra bit adds less to total benefit than the one before. A smaller increase is still an increase.'
        };
        break;
      }

      case 'Q7': {
        marks.totals.push({ x: xs, label: true });
        const v = m.MB(xs);
        q = {
          prompt: `At ${u(xs)}, where MB = MC, total benefit and total cost…`,
          choices: [
            { text: 'Rise at the same rate', correct: true,
              feedback: `Right. Both rise by ${v} per ${ctx.unit} here, because MB = MC = ${v}.` },
            { text: 'Are equal', correct: false,
              feedback: `They are ${m.TB(xs)} and ${m.TC(xs)}, far from equal. TB = TC is where net benefit is zero.` },
            { text: 'Both stop rising', correct: false,
              feedback: `Both are still rising: MB = MC = ${v}, not zero. They stop rising only where their marginal is zero.` },
            { text: 'Are as close together as they ever get', correct: false,
              feedback: 'They are as far apart as they ever get. That gap is net benefit.' }
          ],
          explanation: 'MB and MC are the slopes of TB and TC, so MB = MC means the two curves rise at the same rate. That is where the gap between them, net benefit, is widest.'
        };
        break;
      }

      default:
        throw new Error('Unknown question type ' + typeId);
    }

    const t = TYPES.find(tt => tt.id === typeId);
    return Object.assign(q, {
      type: typeId, typeTitle: t.title, setId: set.id, ctxId: ctx.id, marks
    });
  }

  global.MARGINALISM_MCQ = { SETS, CONTEXTS, TYPES, model, build, cap };

})(typeof window !== 'undefined' ? window : globalThis);
