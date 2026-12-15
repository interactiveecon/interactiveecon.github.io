// data.js — Nominal vs. Real Interest Rates
//
// Each story:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   kind     — "save" (a savings account) or "loan" (a borrower and a lender)
//   desc     — the story, as the student reads it
//   i        — nominal interest rate, in percent
//   pi       — inflation that actually happened, in percent
//   expected — loans only: inflation both sides expected when they signed
//   traps    — the three wrong values for Question 1, each with its type:
//                "i+pi"      added inflation instead of subtracting it
//                "i"         gave the nominal rate
//                "pi-i"      subtracted in the wrong order
//                "expected"  used expected inflation (loans only)
//   why2     — shown after the right answer to Question 2
//   hint2    — loans only: feedback for a wrong answer to Question 2
//   takeaway — shown once Question 2 is answered
//
// The real rate and the answers to Question 2 are computed in app.js.

window.NR_DATA = {
  stories: [
    { id: "save-notes", kind: "save", i: 8, pi: 5,
      desc: "You deposit $100 in a savings account that pays 8% a year. Over the year, inflation is 5%.",
      traps: [
        { type: "i+pi", value: 13 },
        { type: "i",    value: 8 },
        { type: "pi-i", value: -3 }
      ],
      why2: "A year from now you have $108, but goods that cost $100 now cost $105. You are only $3 richer in purchasing power: a 3% real rate.",
      takeaway: "This is the notes' example. The nominal rate (8%) counts dollars; the real rate (3%) counts what those dollars buy." },

    { id: "save-negative", kind: "save", i: 1, pi: 4,
      desc: "A savings account pays 1% a year. Over the year, inflation is 4%.",
      traps: [
        { type: "i+pi", value: 5 },
        { type: "i",    value: 1 },
        { type: "pi-i", value: 3 }
      ],
      why2: "The account adds 1% to your balance, but prices rise 4%. You end the year able to buy less than when you started.",
      takeaway: "A negative real rate: your dollars grow, but prices grow faster." },

    { id: "save-cd", kind: "save", i: 6, pi: 1,
      desc: "A certificate of deposit pays 6% a year. Over the year, inflation is 1%.",
      traps: [
        { type: "i+pi", value: 7 },
        { type: "i",    value: 6 },
        { type: "pi-i", value: -5 }
      ],
      why2: "Your balance grows 6% while prices rise only 1%, so you can buy 5% more than before.",
      takeaway: "With low inflation, most of the nominal rate is real gain in purchasing power." },

    { id: "save-gap", kind: "save", i: 5, pi: 7,
      desc: "Your bank pays 5% on savings. Over the year, inflation is 7%.",
      traps: [
        { type: "i+pi", value: 12 },
        { type: "i",    value: 5 },
        { type: "pi-i", value: 2 }
      ],
      why2: "Prices rise faster than your balance, so your savings buy 2% less than a year ago.",
      takeaway: "Earning interest is not the same as getting richer: compare the nominal rate with inflation." },

    { id: "loan-high", kind: "loan", i: 6, expected: 2, pi: 5,
      desc: "A bank lends a business money at 6% for one year. When they sign, both sides expect 2% inflation, so they expect a real rate of 4%. Inflation turns out to be 5%.",
      traps: [
        { type: "expected", value: 4 },
        { type: "i+pi",     value: 11 },
        { type: "i",        value: 6 }
      ],
      why2: "Inflation was higher than expected, so the borrower pays back in dollars worth less than both sides expected. The real rate was only 1%, not 4%.",
      hint2: "Inflation turned out higher than expected. Are the dollars the borrower repays worth more or less than both sides planned on?",
      takeaway: "Unexpectedly high inflation helps borrowers and hurts lenders, because the borrower pays back in less valuable dollars." },

    { id: "loan-student", kind: "loan", i: 4, expected: 2, pi: 6,
      desc: "A student takes out a loan at 4%. Both sides expect 2% inflation, so they expect a real rate of 2%. Inflation turns out to be 6%.",
      traps: [
        { type: "expected", value: 2 },
        { type: "i+pi",     value: 10 },
        { type: "i",        value: 4 }
      ],
      why2: "Inflation was much higher than expected. The real rate turned out negative: in purchasing power, the student repays less than she borrowed.",
      hint2: "Inflation turned out higher than expected. Are the dollars the student repays worth more or less than both sides planned on?",
      takeaway: "Unexpectedly high inflation helps borrowers and hurts lenders, because the borrower pays back in less valuable dollars." },

    { id: "loan-low", kind: "loan", i: 7, expected: 3, pi: 1,
      desc: "A family takes out a car loan at 7%. Both sides expect 3% inflation, so they expect a real rate of 4%. Inflation turns out to be only 1%.",
      traps: [
        { type: "expected", value: 4 },
        { type: "i+pi",     value: 8 },
        { type: "i",        value: 7 }
      ],
      why2: "Inflation was lower than expected, so each dollar the family repays buys more than both sides expected. The lender earns a 6% real rate instead of 4%.",
      hint2: "Inflation turned out lower than expected. Are the dollars the family repays worth more or less than both sides planned on?",
      takeaway: "Unexpectedly low inflation does the reverse: it helps lenders and hurts borrowers." },

    { id: "loan-expected", kind: "loan", i: 5, expected: 2, pi: 2,
      desc: "A bank lends money at 5%. Both sides expect 2% inflation, so they expect a real rate of 3%. Inflation turns out to be exactly 2%.",
      traps: [
        { type: "i+pi", value: 7 },
        { type: "i",    value: 5 },
        { type: "pi-i", value: -3 }
      ],
      why2: "Inflation was what both sides expected, so the real rate was the 3% they planned on. Nobody gains at the other's expense.",
      hint2: "Compare the inflation that happened with the inflation they expected. Was there a surprise?",
      takeaway: "The borrower–lender transfer comes from unexpected inflation. When inflation is what both sides expected, neither side gains." }
  ]
};
