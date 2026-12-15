// data.js — What Does Inflation Cost?
//
// Each story:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   desc     — the story, as the student reads it
//   when     — answer to Question 1: "exp" (expected inflation),
//              "unexp" (unexpected inflation) or "defl" (deflation)
//   cost     — answer to Question 2: one of the cost keys listed for that
//              `when` in app.js (COSTS)
//   why1     — shown after a right answer to Question 1
//   why2     — shown after a right answer to Question 2
//   takeaway — shown after Question 2 is answered correctly
//   (**…** in why1, why2 and takeaway renders as bold)

window.IC_DATA = {
  stories: [
    // ── Expected inflation ───────────────────────────────────────────
    { id: "atm", when: "exp", cost: "shoe",
      desc: "Prices rise about 10% a year, and everyone knows it. Maria keeps less cash in her wallet and makes extra trips to the ATM every week.",
      why1: "Everyone expects this inflation, and Maria still pays a cost.",
      why2: "Holding money is costly when it loses value, so Maria holds less and makes extra trips: the inconvenience is the shoe-leather cost.",
      takeaway: "**Shoe-leather cost:** inflation makes it costly to hold money, and holding less of it is inconvenient." },

    { id: "menu-board", when: "exp", cost: "menu",
      desc: "Its costs keep rising with steady, expected inflation, so a coffee shop reprints its menu board every few months.",
      why1: "The inflation is steady and expected, and the shop still pays a cost.",
      why2: "Reprinting the menu is a cost of changing prices: a menu cost.",
      takeaway: "**Menu costs** are the costs of changing prices. Firms pay them even when everyone expects the inflation." },

    { id: "price-tags", when: "exp", cost: "menu",
      desc: "Prices rise every month, as everyone expects. A grocery store pays workers to change the price tags on its shelves each time.",
      why1: "The inflation is expected, and the store still pays a cost.",
      why2: "Paying workers to change price tags is a cost of changing prices: a menu cost.",
      takeaway: "**Menu costs** are the costs of changing prices. Firms pay them even when everyone expects the inflation." },

    { id: "stock-tax", when: "exp", cost: "tax",
      desc: "Jordan buys a share of stock for $1,000 and sells it a year later for $1,100. All prices rose 10% over the year, as expected, but Jordan owes tax on a $100 gain.",
      why1: "The inflation was expected, and Jordan still pays a cost.",
      why2: "The $1,100 buys only what $1,000 bought a year ago, so the real gain is zero. The tax law ignores inflation and taxes the $100 anyway.",
      takeaway: "**Tax cost:** tax laws may tax inflation because they don't account for changes in prices, as with capital gains on stocks." },

    // ── Unexpected inflation ─────────────────────────────────────────
    { id: "bank-loan", when: "unexp", cost: "borrow",
      desc: "A bank lent a business money at 6%, expecting 2% inflation. Inflation turns out to be 7%.",
      why1: "Inflation turned out much higher than the bank expected.",
      why2: "The business repays in dollars worth less than the bank expected. The borrower gains and the lender loses.",
      takeaway: "Unexpectedly **high** inflation helps borrowers and hurts lenders, because the borrower pays back in less valuable dollars." },

    { id: "car-loan", when: "unexp", cost: "lend",
      desc: "Sam took out a car loan at 5%, expecting 3% inflation. Inflation turns out to be 0%.",
      why1: "Inflation turned out lower than Sam and the lender expected.",
      why2: "Sam repays in dollars worth more than expected, so the lender gains and Sam loses.",
      takeaway: "Unexpectedly **low** inflation does the reverse: it helps lenders and hurts borrowers." },

    { id: "pension-high", when: "unexp", cost: "pens-lose",
      desc: "Rosa retired with a pension that pays a fixed $2,000 a month. Inflation turns out much higher than anyone expected.",
      why1: "Inflation turned out much higher than expected.",
      why2: "Rosa's payment is fixed, but her cost of living is rising, so her $2,000 buys less and less.",
      takeaway: "People on **fixed pensions** are harmed by unexpectedly high inflation." },

    { id: "pension-low", when: "unexp", cost: "pens-gain",
      desc: "Ken retired with a pension that pays a fixed $2,500 a month. Inflation turns out lower than everyone expected.",
      why1: "Inflation turned out lower than expected.",
      why2: "Ken's payment is fixed, and prices rise less than expected, so his $2,500 buys more than he planned on.",
      takeaway: "The reverse also holds: people on fixed pensions gain when inflation is unexpectedly low." },

    // ── Deflation ────────────────────────────────────────────────────
    { id: "tv-wait", when: "defl", cost: "postpone",
      desc: "Prices have fallen for two years in a row. Many families put off buying a new TV, expecting it to be cheaper next year.",
      why1: "Prices are falling: this is deflation.",
      why2: "If prices will be lower later, buyers wait, so spending gets postponed.",
      takeaway: "**Deflation:** spending gets postponed when people expect lower prices later." },

    { id: "farm-loan", when: "defl", cost: "debt",
      desc: "Prices are falling, but a farmer still owes the same $50,000 on a loan. Each dollar she repays buys more than when she borrowed it.",
      why1: "Prices are falling: this is deflation.",
      why2: "She owes the same number of dollars, but each one is worth more, so the debt is a heavier burden in real terms.",
      takeaway: "**Deflation:** the debt burden grows in real terms." },

    { id: "pay-cut", when: "defl", cost: "wages",
      desc: "Prices fall 3%, so a firm's revenue falls. The firm would like to cut pay, but its workers refuse any pay cut.",
      why1: "Prices are falling: this is deflation.",
      why2: "Revenue fell with prices, but pay can't easily follow it down: wages are hard to cut.",
      takeaway: "**Deflation:** wages are hard to cut, even when prices fall." },

    { id: "furniture", when: "defl", cost: "profits",
      desc: "A furniture maker bought its wood a year ago. Furniture prices have since fallen, so it sells each table for less, but the wood already cost what it cost.",
      why1: "Prices are falling: this is deflation.",
      why2: "Falling prices cut the firm's revenue, while its costs were incurred ahead of time and stay the same, so profits shrink.",
      takeaway: "**Deflation:** profits shrink when revenue falls but costs were paid ahead of time." }
  ]
};
