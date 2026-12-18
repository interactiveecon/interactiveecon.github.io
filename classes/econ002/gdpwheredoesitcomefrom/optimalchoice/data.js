// data.js — Hire One More?
//
// Three kinds of item. Every answer is computed in app.js from the numbers
// here; nothing below says which choice is right.
//
// Shared fields
//   id       — permanent key (?item=<id> opens it, for instructors)
//   kind     — "step" (one decision), "table" or "graph"
//   factor   — "L" (labor) or "K" (capital); tables are always labor
//   form     — "dollars" (compare P × MP with W or R)
//              "real"    (compare MP with W/P or R/P)
//   P        — price of output, in dollars
//   W / R    — nominal wage / rental rate, in dollars
//   w        — real payment (W/P or R/P) given directly, in units of output
//   mp       — step: the marginal product of this worker or unit
//              table, graph: one value per worker or unit, worker by worker.
//              Fractions are stored exactly (10 / 3), never rounded.
//   good     — the unit of output (e.g. "loaves")
//   desc     — what the student reads (may use <sub>)
//   takeaway — shown once Question 2 is answered correctly
//
// step only
//   trap     — Question 1 feedback for a tempting wrong choice, keyed by
//              "more", "fewer" or "keep"
// table only
//   W2 / w2  — the new wage (or real wage) in Question 2
//   q2Choices — the four numbers offered in Question 2
// graph only
//   graphTitle, yLabel, lineLabel — what the graph shows (title may use <sub>)
//   q2 — Question 2:
//     type     "count"  (how many now, after `change`) or
//              "profit" (how much worker `worker` adds to profit)
//     prompt   the question
//     change   count only: the new W, w or R
//     lineLabel count only: label of the second line
//     choices  [{ value, fb }] — fb is the feedback for a wrong tap
//     right    text shown after the right answer

