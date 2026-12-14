/* ECON 002 Review — Unit 3: Measuring GDP.
   Format: CLAUDE.md, "ECON 002 Review App". Notation follows the notes:
   Y = C + I + G + NX, NX = EX − IM. Problem Set 3 references use the
   revised 37-question problem set (December 2026). Deck question numbers
   are not cited; the deck is linked by key only.
   Every scenario uses a context and numbers that do not appear in the
   notes, Problem Set 3, the Unit 3 labs, the deck or the test bank. */
REVIEW.registerUnit({
  unit: 3,
  title: "Measuring GDP",
  goals: [
    { id: "U3-G1",  text: "Explain what is and is not counted in GDP: final vs. intermediate goods, new production in the given period, and why used goods and paper assets (stocks, bonds) are not counted while fees and commissions on them are." },
    { id: "U3-G2",  text: "Explain the difference between GDP and GNP, say whether an activity counts in GDP, GNP or both, and use factor payments to and from abroad to get from GDP to GNP." },
    { id: "U3-G3",  text: "Explain why prices are needed to add up output, and why inflation means we need real GDP." },
    { id: "U3-G4",  text: "Explain the difference between nominal and real GDP, calculate both and their growth rates, and explain why economic growth is measured with real GDP." },
    { id: "U3-G5",  text: "Explain why total value added equals the value of the final sale, and calculate GDP using value added." },
    { id: "U3-G6",  text: "Explain why GDP equals final sales plus the change in inventories, why changes in inventories must be tracked, and calculate GDP this way." },
    { id: "U3-G7",  text: "Identify the four expenditure components (C, I, G, NX) and what is included in each." },
    { id: "U3-G8",  text: "Explain the difference between investment as economists use the word (spending on new capital) and buying a stock or bond, which is saving." },
    { id: "U3-G9",  text: "Explain why C + I + G + NX can be used to estimate GDP, including why imports are subtracted, and calculate GDP with it." },
    { id: "U3-G10", text: "Explain why income can be used to estimate GDP, and why GDP measures production, expenditure and income at the same time." },
    { id: "U3-G11", text: "Describe what GDP does not capture as a measure of well-being." }
  ],
  sections: [
    { id: "U3-S1",   label: "1 Total Output: GDP and GNP" },
    { id: "U3-S2",   label: "2 Measuring Output: How do we determine how much was produced?" },
    { id: "U3-S3.1", label: "3.1 Final Sales and Value Added" },
    { id: "U3-S3.2", label: "3.2 The Expenditure Approach" },
    { id: "U3-S3.3", label: "3.3 The Income Approach" },
    { id: "U3-S4",   label: "4 Limitations of GDP as a Concept" }
  ],
  resources: {
    labs: {
      "whats-in-gdp":    { title: "What Counts in GDP?", url: "/classes/econ002/measuringgdp/whats-in-gdp/" },
      "gdp-gnp":         { title: "GDP vs. GNP", url: "/classes/econ002/measuringgdp/gdp-gnp-module/" },
      "real-nominal":    { title: "Did the Economy Actually Grow? Nominal vs. Real GDP", url: "/classes/econ002/measuringgdp/real-vs-nominal-gdp/" },
      "follow-chain":    { title: "Follow the Chain: Value Added, Inventories and Income", url: "/classes/econ002/measuringgdp/gdp-production-expenditure-income/" },
      "which-component": { title: "Which Component? C, I, G or NX", url: "/classes/econ002/measuringgdp/which-component/" }
    },
    decks: {
      "disc-gdp": { title: "Discussion 4: What GDP Actually Counts", url: "/classes/econ002/discussion/measuring-gdp/" }
    }
  },
  questions: [

    /* ── Section 1: Total Output: GDP and GNP ──────────────────── */

    {
      id: "U3-Q001",
      type: "classify",
      section: "U3-S1",
      goals: ["U3-G1"],
      prompt: "Is each of these counted in this year's U.S. GDP?",
      categories: ["Counted", "Not counted"],
      items: [
        { text: "A dentist in Oregon cleans a patient's teeth.",
          answer: "Counted",
          why: "A service produced this year and bought by its final user." },
        { text: "A student sells last semester's calculator to a classmate.",
          answer: "Not counted",
          why: "The calculator was counted in the year it was made. Counting it again would be double counting." },
        { text: "A retiree buys a newly issued corporate bond.",
          answer: "Not counted",
          why: "A bond is a paper asset, even a new one: money changes hands, but no good or service is produced." },
        { text: "An online marketplace charges a $5 fee for handling the calculator sale.",
          answer: "Counted",
          why: "The calculator is not counted, but the marketplace's fee pays for a new service produced this year." },
        { text: "A paint company sells paint to a car factory, which uses it on new cars.",
          answer: "Not counted",
          why: "The paint is an intermediate good. Its value is already in the price of the new cars." }
      ],
      explanation: "Ask two things every time: was something new produced this year, and is this its final use? Fees and commissions count even when the good or asset being sold does not.",
      review: { ps: ["Problem Set 3, Question 1", "Problem Set 3, Question 2", "Problem Set 3, Question 3"], labs: ["whats-in-gdp"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q002",
      type: "name_type",
      section: "U3-S1",
      goals: ["U3-G1"],
      prompt: "A furniture maker buys $40 of fabric from a mill and sells a finished chair for $150 to a customer. A statistician adds $40 + $150 = $190 to GDP. What is wrong?",
      choices: [
        { text: "The $40 of fabric is counted twice, since its value is already in the $150 price of the chair", correct: true,
          feedback: "Right. The fabric is an intermediate good; the $150 chair already includes it." },
        { text: "Nothing is wrong: both sales happened this year",
          feedback: "Both sales happened, but is the fabric's value counted again inside the chair's price?" },
        { text: "The chair should not count, since it was made from inputs bought from another firm",
          feedback: "The chair is the final good, bought by its final user. It is the fabric that should not be counted on its own." },
        { text: "Only the $40 should count, since the fabric was the original production",
          feedback: "The furniture maker produced something too: it turned $40 of fabric into a $150 chair." }
      ],
      explanation: "An intermediate good's value is already inside the price of the final good it goes into. Counting it on its own as well would count the same production twice.",
      review: { ps: ["Problem Set 3, Question 2", "Problem Set 3, Question 18"], labs: ["whats-in-gdp"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q003",
      type: "name_type",
      section: "U3-S1",
      goals: ["U3-G1"],
      prompt: "An auction house sells a guitar made in 1965 for $20,000 and charges the seller a $2,000 commission. What does this sale add to this year's GDP?",
      choices: [
        { text: "Only the $2,000 commission", correct: true,
          feedback: "Right. The guitar is not new production this year, but the auction house's service is." },
        { text: "The $20,000 price plus the $2,000 commission",
          feedback: "The guitar was produced in 1965 and counted then. Only part of this sale is new production. Which part?" },
        { text: "Nothing, since the guitar is a used good",
          feedback: "The guitar itself is not counted, but the auction house did produce something new this year." },
        { text: "The $20,000 price, but not the commission",
          feedback: "That is backwards: the guitar was counted in 1965, and the auction house's work happened this year." }
      ],
      explanation: "Used goods were counted when they were made, so reselling them adds nothing. But fees and commissions for arranging the sale pay for a new service, so they count.",
      review: { ps: ["Problem Set 3, Question 3"], labs: ["whats-in-gdp"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q004",
      type: "spot_flaw",
      section: "U3-S1",
      goals: ["U3-G1"],
      prompt: "An orchard sells one crate of oranges to a juice company and an identical crate to a family. Two of these statements are correct. Which one is not?",
      statements: [
        { text: "The juice company's crate is an intermediate good: its value reappears in the price of the juice." },
        { text: "Oranges are an ingredient, so neither crate is counted on its own in GDP.", flawed: true },
        { text: "The family's crate is a final good, so it is counted in GDP." }
      ],
      explanation: "Whether a good is intermediate depends on how it is used, not on what it is. The same oranges are intermediate when a firm uses them to make juice to sell, and final when a family buys them to eat.",
      review: { ps: ["Problem Set 3, Question 2"], labs: ["whats-in-gdp"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q005",
      type: "classify",
      section: "U3-S1",
      goals: ["U3-G2"],
      prompt: "Each item is about the U.S. Where does it count?",
      categories: ["GDP only", "GNP only", "Both GDP and GNP"],
      items: [
        { text: "A U.S. bakery chain bakes and sells bread in its Texas stores.",
          answer: "Both GDP and GNP",
          why: "Production inside the U.S. by a U.S. company: both." },
        { text: "A Korean company earns profits from its electronics plant in Georgia.",
          answer: "GDP only",
          why: "The production is in the U.S. (GDP), but the profit goes to a foreign company, so it is not in U.S. GNP." },
        { text: "An American dentist earns a salary at a clinic in Australia.",
          answer: "GNP only",
          why: "The work happens outside the U.S. (not GDP), but by a U.S. citizen (GNP)." },
        { text: "A French citizen earns a salary as a professor at a university in Chicago.",
          answer: "GDP only",
          why: "Inside the U.S. (GDP), but by a non-citizen, so not in U.S. GNP." },
        { text: "An American earns rent from an apartment she owns in Mexico City.",
          answer: "GNP only",
          why: "Rent is a factor payment. Earned abroad by a U.S. citizen, it is in GNP but not in U.S. GDP." }
      ],
      explanation: "GDP asks where the production happened: inside the U.S. GNP asks who did it: U.S. citizens, wherever they are.",
      review: { ps: ["Problem Set 3, Question 4"], labs: ["gdp-gnp"], decks: [] }
    },
    {
      id: "U3-Q006",
      type: "calculation",
      section: "U3-S1",
      goals: ["U3-G2"],
      prompt: "A country's GDP is $500 billion. Its citizens earn $40 billion in wages and profits abroad, and non-citizens earn $65 billion in wages and profits inside the country. What is its GNP, in billions of dollars?",
      answer: 475,
      tolerance: 0,
      prefix: "$",
      suffix: " billion",
      commonWrong: [
        { value: 605, feedback: "You added the $65 billion earned by non-citizens. That is a factor payment to abroad, so it is subtracted." },
        { value: 395, feedback: "The $40 billion is earned by the country's own citizens abroad, a factor payment from abroad. It is added, not subtracted." },
        { value: 525, feedback: "Check which payment is which: citizens' earnings abroad are added; non-citizens' earnings inside the country are subtracted." }
      ],
      solution: [
        "GNP = GDP + factor payments from abroad − factor payments to abroad.",
        "GNP = 500 + 40 − 65 = 475."
      ],
      explanation: "GNP starts from GDP, adds what the country's citizens earn abroad and subtracts what non-citizens earn inside the country. Here non-citizens earn more, so GNP is below GDP.",
      review: { ps: ["Problem Set 3, Question 5"], labs: ["gdp-gnp"], decks: [] }
    },
    {
      id: "U3-Q007",
      type: "name_type",
      section: "U3-S1",
      goals: ["U3-G2"],
      prompt: "A country's GNP is larger than its GDP. Which of these could explain it?",
      choices: [
        { text: "Many of its citizens own businesses abroad and earn profits there", correct: true,
          feedback: "Right. Those profits are factor payments from abroad: in GNP, but not in the country's GDP." },
        { text: "It exports more than it imports",
          feedback: "Exports and imports are goods crossing borders. Getting from GDP to GNP uses factor payments: wages, profits, rent, interest and dividends." },
        { text: "Many foreign companies run factories inside the country",
          feedback: "Their profits are factor payments to abroad. That would push GNP below GDP, not above it." },
        { text: "Its prices rose faster than its output",
          feedback: "That is the difference between nominal and real GDP, not between GDP and GNP." }
      ],
      explanation: "GNP = GDP + factor payments from abroad − factor payments to abroad. GNP is above GDP when the country's citizens earn more abroad than non-citizens earn inside it.",
      review: { ps: ["Problem Set 3, Question 6"], labs: ["gdp-gnp"], decks: [] }
    },
    {
      id: "U3-Q008",
      type: "commit_compare",
      section: "U3-S1",
      goals: ["U3-G2"],
      prompt: "A Swedish furniture company owns a store in Ohio. Its American employees there earn $3 million in wages, and the company earns $2 million in profit. Explain where each amount counts: U.S. GDP, U.S. GNP or both.",
      modelAnswer: "Both amounts come from production that happens inside the U.S., so both are in U.S. GDP. The wages are earned by U.S. citizens, so they are also in U.S. GNP: they count in both. The profit goes to a Swedish company, so it is not in U.S. GNP. It is a factor payment to abroad, subtracted to get from GDP to GNP.",
      lookFor: [
        "Both amounts are in U.S. GDP, because the production happens in the U.S.",
        "The American employees' wages are also in U.S. GNP, so they count in both.",
        "The company's profit is in GDP only: a factor payment to abroad, subtracted to get GNP."
      ],
      explanation: "A foreign-owned business is not all \"foreign.\" GDP counts everything produced there; GNP sorts the income by who earns it.",
      review: { ps: ["Problem Set 3, Question 4"], labs: ["gdp-gnp"], decks: [] }
    },

    /* ── Section 2: Measuring Output ───────────────────────────── */

    {
      id: "U3-Q009",
      type: "name_type",
      section: "U3-S2",
      goals: ["U3-G3"],
      prompt: "Last year a town made 1,000 tacos and 2 tractors. This year it made 900 tacos and 4 tractors. A reporter writes that production fell, since 1,002 items fell to 904. What is wrong with this reasoning?",
      choices: [
        { text: "A tractor is worth far more than a taco, so units can't simply be added; production must be valued using prices", correct: true,
          feedback: "Right. Two extra tractors are likely worth far more than 100 tacos. Prices turn every good into dollars of value, which can be added." },
        { text: "Tractors are investment goods, so they should be left out",
          feedback: "Investment goods are part of production and of GDP. The problem is adding a taco to a tractor as if they were worth the same." },
        { text: "The count should use this year's quantities in both years",
          feedback: "Then both years would be the same, and nothing would be measured. The problem is how unlike goods are added up." },
        { text: "Nothing is wrong: fewer items were made, so production fell",
          feedback: "Is one tractor the same amount of production as one taco?" }
      ],
      explanation: "With more than one good, counting units says nothing about how much was produced. Multiplying each quantity by its price turns every good into a value, and values can be added.",
      review: { ps: ["Problem Set 3, Question 7"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q010",
      type: "calculation",
      section: "U3-S2",
      goals: ["U3-G3", "U3-G4"],
      prompt: "In 2024 an economy produces 200 notebooks at $3 each and 10 bikes at $300 each. In 2025 it produces exactly the same goods, but notebooks cost $4 and bikes cost $360. What is nominal GDP in 2025, in dollars?",
      answer: 4400,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 3600, feedback: "$3,600 is the value at 2024 prices. Nominal GDP values 2025's output at 2025's own prices." },
        { value: 210, feedback: "Multiply each quantity by its price before adding." },
        { value: 364, feedback: "Multiply each price by its quantity: 200 notebooks and 10 bikes, not one of each." }
      ],
      solution: [
        "Nominal GDP 2025 = 200 × $4 + 10 × $360.",
        "= $800 + $3,600 = $4,400."
      ],
      explanation: "Production did not change at all, yet nominal GDP rose from $3,600 to $4,400. That rise is only prices, which is the problem inflation creates for measuring production.",
      review: { ps: ["Problem Set 3, Question 9"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q011",
      type: "calculation",
      section: "U3-S2",
      goals: ["U3-G4"],
      prompt: "2024 is the base year: notebooks cost $3 and bikes $300. In 2025 an economy produces 300 notebooks and 12 bikes, and the prices are $4 and $360. What is real GDP in 2025, in dollars?",
      answer: 4500,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 5520, feedback: "That is nominal GDP: 2025 quantities at 2025 prices. Real GDP uses 2025 quantities at base-year prices." },
        { value: 4400, feedback: "That values 2024's quantities at 2025's prices. Real GDP for 2025 uses 2025's quantities at 2024 prices." },
        { value: 3600, feedback: "That is GDP in 2024. Real GDP for 2025 uses 2025's quantities, valued at 2024 prices." }
      ],
      solution: [
        "Real GDP 2025 = 2025 quantities × 2024 prices.",
        "= 300 × $3 + 12 × $300 = $900 + $3,600 = $4,500."
      ],
      explanation: "Real GDP keeps the price tags fixed at the base year, so the only thing that can change it is the quantities produced.",
      review: { ps: ["Problem Set 3, Question 10"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q012",
      type: "calculation",
      section: "U3-S2",
      goals: ["U3-G4"],
      prompt: "Real GDP rises from $3,600 in 2024 to $4,500 in 2025, while nominal GDP rises from $3,600 to $5,520. What is the growth rate of real GDP, in percent?",
      answer: 25,
      tolerance: 0.1,
      suffix: "%",
      commonWrong: [
        { value: 20, feedback: "You divided by the 2025 value. The growth rate divides the change by the starting (2024) value." },
        { value: 53.3, feedback: "53.3% is the growth rate of nominal GDP. This asks about real GDP." },
        { value: 900, feedback: "$900 is the change in real GDP. Divide it by the 2024 value to get a growth rate." }
      ],
      solution: [
        "Growth rate = (new − old) ÷ old.",
        "(4,500 − 3,600) ÷ 3,600 = 900 ÷ 3,600 = 0.25 = 25%."
      ],
      explanation: "Nominal GDP grew 53.3% but real GDP grew 25%. The rest of nominal growth came from higher prices, not more production.",
      review: { ps: ["Problem Set 3, Question 12", "Problem Set 3, Question 13"], labs: ["real-nominal"], decks: [] }
    },
    {
      id: "U3-Q013",
      type: "connect_units",
      section: "U3-S2",
      goals: ["U3-G4"],
      units: [1, 3],
      prompt: "In Unit 1, a recession is a period when the economy's output falls. Last year a country's nominal GDP fell 1% while its real GDP rose 2%. Was its output falling?",
      choices: [
        { text: "No: real GDP rose, so production rose; prices must have fallen", correct: true,
          feedback: "Right. Output is measured with real GDP, and real GDP changes only when production changes." },
        { text: "Yes: nominal GDP fell, so the economy produced less",
          feedback: "Nominal GDP mixes production and prices. Which measure changes only when production changes?" },
        { text: "Yes: when prices fall, output always falls too",
          feedback: "Real GDP rose here, so output rose even though prices fell." },
        { text: "We cannot tell without knowing GNP",
          feedback: "GNP is about who produces, not about prices. Real GDP already tells you whether production rose." }
      ],
      explanation: "Unit 1 measures output with real GDP. Nominal GDP can fall because prices fell, even while the economy produces more.",
      review: { ps: ["Problem Set 3, Question 15"], labs: ["real-nominal"], decks: ["disc-gdp"] },
      extraNotes: ["Unit 1 notes, Section 4: The Business Cycle"]
    },
    {
      id: "U3-Q014",
      type: "spot_flaw",
      section: "U3-S2",
      goals: ["U3-G3", "U3-G4"],
      prompt: "Last year, nominal GDP rose 7% and real GDP rose 3%. Two of these statements are correct. Which one is not?",
      statements: [
        { text: "Nominal GDP rose 7%, so the economy produced 7% more goods and services.", flawed: true },
        { text: "Real GDP holds prices at base-year levels, so the 3% rise came from more production." },
        { text: "Nominal GDP grew faster than real GDP because prices rose." }
      ],
      explanation: "The 7% is correct as a measure of dollars; the mistake is the word \"so.\" Nominal GDP rises with both production and prices, so a 7% rise does not say how much more was produced. Real GDP does: 3%.",
      review: { ps: ["Problem Set 3, Question 14"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q015",
      type: "predict_direction",
      section: "U3-S2",
      goals: ["U3-G3", "U3-G4"],
      prompt: "Every price in the economy rises 10%, but firms produce exactly the same goods and services as last year. Last year is the base year. Mark what happens to each.",
      rows: [
        { label: "Nominal GDP", answer: "up",
          why: "The same quantities are valued at prices 10% higher." },
        { label: "Real GDP", answer: "same",
          why: "Real GDP values the quantities at base-year prices, and the quantities did not change." },
        { label: "Production of goods and services", answer: "same",
          why: "Firms made exactly what they made before." }
      ],
      explanation: "When only prices change, nominal GDP moves and real GDP does not. That is why real GDP is used to measure production.",
      review: { ps: ["Problem Set 3, Question 8", "Problem Set 3, Question 14"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q016",
      type: "commit_compare",
      section: "U3-S2",
      goals: ["U3-G4"],
      prompt: "A politician says, \"Our economy grew 9% last year!\" Nominal GDP rose 9%, while real GDP rose 2%. Write a short response: how much did the economy grow, and why is that the right number?",
      modelAnswer: "The economy grew about 2%. Nominal GDP values each year's output at that year's prices, so its 9% rise includes higher prices, not just more production. Real GDP values both years' output at the same base-year prices, so it changes only when production changes. Economic growth means growth in production, so it is measured with real GDP: 2%.",
      lookFor: [
        "The economy grew 2%, the growth rate of real GDP.",
        "Nominal GDP's 9% includes the effect of higher prices.",
        "Real GDP holds prices fixed, so it changes only when production changes."
      ],
      explanation: "Using fixed prices lets real GDP isolate changes in production, which is what growth means.",
      review: { ps: ["Problem Set 3, Question 14", "Problem Set 3, Question 15"], labs: ["real-nominal"], decks: ["disc-gdp"] }
    },

    /* ── Section 3.1: Final Sales and Value Added ──────────────── */

    {
      id: "U3-Q017",
      type: "calculation",
      section: "U3-S3.1",
      goals: ["U3-G5"],
      prompt: "A wooden chair passes through four stages. A logging company sells wood to a mill for $10. The mill sells lumber to a chair maker for $25. The chair maker sells the chair to a store for $60, and the store sells it to a customer for $90. What is the chair maker's value added, in dollars?",
      answer: 35,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 60, feedback: "$60 is what the chair maker sells the chair for. Part of that was paid to the mill. What did the chair maker add?" },
        { value: 25, feedback: "$25 is what the chair maker paid the mill. Value added is what it adds on top of that." },
        { value: 85, feedback: "Value added subtracts what the stage paid for its inputs. It does not add it." }
      ],
      solution: [
        "Value added = value as goods leave the stage − cost as they entered it.",
        "$60 − $25 = $35."
      ],
      explanation: "Each stage contributes only what it adds on top of what it bought from the stage before.",
      review: { ps: ["Problem Set 3, Question 16"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q018",
      type: "name_type",
      section: "U3-S3.1",
      goals: ["U3-G5"],
      prompt: "A product passes through four stages, which sell it for $10, $25, $60 and finally $90 to the customer who uses it. The first stage buys no inputs. How much does the product add to GDP?",
      choices: [
        { text: "$90: the final sale, which equals the total value added", correct: true,
          feedback: "Right. $10 + $15 + $35 + $30 = $90, the price the final customer pays." },
        { text: "$185: the sum of every sale in the chain",
          feedback: "That counts the first stage's $10 four times: once on its own and again inside every later price. Count only what each stage adds." },
        { text: "$30: the last stage's value added",
          feedback: "That is only the last stage. The earlier stages added value too." },
        { text: "$80: everything added after the first stage",
          feedback: "The first stage adds value too. It buys no inputs, so all $10 of its sales is value added." }
      ],
      explanation: "GDP can be measured by adding the value added at every stage or by taking the final sale. Both give the same total, because the final price already contains every earlier stage.",
      review: { ps: ["Problem Set 3, Question 17"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q019",
      type: "spot_flaw",
      section: "U3-S3.1",
      goals: ["U3-G5"],
      prompt: "A mill that buys no inputs sells $2 of flour to a bakery. The bakery sells a loaf of bread to a customer for $5. Two of these statements are correct. Which one is not?",
      statements: [
        { text: "The bakery's value added is $3." },
        { text: "The bakery adds $5 to GDP, since that is what it sells the bread for.", flawed: true },
        { text: "Together, the mill and the bakery add $5 to GDP." }
      ],
      explanation: "The bakery's $5 includes the $2 it paid the mill, which is the mill's production. The bakery adds only $3; with the mill's $2, the total is $5, the price of the bread.",
      review: { ps: ["Problem Set 3, Question 16", "Problem Set 3, Question 17"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q020",
      type: "calculation",
      section: "U3-S3.1",
      goals: ["U3-G6"],
      prompt: "A toy company starts the year with 400 toys in inventory, made last year. During the year it makes 5,000 toys and sells 5,150. What is the change in its inventories this year, in toys? Use a minus sign for a fall.",
      answer: -150,
      tolerance: 0,
      suffix: " toys",
      commonWrong: [
        { value: 150, feedback: "Check the sign: the change is end minus start, and inventories fell." },
        { value: 250, feedback: "250 toys is the inventory at the end of the year. The change is end minus start." },
        { value: -400, feedback: "Not every toy in inventory was sold. Find the end-of-year inventory first: start + made − sold." }
      ],
      solution: [
        "End of year: 400 + 5,000 − 5,150 = 250 toys.",
        "Change in inventories: 250 − 400 = −150 toys.",
        "GDP = final sales + change in inventories = 5,150 + (−150) = 5,000 toys: exactly what was made this year."
      ],
      explanation: "When a firm sells more than it makes, inventories fall. The negative change takes last year's toys back out of this year's GDP.",
      review: { ps: ["Problem Set 3, Question 19"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q021",
      type: "name_type",
      section: "U3-S3.1",
      goals: ["U3-G6"],
      prompt: "Last year a winery made and sold 10,000 bottles. This year it again sold 10,000 bottles, but it made 12,000 and stored the rest in its cellar. Compared with last year, the winery's contribution to GDP is",
      choices: [
        { text: "Higher by 2,000 bottles: it produced more, even though it sold no more", correct: true,
          feedback: "Right. Final sales are the same, but inventories rose by 2,000, and GDP = final sales + change in inventories." },
        { text: "The same, since its final sales did not change",
          feedback: "GDP measures production, not sales. Did the winery produce the same amount as last year?" },
        { text: "Lower, since unsold wine is not counted",
          feedback: "Unsold wine made this year is counted, as a rise in inventories. Was any of it produced this year?" },
        { text: "Higher by 12,000 bottles, since stored wine is counted twice",
          feedback: "Nothing is counted twice. The 2,000 stored bottles are counted once, this year, as a rise in inventories." }
      ],
      explanation: "GDP counts what was produced this year. Goods made but not sold are added through the change in inventories, so production can rise while sales stay flat.",
      review: { ps: ["Problem Set 3, Question 19", "Problem Set 3, Question 20"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q022",
      type: "classify",
      section: "U3-S3.1",
      goals: ["U3-G6"],
      prompt: "In each case, would measuring GDP by final sales alone overestimate this year's production, underestimate it, or get it exactly right?",
      categories: ["Overestimate", "Underestimate", "Exactly right"],
      items: [
        { text: "A bakery makes 500 loaves and sells 450; the rest are still on the shelf at year's end.",
          answer: "Underestimate",
          why: "50 loaves were produced this year but not sold, so final sales leave them out." },
        { text: "A car dealer sells cars this year that were built and delivered to its lot last year.",
          answer: "Overestimate",
          why: "Those cars were produced, and counted, last year." },
        { text: "A furniture maker sells exactly what it builds, and its inventory does not change.",
          answer: "Exactly right",
          why: "Final sales equal production when the change in inventories is zero." },
        { text: "A phone maker builds more phones than it can sell, and its warehouse fills up.",
          answer: "Underestimate",
          why: "The unsold phones were produced this year, so final sales leave them out." }
      ],
      explanation: "GDP = final sales + change in inventories. A rise in inventories is added back; a fall is taken out.",
      review: { ps: ["Problem Set 3, Question 19", "Problem Set 3, Question 20"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q023",
      type: "commit_compare",
      section: "U3-S3.1",
      goals: ["U3-G6"],
      prompt: "Why do we need to track changes in inventories when we use final sales to measure GDP?",
      modelAnswer: "GDP measures what was produced this year, but final sales measure what was sold. If firms make goods they do not sell, final sales leave out production that happened this year, so they underestimate GDP. If firms sell goods made last year out of inventory, final sales include production from an earlier year, so they overestimate GDP. Adding the change in inventories fixes both: GDP = final sales + change in inventories.",
      lookFor: [
        "GDP measures production this year, not sales.",
        "Unsold goods mean final sales underestimate production; selling out of inventory means they overestimate it.",
        "GDP = final sales + change in inventories corrects both cases."
      ],
      explanation: "The change in inventories is the bridge between what was sold and what was produced.",
      review: { ps: ["Problem Set 3, Question 20"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },

    /* ── Section 3.2: The Expenditure Approach ─────────────────── */

    {
      id: "U3-Q024",
      type: "classify",
      section: "U3-S3.2",
      goals: ["U3-G7"],
      prompt: "Which component of U.S. GDP does each purchase go in? Everything here was produced in the U.S. this year.",
      categories: ["Consumption (C)", "Investment (I)", "Government purchases (G)", "Exports (in NX)"],
      items: [
        { text: "A family pays for a monthly streaming subscription.",
          answer: "Consumption (C)",
          why: "A service bought by a household for its own use." },
        { text: "A couple buys a newly built condo.",
          answer: "Investment (I)",
          why: "New housing is residential investment, even when a household buys it." },
        { text: "A bookstore ends the year with more unsold books than it started with.",
          answer: "Investment (I)",
          why: "The increase in business inventories is part of investment." },
        { text: "A county pays a company to plow its roads in winter.",
          answer: "Government purchases (G)",
          why: "The county is buying a service." },
        { text: "A Texas factory sells pickup trucks to drivers in Mexico.",
          answer: "Exports (in NX)",
          why: "Produced in the U.S. and bought abroad: an export." },
        { text: "A farm buys a new tractor.",
          answer: "Investment (I)",
          why: "New equipment for a business is nonresidential investment." }
      ],
      explanation: "Ask who is buying and what. Households' purchases are C, except new housing, which is I. New capital and increases in inventories are I. Government purchases of goods and services are G. U.S.-made goods bought abroad are exports.",
      review: { ps: ["Problem Set 3, Question 21", "Problem Set 3, Question 22", "Problem Set 3, Question 23"], labs: ["which-component"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q025",
      type: "name_type",
      section: "U3-S3.2",
      goals: ["U3-G7"],
      prompt: "The federal government sends a monthly disability payment to a veteran. How is this payment treated in GDP?",
      choices: [
        { text: "It is not in G: it is a transfer payment, and nothing is bought in return", correct: true,
          feedback: "Right. G counts only government purchases of goods and services." },
        { text: "It is in G, since the government is spending money",
          feedback: "The government spends money, but buys no good or service in return. Does that make it a purchase?" },
        { text: "It is in C, since the veteran is a household",
          feedback: "Receiving a payment is not buying anything. Is any good or service being bought here?" },
        { text: "It is in I, since the veteran may save part of it",
          feedback: "Saving is not investment. Investment is spending on new capital." }
      ],
      explanation: "Transfer payments are not government purchases, because no good or service is produced in exchange for them.",
      review: { ps: ["Problem Set 3, Question 25"], labs: ["which-component", "whats-in-gdp"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q026",
      type: "spot_flaw",
      section: "U3-S3.2",
      goals: ["U3-G8"],
      prompt: "Two of these statements about investment are correct. Which one is not?",
      statements: [
        { text: "A solar company building a new panel factory is investment." },
        { text: "Jamal buying $3,000 of shares in the solar company is investment, because he is investing in green energy.", flawed: true },
        { text: "A family buying a newly built house is investment." }
      ],
      explanation: "In everyday speech, buying shares is \"investing.\" To economists, investment means spending on new capital. Buying shares is a paper transaction that produces nothing new, which economists call saving.",
      review: { ps: ["Problem Set 3, Question 24"], labs: ["which-component"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q027",
      type: "name_type",
      section: "U3-S3.2",
      goals: ["U3-G8"],
      prompt: "A restaurant owner and her family do four things this year. Which one adds to investment (I) in GDP?",
      choices: [
        { text: "The restaurant has a new kitchen built", correct: true,
          feedback: "Right. A new kitchen is new capital the restaurant will use to produce meals." },
        { text: "The family buys shares in a restaurant chain",
          feedback: "Buying shares is a paper transaction: nothing new is produced. Economists call it saving, not investment." },
        { text: "The restaurant buys a used oven from another restaurant",
          feedback: "The oven was counted when it was built. Buying it secondhand produces nothing new." },
        { text: "The owner puts $10,000 into a savings account",
          feedback: "That is saving. Investment means spending on new capital." }
      ],
      explanation: "To economists, investment means spending on newly produced capital, such as buildings, equipment, new housing and inventories. Moving money into stocks, bonds or bank accounts is saving.",
      review: { ps: ["Problem Set 3, Question 24"], labs: ["which-component"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q028",
      type: "predict_direction",
      section: "U3-S3.2",
      goals: ["U3-G7", "U3-G9"],
      prompt: "A U.S. hospital buys a new $2 million scanner made in Germany. Mark what happens to each part of Y = C + I + G + NX.",
      rows: [
        { label: "I (investment)", answer: "up",
          why: "New equipment for a business is investment, even when it was made abroad." },
        { label: "IM (imports)", answer: "up",
          why: "The scanner was made in Germany, so it is an import." },
        { label: "NX (net exports)", answer: "down",
          why: "NX = EX − IM, and IM rose by $2 million." },
        { label: "Y (U.S. GDP)", answer: "same",
          why: "I rose $2 million and NX fell $2 million. No U.S. production took place." }
      ],
      explanation: "Imports are subtracted because spending on them is already inside C, I or G. The two entries cancel, so U.S. GDP is unchanged.",
      review: { ps: ["Problem Set 3, Question 31"], labs: ["which-component"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q029",
      type: "calculation",
      section: "U3-S3.2",
      goals: ["U3-G7", "U3-G9"],
      prompt: "An economy has C = $14 trillion, I = $4 trillion, G = $4 trillion, exports EX = $3 trillion and imports IM = $4 trillion. What is GDP, in trillions of dollars?",
      answer: 21,
      tolerance: 0,
      prefix: "$",
      suffix: " trillion",
      commonWrong: [
        { value: 22, feedback: "That is C + I + G. Add net exports too: NX = EX − IM." },
        { value: 25, feedback: "You added exports but left out imports. NX = EX − IM." },
        { value: 29, feedback: "Imports are subtracted, not added: NX = EX − IM = 3 − 4 = −1." }
      ],
      solution: [
        "NX = EX − IM = 3 − 4 = −1.",
        "Y = C + I + G + NX = 14 + 4 + 4 + (−1) = 21."
      ],
      explanation: "Net exports are negative here, so they lower the total. That does not mean imports lowered production; they were already counted in C, I and G.",
      review: { ps: ["Problem Set 3, Question 29"], labs: ["which-component"], decks: [] }
    },
    {
      id: "U3-Q030",
      type: "name_type",
      section: "U3-S3.2",
      goals: ["U3-G9"],
      prompt: "Why are imports subtracted in Y = C + I + G + NX?",
      choices: [
        { text: "C, I and G include spending on goods made abroad, so imports are subtracted to leave only domestic production", correct: true,
          feedback: "Right. The minus sign removes foreign production that was already swept into C, I and G." },
        { text: "Imports lower domestic production, so they are a penalty on GDP",
          feedback: "Buying a foreign good does not change anything a U.S. factory produced. What was already counted in C, I and G?" },
        { text: "Imports are intermediate goods, which GDP never counts",
          feedback: "Many imports are final goods, such as a car bought by a household. The reason is where they were produced." },
        { text: "Paying for imports is a factor payment to abroad",
          feedback: "Factor payments (wages, profits, rent, interest) matter for GNP. Imports are goods and services bought from abroad." }
      ],
      explanation: "Spending is used to measure production. Because the spending in C, I and G includes foreign-made goods, imports are subtracted so that only domestic production is left.",
      review: { ps: ["Problem Set 3, Question 30", "Problem Set 3, Question 32"], labs: ["which-component"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q031",
      type: "spot_flaw",
      section: "U3-S3.2",
      goals: ["U3-G9"],
      prompt: "Two of these statements about imports are correct. Which one is not?",
      statements: [
        { text: "Because imports are subtracted in Y = C + I + G + NX, a country that buys fewer imports will produce more.", flawed: true },
        { text: "Imports are subtracted because spending on them is already counted in C, I and G." },
        { text: "Expenditure is used to measure GDP; it does not determine how much is produced." }
      ],
      explanation: "Every imported good appears twice: in C, I or G as spending and in IM as the correction. If people buy fewer imports, both fall by the same amount, and nothing about domestic production has changed.",
      review: { ps: ["Problem Set 3, Question 31", "Problem Set 3, Question 32"], labs: ["which-component"], decks: ["disc-gdp"] }
    },

    /* ── Section 3.3: The Income Approach ──────────────────────── */

    {
      id: "U3-Q032",
      type: "predict_direction",
      section: "U3-S3.3",
      goals: ["U3-G10"],
      prompt: "This year, firms produce and sell $10 billion more of services to households than last year, and nothing else changes. Mark what happens to each.",
      rows: [
        { label: "Production of final goods and services", answer: "up",
          why: "$10 billion more services were produced." },
        { label: "Expenditure on final goods and services", answer: "up",
          why: "Households spent $10 billion more buying them." },
        { label: "Income earned by the people who produce them", answer: "up",
          why: "The $10 billion households paid is paid out as wages, rent, interest and profit." }
      ],
      explanation: "Production, expenditure and income are three ways of counting the same output, so they move together.",
      review: { ps: ["Problem Set 3, Question 33", "Problem Set 3, Question 34"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q033",
      type: "name_type",
      section: "U3-S3.3",
      goals: ["U3-G10"],
      prompt: "The restaurants in a town take in $2 million from diners this year. Which statement about income must be true?",
      choices: [
        { text: "$2 million of income is earned by the people who produced the meals and their ingredients", correct: true,
          feedback: "Right. Every dollar diners spend is paid out to someone: workers, landlords, lenders, owners and the suppliers' own workers and owners." },
        { text: "Income is less than $2 million, since only wages count as income",
          feedback: "Rent, interest and profit are income too. Where does the rest of the $2 million go?" },
        { text: "Income is less than $2 million, since diners saved part of their pay",
          feedback: "Saving happens before the meal is bought. The question is what the $2 million that was spent becomes." },
        { text: "Income is more than $2 million, since the restaurants' suppliers also earn money",
          feedback: "The suppliers are paid out of the $2 million. Their income is part of it, not extra." }
      ],
      explanation: "The income approach works because every expenditure for one person is income for another. Spending and income are two sides of the same payments.",
      review: { ps: ["Problem Set 3, Question 33", "Problem Set 3, Question 34"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },
    {
      id: "U3-Q034",
      type: "calculation",
      section: "U3-S3.3",
      goals: ["U3-G5", "U3-G10"],
      prompt: "A nursery grows plants without buying any inputs and sells them to a landscaper for $150. The landscaper uses the plants in $800 of services for a homeowner. How much income, in total, do the nursery's and the landscaper's production create, in dollars?",
      answer: 800,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 950, feedback: "The landscaper's $800 already includes the $150 paid to the nursery. Adding them counts the plants twice." },
        { value: 650, feedback: "That is only the landscaper's income. The nursery's $150 is income too, for its own workers and owners." },
        { value: 150, feedback: "That is only the nursery's income. The landscaper's workers and owners earn the rest." }
      ],
      solution: [
        "Nursery: value added $150, paid out as $150 of income.",
        "Landscaper: value added $800 − $150 = $650, paid out as $650 of income.",
        "Total income = $150 + $650 = $800, the same as the homeowner's spending."
      ],
      explanation: "Each stage's value added is paid out as income at that stage, so total income equals total value added, which equals spending on the final service.",
      review: { ps: ["Problem Set 3, Question 34"], labs: ["follow-chain"], decks: [] }
    },
    {
      id: "U3-Q035",
      type: "commit_compare",
      section: "U3-S3.3",
      goals: ["U3-G10"],
      prompt: "Explain why GDP measures production, expenditure and income at the same time.",
      modelAnswer: "GDP is the value of the final goods and services produced. Those goods are bought, so spending on them, with unsold goods counted as investment in inventories, adds up to the same value. And every dollar spent is paid to the people who produced the goods, as wages, rent, interest or profit, so total income adds up to the same value too.",
      lookFor: [
        "GDP is the value of final goods and services produced.",
        "Spending on those goods (with inventory changes in I) equals that value.",
        "Every dollar spent is income for someone, so total income equals it too."
      ],
      explanation: "Production, expenditure and income are three ways of counting the same output, not three different numbers.",
      review: { ps: ["Problem Set 3, Question 33"], labs: ["follow-chain"], decks: ["disc-gdp"] }
    },

    /* ── Section 4: Limitations of GDP as a Concept ────────────── */

    {
      id: "U3-Q036",
      type: "classify",
      section: "U3-S4",
      goals: ["U3-G11"],
      prompt: "How does each change show up in measured GDP?",
      categories: ["Raises measured GDP", "Not counted in GDP", "Lowers measured GDP"],
      items: [
        { text: "A homeowner stops paying a lawn service and mows her own lawn.",
          answer: "Lowers measured GDP",
          why: "The lawn service was counted. Mowing your own lawn is nonmarket activity, so it is not." },
        { text: "Workers take an extra week of vacation, and slightly less is produced.",
          answer: "Lowers measured GDP",
          why: "Well-being may rise, but GDP counts output, not leisure, so measured GDP falls." },
        { text: "Neighbors volunteer to tutor children for free.",
          answer: "Not counted in GDP",
          why: "Nothing is sold, so this nonmarket activity is not counted." },
        { text: "A street vendor sells food for cash and never reports it.",
          answer: "Not counted in GDP",
          why: "Unreported sales are part of the informal economy, which GDP misses." },
        { text: "A family hires a tutor instead of tutoring their own child.",
          answer: "Raises measured GDP",
          why: "The same tutoring is now sold, so it is counted." }
      ],
      explanation: "GDP counts reported market production. Changes in well-being that involve no sale, or no reported sale, do not show up the way they should.",
      review: { ps: ["Problem Set 3, Question 35", "Problem Set 3, Question 37"], labs: ["whats-in-gdp"], decks: [] }
    },
    {
      id: "U3-Q037",
      type: "name_type",
      section: "U3-S4",
      goals: ["U3-G11"],
      prompt: "A country starts requiring cash-only businesses to report their sales. The next year, measured GDP rises 2%. Did the economy produce 2% more?",
      choices: [
        { text: "Not necessarily: some of the rise is production that was already happening but was not reported", correct: true,
          feedback: "Right. Moving activity out of the informal economy raises measured GDP even if production is unchanged." },
        { text: "Yes: GDP measures production, so a 2% rise means 2% more output",
          feedback: "GDP measures reported production. Was any of this production happening before it was reported?" },
        { text: "No: reporting rules cannot change measured GDP",
          feedback: "Unreported sales are left out of GDP. What happens to measured GDP when they start being reported?" },
        { text: "No: the rise must be due only to higher prices",
          feedback: "Prices may matter for nominal GDP, but this change is about which sales get counted at all." }
      ],
      explanation: "The informal economy is real production that GDP misses. When it becomes reported, measured GDP rises even if nothing more is produced.",
      review: { ps: ["Problem Set 3, Question 37"], labs: [], decks: [] }
    },
    {
      id: "U3-Q038",
      type: "spot_flaw",
      section: "U3-S4",
      goals: ["U3-G11"],
      prompt: "Two of these statements about GDP are correct. Which one is not?",
      statements: [
        { text: "GDP says nothing about how output is shared among people." },
        { text: "GDP rose this year, so the typical household must be better off.", flawed: true },
        { text: "Housework people do for themselves is not counted in GDP." }
      ],
      explanation: "GDP is a total. It can rise while most of the gain goes to a few people, so a higher GDP does not tell you how the typical household is doing.",
      review: { ps: ["Problem Set 3, Question 36"], labs: [], decks: [] }
    },
    {
      id: "U3-Q039",
      type: "fill_blank",
      section: "U3-S4",
      goals: ["U3-G11"],
      prompt: "When people choose to work fewer hours and enjoy more {1}, well-being can rise even though measured GDP falls.",
      blanks: [
        { accept: ["leisure"] }
      ],
      bank: ["leisure", "income", "investment", "consumption"],
      wrong: {
        "income": "Working fewer hours usually lowers income. What do people gain instead?",
        "investment": "Investment is spending on new capital. What do people gain when they work fewer hours?",
        "consumption": "Consumption is spending on goods and services, and it is counted in GDP. What do people gain that GDP leaves out?"
      },
      explanation: "GDP counts output, not free time. An increase in leisure raises well-being, but it is not production, so GDP can fall while people are better off.",
      review: { ps: ["Problem Set 3, Question 36"], labs: [], decks: [] }
    }

  ]
});
