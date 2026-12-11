/* Demo unit: for testing the engine only.
   engine.js loads it when the URL has ?demo. Never add it to the unit list
   in index.html. Format: CLAUDE.md, "ECON 002 Review App". */
REVIEW.registerUnit({
  unit: 0,
  title: "Demo (testing only)",
  goals: [
    { id: "U0-G1", text: "Explain how the Fed changes the money supply." },
    { id: "U0-G2", text: "Show how the interest rate is determined in the money market." },
    { id: "U0-G3", text: "Compare how fiscal and monetary policy affect output and the interest rate." }
  ],
  sections: [
    { id: "U0-S1", label: "1 Money and Banks" },
    { id: "U0-S2", label: "2 The Interest Rate" },
    { id: "U0-S3", label: "3 Policy and Aggregate Demand" }
  ],
  resources: {
    labs: {
      "demo-lab": { title: "Practice Labs", url: "/classes/econ002/labs/" }
    },
    decks: {
      "demo-deck": { title: "Discussion Sections", url: "/classes/econ002/discussion/" }
    }
  },
  questions: [
    {
      id: "U0-Q001",
      type: "fill_blank",
      section: "U0-S1",
      goals: ["U0-G1"],
      prompt: "Money that has no value of its own, and is accepted because the government declares it legal tender, is called {1} money.",
      blanks: [{ accept: ["fiat"] }],
      bank: ["fiat", "commodity", "broad", "near"],
      wrong: {
        "commodity": "Commodity money has value in another use, like gold or salt."
      },
      explanation: "Fiat money is intrinsically worthless. It works because it is accepted for payment and required for settling debts.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q002",
      type: "classify",
      section: "U0-S1",
      goals: ["U0-G1"],
      prompt: "Sort each item using today's definitions (after May 2020).",
      categories: ["In M1", "In M2 but not M1", "Not in M2"],
      items: [
        { text: "Currency in circulation", answer: "In M1" },
        { text: "Checking account deposits", answer: "In M1" },
        { text: "Savings deposits", answer: "In M1",
          why: "Savings deposits moved into M1 in May 2020." },
        { text: "Small-denomination time deposits", answer: "In M2 but not M1" },
        { text: "Retail money market fund balances", answer: "In M2 but not M1" },
        { text: "Unused credit on a credit card", answer: "Not in M2",
          why: "Available credit is in only the broadest measures, not M1 or M2." }
      ],
      explanation: "M1 is money you can spend directly. M2 adds near monies that are easy to turn into M1.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q003",
      type: "calculation",
      section: "U0-S1",
      goals: ["U0-G1"],
      prompt: "Reserves are R = 500 and the reserve ratio is rr = 0.25. The Fed buys $50 of Treasury bonds from banks. What is the new money supply?",
      answer: 2200,
      prefix: "$",
      commonWrong: [
        { value: 550, feedback: "That's the new level of reserves. Multiply it by the money multiplier." },
        { value: 2050, feedback: "Each extra dollar of reserves supports 1/rr = 4 dollars of money, not 1." },
        { value: 2000, feedback: "That's the money supply before the purchase." }
      ],
      solution: [
        "m̂ = 1/0.25 = 4",
        "R = 500 + 50 = 550",
        "M = m̂ × R = 4 × 550 = 2200"
      ],
      explanation: "An open market purchase adds reserves, and every dollar of reserves supports m̂ dollars of money.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q004",
      type: "name_type",
      section: "U0-S1",
      goals: ["U0-G1"],
      prompt: "The Fed buys Treasury bonds from banks and adds the payment to their reserve accounts. What is this called?",
      choices: [
        { text: "An open market purchase", correct: true },
        { text: "An open market sale",
          feedback: "A sale takes reserves out of banks' accounts." },
        { text: "Raising the interest on reserves",
          feedback: "IOR changes how much of their deposits banks choose to hold, not the reserves the Fed supplies." },
        { text: "Acting as lender of last resort",
          feedback: "That's lending to troubled banks that can't borrow anywhere else." }
      ],
      explanation: "Open market operations are the only tool that changes the total amount of reserves.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q005",
      type: "predict_direction",
      section: "U0-S1",
      goals: ["U0-G1"],
      prompt: "The Fed lowers the interest it pays on reserves (IOR). Predict each change.",
      rows: [
        { label: "rr", answer: "down",
          why: "Holding reserves pays less, so banks lend more of their deposits." },
        { label: "m̂", answer: "up",
          why: "m̂ = 1/rr, so a lower rr raises m̂." },
        { label: "M", answer: "up",
          why: "M = m̂ × R, and R hasn't changed." }
      ],
      explanation: "IOR↓ → rr↓ → m̂↑ → M↑.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q006",
      type: "tap_graph",
      section: "U0-S2",
      goals: ["U0-G2"],
      prompt: "Income rises from Y₁ to Y₂. Tap the new equilibrium in the money market.",
      graph: {
        x: { label: "Money (M)", max: 10 },
        y: { label: "Interest Rate (r)", max: 10 },
        curves: [
          { label: "P×L(r,Y₁)", points: [[1, 9], [9, 1]], style: "solid" },
          { label: "M", points: [[5, 0], [5, 9]], style: "solid" }
        ]
      },
      targets: [
        { id: "A", at: [5, 5],
          feedback: "That's where we started. Higher income raises money demand, so we don't stay here." },
        { id: "B", at: [5, 7] },
        { id: "C", at: [7, 3],
          feedback: "That's what an increase in the money supply would do." },
        { id: "D", at: [5, 3],
          feedback: "Here r falls. Higher income raises money demand, and that pushes r up." }
      ],
      answer: "B",
      explanation: "Y↑ → P×L(r,Y)↑. Money demand shifts right, and with M fixed, r rises from 5 to 7.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q007",
      type: "spot_flaw",
      section: "U0-S2",
      goals: ["U0-G2"],
      prompt: "Two of these statements are right. Which one has flawed reasoning?",
      statements: [
        { text: "When income rises, money demand rises, so the interest rate rises." },
        { text: "When income rises, the interest rate rises, so the IR curve shifts up.", flawed: true },
        { text: "When the price level rises, money demand rises at every level of income, so the IR curve shifts up." }
      ],
      explanation: "Statement 2 gets r right but the curve wrong. Y is on the IR graph's horizontal axis, so a change in Y is a movement along the IR curve, not a shift.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q008",
      type: "connect_units",
      section: "U0-S3",
      goals: ["U0-G3"],
      units: [0],
      prompt: "With the interest rate held at r = 5, raising G from 100 to 200 raised Y from 450 to 650. Once the money market is included, how much does Y rise?",
      choices: [
        { text: "Less than 200, because r rises and investment falls", correct: true },
        { text: "Exactly 200",
          feedback: "That holds only if r stays fixed. Here higher income raises money demand and r." },
        { text: "More than 200",
          feedback: "Nothing adds spending beyond the multiplier. The rise in r takes some away." },
        { text: "No change",
          feedback: "Higher G still raises planned expenditure. The rise in r only offsets part of it." }
      ],
      explanation: "G↑ → Y↑ → P×L(r,Y)↑ → r↑ → I↓, so part of the boost to output is offset.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    },
    {
      id: "U0-Q009",
      type: "commit_compare",
      section: "U0-S3",
      goals: ["U0-G3"],
      prompt: "In one or two sentences: why do expansionary fiscal and expansionary monetary policy both raise output but move the interest rate in opposite directions?",
      modelAnswer: "Fiscal policy raises spending directly. Higher income raises money demand, so r rises. Monetary policy raises the money supply, which lowers r. The lower r raises investment and then output.",
      lookFor: [
        "Fiscal works through spending first.",
        "Higher income raises money demand, so r rises.",
        "Monetary works through r first: M↑ → r↓ → I↑."
      ],
      explanation: "Both shift aggregate demand right. They start in different markets, which is why r moves differently.",
      review: { ps: ["Problem Set (demo reference)"], labs: ["demo-lab"], decks: ["demo-deck"] }
    }
  ]
});