window.HM_DATA = {
  items: [
    // ── One decision ──────────────────────────────────────────────────
    { id: "step-loaves", kind: "step", factor: "L", form: "dollars",
      P: 0.50, W: 8, mp: 12, good: "loaves",
      desc: "A bakery sells bread for $0.50 a loaf and pays bakers $8 an hour. At its current number of bakers, MP<sub>L</sub> = 12 loaves an hour.",
      trap: {
        more: "12 is bigger than 8, but that compares loaves with dollars. Turn the loaves into dollars first: P × MP<sub>L</sub> = $0.50 × 12."
      },
      takeaway: "Compare dollars with dollars (P × MP<sub>L</sub> with W) or goods with goods (MP<sub>L</sub> with W/P). Never MP<sub>L</sub> with W." },

    { id: "step-coffee", kind: "step", factor: "L", form: "dollars",
      P: 2, W: 8, mp: 5, good: "cups",
      desc: "A coffee cart sells coffee for $2 a cup and pays $8 an hour. At its current number of workers, MP<sub>L</sub> = 5 cups an hour.",
      trap: {
        fewer: "5 is less than 8, but that compares cups with dollars. Turn the cups into dollars first: P × MP<sub>L</sub> = $2 × 5."
      },
      takeaway: "In goods: the real wage is $8 ÷ $2 = 4 cups, and the worker makes 5. In dollars: $10 in, $8 out. Same answer either way." },

    { id: "step-keep", kind: "step", factor: "L", form: "dollars",
      P: 5, W: 30, mp: 6, good: "units",
      desc: "A firm sells its product for $5 a unit and pays a wage of $30. At its current number of workers, MP<sub>L</sub> = 6 units.",
      takeaway: "P × MP<sub>L</sub> = W: the last worker brings in exactly what they cost. This is where profit is maximized." },

    { id: "step-fewer", kind: "step", factor: "L", form: "dollars",
      P: 3, W: 15, mp: 4, good: "units",
      desc: "A firm sells its product for $3 a unit and pays a wage of $15. At its current number of workers, MP<sub>L</sub> = 4 units.",
      takeaway: "The last worker brings in $12 but costs $15. Hiring one fewer raises profit, and with diminishing marginal product, the MP<sub>L</sub> of the workers who remain is higher." },

    { id: "step-real", kind: "step", factor: "L", form: "real",
      w: 8, P: 2, mp: 12, good: "units",
      desc: "A firm's real wage is W/P = 8 units of output. At its current number of workers, MP<sub>L</sub> = 12 units.",
      takeaway: "The worker produces 12 units and is paid 8 units' worth: hire one more. In dollars at P = $2: $24 in, $16 out." },

    { id: "step-capital", kind: "step", factor: "K", form: "dollars",
      P: 2, R: 9, mp: 6, good: "units",
      desc: "A firm sells its product for $2 a unit and rents machines for R = $9 a day. At its current amount of capital, MP<sub>K</sub> = 6 units a day.",
      takeaway: "Capital follows the same rule as labor: compare P × MP<sub>K</sub> with R, or MP<sub>K</sub> with R/P." },

    // ── Table ─────────────────────────────────────────────────────────
    { id: "table-shirts", kind: "table", factor: "L", form: "dollars",
      P: 3, W: 18, mp: [16, 12, 9, 6, 4, 2], good: "T-shirts",
      W2: 27, q2Choices: [2, 3, 4, 6],
      desc: "A print shop sells T-shirts for $3 each and pays a wage of $18 a day. The table shows what each worker adds.",
      takeaway: "A higher wage means fewer workers are worth hiring: at $27 the 4th worker's $18 no longer covers the wage." },

    { id: "table-real", kind: "table", factor: "L", form: "real",
      w: 8, mp: [20, 15, 10, 8, 5, 3], good: "units",
      w2: 5, q2Choices: [3, 4, 5, 6],
      desc: "A firm's real wage is W/P = 8 units of output. The table shows what each worker adds.",
      takeaway: "In goods, the rule is MP<sub>L</sub> = W/P: hire until the last worker produces exactly the real wage." },

    // ── Graph ─────────────────────────────────────────────────────────
    { id: "graph-dollars", kind: "graph", factor: "L", form: "dollars",
      P: 3, W: 18, mp: [12, 10, 8, 6, 4, 2], good: "units",
      desc: "A firm sells its product for $3 a unit and pays a wage of $18. The graph shows what each worker brings in, P × MP<sub>L</sub>, and the wage, W.",
      graphTitle: "What each worker brings in, and the wage",
      yLabel: "Dollars per worker", lineLabel: "W = $18",
      q2: {
        type: "profit", worker: 2,
        prompt: "Read the graph. How much does the 2nd worker add to the firm's profit?",
        choices: [
          { value: 12 },
          { value: 18, fb: "That is the wage: what the worker costs. How much more do they bring in than that?" },
          { value: 30, fb: "That is what the 2nd worker brings in. Profit subtracts what they cost, W = $18." },
          { value: 48, fb: "Profit is what the worker brings in minus what they cost." }
        ],
        right: "The 2nd worker brings in $30 and costs $18: $30 − $18 = $12 of profit. The 4th worker adds $18 − $18 = $0."
      },
      takeaway: "Each point above the wage line adds profit; each point below it would lose money. The firm stops at the last point on or above the line." },

    { id: "graph-real", kind: "graph", factor: "L", form: "real",
      w: 12, mp: [24, 18, 12, 8, 4, 2], good: "units",
      desc: "The graph shows each worker's marginal product and the real wage, W/P = 12 units of output.",
      graphTitle: "MP<sub>L</sub> and the real wage",
      yLabel: "Units of output", lineLabel: "W/P = 12",
      q2: {
        type: "count", change: { w: 4 }, lineLabel: "W/P = 4",
        prompt: "Suppose the real wage falls to W/P = 4. Read the graph: how many workers now?",
        choices: [
          { value: 3, fb: "That was the answer at W/P = 12. Draw the new line at 4 in your head: which points are on or above it?" },
          { value: 4, fb: "Look at the 5th worker: MP<sub>L</sub> = 4, exactly the new real wage. That worker breaks even, so the firm hires them." },
          { value: 5 },
          { value: 6, fb: "The 6th worker produces only 2 units but costs 4. Is that worker worth hiring?" }
        ],
        right: "Workers 1 to 5 each produce at least 4 units. The 6th produces only 2."
      },
      takeaway: "In goods, the firm hires until MP<sub>L</sub> = W/P: labor is paid its productivity." },

    { id: "graph-capital", kind: "graph", factor: "K", form: "real",
      P: 3, R: 5, mp: [10, 10 / 3, 5 / 3, 1, 2 / 3], good: "units",
      desc: "These are the notes' marginal products of capital (labor held fixed). The firm sells its output for $3 a unit and rents capital for R = $5 a unit, so the real rental rate is R/P = $5 ÷ $3 ≈ 1.67 units of output.",
      graphTitle: "MP<sub>K</sub> and the real rental rate",
      yLabel: "Units of output", lineLabel: "R/P ≈ 1.67",
      q2: {
        type: "count", change: { R: 10 }, lineLabel: "R/P ≈ 3.33",
        prompt: "The rental rate rises to R = $10 (P is still $3). How many units of capital now?",
        choices: [
          { value: 1, fb: "Find R/P first: $10 ÷ $3 ≈ 3.33. The 2nd unit's MP<sub>K</sub> is 3.33, exactly R/P, so it breaks even and the firm rents it." },
          { value: 2 },
          { value: 3, fb: "That was the answer at R = $5. Compare each unit with the new R/P ≈ 3.33." },
          { value: 4, fb: "The 4th unit adds only 1 unit of output but costs about 3.33. Is it worth renting?" }
        ],
        right: "R/P = $10 ÷ $3 ≈ 3.33. The 1st and 2nd units each add at least 3.33; the 3rd adds only 1.67."
      },
      takeaway: "Capital is paid its productivity too: MP<sub>K</sub> = R/P." }
  ]
};
