// data.js — CPI, GDP Deflator or PCE?
//
// Each item is one price:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   desc     — who buys what, as the student reads it
//   buyer    — "hh" (a household) or "k" (a business buying capital)
//   made     — "dom" (made here) or "imp" (made abroad)
//   why1     — shown after a correct answer to Question 1
//   why2     — shown after a correct answer to Question 2
//   takeaway — shown after Question 2
//   (**…** renders as bold)
//
// The Question 2 answer is not stored: app.js works it out from buyer
// and made.

window.PL_DATA = {
  items: [
    // ── Capital goods made here: GDP deflator only ──────────────────
    { id: "robot", buyer: "k", made: "dom",
      desc: "A car factory in Michigan buys a new robot built in Ohio.",
      why1: "A factory robot is capital, bought by a business to produce with, and it was made here.",
      why2: "It is part of domestic production, so it is in the GDP deflator. Consumers don't buy it, so it is not in the CPI or the PCE.",
      takeaway: "Prices of **capital goods** are in the GDP deflator (if made here) but not in the CPI." },

    { id: "tractor", buyer: "k", made: "dom",
      desc: "A farm in Kansas buys a new tractor built in Iowa.",
      why1: "The tractor is capital, bought by a business to produce with, and it was made here.",
      why2: "It is part of domestic production, so it is in the GDP deflator. Consumers don't buy it, so it is not in the CPI or the PCE.",
      takeaway: "Prices of **capital goods** are in the GDP deflator (if made here) but not in the CPI." },

    { id: "office", buyer: "k", made: "dom",
      desc: "A company pays a Texas builder to put up a new office building.",
      why1: "A new building for a business is capital, and it was built here.",
      why2: "It is part of domestic production, so it is in the GDP deflator. Consumers don't buy it, so it is not in the CPI or the PCE.",
      takeaway: "Prices of **capital goods** are in the GDP deflator (if made here) but not in the CPI." },

    // ── Imported consumer goods: CPI and PCE only ───────────────────
    { id: "espresso", buyer: "hh", made: "imp",
      desc: "A household buys an espresso machine made in Italy.",
      why1: "A household buys it for its own use, and it was made abroad.",
      why2: "Consumers buy it, so it is in the CPI and the PCE. It was not produced here, so it is not in the GDP deflator.",
      takeaway: "Prices of **imported consumer goods** are in the CPI and the PCE but not in the GDP deflator." },

    { id: "imported-car", buyer: "hh", made: "imp",
      desc: "A family buys a new car made in Japan.",
      why1: "A household buys it for its own use, and it was made abroad.",
      why2: "Consumers buy it, so it is in the CPI and the PCE. It was not produced here, so it is not in the GDP deflator.",
      takeaway: "Prices of **imported consumer goods** are in the CPI and the PCE but not in the GDP deflator." },

    { id: "coffee", buyer: "hh", made: "imp",
      desc: "Shoppers buy coffee beans grown in Colombia.",
      why1: "Households buy it for their own use, and it was grown abroad.",
      why2: "Consumers buy it, so it is in the CPI and the PCE. It was not produced here, so it is not in the GDP deflator.",
      takeaway: "Prices of **imported consumer goods** are in the CPI and the PCE but not in the GDP deflator." },

    // ── Consumer goods and services made here: all three ────────────
    { id: "haircut", buyer: "hh", made: "dom",
      desc: "A student pays $25 for a haircut at a barbershop in Ohio.",
      why1: "A household buys the service for its own use, and it was produced here.",
      why2: "Consumers buy it, so it is in the CPI and the PCE. It was produced here, so it is in the GDP deflator too.",
      takeaway: "Consumer goods and services **made here** show up in all three measures." },

    { id: "apples", buyer: "hh", made: "dom",
      desc: "A family buys apples grown in Washington State.",
      why1: "A household buys them for its own use, and they were grown here.",
      why2: "Consumers buy them, so they are in the CPI and the PCE. They were produced here, so they are in the GDP deflator too.",
      takeaway: "Consumer goods and services **made here** show up in all three measures." },

    // ── Imported capital: none of the three ─────────────────────────
    { id: "imported-machine", buyer: "k", made: "imp",
      desc: "A U.S. factory buys a new machine tool made in Germany.",
      why1: "The machine is capital, bought by a business, and it was made abroad.",
      why2: "Consumers don't buy it, so it is not in the CPI or the PCE. It was not produced here, so it is not in the GDP deflator either.",
      takeaway: "Apply both rules: the consumer measures need a **consumer** purchase, and the GDP deflator needs **domestic production**." }
  ],

  // ── The basket and the PCE (fixed card) ───────────────────────────
  // Exactly one choice per question has correct: true.
  basket: [
    { id: "B1",
      q: "Beef prices jump, and households switch from beef to chicken. Which measures reflect the switch?",
      choices: [
        { text: "The CPI only",
          fb: "The CPI keeps the base-year quantities, so it keeps counting the old amount of beef. That is its substitution bias." },
        { text: "The GDP deflator and the PCE", correct: true,
          fb: "Their baskets change over time, so they reflect what people actually buy. The CPI's fixed basket does not." },
        { text: "All three",
          fb: "One of the three uses the same base-year quantities every year. Which one?" },
        { text: "None of them",
          fb: "Two of the measures use this year's quantities. Which ones?" }
      ] },

    { id: "B2",
      q: "The PCE deflator is the ratio of…",
      choices: [
        { text: "Nominal GDP to real GDP",
          fb: "That is the GDP deflator, which covers everything produced." },
        { text: "Nominal consumer spending to real consumer spending", correct: true,
          fb: "It is built like the GDP deflator, but only for consumption (C)." },
        { text: "The cost of a fixed basket this year to its cost in the base year",
          fb: "That is the CPI." },
        { text: "Real consumer spending to nominal consumer spending",
          fb: "The ratio is upside down: nominal goes on top." }
      ] },

    { id: "B3",
      q: "Why does the Federal Reserve prefer the PCE deflator?",
      choices: [
        { text: "It covers everything produced in the country",
          fb: "That describes the GDP deflator, which includes capital goods consumers don't buy." },
        { text: "It uses a fixed basket, like the CPI",
          fb: "A fixed basket is the source of the CPI's substitution bias. The PCE's basket changes." },
        { text: "It covers only consumer spending, like the CPI, and its basket changes, like the GDP deflator", correct: true,
          fb: "It has the positive attributes of both." },
        { text: "It leaves out food and energy prices",
          fb: "That is core inflation, a different idea (Section 1.5)." }
      ] }
  ]
};
