// data.js — What Does One More Add?
//
// Two kinds of item. Text may contain <sub> (MP<sub>L</sub>).
//
// "more": one input is held fixed and the other is added one unit at a time.
//   id         — permanent key (?item=<id> opens it, for instructors)
//   kind       — "more"
//   input      — "L" (labor is added) or "K" (capital is added)
//   unitWord   — one unit of the input ("worker", "unit of capital")
//   unitsWord  — plural ("workers", "units of capital")
//   fixed      — the phrase for what is held fixed ("capital fixed")
//   desc       — the setup, as the student reads it
//   x, y       — the table: inputs 0, 1, 2, … and total output
//   n          — which unit Question 1 asks about
//   q2         — "pattern" (how does MP change?) or "total" (does output fall?)
//   takeaway   — shown once Question 2 is answered
// Every answer and wrong choice is computed in app.js from the table.
//
// "scale": every input grows by the same percentage.
//   id, kind ("scale"), desc, takeaway
//   table      — optional: { caption, xLabel, yLabel, x, y }
//   q1         — { prompt, choices: [{ value, correct?, fb }] }   (numbers)
//   q2         — { prompt, choices: [{ text, correct?, fb }] }    (words)
//   fb is the feedback after "Correct ✓" or "Not quite ✗".

window.PF_DATA = {
  items: [
    // ── One more ──────────────────────────────────────────────────────
    { id: "more-notes-labor", kind: "more", input: "L", q2: "pattern", n: 3,
      unitWord: "worker", unitsWord: "workers", fixed: "capital fixed",
      desc: "The notes' example: a firm adds workers one at a time, with its capital fixed.",
      x: [0, 1, 2, 3, 4, 5],
      y: [0, 5, 6.67, 7.5, 8, 8.33],
      takeaway: "These are the notes' numbers: the workers add 5, 1.67, 0.83, 0.5 and 0.33. Holding capital fixed, each worker adds less than the one before." },

    { id: "more-notes-capital", kind: "more", input: "K", q2: "pattern", n: 2,
      unitWord: "unit of capital", unitsWord: "units of capital", fixed: "labor fixed",
      desc: "The notes' example: a firm adds capital one unit at a time, with the same number of workers.",
      x: [0, 1, 2, 3, 4, 5],
      y: [0, 10, 13.33, 15, 16, 16.67],
      takeaway: "Capital works the same way: 10, 3.33, 1.67, 1, 0.67. Holding labor fixed, each unit of capital adds less than the one before." },

    { id: "more-bakery", kind: "more", input: "L", q2: "total", n: 4,
      unitWord: "baker", unitsWord: "bakers", fixed: "the ovens fixed at 2",
      desc: "A bakery has 2 ovens and hires bakers one at a time. Output is loaves of bread a day.",
      x: [0, 1, 2, 3, 4, 5, 6],
      y: [0, 24, 44, 60, 72, 80, 84],
      takeaway: "The bakers add 24, 20, 16, 12, 8 and 4 loaves. Every baker still adds bread; each adds less than the one before." },

    { id: "more-farm", kind: "more", input: "L", q2: "pattern", n: 2,
      unitWord: "farmhand", unitsWord: "farmhands", fixed: "the farm's one tractor fixed",
      desc: "A farm has one tractor and hires farmhands one at a time. Output is bushels of corn a day.",
      x: [0, 1, 2, 3, 4, 5],
      y: [0, 30, 50, 65, 75, 80],
      takeaway: "30, 20, 15, 10, 5: diminishing marginal product of labor." },

    { id: "more-ovens", kind: "more", input: "K", q2: "total", n: 3,
      unitWord: "oven", unitsWord: "ovens", fixed: "the bakers fixed at 3",
      desc: "A bakery keeps 3 bakers and adds ovens one at a time. Output is loaves a day.",
      x: [0, 1, 2, 3, 4],
      y: [0, 40, 60, 70, 75],
      takeaway: "The ovens add 40, 20, 10 and 5 loaves: diminishing marginal product of capital. Output still rises with every oven." },

    // ── Scale up ──────────────────────────────────────────────────────
    { id: "scale-bakery", kind: "scale",
      desc: "We assume constant returns to scale: if every factor of production rises by the same percentage, output rises by that percentage. A bakery runs 2 ovens with 3 bakers and makes 60 loaves a day. With the ovens fixed at 2, adding bakers gives:",
      table: { caption: "Loaves a day with the ovens fixed at 2",
               xLabel: "Bakers", yLabel: "Loaves",
               x: [1, 2, 3, 4, 5, 6], y: [24, 44, 60, 72, 80, 84] },
      q1: {
        prompt: "The owner opens an identical second location: 4 ovens and 6 bakers in total. How many loaves a day?",
        choices: [
          { value: 60,  fb: "Every input doubled. With constant returns to scale, what happens to output?" },
          { value: 84,  fb: "84 is what 6 bakers make with only 2 ovens. Here the ovens double too." },
          { value: 120, correct: true, fb: "Both inputs double (z = 2), so output doubles: 2 × 60 = 120." },
          { value: 240, fb: "Doubling every input doubles output; it does not quadruple it." }
        ] },
      q2: {
        prompt: "With 2 ovens, 6 bakers make only 84 loaves, not 120. Does that break constant returns to scale?",
        choices: [
          { text: "No: only the bakers doubled. Constant returns to scale is about raising every input by the same percentage.", correct: true,
            fb: "Adding only bakers, with the ovens fixed, gives diminishing marginal product of labor." },
          { text: "Yes: constant returns to scale means doubling labor doubles output.",
            fb: "Constant returns to scale is about every input. Did the ovens double?" },
          { text: "Yes: output should not change unless both inputs change.",
            fb: "Adding bakers still raises output, from 60 to 84. What does constant returns to scale say about which inputs change?" },
          { text: "No, because output still rose.",
            fb: "The conclusion is right, but output rising is not the reason. Which inputs does constant returns to scale say must change?" }
        ] },
      takeaway: "Change every input: constant returns to scale (60 → 120). Change one input: diminishing marginal product (60 → 84)." },

    { id: "scale-farm", kind: "scale",
      desc: "A farm with 1 tractor and 2 farmhands harvests 50 bushels a day. The production function has constant returns to scale. With the tractor fixed at 1, adding farmhands gives:",
      table: { caption: "Bushels a day with the tractor fixed at 1",
               xLabel: "Farmhands", yLabel: "Bushels",
               x: [1, 2, 3, 4, 5], y: [30, 50, 65, 75, 80] },
      q1: {
        prompt: "The farm buys a second tractor and hires 2 more farmhands: 2 tractors and 4 farmhands. How many bushels a day?",
        choices: [
          { value: 50,  fb: "Every input doubled. What does constant returns to scale say happens to output?" },
          { value: 75,  fb: "75 is what 4 farmhands harvest with only 1 tractor. Here the tractors double too." },
          { value: 100, correct: true, fb: "Both inputs double, so output doubles: 2 × 50 = 100." },
          { value: 200, fb: "Doubling every input doubles output; it does not quadruple it." }
        ] },
      q2: {
        prompt: "Which change shows diminishing marginal product instead of constant returns to scale?",
        choices: [
          { text: "Hiring more farmhands while keeping 1 tractor", correct: true,
            fb: "One input changes and the other is held fixed: each extra farmhand adds less." },
          { text: "Doubling both tractors and farmhands",
            fb: "Changing every input by the same percentage is constant returns to scale. What if only one input changes?" },
          { text: "Tripling both tractors and farmhands",
            fb: "Every input still rises by the same percentage. Which change holds one input fixed?" },
          { text: "Cutting both tractors and farmhands in half",
            fb: "Both inputs fall by the same percentage, so output halves: constant returns to scale. Which change holds one input fixed?" }
        ] },
      takeaway: "Constant returns to scale works in both directions: double every input and output doubles; halve every input and output halves." },

    { id: "scale-factory", kind: "scale",
      desc: "A factory with 10 machines and 20 workers makes 500 units a day. Its production function has constant returns to scale.",
      q1: {
        prompt: "It expands to 15 machines and 30 workers. How many units a day?",
        choices: [
          { value: 500,  fb: "Both inputs rose by 50%. With constant returns to scale, what happens to output?" },
          { value: 750,  correct: true, fb: "Every input rises 50% (z = 1.5), so output rises 50%: 1.5 × 500 = 750." },
          { value: 1000, fb: "That would be doubling. 10 → 15 and 20 → 30 are 50% increases (z = 1.5)." },
          { value: 1125, fb: "Output rises by the same percentage as the inputs, once: 1.5 × 500." }
        ] },
      q2: {
        prompt: "Which equation says the same thing?",
        choices: [
          { text: "zY = F(zK, zL)", correct: true,
            fb: "Multiply every input by z and output is multiplied by z." },
          { text: "Y = zF(K, L) only when z = 2",
            fb: "Constant returns to scale holds for any positive z, not just doubling." },
          { text: "Y = F(zK, L)",
            fb: "That raises only capital. Constant returns to scale is about raising every input." },
          { text: "MP<sub>L</sub> = ΔY ÷ ΔL",
            fb: "That is the marginal product of labor: one input changing. Which equation scales every input?" }
        ] },
      takeaway: "Constant returns to scale: zY = F(zK, zL) for any positive z." }
  ]
};
