/* ECON 002 Review — Unit 5: Inflation.
   Format: CLAUDE.md, "ECON 002 Review App". Notation follows the notes:
   π for inflation, i for the nominal and r for the real interest rate,
   r = i − π, π = %ΔM − %ΔY ("the quantity equation"), and P = M ÷ Y when
   each dollar is spent once. Problem Set 5 references use the revised
   44-question problem set (December 2026). Deck question numbers are not
   cited; the deck is linked by key only.
   U5-Q008's CPI axis starts at 80 so that its values (140 to 170) don't
   print on top of each other. */
REVIEW.registerUnit({
  unit: 5,
  title: "Inflation",
  goals: [
    { id: "U5-G1",  text: "Define inflation as an overall increase in prices, measured with the price level, and deflation as an overall fall in prices (π < 0); explain why inflation does not mean every price rises." },
    { id: "U5-G2",  text: "Explain what the CPI is and how it is calculated: the cost of a fixed base-year basket at current prices ÷ its cost at base-year prices × 100, so the base year is always 100." },
    { id: "U5-G3",  text: "Tell the price level (the CPI) apart from the inflation rate (its percentage change), and calculate inflation from two CPI values." },
    { id: "U5-G4",  text: "Explain the three potential problems with the CPI (substitution bias, new goods, unmeasured quality changes) and why each makes the CPI overstate inflation." },
    { id: "U5-G5",  text: "Explain what the GDP deflator is and calculate it as 100 × nominal GDP ÷ real GDP." },
    { id: "U5-G6",  text: "Calculate the inflation rate from GDP deflator values." },
    { id: "U5-G7",  text: "Identify how the CPI and GDP deflator differ: capital goods, imported consumer goods, and a fixed vs. changing basket." },
    { id: "U5-G8",  text: "Explain the advantages and disadvantages of the CPI and the GDP deflator." },
    { id: "U5-G9",  text: "Explain what the PCE deflator is: the ratio of nominal to real consumer spending (C)." },
    { id: "U5-G10", text: "Relate the PCE deflator (a price level) to the inflation rate, in words." },
    { id: "U5-G11", text: "Explain why the Fed prefers the PCE deflator: it covers only consumer spending, including imports (like the CPI), and its basket changes (like the GDP deflator)." },
    { id: "U5-G12", text: "Explain what core inflation leaves out (food and energy prices) and why economists use it (those prices are volatile and a considerable portion of the basket)." },
    { id: "U5-G13", text: "Relate the price level, the money supply and output (P = M ÷ Y when each dollar is spent once)." },
    { id: "U5-G14", text: "Use the quantity equation π = %ΔM − %ΔY: inflation, zero inflation or deflation depending on whether money grows faster than, as fast as, or more slowly than output." },
    { id: "U5-G15", text: "Use r = i − π to find any one of the nominal rate, real rate and inflation from the other two." },
    { id: "U5-G16", text: "Distinguish the nominal interest rate (what the bank pays) from the real interest rate (the increase in purchasing power)." },
    { id: "U5-G17", text: "Explain the costs of expected inflation (shoe-leather, menu and tax costs) and of unexpected inflation (redistribution)." },
    { id: "U5-G18", text: "Identify who wins and who loses when inflation is unexpectedly high (borrowers win; lenders and people on fixed pensions lose) or unexpectedly low (the reverse)." },
    { id: "U5-G19", text: "Explain the costs of deflation: spending is postponed, debt burdens grow in real terms, monetary policy is less effective, wages are hard to cut, and profits shrink." }
  ],
  sections: [
    { id: "U5-S1",     label: "1 What is Inflation and How is it Measured?" },
    { id: "U5-S1.1.1", label: "1.1.1 The Consumer Price Index" },
    { id: "U5-S1.2",   label: "1.2 GDP Deflator" },
    { id: "U5-S1.3",   label: "1.3 CPI vs. GDP Deflator" },
    { id: "U5-S1.4",   label: "1.4 Another option: The PCE Deflator" },
    { id: "U5-S1.5",   label: "1.5 Core Inflation" },
    { id: "U5-S2",     label: "2 Where Does Inflation Come From in the Long-Run?" },
    { id: "U5-S3",     label: "3 Inflation and Interest Rates" },
    { id: "U5-S4.1",   label: "4.1 The Costs of Expected Inflation" },
    { id: "U5-S4.2",   label: "4.2 The Costs of Unexpected Inflation" },
    { id: "U5-S4.3",   label: "4.3 The Costs of Deflation" }
  ],
  resources: {
    labs: {
      "same-cart":    { title: "Same Cart, New Year", url: "/classes/econ002/inflation/cpi-same-cart/" },
      "cpi-problems": { title: "Is the CPI Overstating Inflation?", url: "/classes/econ002/inflation/cpi-biases/" },
      "gdp-deflator": { title: "Same Economy, New Prices", url: "/classes/econ002/inflation/gdp-deflator/" },
      "measures":     { title: "CPI, GDP Deflator or PCE?", url: "/classes/econ002/inflation/cpi-deflator/" },
      "core":         { title: "Why Watch Core Inflation?", url: "/classes/econ002/inflation/cpi-weights-core/" },
      "money-prices": { title: "Money, Goods, and Prices", url: "/classes/econ002/inflation/quantity-theory-money/" },
      "interest":     { title: "Nominal vs. Real Interest Rates", url: "/classes/econ002/inflation/ex-ante-ex-post/" },
      "costs":        { title: "What Does Inflation Cost?", url: "/classes/econ002/inflation/costs-of-inflation/" }
    },
    decks: {
      "disc-infl": { title: "Discussion 6: Inflation: A Rate, Not a Level", url: "/classes/econ002/discussion/inflation-a-rate-not-a-level/" }
    }
  },
  questions: [

    /* ── Section 1: What is Inflation and How is it Measured? ─── */

    {
      id: "U5-Q001",
      type: "name_type",
      section: "U5-S1",
      goals: ["U5-G1"],
      prompt: "Over one year, the prices of laptops, televisions and airline tickets fall, while rent, groceries and car insurance rise. Overall, the price level rises 3%. Which term describes this economy over the year?",
      choices: [
        { text: "Inflation: the overall price level rose, even though some prices fell", correct: true,
          feedback: "Right. Inflation is about the overall level of prices, which rose 3%. Some prices falling does not change that." },
        { text: "Deflation, because several prices fell",
          feedback: "Deflation is a fall in the overall price level. Here the overall level rose 3%." },
        { text: "Neither, because inflation requires every price to rise",
          feedback: "Inflation does not require every price to rise. What happened to the overall price level?" },
        { text: "Inflation for rent and groceries, deflation for laptops and TVs",
          feedback: "Inflation and deflation describe the overall price level, not single goods. Individual prices always move in different directions." }
      ],
      explanation: "The price level is effectively the average level of prices. It can rise while some of the prices in it fall, so an economy can have inflation even when some goods get cheaper.",
      review: { ps: ["Problem Set 5, Question 1"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q002",
      type: "spot_flaw",
      section: "U5-S1",
      goals: ["U5-G1"],
      prompt: "Two of these statements about inflation reason correctly. Which one does not?",
      statements: [
        { text: "During an inflation, the price of a particular good can fall." },
        { text: "Gasoline prices jumped 40% this month, so the economy must be experiencing high inflation.", flawed: true },
        { text: "Inflation is measured with the price level, which is effectively the average level of prices." }
      ],
      explanation: "One price is not the price level. Gasoline could jump while many other prices hold steady or fall, so a large rise in one price says little about inflation. To know whether there is inflation, you need the overall price level.",
      review: { ps: ["Problem Set 5, Question 1"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q003",
      type: "classify",
      section: "U5-S1",
      goals: ["U5-G1", "U5-G3"],
      prompt: "Does each situation describe inflation, deflation, or neither?",
      categories: ["Inflation", "Deflation", "Neither"],
      items: [
        { text: "The price level rises 2% over the year.",
          answer: "Inflation",
          why: "An overall increase in prices is inflation." },
        { text: "The price level falls 1% over the year, even though some prices rise.",
          answer: "Deflation",
          why: "An overall fall in the price level is deflation, whatever a few prices do." },
        { text: "The price of eggs doubles, while the price level does not change.",
          answer: "Neither",
          why: "One price is not the price level. With the overall level unchanged, there is neither inflation nor deflation." },
        { text: "The inflation rate falls from 5% to 2%.",
          answer: "Inflation",
          why: "Inflation of 2% is still positive: prices are still rising, just more slowly." },
        { text: "The price level ends the year exactly where it started.",
          answer: "Neither",
          why: "No overall change in prices means the inflation rate is zero." }
      ],
      explanation: "Inflation and deflation describe the direction of the overall price level. A falling inflation rate is still inflation as long as the rate stays positive.",
      review: { ps: ["Problem Set 5, Question 1", "Problem Set 5, Question 9"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q004",
      type: "fill_blank",
      section: "U5-S1",
      goals: ["U5-G1"],
      prompt: "Inflation is an {1} increase in prices. We measure it using the price {2}, which is effectively the {3} level of prices in the economy. An overall fall in that level is called {4}.",
      blanks: [
        { accept: ["overall"] },
        { accept: ["level"] },
        { accept: ["average"] },
        { accept: ["deflation"] }
      ],
      bank: ["overall", "individual", "level", "growth", "average", "highest", "deflation", "recession"],
      wrong: {
        "individual": "Inflation is not about any one price. It is an increase in prices across the economy.",
        "growth": "The measure is a level: how high prices are. Its growth rate is the inflation rate.",
        "highest": "The price level reflects all prices together, not the most expensive ones.",
        "recession": "A recession is a period of falling output (Unit 1). A fall in the price level is deflation."
      },
      explanation: "Inflation is about the overall level of prices, and deflation is the same idea in reverse: the overall level falls.",
      review: { ps: ["Problem Set 5, Question 1"], labs: ["same-cart"], decks: ["disc-infl"] }
    },

    /* ── Section 1.1.1: The Consumer Price Index ──────────────── */

    {
      id: "U5-Q005",
      type: "name_type",
      section: "U5-S1.1.1",
      goals: ["U5-G2"],
      prompt: "Suppose the BLS changed the CPI so that each year it priced whatever quantities people actually bought that year. What would go wrong?",
      choices: [
        { text: "A rise in the cost of the basket could come from people buying more, not only from higher prices", correct: true,
          feedback: "Right. The CPI holds quantities fixed so that a change in the cost of the basket can only come from prices." },
        { text: "The CPI would no longer equal 100 in the base year",
          feedback: "In the base year the current and base costs would still be the same number. The problem shows up in later years. What else besides prices could change the basket's cost?" },
        { text: "The CPI would start to include capital goods",
          feedback: "What goes in the basket is still what consumers buy. The change here is about quantities, not which goods are covered." },
        { text: "The cost of the basket could never fall",
          feedback: "Costs could still fall. The problem is that you could no longer tell whether a change came from prices or from quantities." }
      ],
      explanation: "The CPI asks how much more the same basket costs. Freezing the quantities at the base year means any change in the cost must come from prices.",
      review: { ps: ["Problem Set 5, Question 6"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q006",
      type: "calculation",
      section: "U5-S1.1.1",
      goals: ["U5-G2"],
      prompt: "A CPI basket (base year 2020) holds 50 boxes of tea, 12 months of a gym membership and 40 notebooks. In 2020 these cost $4, $40 and $3 each. In 2021 they cost $4.40, $42 and $3.10. What is the CPI in 2021?",
      answer: 106,
      tolerance: 0.05,
      commonWrong: [
        { value: 848, feedback: "That is the cost of the basket in 2021. The CPI compares it with the base-year cost: 100 × current cost ÷ base-year cost." },
        { value: 6, feedback: "That is how much the CPI rose since 2020 (106 − 100). The question asks for the CPI itself." },
        { value: 94.34, feedback: "You divided the base-year cost by the current cost. Put the current year's cost on top." },
        { value: 1.06, feedback: "Multiply the ratio by 100. The base year's CPI is 100, not 1." }
      ],
      solution: [
        "Base-year cost: 50 × $4 + 12 × $40 + 40 × $3 = $200 + $480 + $120 = $800.",
        "2021 cost, same quantities: 50 × $4.40 + 12 × $42 + 40 × $3.10 = $220 + $504 + $124 = $848.",
        "CPI = 100 × $848 ÷ $800 = 106."
      ],
      explanation: "The CPI prices the same base-year quantities at each year's prices and compares the cost with the base year, scaled so the base year is 100.",
      review: { ps: ["Problem Set 5, Question 2", "Problem Set 5, Question 3", "Problem Set 5, Question 4"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q007",
      type: "name_type",
      section: "U5-S1.1.1",
      goals: ["U5-G2"],
      prompt: "In the base year, a typical household bought 50 boxes of tea. This year tea got more expensive, and the household bought 40 boxes. To find this year's CPI, the BLS uses",
      choices: [
        { text: "50 boxes at this year's price", correct: true,
          feedback: "Right. The basket keeps the base-year quantity, priced at this year's price." },
        { text: "40 boxes at this year's price",
          feedback: "That uses this year's quantity. The CPI's basket is fixed at the base year." },
        { text: "40 boxes at the base-year price",
          feedback: "This year's CPI needs this year's prices, and the base-year quantity." },
        { text: "50 boxes at the base-year price",
          feedback: "That is the cost of tea in the base year. For this year's CPI, which prices do you need?" }
      ],
      explanation: "Base-year quantities, current-year prices. Because the household actually cut back on tea, this is also where substitution bias comes from.",
      review: { ps: ["Problem Set 5, Question 6", "Problem Set 5, Question 10"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q008",
      type: "tap_graph",
      section: "U5-S1.1.1",
      goals: ["U5-G3", "U5-G1"],
      prompt: "The graph shows an economy's CPI over eight years. Tap the point after which the economy has deflation.",
      graph: {
        x: { label: "Year", max: 8 },
        y: { label: "CPI", min: 80, max: 200 },
        curves: [
          { label: "CPI", points: [[0,100],[2,140]], style: "solid" },
          { label: "CPI", points: [[2,140],[4,160]], style: "solid" },
          { label: "CPI", points: [[4,160],[6,170]], style: "solid" },
          { label: "CPI", points: [[6,170],[8,150]], style: "solid" }
        ]
      },
      targets: [
        { id: "C", at: [6,170],
          feedback: "Right. After C the CPI falls: the price level is dropping, which is deflation." },
        { id: "A", at: [2,140],
          feedback: "After A the CPI keeps rising, just less steeply. Inflation fell, but prices were still going up." },
        { id: "B", at: [4,160],
          feedback: "After B the CPI still rises, more slowly again. Slower inflation is not deflation." },
        { id: "D", at: [8,150],
          feedback: "D is where the data end. The CPI was already falling before D. Where did it start to fall?" }
      ],
      answer: "C",
      explanation: "The height of the line is the price level; its steepness is the inflation rate. A flatter rising line is lower inflation. Only a falling line is deflation.",
      review: { ps: ["Problem Set 5, Question 8", "Problem Set 5, Question 9"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q009",
      type: "name_type",
      section: "U5-S1.1.1",
      goals: ["U5-G3"],
      prompt: "With 2015 as the base year, the CPI was 140 in 2023 and 147 in 2024. Which statement is correct?",
      choices: [
        { text: "Inflation in 2024 was 5%", correct: true,
          feedback: "Right. (147 − 140) ÷ 140 = 7 ÷ 140 = 0.05." },
        { text: "Inflation in 2024 was 7%",
          feedback: "7 is the change in index points. Inflation is a percentage change: divide by last year's CPI." },
        { text: "Inflation in 2024 was 47%",
          feedback: "47% is how much prices rose since 2015, the base year. Inflation in 2024 compares 2024 with 2023." },
        { text: "Prices in 2024 were 147% higher than in 2015",
          feedback: "The base year's CPI is 100. How much higher than 100 is 147, in percent?" }
      ],
      explanation: "A CPI value is a price level relative to the base year. The inflation rate for a year is the percentage change from the previous year's CPI: (new − old) ÷ old.",
      review: { ps: ["Problem Set 5, Question 7", "Problem Set 5, Question 8"], labs: ["same-cart"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q010",
      type: "classify",
      section: "U5-S1.1.1",
      goals: ["U5-G4"],
      prompt: "Which problem with the CPI, if any, does each story show?",
      categories: ["Substitution bias", "Introduction of new goods", "Unmeasured changes in quality", "Not a CPI problem"],
      items: [
        { text: "Butter prices jump 30%, and many families switch to margarine.",
          answer: "Substitution bias",
          why: "Families switch toward a good whose relative price fell. The fixed basket keeps the old amount of butter." },
        { text: "Electric scooters that can be rented by the minute appear in cities, a cheaper way to cross town than a taxi.",
          answer: "Introduction of new goods",
          why: "The scooters were not in the base-year basket, so the gain to riders never shows up in the CPI." },
        { text: "This year's refrigerator costs the same as last year's but uses half the electricity.",
          answer: "Unmeasured changes in quality",
          why: "The same price buys a better refrigerator, so the dollar is worth more, but the CPI may record no change." },
        { text: "A visit to the dentist costs 4% more. The visit is the same, and people go as often as before.",
          answer: "Not a CPI problem",
          why: "Nothing changed but the price: no switching, no new product, no better product. The fixed basket measures this correctly." }
      ],
      explanation: "Each problem is something the fixed basket misses: people switching goods, products that did not exist in the base year, or products that got better. A plain price rise on an unchanged product is measured correctly.",
      review: { ps: ["Problem Set 5, Question 10", "Problem Set 5, Question 11", "Problem Set 5, Question 12"], labs: ["cpi-problems"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q011",
      type: "spot_flaw",
      section: "U5-S1.1.1",
      goals: ["U5-G4"],
      prompt: "Two of these statements about the CPI's problems reason correctly. Which one does not?",
      statements: [
        { text: "Because the CPI's basket is fixed, it misses people switching toward goods whose relative price fell." },
        { text: "The CPI understates inflation, because it misses new products that make life better.", flawed: true },
        { text: "When a product improves but its price stays the same, the value of the dollar has risen, but the CPI may not show it." }
      ],
      explanation: "The flawed statement gets the problem right and the direction wrong. Missing a new product means missing a gain to consumers, so the true cost of living rose by less than the CPI shows. The CPI overstates inflation, not understates it.",
      review: { ps: ["Problem Set 5, Question 11", "Problem Set 5, Question 13"], labs: ["cpi-problems"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q012",
      type: "commit_compare",
      section: "U5-S1.1.1",
      goals: ["U5-G2", "U5-G4"],
      prompt: "Explain why the same feature of the CPI, its fixed basket, is both what makes it a measure of prices and the source of substitution bias.",
      modelAnswer: "The CPI prices the same base-year quantities every year. Because the quantities never change, any change in the cost of the basket must come from prices, so the CPI measures prices and nothing else. But people do change what they buy: when one good's price rises, they buy less of it and more of goods whose relative price fell. The fixed basket keeps counting the old quantities at the new high prices, so the CPI shows a bigger rise in the cost of living than people actually face. That is substitution bias, and it makes the CPI overstate inflation.",
      lookFor: [
        "Says the CPI uses the same (base-year) quantities every year.",
        "Explains why that isolates prices: quantities can't change the cost of the basket.",
        "Explains that people switch away from goods that became relatively more expensive.",
        "Concludes that the fixed basket misses the switch, so the CPI overstates the rise in the cost of living."
      ],
      explanation: "Holding quantities fixed is what lets the CPI measure prices. The cost of that choice is that it cannot follow people when they substitute.",
      review: { ps: ["Problem Set 5, Question 6", "Problem Set 5, Question 10", "Problem Set 5, Question 13"], labs: ["same-cart", "cpi-problems"], decks: ["disc-infl"] }
    },

    /* ── Section 1.2: GDP Deflator ────────────────────────────── */

    {
      id: "U5-Q013",
      type: "name_type",
      section: "U5-S1.2",
      goals: ["U5-G5"],
      prompt: "Why does dividing nominal GDP by real GDP give a measure of the price level?",
      choices: [
        { text: "Both value the same output; nominal uses this year's prices and real uses base-year prices, so their ratio reflects only prices", correct: true,
          feedback: "Right. Same quantities in both, so the only thing that can make them differ is prices." },
        { text: "Real GDP is always larger than nominal GDP, so the ratio shows growth",
          feedback: "When prices have risen since the base year, nominal GDP is the larger one. And the ratio is about prices, not growth in output." },
        { text: "The ratio measures how much more output was produced than in the base year",
          feedback: "Real GDP alone tracks output. Nominal and real GDP use the same output, so their ratio cannot measure it." },
        { text: "Nominal GDP leaves out inflation, while real GDP includes it",
          feedback: "It is the other way around: real GDP holds prices at the base year, so it strips out price changes." }
      ],
      explanation: "Nominal and real GDP value this year's output at two sets of prices. Dividing one by the other cancels the quantities and leaves only the change in prices: GDP deflator = 100 × nominal GDP ÷ real GDP.",
      review: { ps: ["Problem Set 5, Question 14"], labs: ["gdp-deflator"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q014",
      type: "calculation",
      section: "U5-S1.2",
      goals: ["U5-G5"],
      prompt: "This year, a country's nominal GDP is $27 trillion and its real GDP is $22.5 trillion. What is the GDP deflator?",
      answer: 120,
      tolerance: 0.05,
      commonWrong: [
        { value: 83.33, feedback: "You divided real GDP by nominal GDP. Nominal GDP goes on top." },
        { value: 1.2, feedback: "Multiply the ratio by 100. The deflator is scaled so the base year is 100." },
        { value: 4.5, feedback: "That is the difference between nominal and real GDP. The deflator is a ratio, times 100." }
      ],
      solution: [
        "GDP deflator = 100 × nominal GDP ÷ real GDP.",
        "= 100 × 27 ÷ 22.5 = 100 × 1.2 = 120."
      ],
      explanation: "A deflator of 120 means this year's output costs 20% more at this year's prices than at base-year prices.",
      review: { ps: ["Problem Set 5, Question 14", "Problem Set 5, Question 15"], labs: ["gdp-deflator"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q015",
      type: "predict_direction",
      section: "U5-S1.2",
      goals: ["U5-G5", "U5-G6"],
      prompt: "Last year is the base year. This year every price in the economy is exactly the same as last year, but the economy produces 5% more of every good. Mark what happens to each, compared with last year.",
      rows: [
        { label: "Nominal GDP", answer: "up",
          why: "More output at the same prices is worth more dollars." },
        { label: "Real GDP", answer: "up",
          why: "Real GDP tracks output, and output rose 5%." },
        { label: "The GDP deflator", answer: "same",
          why: "Nominal and real GDP both rose 5%, so their ratio did not change. The deflator only moves when prices move." }
      ],
      explanation: "The deflator is a ratio of nominal to real GDP. When only quantities change, both rise together and the deflator stays put, so measured inflation is zero.",
      review: { ps: ["Problem Set 5, Question 14", "Problem Set 5, Question 16"], labs: ["gdp-deflator"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q016",
      type: "name_type",
      section: "U5-S1.2",
      goals: ["U5-G6"],
      prompt: "An economy's GDP deflator was 100 in its base year, 120 five years later, and 126 the year after that. What was inflation in that last year?",
      choices: [
        { text: "5%", correct: true,
          feedback: "Right. (126 − 120) ÷ 120 = 6 ÷ 120 = 0.05." },
        { text: "6%",
          feedback: "6 is the change in index points. Divide it by last year's deflator." },
        { text: "26%",
          feedback: "26% is the rise since the base year. Inflation compares this year with last year." },
        { text: "126%",
          feedback: "126 is the price level, not a rate. Inflation is the percentage change in it." }
      ],
      explanation: "The GDP deflator is a price level. Inflation measured by the deflator is its percentage change from one year to the next.",
      review: { ps: ["Problem Set 5, Question 16", "Problem Set 5, Question 17"], labs: ["gdp-deflator"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q017",
      type: "connect_units",
      section: "U5-S1.2",
      goals: ["U5-G5"],
      units: [3, 5],
      prompt: "In Unit 3, real GDP values each year's output at base-year prices so that only quantities can change it. How does the GDP deflator use that idea?",
      choices: [
        { text: "It compares nominal GDP with real GDP: real GDP strips out price changes, so the gap between them is the change in prices", correct: true,
          feedback: "Right. The deflator turns the nominal–real gap from Unit 3 into a measure of the price level." },
        { text: "It replaces real GDP as the measure of how much is produced",
          feedback: "Real GDP still measures output. The deflator measures prices." },
        { text: "It adds nominal and real GDP to measure total spending",
          feedback: "Adding them has no meaning. The deflator divides one by the other." },
        { text: "It uses real GDP to measure how much more was produced than in the base year",
          feedback: "That is what real GDP growth tells you. The deflator uses nominal and real GDP together to isolate prices." }
      ],
      explanation: "Unit 3 fixed prices to measure quantities. The GDP deflator uses the same two numbers the other way around: comparing output at current and base-year prices measures how much prices changed.",
      review: { ps: ["Problem Set 5, Question 14"], labs: ["gdp-deflator"], decks: ["disc-infl"] },
      extraNotes: ["Unit 3 notes, Section 2: Measuring Output: How do we determine how much was produced?"]
    },

    /* ── Section 1.3: CPI vs. GDP Deflator ────────────────────── */

    {
      id: "U5-Q018",
      type: "classify",
      section: "U5-S1.3",
      goals: ["U5-G7"],
      prompt: "Does each price appear in the CPI, the GDP deflator, both, or neither?",
      categories: ["CPI only", "GDP deflator only", "Both", "Neither"],
      items: [
        { text: "A household buys a sofa made in North Carolina.",
          answer: "Both",
          why: "Consumers buy it, so it is in the CPI. It was produced here, so it is part of GDP." },
        { text: "A hospital buys an MRI machine made in Wisconsin.",
          answer: "GDP deflator only",
          why: "It is a capital good produced here: part of GDP, but not something consumers buy." },
        { text: "A household buys a bicycle made in Taiwan.",
          answer: "CPI only",
          why: "Consumers buy it, so it is in the CPI. It was made abroad, so it is not part of GDP." },
        { text: "A trucking company buys new trucks made in Sweden.",
          answer: "Neither",
          why: "It is a capital good, so not in the CPI, and it was made abroad, so not in the GDP deflator." },
        { text: "A family pays a local plumber to fix a leak.",
          answer: "Both",
          why: "A consumer service produced here passes both tests." }
      ],
      explanation: "Two questions decide every case: did consumers buy it (CPI), and was it produced in this country (GDP deflator)?",
      review: { ps: ["Problem Set 5, Question 18", "Problem Set 5, Question 19"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q019",
      type: "predict_direction",
      section: "U5-S1.3",
      goals: ["U5-G7", "U5-G11"],
      prompt: "This year the prices of imported consumer goods rise sharply, and every other price stays the same. Mark what happens to each index.",
      rows: [
        { label: "CPI", answer: "up",
          why: "Imported consumer goods are in the CPI basket." },
        { label: "GDP deflator", answer: "same",
          why: "The GDP deflator covers only what is produced in this country, so import prices do not enter it." },
        { label: "PCE deflator", answer: "up",
          why: "Like the CPI, the PCE deflator covers consumer spending, imports included." }
      ],
      explanation: "Import prices reach the consumer measures, the CPI and the PCE deflator, but not the GDP deflator, which measures the prices of domestic production.",
      review: { ps: ["Problem Set 5, Question 19"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q020",
      type: "spot_flaw",
      section: "U5-S1.3",
      goals: ["U5-G8"],
      prompt: "Two of these statements weigh the CPI and the GDP deflator correctly. Which one does not?",
      statements: [
        { text: "The CPI's fixed basket shows how much more the same purchases cost, but it misses people substituting." },
        { text: "The GDP deflator's basket changes every year, but it includes goods households never buy." },
        { text: "The GDP deflator is the better measure of the cost of living, because it covers more goods than the CPI.", flawed: true }
      ],
      explanation: "Covering more goods is not an advantage for measuring the cost of living. The extra goods are capital goods that households don't buy, and the GDP deflator leaves out imported consumer goods that they do buy.",
      review: { ps: ["Problem Set 5, Question 20", "Problem Set 5, Question 21", "Problem Set 5, Question 22"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q021",
      type: "name_type",
      section: "U5-S1.3",
      goals: ["U5-G8"],
      prompt: "A retiree wants a price index that tracks the prices of what she buys, including imported goods. Choosing between only the CPI and the GDP deflator, which fits better, and what is its drawback?",
      choices: [
        { text: "The CPI; but its fixed basket misses her switching to cheaper goods", correct: true,
          feedback: "Right. The CPI covers consumer purchases, imports included. Its weakness is the fixed basket." },
        { text: "The GDP deflator; but it leaves out services",
          feedback: "The GDP deflator includes services produced here. Its real problem for her is that it includes capital goods and leaves out imports." },
        { text: "The GDP deflator; but its basket never changes",
          feedback: "The GDP deflator's basket changes every year. And it leaves out the imported goods she buys." },
        { text: "The CPI; but it includes capital goods she never buys",
          feedback: "The CPI covers only consumer purchases. Capital goods are in the GDP deflator." }
      ],
      explanation: "Each measure has a strength the other lacks: the CPI covers what consumers buy, the GDP deflator has a basket that changes. That is why the PCE deflator, which has both, is a third option.",
      review: { ps: ["Problem Set 5, Question 21", "Problem Set 5, Question 22"], labs: ["measures"], decks: ["disc-infl"] }
    },

    /* ── Section 1.4: Another option: The PCE Deflator ────────── */

    {
      id: "U5-Q022",
      type: "connect_units",
      section: "U5-S1.4",
      goals: ["U5-G9"],
      units: [3, 5],
      prompt: "In Unit 3, GDP = C + I + G + NX. The PCE deflator compares nominal and real values of which part?",
      choices: [
        { text: "C: personal consumption expenditures", correct: true,
          feedback: "Right. The PCE deflator is nominal consumer spending divided by real consumer spending." },
        { text: "I: investment",
          feedback: "Investment goods such as equipment are capital goods. The PCE deflator covers only what households buy." },
        { text: "G: government purchases",
          feedback: "Government purchases are not consumer spending. The name says which part: personal consumption expenditures." },
        { text: "All of GDP",
          feedback: "Nominal ÷ real for all of GDP is the GDP deflator. The PCE deflator uses only one part." }
      ],
      explanation: "The PCE deflator is built like the GDP deflator, but only for consumption (C), so it covers what households buy, including imports, with a basket that changes over time.",
      review: { ps: ["Problem Set 5, Question 23"], labs: ["measures"], decks: ["disc-infl"] },
      extraNotes: ["Unit 3 notes, Section 3.2: The Expenditure Approach"]
    },
    {
      id: "U5-Q023",
      type: "name_type",
      section: "U5-S1.4",
      goals: ["U5-G11"],
      prompt: "A central bank wants a price index with two features: it covers only what households buy, imports included, and its basket updates as people change what they buy. Which index fits?",
      choices: [
        { text: "The PCE deflator", correct: true,
          feedback: "Right. That combination is exactly why the Fed prefers the PCE deflator." },
        { text: "The CPI",
          feedback: "The CPI covers what households buy, imports included, but its basket is fixed." },
        { text: "The GDP deflator",
          feedback: "Its basket changes, but it includes capital goods and leaves out imports." },
        { text: "Core inflation",
          feedback: "Core inflation is a version of the CPI without food and energy. Its basket is still fixed." }
      ],
      explanation: "The PCE deflator takes the CPI's coverage (consumer spending, including imports) and the GDP deflator's changing basket.",
      review: { ps: ["Problem Set 5, Question 24"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q024",
      type: "fill_blank",
      section: "U5-S1.4",
      goals: ["U5-G9", "U5-G11"],
      prompt: "The PCE deflator is like the CPI because it includes only {1} spending, including {2} goods. It is like the GDP deflator because its basket {3} over time.",
      blanks: [
        { accept: ["consumer"] },
        { accept: ["imported"] },
        { accept: ["changes"] }
      ],
      bank: ["consumer", "government", "imported", "capital", "changes", "stays fixed"],
      wrong: {
        "government": "Government purchases are not part of the PCE. It covers what households buy.",
        "capital": "Capital goods are bought by businesses. The PCE deflator, like the CPI, leaves them out.",
        "stays fixed": "A fixed basket is the CPI's feature. The PCE deflator shares the GDP deflator's changing basket."
      },
      explanation: "The PCE deflator combines the positive attributes of both other measures, which is why the Fed prefers it.",
      review: { ps: ["Problem Set 5, Question 23", "Problem Set 5, Question 24"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q025",
      type: "name_type",
      section: "U5-S1.4",
      goals: ["U5-G10", "U5-G3"],
      prompt: "The PCE deflator rose from 125 last year to 130 this year. A classmate says, \"PCE inflation was 30%.\" What went wrong?",
      choices: [
        { text: "She treated the price level as an inflation rate; inflation is the percentage change, 5 ÷ 125 = 4%", correct: true,
          feedback: "Right. 130 is a price level relative to the base year. This year's inflation compares 130 with 125." },
        { text: "Nothing; she is right",
          feedback: "30% is how far prices are above the base year, which could be many years ago. Inflation compares this year with last year." },
        { text: "She should have used the CPI, because the PCE deflator does not measure inflation",
          feedback: "The PCE deflator is a price level, like the CPI, and inflation is its percentage change. It is the Fed's preferred measure of inflation." },
        { text: "She should have subtracted: 130 − 125 = 5%",
          feedback: "5 is the change in index points. A percentage change divides by the starting value, 125." }
      ],
      explanation: "The CPI, the GDP deflator and the PCE deflator are all price levels. An inflation rate is the percentage change in one of them from one year to the next.",
      review: { ps: ["Problem Set 5, Question 25"], labs: ["measures"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q026",
      type: "predict_direction",
      section: "U5-S1.4",
      goals: ["U5-G10"],
      prompt: "An economy's PCE deflator goes from 100 to 103 in the first year and from 103 to 105 in the second year. Compared with the first year, mark what happens in the second year.",
      rows: [
        { label: "The price level of consumer spending", answer: "up",
          why: "The PCE deflator rose again, from 103 to 105." },
        { label: "PCE inflation", answer: "down",
          why: "Inflation was 3% in the first year and 2 ÷ 103 ≈ 1.9% in the second: prices rose, but more slowly." }
      ],
      explanation: "A price level and its inflation rate can move in opposite directions: the level keeps rising while the rate at which it rises falls.",
      review: { ps: ["Problem Set 5, Question 9", "Problem Set 5, Question 25"], labs: ["measures"], decks: ["disc-infl"] }
    },

    /* ── Section 1.5: Core Inflation ──────────────────────────── */

    {
      id: "U5-Q027",
      type: "classify",
      section: "U5-S1.5",
      goals: ["U5-G12"],
      prompt: "Would each price change be counted in core inflation, or left out?",
      categories: ["Counted in core inflation", "Left out of core inflation"],
      items: [
        { text: "Electricity bills rise 15%.",
          answer: "Left out of core inflation",
          why: "Electricity is energy, and core inflation excludes energy prices." },
        { text: "Grocery prices rise 6%.",
          answer: "Left out of core inflation",
          why: "Groceries are food, and core inflation excludes food prices." },
        { text: "Rents rise 4%.",
          answer: "Counted in core inflation",
          why: "Rent is neither food nor energy, so it stays in core inflation." },
        { text: "Heating oil prices fall 20%.",
          answer: "Left out of core inflation",
          why: "Heating oil is energy. Falls are left out just like rises." },
        { text: "Car insurance premiums rise 8%.",
          answer: "Counted in core inflation",
          why: "Insurance is neither food nor energy, so it stays in." }
      ],
      explanation: "Core inflation is the same calculation with food and energy prices removed. Everything else stays in.",
      review: { ps: ["Problem Set 5, Question 26"], labs: ["core"], decks: [] }
    },
    {
      id: "U5-Q028",
      type: "predict_direction",
      section: "U5-S1.5",
      goals: ["U5-G12"],
      prompt: "A cold snap sends natural gas and heating oil prices up sharply this month. All other prices rise at their usual pace. Compared with last month, mark what happens to each.",
      rows: [
        { label: "Headline inflation this month", answer: "up",
          why: "Headline inflation includes energy, and energy prices jumped." },
        { label: "Core inflation this month", answer: "same",
          why: "Core inflation leaves out energy, and every other price rose at its usual pace." }
      ],
      explanation: "A swing in food or energy prices moves headline inflation but not core inflation. That is why economists watch core inflation to see the underlying trend.",
      review: { ps: ["Problem Set 5, Question 27"], labs: ["core"], decks: [] }
    },
    {
      id: "U5-Q029",
      type: "spot_flaw",
      section: "U5-S1.5",
      goals: ["U5-G12"],
      prompt: "Two of these statements about core inflation are correct. Which one is not?",
      statements: [
        { text: "Core inflation leaves out food and energy because their prices are volatile." },
        { text: "Food and energy are a considerable share of the basket, so their swings move headline inflation." },
        { text: "Because core inflation leaves out food and energy, it is a better measure of how much households' cost of living rose.", flawed: true }
      ],
      explanation: "Households really do pay for food and energy, so leaving them out cannot make a better cost-of-living measure. Core inflation is a tool for seeing the trend underneath the noise, not a measure of what households pay.",
      review: { ps: ["Problem Set 5, Question 27"], labs: ["core"], decks: [] }
    },
    {
      id: "U5-Q030",
      type: "name_type",
      section: "U5-S1.5",
      goals: ["U5-G12"],
      prompt: "Rent is a large share of the CPI basket. Why don't economists leave rent out of core inflation too?",
      choices: [
        { text: "Rents change fairly steadily rather than jumping around, so they don't hide the trend", correct: true,
          feedback: "Right. Core inflation removes prices that are volatile, not prices that are simply large." },
        { text: "Households spend very little on rent",
          feedback: "Rent is a large share of the basket. Size alone is not the reason to remove a price." },
        { text: "Rent is not part of the CPI",
          feedback: "Rent is in the CPI, and it is one of its largest parts." },
        { text: "Rent is counted as an energy price",
          feedback: "Rent is housing, not energy. Core inflation leaves out food and energy only." }
      ],
      explanation: "Core inflation leaves out prices that are both volatile and a considerable share of the basket. A large but steady price, like rent, shows the trend rather than hiding it.",
      review: { ps: ["Problem Set 5, Question 27"], labs: ["core"], decks: [] }
    },

    /* ── Section 2: Where Does Inflation Come From in the Long-Run? ─── */

    {
      id: "U5-Q031",
      type: "calculation",
      section: "U5-S2",
      goals: ["U5-G13"],
      prompt: "In an economy, each dollar is spent exactly once. It produces 250 goods, and the money supply is $1,500. What is the average price of a good, in dollars?",
      answer: 6,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 0.17, feedback: "You divided goods by money. The price is dollars per good: money ÷ goods." },
        { value: 1750, feedback: "Adding money and goods does not give a price. All $1,500 is spent on 250 goods." },
        { value: 375000, feedback: "Multiplying gives a huge number. The price is dollars per good: divide." }
      ],
      solution: [
        "Each dollar is spent once, so all $1,500 is spent on the 250 goods.",
        "P = M ÷ Y = $1,500 ÷ 250 = $6."
      ],
      explanation: "When each dollar is spent exactly once, the value of everything bought equals the money supply, so the average price is money divided by goods.",
      review: { ps: ["Problem Set 5, Question 28"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q032",
      type: "predict_direction",
      section: "U5-S2",
      goals: ["U5-G13"],
      prompt: "Each dollar is spent exactly once. The money supply rises 50%, and the number of goods produced also rises 50%. Mark what happens to each.",
      rows: [
        { label: "The average price of a good", answer: "same",
          why: "P = M ÷ Y, and both rose by the same proportion, so the ratio is unchanged." },
        { label: "Total dollars spent", answer: "up",
          why: "Every dollar is spent once, so total spending rises with the money supply." },
        { label: "Number of goods bought", answer: "up",
          why: "Output rose 50%, and all of it is bought." }
      ],
      explanation: "More money raises prices only if the number of goods does not keep up. When money and goods grow together, the extra dollars have extra goods to buy, and prices stay the same.",
      review: { ps: ["Problem Set 5, Question 28"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q033",
      type: "name_type",
      section: "U5-S2",
      goals: ["U5-G13"],
      prompt: "Each dollar is spent exactly once. An economy has $900 of money and produces 300 goods. A drought cuts output to 200 goods, and the money supply does not change. What happens to the average price?",
      choices: [
        { text: "It rises from $3 to $4.50", correct: true,
          feedback: "Right. The same $900 is now spent on fewer goods: $900 ÷ 200 = $4.50." },
        { text: "It stays at $3",
          feedback: "The money supply is the same, but there are fewer goods to spend it on. What happens to dollars per good?" },
        { text: "It falls from $3 to $2",
          feedback: "Fewer goods with the same money means more dollars per good, not fewer." },
        { text: "It rises from $3 to $6",
          feedback: "Check the arithmetic: $900 ÷ 200 goods." }
      ],
      explanation: "P = M ÷ Y. Prices rise when money grows faster than output, and that includes output falling while money stays the same.",
      review: { ps: ["Problem Set 5, Question 28"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q034",
      type: "calculation",
      section: "U5-S2",
      goals: ["U5-G14"],
      prompt: "Over the long run, the money supply grows 4% a year and real output grows 6% a year. What is the inflation rate, in percent? (If it is negative, type a minus sign.)",
      answer: -2,
      tolerance: 0,
      suffix: "%",
      commonWrong: [
        { value: 2, feedback: "Check the order: π = %ΔM − %ΔY, money growth minus output growth. Output grows faster here, so the answer is negative." },
        { value: 10, feedback: "Output growth pulls inflation down. Subtract it; don't add it." },
        { value: 4, feedback: "That is money growth alone. Output growth matters too." }
      ],
      solution: [
        "π = %ΔM − %ΔY.",
        "π = 4% − 6% = −2%.",
        "Output grows faster than money, so the price level falls: deflation."
      ],
      explanation: "When goods grow faster than the money spent on them, each dollar buys more, so prices fall.",
      review: { ps: ["Problem Set 5, Question 29", "Problem Set 5, Question 30"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q035",
      type: "classify",
      section: "U5-S2",
      goals: ["U5-G14"],
      prompt: "For each long-run growth pair, does the quantity equation predict inflation, stable prices or deflation?",
      categories: ["Inflation", "Stable prices", "Deflation"],
      items: [
        { text: "Money grows 5%; output grows 2%.",
          answer: "Inflation",
          why: "π = 5% − 2% = 3%." },
        { text: "Money grows 3%; output grows 3%.",
          answer: "Stable prices",
          why: "π = 3% − 3% = 0." },
        { text: "Money grows 1%; output grows 4%.",
          answer: "Deflation",
          why: "π = 1% − 4% = −3%." },
        { text: "Money does not grow; output grows 2%.",
          answer: "Deflation",
          why: "π = 0% − 2% = −2%: more goods, the same money." },
        { text: "Money grows 6%; output shrinks 1%.",
          answer: "Inflation",
          why: "π = 6% − (−1%) = 7%: more money chasing fewer goods." }
      ],
      explanation: "Compare the two growth rates. Money growing faster than output means inflation; equal growth means stable prices; output growing faster means deflation.",
      review: { ps: ["Problem Set 5, Question 29", "Problem Set 5, Question 30", "Problem Set 5, Question 31"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q036",
      type: "spot_flaw",
      section: "U5-S2",
      goals: ["U5-G14"],
      prompt: "Two of these statements use the quantity equation correctly. Which one does not?",
      statements: [
        { text: "If output grows 3% a year, money growth of 3% a year keeps prices stable on average." },
        { text: "Money growth causes inflation, so an economy whose money supply grows 5% a year must have 5% inflation.", flawed: true },
        { text: "Prices can fall even while the money supply grows, if output grows faster." }
      ],
      explanation: "Money growth is only half the equation. Inflation is money growth minus output growth, so 5% money growth gives 5% inflation only if output does not grow at all.",
      review: { ps: ["Problem Set 5, Question 29", "Problem Set 5, Question 31"], labs: ["money-prices"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q037",
      type: "commit_compare",
      section: "U5-S2",
      goals: ["U5-G13", "U5-G14"],
      prompt: "A country's money supply grows 10% a year. Explain why its prices do not necessarily rise 10% a year, and under what condition they would.",
      modelAnswer: "Prices depend on money relative to the goods it is spent on. If output also grows, the extra money has extra goods to buy, so prices rise by less than 10%. In the long run inflation is money growth minus output growth, π = %ΔM − %ΔY. For example, with output growing 3% a year, inflation would be about 7%. Prices would rise 10% a year only if output did not grow at all.",
      lookFor: [
        "Says prices depend on money relative to output (goods), not money alone.",
        "Uses π = %ΔM − %ΔY.",
        "Gives the condition: inflation equals 10% only if output growth is zero.",
        "Optional: an example, such as 3% output growth giving 7% inflation."
      ],
      explanation: "The quantity equation is about two growth rates. More money raises prices only to the extent that it outpaces the growth of goods.",
      review: { ps: ["Problem Set 5, Question 28", "Problem Set 5, Question 29", "Problem Set 5, Question 31"], labs: ["money-prices"], decks: ["disc-infl"] }
    },

    /* ── Section 3: Inflation and Interest Rates ──────────────── */

    {
      id: "U5-Q038",
      type: "calculation",
      section: "U5-S3",
      goals: ["U5-G15"],
      prompt: "A certificate of deposit pays a nominal interest rate of 4.5% a year. Inflation over the year is 3%. What is the real interest rate, in percent?",
      answer: 1.5,
      tolerance: 0.05,
      suffix: "%",
      commonWrong: [
        { value: 7.5, feedback: "The real rate subtracts inflation from the nominal rate: r = i − π." },
        { value: -1.5, feedback: "Check the order: r = i − π, the nominal rate minus inflation." },
        { value: 4.5, feedback: "That is the nominal rate, what the bank pays. Subtract inflation to get the real rate." }
      ],
      solution: [
        "r = i − π.",
        "r = 4.5% − 3% = 1.5%."
      ],
      explanation: "The real interest rate is the increase in purchasing power: the nominal rate minus inflation.",
      review: { ps: ["Problem Set 5, Question 32", "Problem Set 5, Question 34"], labs: ["interest"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q039",
      type: "name_type",
      section: "U5-S3",
      goals: ["U5-G16"],
      prompt: "Your savings account pays 3% a year. Over the year, prices rise 5%. Your statement shows more dollars than a year ago. Are you better off?",
      choices: [
        { text: "No: you can buy about 2% less than a year ago", correct: true,
          feedback: "Right. r = 3% − 5% = −2%. You have more dollars, but each buys less." },
        { text: "Yes: you have 3% more dollars",
          feedback: "3% is the nominal rate: more dollars. What matters is what those dollars can buy." },
        { text: "Yes: your real return is 8%",
          feedback: "The real rate subtracts inflation: 3% − 5%." },
        { text: "You are exactly as well off, because the two rates cancel",
          feedback: "They would cancel only if both were 5%. Here prices rose faster than your balance." }
      ],
      explanation: "The nominal rate counts dollars; the real rate counts purchasing power. When inflation is higher than the nominal rate, the real rate is negative and savers lose purchasing power.",
      review: { ps: ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs: ["interest"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q040",
      type: "predict_direction",
      section: "U5-S3",
      goals: ["U5-G15"],
      prompt: "A savings account's nominal interest rate stays at 6% a year. Inflation rises from 2% to 4%. Mark what happens to each.",
      rows: [
        { label: "The nominal interest rate", answer: "same",
          why: "The bank still pays 6%." },
        { label: "The real interest rate", answer: "down",
          why: "r = i − π falls from 4% to 2%." },
        { label: "How fast the saver's purchasing power grows", answer: "down",
          why: "That growth is the real rate, which fell." }
      ],
      explanation: "With the nominal rate fixed, higher inflation takes a bigger bite out of each year's interest, so the real rate falls.",
      review: { ps: ["Problem Set 5, Question 32", "Problem Set 5, Question 33"], labs: ["interest"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q041",
      type: "fill_blank",
      section: "U5-S3",
      goals: ["U5-G16", "U5-G15"],
      prompt: "The interest rate the bank pays is the {1} interest rate. The increase in your purchasing power is the {2} interest rate. When inflation is higher than the rate the bank pays, the second of these is {3}.",
      blanks: [
        { accept: ["nominal"] },
        { accept: ["real"] },
        { accept: ["negative"] }
      ],
      bank: ["nominal", "real", "core", "negative", "positive", "zero"],
      wrong: {
        "core": "Core is a kind of inflation measure, not an interest rate.",
        "positive": "r = i − π. If π is bigger than i, what is the sign of r?",
        "zero": "The real rate is zero only when inflation exactly equals the nominal rate."
      },
      explanation: "r = i − π. The nominal rate counts dollars; the real rate counts what those dollars can buy, and it turns negative when prices rise faster than the nominal rate.",
      review: { ps: ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs: ["interest"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q042",
      type: "spot_flaw",
      section: "U5-S3",
      goals: ["U5-G15", "U5-G16"],
      prompt: "Two of these statements about interest rates reason correctly. Which one does not?",
      statements: [
        { text: "A real interest rate can be negative even when the nominal rate is positive." },
        { text: "If inflation is zero, the nominal and real interest rates are equal." },
        { text: "A higher nominal interest rate always means savers gain more purchasing power.", flawed: true }
      ],
      explanation: "Purchasing power grows at the real rate, r = i − π, so it depends on inflation too. An account paying 8% when inflation is 9% leaves a saver worse off than one paying 4% when inflation is 1%.",
      review: { ps: ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs: ["interest"], decks: ["disc-infl"] }
    },

    /* ── Section 4.1: The Costs of Expected Inflation ─────────── */

    {
      id: "U5-Q043",
      type: "classify",
      section: "U5-S4.1",
      goals: ["U5-G17"],
      prompt: "Each story takes place while inflation is high but fully expected. Which cost of expected inflation does each show?",
      categories: ["Shoe-leather cost", "Menu cost", "Tax cost"],
      items: [
        { text: "A vending-machine company reprograms thousands of machines each time its prices go up.",
          answer: "Menu cost",
          why: "Reprogramming machines is a cost of changing prices." },
        { text: "With prices rising fast, a shop owner deposits each day's cash every afternoon instead of once a week.",
          answer: "Shoe-leather cost",
          why: "Cash loses value while it sits, so she holds less of it, at the cost of extra trips." },
        { text: "A saver's interest only keeps up with prices, yet she pays income tax on all of it.",
          answer: "Tax cost",
          why: "The tax law treats the interest as a gain, even though her purchasing power did not grow." },
        { text: "An online store pays staff to update thousands of listed prices every quarter.",
          answer: "Menu cost",
          why: "Updating listed prices is a cost of changing prices." }
      ],
      explanation: "Shoe-leather costs come from holding less money, menu costs from changing prices, and tax costs from tax laws that ignore inflation. None needs anyone to be surprised.",
      review: { ps: ["Problem Set 5, Question 36", "Problem Set 5, Question 37", "Problem Set 5, Question 38"], labs: ["costs"], decks: [] }
    },
    {
      id: "U5-Q044",
      type: "name_type",
      section: "U5-S4.1",
      goals: ["U5-G17"],
      prompt: "Inflation has been a steady 8% a year for a decade, and everyone expects it to continue. Which cost of inflation would this economy still face?",
      choices: [
        { text: "Firms keep paying to change their prices", correct: true,
          feedback: "Right. Menu costs, like shoe-leather and tax costs, arise even when inflation is fully expected." },
        { text: "Lenders keep losing purchasing power to borrowers",
          feedback: "That transfer comes from inflation turning out different from what people expected. Here nobody is surprised." },
        { text: "Retirees on fixed pensions are caught off guard by rising prices",
          feedback: "Being caught off guard requires a surprise. This inflation is steady and expected." },
        { text: "None: inflation that everyone expects has no costs",
          feedback: "Some costs remain even when everyone sees the inflation coming. Think about what firms must keep doing as prices rise." }
      ],
      explanation: "The notes split the costs of inflation in two. Expected inflation still brings shoe-leather, menu and tax costs; the redistribution between borrowers and lenders comes from the unexpected part.",
      review: { ps: ["Problem Set 5, Question 37", "Problem Set 5, Question 42"], labs: ["costs"], decks: [] }
    },
    {
      id: "U5-Q045",
      type: "spot_flaw",
      section: "U5-S4.1",
      goals: ["U5-G17"],
      prompt: "Two of these statements about expected inflation are correct. Which one is not?",
      statements: [
        { text: "Shoe-leather costs arise because money loses value while you hold it." },
        { text: "If everyone expects the inflation, it costs nothing, because people can plan around it.", flawed: true },
        { text: "Tax laws that ignore inflation can tax gains that only keep up with prices." }
      ],
      explanation: "Planning around inflation is itself costly. People hold less cash (shoe-leather costs), firms keep changing prices (menu costs), and tax laws still tax gains that only reflect rising prices.",
      review: { ps: ["Problem Set 5, Question 36", "Problem Set 5, Question 38"], labs: ["costs"], decks: [] }
    },
    {
      id: "U5-Q046",
      type: "predict_direction",
      section: "U5-S4.1",
      goals: ["U5-G17"],
      prompt: "Inflation rises from 2% to 10% a year, and everyone expects it to stay at 10%. Mark what happens to each.",
      rows: [
        { label: "How much cash people choose to hold", answer: "down",
          why: "Money now loses value faster, so people hold less of it." },
        { label: "How often firms change their prices", answer: "up",
          why: "Prices have to be updated more often to keep up." },
        { label: "Shoe-leather costs", answer: "up",
          why: "Holding less cash means more trips and more time managing money." }
      ],
      explanation: "Even fully expected inflation changes behavior: people economize on money and firms change prices more often, and both cost real time and resources.",
      review: { ps: ["Problem Set 5, Question 36", "Problem Set 5, Question 37"], labs: ["costs"], decks: [] }
    },

    /* ── Section 4.2: The Costs of Unexpected Inflation ───────── */

    {
      id: "U5-Q047",
      type: "classify",
      section: "U5-S4.2",
      goals: ["U5-G18"],
      prompt: "Inflation turns out much higher than everyone expected. Does each one gain or lose?",
      categories: ["Gains", "Loses"],
      items: [
        { text: "A credit union that made fixed-rate car loans",
          answer: "Loses",
          why: "A lender: it is repaid in dollars worth less than it expected." },
        { text: "A couple repaying a fixed-rate home loan",
          answer: "Gains",
          why: "Borrowers repay in dollars that are worth less than they expected." },
        { text: "A retired teacher with a pension fixed at $3,100 a month",
          answer: "Loses",
          why: "The payment is fixed, but the cost of living rises faster than expected." },
        { text: "A saver holding a bond that pays a fixed interest rate",
          answer: "Loses",
          why: "A bondholder is a lender, repaid in less valuable dollars." },
        { text: "A city that borrowed for a new bridge at a fixed rate",
          answer: "Gains",
          why: "A borrower, repaying in dollars worth less than expected." }
      ],
      explanation: "Unexpectedly high inflation helps borrowers and hurts lenders, because loans are repaid in dollars that buy less than either side expected. Anyone with a fixed income, like a pension, loses too.",
      review: { ps: ["Problem Set 5, Question 39", "Problem Set 5, Question 40"], labs: ["interest", "costs"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q048",
      type: "name_type",
      section: "U5-S4.2",
      goals: ["U5-G18"],
      prompt: "A lender and a borrower agree on a loan at 5%, both expecting 3% inflation. Inflation turns out to be 1%. Who comes out ahead?",
      choices: [
        { text: "The lender", correct: true,
          feedback: "Right. Inflation was lower than expected, so each dollar repaid buys more than either side expected. The real rate is 4%, not 2%." },
        { text: "The borrower",
          feedback: "Borrowers gain when inflation is higher than expected. Here it was lower. Are the dollars repaid worth more or less than expected?" },
        { text: "Neither: the loan was repaid in full",
          feedback: "The dollars were repaid, but they buy more than both sides planned on. Who benefits from that?" },
        { text: "Both, because inflation fell",
          feedback: "A surprise moves purchasing power from one side to the other. It can't help both." }
      ],
      explanation: "Unexpectedly low inflation is the reverse of unexpectedly high inflation: it helps lenders and hurts borrowers.",
      review: { ps: ["Problem Set 5, Question 41"], labs: ["interest", "costs"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q049",
      type: "calculation",
      section: "U5-S4.2",
      goals: ["U5-G15", "U5-G18"],
      prompt: "A loan is made at a nominal interest rate of 7%. Both sides expect 3% inflation. Inflation turns out to be 9%. What real interest rate did the lender actually earn, in percent? (If it is negative, type a minus sign.)",
      answer: -2,
      tolerance: 0,
      suffix: "%",
      commonWrong: [
        { value: 4, feedback: "That is the real rate both sides expected (7% − 3%). Use the inflation that actually happened." },
        { value: 2, feedback: "Check the order: r = i − π = 7% − 9%." },
        { value: 16, feedback: "The real rate subtracts inflation from the nominal rate; it doesn't add them." }
      ],
      solution: [
        "r = i − π, using the inflation that actually happened.",
        "r = 7% − 9% = −2%.",
        "The lender expected +4% and got −2%: the surprise moved 6 percentage points of real return to the borrower."
      ],
      explanation: "Unexpectedly high inflation lowers the real rate the lender earns, below what both sides expected, and the borrower gains what the lender loses.",
      review: { ps: ["Problem Set 5, Question 32", "Problem Set 5, Question 39"], labs: ["interest"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q050",
      type: "spot_flaw",
      section: "U5-S4.2",
      goals: ["U5-G18"],
      prompt: "Two of these statements about unexpectedly high inflation are correct. Which one is not?",
      statements: [
        { text: "It helps borrowers, because they repay in less valuable dollars." },
        { text: "It hurts everyone with a loan, borrowers and lenders alike, because prices are higher.", flawed: true },
        { text: "It harms people on fixed pensions, because their payments buy less." }
      ],
      explanation: "A loan has two sides, and a surprise moves purchasing power from one to the other. The borrower repays dollars that are worth less, which is a gain for the borrower and a loss for the lender.",
      review: { ps: ["Problem Set 5, Question 39", "Problem Set 5, Question 40"], labs: ["interest", "costs"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q051",
      type: "commit_compare",
      section: "U5-S4.2",
      goals: ["U5-G18", "U5-G15"],
      prompt: "A grandparent lends a grandchild $10,000 at a fixed 4% a year. Then inflation turns out much higher than either of them expected. Explain who comes out ahead, and why.",
      modelAnswer: "The grandchild, the borrower, comes out ahead. The repayment is fixed in dollars, but with inflation higher than expected, those dollars buy less than both of them planned. The real interest rate, r = i − π, ends up lower than they expected, and could even be negative. So the grandparent, the lender, gets back less purchasing power than expected, and the grandchild repays less in real terms.",
      lookFor: [
        "Names the borrower (grandchild) as the winner and the lender (grandparent) as the loser.",
        "Says the repayment is fixed in dollars, and those dollars are worth less.",
        "Uses r = i − π: the real rate is lower than expected.",
        "Says it is the surprise (inflation higher than expected) that shifts purchasing power."
      ],
      explanation: "Unexpectedly high inflation helps borrowers and hurts lenders, because the borrower pays back in less valuable dollars.",
      review: { ps: ["Problem Set 5, Question 39", "Problem Set 5, Question 42"], labs: ["interest", "costs"], decks: ["disc-infl"] }
    },

    /* ── Section 4.3: The Costs of Deflation ──────────────────── */

    {
      id: "U5-Q052",
      type: "predict_direction",
      section: "U5-S4.3",
      goals: ["U5-G19"],
      prompt: "Prices start falling 3% a year, and people expect them to keep falling. Mark what happens to each.",
      rows: [
        { label: "The real burden of a debt fixed in dollars", answer: "up",
          why: "Each dollar repaid buys more than when it was borrowed." },
        { label: "Households' willingness to buy a car now rather than later", answer: "down",
          why: "If the car will be cheaper next year, waiting pays." },
        { label: "Profits of a firm that bought its materials last year", answer: "down",
          why: "It sells for less, but its costs were paid at the old, higher prices." }
      ],
      explanation: "Deflation is not simply good news. It raises the real burden of debts, gives buyers a reason to wait, and squeezes firms whose costs were set before prices fell.",
      review: { ps: ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs: ["costs"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q053",
      type: "classify",
      section: "U5-S4.3",
      goals: ["U5-G19"],
      prompt: "Prices are falling. Which cost of deflation does each story show?",
      categories: ["Spending gets postponed", "Debt burden grows", "Wages are hard to cut", "Profits shrink"],
      items: [
        { text: "A bakery bought its flour last month. This month bread sells for less, but the flour already cost what it cost.",
          answer: "Profits shrink",
          why: "Revenue falls with prices, while costs were incurred ahead of time." },
        { text: "A family delays buying a new washing machine, expecting it to be cheaper next spring.",
          answer: "Spending gets postponed",
          why: "When prices are expected to fall, waiting is rewarded." },
        { text: "A city owes $50 million on bonds. As prices fall, repaying it costs taxpayers more goods and services than before.",
          answer: "Debt burden grows",
          why: "The debt is fixed in dollars, and each dollar is worth more." },
        { text: "A factory's revenue falls with prices, but its workers refuse any pay cut.",
          answer: "Wages are hard to cut",
          why: "Pay does not easily follow prices down." }
      ],
      explanation: "The notes list five costs of deflation. Four of them are about plans and contracts written in dollars while each dollar's value is rising; the fifth, that monetary policy becomes less effective, comes later in the course.",
      review: { ps: ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs: ["costs"], decks: [] }
    },
    {
      id: "U5-Q054",
      type: "spot_flaw",
      section: "U5-S4.3",
      goals: ["U5-G19"],
      prompt: "Two of these statements about deflation reason correctly. Which one does not?",
      statements: [
        { text: "Deflation can hurt borrowers, because each dollar they repay buys more than the dollars they borrowed." },
        { text: "Deflation is good for the economy, because it makes everything cheaper for everyone.", flawed: true },
        { text: "When people expect prices to keep falling, they may put off purchases." }
      ],
      explanation: "Lower prices sound good to a buyer, but they also mean heavier real debts, postponed spending, shrinking profits and wages that are hard to cut. Cheaper goods are not the whole story.",
      review: { ps: ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs: ["costs"], decks: ["disc-infl"] }
    },
    {
      id: "U5-Q055",
      type: "name_type",
      section: "U5-S4.3",
      goals: ["U5-G19", "U5-G14"],
      prompt: "Using the quantity equation, which situation leads to deflation, and what is one cost it brings?",
      choices: [
        { text: "Output grows faster than the money supply; the real burden of debts grows", correct: true,
          feedback: "Right. π = %ΔM − %ΔY is negative, and debts fixed in dollars get heavier in real terms." },
        { text: "The money supply grows faster than output; spending is postponed",
          feedback: "Money growing faster than output gives inflation, not deflation." },
        { text: "Money and output grow at the same rate; profits shrink",
          feedback: "Equal growth gives stable prices: no deflation." },
        { text: "Output grows faster than the money supply; debts shrink in real terms",
          feedback: "The first half is right. But when prices fall, each dollar of debt is worth more, so debts get heavier, not lighter." }
      ],
      explanation: "Deflation happens in the long run when output grows faster than the money supply. Its costs come from dollars gaining value: debts get heavier, buyers wait, and profits get squeezed.",
      review: { ps: ["Problem Set 5, Question 30", "Problem Set 5, Question 44"], labs: ["money-prices", "costs"], decks: [] }
    }
  ]
});
