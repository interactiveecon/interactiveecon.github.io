# Claude Code prompt: ECON 002 Review App — Unit 3: Measuring GDP

Read CLAUDE.md in full, especially "Course Notation — ECON 002" and
"ECON 002 Review App". The engine already exists. Do not edit engine.js.

## Task
1. Create classes/econ002/review/units/unit-03.js calling
   REVIEW.registerUnit with the content below, in the CLAUDE.md format.
   Use the content exactly; do not add, drop or reword questions.
2. Add its <script> line to the unit block in index.html, in syllabus
   order (after unit-02.js).
3. Run index.html?selftest and fix any problem in unit-03.js only.
4. Run the CLAUDE.md per-unit checklist and report the result.

Notes on the content below:
- Run this prompt after the five Unit 3 lab prompts and the Discussion
  4 deck prompt. The lab `which-component` is a new folder; the other
  four labs keep their existing URLs. If any resource URL below does
  not open, stop and tell me rather than changing it.
- Choice-based questions list the correct choice first, marked ✓. The
  engine shuffles choices, so write them in this order.
- `spot_flaw` statements are marked (sound) or ✗ FLAWED.
- In `predict_direction` rows, "up" / "down" / "same" mean the value
  rises, falls or does not change.
- `calculation` answers may be negative (U3-Q020); the engine must
  accept a leading minus sign. If it does not, tell me rather than
  changing the question.
- Every scenario uses a context and numbers that do not appear in the
  lecture notes, Problem Set 3, the Unit 3 labs, the deck or the test
  bank, so the questions test understanding rather than recall. Do not
  swap in examples from those materials.
- Notation follows the notes: Y = C + I + G + NX, NX = EX − IM.
- Problem Set 3 references use the revised 37-question problem set
  (December 2026). Deck question numbers are not cited; the deck is
  linked by key only.

## Unit
unit: 3
title: "Measuring GDP"

## Goals
U3-G1: Explain what is and is not counted in GDP: final vs. intermediate goods, new production in the given period, and why used goods and paper assets (stocks, bonds) are not counted while fees and commissions on them are.
U3-G2: Explain the difference between GDP and GNP, say whether an activity counts in GDP, GNP or both, and use factor payments to and from abroad to get from GDP to GNP.
U3-G3: Explain why prices are needed to add up output, and why inflation means we need real GDP.
U3-G4: Explain the difference between nominal and real GDP, calculate both and their growth rates, and explain why economic growth is measured with real GDP.
U3-G5: Explain why total value added equals the value of the final sale, and calculate GDP using value added.
U3-G6: Explain why GDP equals final sales plus the change in inventories, why changes in inventories must be tracked, and calculate GDP this way.
U3-G7: Identify the four expenditure components (C, I, G, NX) and what is included in each.
U3-G8: Explain the difference between investment as economists use the word (spending on new capital) and buying a stock or bond, which is saving.
U3-G9: Explain why C + I + G + NX can be used to estimate GDP, including why imports are subtracted, and calculate GDP with it.
U3-G10: Explain why income can be used to estimate GDP, and why GDP measures production, expenditure and income at the same time.
U3-G11: Describe what GDP does not capture as a measure of well-being.

## Sections
U3-S1: "1 Total Output: GDP and GNP"
U3-S2: "2 Measuring Output: How do we determine how much was produced?"
U3-S3.1: "3.1 Final Sales and Value Added"
U3-S3.2: "3.2 The Expenditure Approach"
U3-S3.3: "3.3 The Income Approach"
U3-S4: "4 Limitations of GDP as a Concept"

## Resources
labs:
  whats-in-gdp: "What Counts in GDP?", /classes/econ002/measuringgdp/whats-in-gdp/
  gdp-gnp: "GDP vs. GNP", /classes/econ002/measuringgdp/gdp-gnp-module/
  real-nominal: "Did the Economy Actually Grow? Nominal vs. Real GDP", /classes/econ002/measuringgdp/real-vs-nominal-gdp/
  follow-chain: "Follow the Chain: Value Added, Inventories and Income", /classes/econ002/measuringgdp/gdp-production-expenditure-income/
  which-component: "Which Component? C, I, G or NX", /classes/econ002/measuringgdp/which-component/
decks:
  disc-gdp: "Discussion 4: What GDP Actually Counts", /classes/econ002/discussion/measuring-gdp/

## Questions

### Section U3-S1: Total Output: GDP and GNP (8)

U3-Q001 · classify · section U3-S1 · goals U3-G1
Prompt: Is each of these counted in this year's U.S. GDP?
Categories: ["Counted", "Not counted"]
Items:
- "A dentist in Oregon cleans a patient's teeth." → Counted — why: "A service produced this year and bought by its final user."
- "A student sells last semester's calculator to a classmate." → Not counted — why: "The calculator was counted in the year it was made. Counting it again would be double counting."
- "A retiree buys a newly issued corporate bond." → Not counted — why: "A bond is a paper asset, even a new one: money changes hands, but no good or service is produced."
- "An online marketplace charges a $5 fee for handling the calculator sale." → Counted — why: "The calculator is not counted, but the marketplace's fee pays for a new service produced this year."
- "A paint company sells paint to a car factory, which uses it on new cars." → Not counted — why: "The paint is an intermediate good. Its value is already in the price of the new cars."
Explanation: Ask two things every time: was something new produced this year, and is this its final use? Fees and commissions count even when the good or asset being sold does not.
Review: ps ["Problem Set 3, Question 1", "Problem Set 3, Question 2", "Problem Set 3, Question 3"], labs [whats-in-gdp], decks [disc-gdp]

U3-Q002 · name_type · section U3-S1 · goals U3-G1
Prompt: A furniture maker buys $40 of fabric from a mill and sells a finished chair for $150 to a customer. A statistician adds $40 + $150 = $190 to GDP. What is wrong?
Choices:
- ✓ "The $40 of fabric is counted twice, since its value is already in the $150 price of the chair" — feedback: "Right. The fabric is an intermediate good; the $150 chair already includes it."
- "Nothing is wrong: both sales happened this year" — feedback: "Both sales happened, but is the fabric's value counted again inside the chair's price?"
- "The chair should not count, since it was made from inputs bought from another firm" — feedback: "The chair is the final good, bought by its final user. It is the fabric that should not be counted on its own."
- "Only the $40 should count, since the fabric was the original production" — feedback: "The furniture maker produced something too: it turned $40 of fabric into a $150 chair."
Explanation: An intermediate good's value is already inside the price of the final good it goes into. Counting it on its own as well would count the same production twice.
Review: ps ["Problem Set 3, Question 2", "Problem Set 3, Question 18"], labs [whats-in-gdp], decks [disc-gdp]

U3-Q003 · name_type · section U3-S1 · goals U3-G1
Prompt: An auction house sells a guitar made in 1965 for $20,000 and charges the seller a $2,000 commission. What does this sale add to this year's GDP?
Choices:
- ✓ "Only the $2,000 commission" — feedback: "Right. The guitar is not new production this year, but the auction house's service is."
- "The $20,000 price plus the $2,000 commission" — feedback: "The guitar was produced in 1965 and counted then. Only part of this sale is new production. Which part?"
- "Nothing, since the guitar is a used good" — feedback: "The guitar itself is not counted, but the auction house did produce something new this year."
- "The $20,000 price, but not the commission" — feedback: "That is backwards: the guitar was counted in 1965, and the auction house's work happened this year."
Explanation: Used goods were counted when they were made, so reselling them adds nothing. But fees and commissions for arranging the sale pay for a new service, so they count.
Review: ps ["Problem Set 3, Question 3"], labs [whats-in-gdp], decks [disc-gdp]

U3-Q004 · spot_flaw · section U3-S1 · goals U3-G1
Prompt: An orchard sells one crate of oranges to a juice company and an identical crate to a family. Two of these statements are correct. Which one is not?
Statements:
- "The juice company's crate is an intermediate good: its value reappears in the price of the juice." (sound)
- ✗ FLAWED: "Oranges are an ingredient, so neither crate is counted on its own in GDP."
- "The family's crate is a final good, so it is counted in GDP." (sound)
Explanation: Whether a good is intermediate depends on how it is used, not on what it is. The same oranges are intermediate when a firm uses them to make juice to sell, and final when a family buys them to eat.
Review: ps ["Problem Set 3, Question 2"], labs [whats-in-gdp], decks [disc-gdp]

U3-Q005 · classify · section U3-S1 · goals U3-G2
Prompt: Each item is about the U.S. Where does it count?
Categories: ["GDP only", "GNP only", "Both GDP and GNP"]
Items:
- "A U.S. bakery chain bakes and sells bread in its Texas stores." → Both GDP and GNP — why: "Production inside the U.S. by a U.S. company: both."
- "A Korean company earns profits from its electronics plant in Georgia." → GDP only — why: "The production is in the U.S. (GDP), but the profit goes to a foreign company, so it is not in U.S. GNP."
- "An American dentist earns a salary at a clinic in Australia." → GNP only — why: "The work happens outside the U.S. (not GDP), but by a U.S. citizen (GNP)."
- "A French citizen earns a salary as a professor at a university in Chicago." → GDP only — why: "Inside the U.S. (GDP), but by a non-citizen, so not in U.S. GNP."
- "An American earns rent from an apartment she owns in Mexico City." → GNP only — why: "Rent is a factor payment. Earned abroad by a U.S. citizen, it is in GNP but not in U.S. GDP."
Explanation: GDP asks where the production happened: inside the U.S. GNP asks who did it: U.S. citizens, wherever they are.
Review: ps ["Problem Set 3, Question 4"], labs [gdp-gnp], decks []

U3-Q006 · calculation · section U3-S1 · goals U3-G2
Prompt: A country's GDP is $500 billion. Its citizens earn $40 billion in wages and profits abroad, and non-citizens earn $65 billion in wages and profits inside the country. What is its GNP, in billions of dollars?
Answer: 475
Tolerance: 0
Prefix: "$"
Suffix: " billion"
Common wrong:
- 605: "You added the $65 billion earned by non-citizens. That is a factor payment to abroad, so it is subtracted."
- 395: "The $40 billion is earned by the country's own citizens abroad, a factor payment from abroad. It is added, not subtracted."
- 525: "Check which payment is which: citizens' earnings abroad are added; non-citizens' earnings inside the country are subtracted."
Solution:
- "GNP = GDP + factor payments from abroad − factor payments to abroad."
- "GNP = 500 + 40 − 65 = 475."
Explanation: GNP starts from GDP, adds what the country's citizens earn abroad and subtracts what non-citizens earn inside the country. Here non-citizens earn more, so GNP is below GDP.
Review: ps ["Problem Set 3, Question 5"], labs [gdp-gnp], decks []

U3-Q007 · name_type · section U3-S1 · goals U3-G2
Prompt: A country's GNP is larger than its GDP. Which of these could explain it?
Choices:
- ✓ "Many of its citizens own businesses abroad and earn profits there" — feedback: "Right. Those profits are factor payments from abroad: in GNP, but not in the country's GDP."
- "It exports more than it imports" — feedback: "Exports and imports are goods crossing borders. Getting from GDP to GNP uses factor payments: wages, profits, rent, interest and dividends."
- "Many foreign companies run factories inside the country" — feedback: "Their profits are factor payments to abroad. That would push GNP below GDP, not above it."
- "Its prices rose faster than its output" — feedback: "That is the difference between nominal and real GDP, not between GDP and GNP."
Explanation: GNP = GDP + factor payments from abroad − factor payments to abroad. GNP is above GDP when the country's citizens earn more abroad than non-citizens earn inside it.
Review: ps ["Problem Set 3, Question 6"], labs [gdp-gnp], decks []

U3-Q008 · commit_compare · section U3-S1 · goals U3-G2
Prompt: A Swedish furniture company owns a store in Ohio. Its American employees there earn $3 million in wages, and the company earns $2 million in profit. Explain where each amount counts: U.S. GDP, U.S. GNP or both.
Model answer: Both amounts come from production that happens inside the U.S., so both are in U.S. GDP. The wages are earned by U.S. citizens, so they are also in U.S. GNP: they count in both. The profit goes to a Swedish company, so it is not in U.S. GNP. It is a factor payment to abroad, subtracted to get from GDP to GNP.
Look for:
- "Both amounts are in U.S. GDP, because the production happens in the U.S."
- "The American employees' wages are also in U.S. GNP, so they count in both."
- "The company's profit is in GDP only: a factor payment to abroad, subtracted to get GNP."
Explanation: A foreign-owned business is not all "foreign." GDP counts everything produced there; GNP sorts the income by who earns it.
Review: ps ["Problem Set 3, Question 4"], labs [gdp-gnp], decks []

### Section U3-S2: Measuring Output: How do we determine how much was produced? (8)

U3-Q009 · name_type · section U3-S2 · goals U3-G3
Prompt: Last year a town made 1,000 tacos and 2 tractors. This year it made 900 tacos and 4 tractors. A reporter writes that production fell, since 1,002 items fell to 904. What is wrong with this reasoning?
Choices:
- ✓ "A tractor is worth far more than a taco, so units can't simply be added; production must be valued using prices" — feedback: "Right. Two extra tractors are likely worth far more than 100 tacos. Prices turn every good into dollars of value, which can be added."
- "Tractors are investment goods, so they should be left out" — feedback: "Investment goods are part of production and of GDP. The problem is adding a taco to a tractor as if they were worth the same."
- "The count should use this year's quantities in both years" — feedback: "Then both years would be the same, and nothing would be measured. The problem is how unlike goods are added up."
- "Nothing is wrong: fewer items were made, so production fell" — feedback: "Is one tractor the same amount of production as one taco?"
Explanation: With more than one good, counting units says nothing about how much was produced. Multiplying each quantity by its price turns every good into a value, and values can be added.
Review: ps ["Problem Set 3, Question 7"], labs [real-nominal], decks [disc-gdp]

U3-Q010 · calculation · section U3-S2 · goals U3-G3, U3-G4
Prompt: In 2024 an economy produces 200 notebooks at $3 each and 10 bikes at $300 each. In 2025 it produces exactly the same goods, but notebooks cost $4 and bikes cost $360. What is nominal GDP in 2025, in dollars?
Answer: 4400
Tolerance: 0
Prefix: "$"
Common wrong:
- 3600: "$3,600 is the value at 2024 prices. Nominal GDP values 2025's output at 2025's own prices."
- 210: "Multiply each quantity by its price before adding."
- 364: "Multiply each price by its quantity: 200 notebooks and 10 bikes, not one of each."
Solution:
- "Nominal GDP 2025 = 200 × $4 + 10 × $360."
- "= $800 + $3,600 = $4,400."
Explanation: Production did not change at all, yet nominal GDP rose from $3,600 to $4,400. That rise is only prices, which is the problem inflation creates for measuring production.
Review: ps ["Problem Set 3, Question 9"], labs [real-nominal], decks [disc-gdp]

U3-Q011 · calculation · section U3-S2 · goals U3-G4
Prompt: 2024 is the base year: notebooks cost $3 and bikes $300. In 2025 an economy produces 300 notebooks and 12 bikes, and the prices are $4 and $360. What is real GDP in 2025, in dollars?
Answer: 4500
Tolerance: 0
Prefix: "$"
Common wrong:
- 5520: "That is nominal GDP: 2025 quantities at 2025 prices. Real GDP uses 2025 quantities at base-year prices."
- 4400: "That values 2024's quantities at 2025's prices. Real GDP for 2025 uses 2025's quantities at 2024 prices."
- 3600: "That is GDP in 2024. Real GDP for 2025 uses 2025's quantities, valued at 2024 prices."
Solution:
- "Real GDP 2025 = 2025 quantities × 2024 prices."
- "= 300 × $3 + 12 × $300 = $900 + $3,600 = $4,500."
Explanation: Real GDP keeps the price tags fixed at the base year, so the only thing that can change it is the quantities produced.
Review: ps ["Problem Set 3, Question 10"], labs [real-nominal], decks [disc-gdp]

U3-Q012 · calculation · section U3-S2 · goals U3-G4
Prompt: Real GDP rises from $3,600 in 2024 to $4,500 in 2025, while nominal GDP rises from $3,600 to $5,520. What is the growth rate of real GDP, in percent?
Answer: 25
Tolerance: 0.1
Suffix: "%"
Common wrong:
- 20: "You divided by the 2025 value. The growth rate divides the change by the starting (2024) value."
- 53.3: "53.3% is the growth rate of nominal GDP. This asks about real GDP."
- 900: "$900 is the change in real GDP. Divide it by the 2024 value to get a growth rate."
Solution:
- "Growth rate = (new − old) ÷ old."
- "(4,500 − 3,600) ÷ 3,600 = 900 ÷ 3,600 = 0.25 = 25%."
Explanation: Nominal GDP grew 53.3% but real GDP grew 25%. The rest of nominal growth came from higher prices, not more production.
Review: ps ["Problem Set 3, Question 12", "Problem Set 3, Question 13"], labs [real-nominal], decks []

U3-Q013 · connect_units · section U3-S2 · goals U3-G4 · units [1, 3]
Prompt: In Unit 1, a recession is a period when the economy's output falls. Last year a country's nominal GDP fell 1% while its real GDP rose 2%. Was its output falling?
Choices:
- ✓ "No: real GDP rose, so production rose; prices must have fallen" — feedback: "Right. Output is measured with real GDP, and real GDP changes only when production changes."
- "Yes: nominal GDP fell, so the economy produced less" — feedback: "Nominal GDP mixes production and prices. Which measure changes only when production changes?"
- "Yes: when prices fall, output always falls too" — feedback: "Real GDP rose here, so output rose even though prices fell."
- "We cannot tell without knowing GNP" — feedback: "GNP is about who produces, not about prices. Real GDP already tells you whether production rose."
Explanation: Unit 1 measures output with real GDP. Nominal GDP can fall because prices fell, even while the economy produces more.
Review: ps ["Problem Set 3, Question 15"], labs [real-nominal], decks [disc-gdp]
Extra notes: ["Unit 1 notes, Section 4: The Business Cycle"]

U3-Q014 · spot_flaw · section U3-S2 · goals U3-G3, U3-G4
Prompt: Last year, nominal GDP rose 7% and real GDP rose 3%. Two of these statements are correct. Which one is not?
Statements:
- ✗ FLAWED: "Nominal GDP rose 7%, so the economy produced 7% more goods and services."
- "Real GDP holds prices at base-year levels, so the 3% rise came from more production." (sound)
- "Nominal GDP grew faster than real GDP because prices rose." (sound)
Explanation: The 7% is correct as a measure of dollars; the mistake is the word "so." Nominal GDP rises with both production and prices, so a 7% rise does not say how much more was produced. Real GDP does: 3%.
Review: ps ["Problem Set 3, Question 14"], labs [real-nominal], decks [disc-gdp]

U3-Q015 · predict_direction · section U3-S2 · goals U3-G3, U3-G4
Prompt: Every price in the economy rises 10%, but firms produce exactly the same goods and services as last year. Last year is the base year. Mark what happens to each.
Rows:
- "Nominal GDP" → up — why: "The same quantities are valued at prices 10% higher."
- "Real GDP" → same — why: "Real GDP values the quantities at base-year prices, and the quantities did not change."
- "Production of goods and services" → same — why: "Firms made exactly what they made before."
Explanation: When only prices change, nominal GDP moves and real GDP does not. That is why real GDP is used to measure production.
Review: ps ["Problem Set 3, Question 8", "Problem Set 3, Question 14"], labs [real-nominal], decks [disc-gdp]

U3-Q016 · commit_compare · section U3-S2 · goals U3-G4
Prompt: A politician says, "Our economy grew 9% last year!" Nominal GDP rose 9%, while real GDP rose 2%. Write a short response: how much did the economy grow, and why is that the right number?
Model answer: The economy grew about 2%. Nominal GDP values each year's output at that year's prices, so its 9% rise includes higher prices, not just more production. Real GDP values both years' output at the same base-year prices, so it changes only when production changes. Economic growth means growth in production, so it is measured with real GDP: 2%.
Look for:
- "The economy grew 2%, the growth rate of real GDP."
- "Nominal GDP's 9% includes the effect of higher prices."
- "Real GDP holds prices fixed, so it changes only when production changes."
Explanation: Using fixed prices lets real GDP isolate changes in production, which is what growth means.
Review: ps ["Problem Set 3, Question 14", "Problem Set 3, Question 15"], labs [real-nominal], decks [disc-gdp]

### Section U3-S3.1: Final Sales and Value Added (7)

U3-Q017 · calculation · section U3-S3.1 · goals U3-G5
Prompt: A wooden chair passes through four stages. A logging company sells wood to a mill for $10. The mill sells lumber to a chair maker for $25. The chair maker sells the chair to a store for $60, and the store sells it to a customer for $90. What is the chair maker's value added, in dollars?
Answer: 35
Tolerance: 0
Prefix: "$"
Common wrong:
- 60: "$60 is what the chair maker sells the chair for. Part of that was paid to the mill. What did the chair maker add?"
- 25: "$25 is what the chair maker paid the mill. Value added is what it adds on top of that."
- 85: "Value added subtracts what the stage paid for its inputs. It does not add it."
Solution:
- "Value added = value as goods leave the stage − cost as they entered it."
- "$60 − $25 = $35."
Explanation: Each stage contributes only what it adds on top of what it bought from the stage before.
Review: ps ["Problem Set 3, Question 16"], labs [follow-chain], decks [disc-gdp]

U3-Q018 · name_type · section U3-S3.1 · goals U3-G5
Prompt: A product passes through four stages, which sell it for $10, $25, $60 and finally $90 to the customer who uses it. The first stage buys no inputs. How much does the product add to GDP?
Choices:
- ✓ "$90: the final sale, which equals the total value added" — feedback: "Right. $10 + $15 + $35 + $30 = $90, the price the final customer pays."
- "$185: the sum of every sale in the chain" — feedback: "That counts the first stage's $10 four times: once on its own and again inside every later price. Count only what each stage adds."
- "$30: the last stage's value added" — feedback: "That is only the last stage. The earlier stages added value too."
- "$80: everything added after the first stage" — feedback: "The first stage adds value too. It buys no inputs, so all $10 of its sales is value added."
Explanation: GDP can be measured by adding the value added at every stage or by taking the final sale. Both give the same total, because the final price already contains every earlier stage.
Review: ps ["Problem Set 3, Question 17"], labs [follow-chain], decks [disc-gdp]

U3-Q019 · spot_flaw · section U3-S3.1 · goals U3-G5
Prompt: A mill that buys no inputs sells $2 of flour to a bakery. The bakery sells a loaf of bread to a customer for $5. Two of these statements are correct. Which one is not?
Statements:
- "The bakery's value added is $3." (sound)
- ✗ FLAWED: "The bakery adds $5 to GDP, since that is what it sells the bread for."
- "Together, the mill and the bakery add $5 to GDP." (sound)
Explanation: The bakery's $5 includes the $2 it paid the mill, which is the mill's production. The bakery adds only $3; with the mill's $2, the total is $5, the price of the bread.
Review: ps ["Problem Set 3, Question 16", "Problem Set 3, Question 17"], labs [follow-chain], decks [disc-gdp]

U3-Q020 · calculation · section U3-S3.1 · goals U3-G6
Prompt: A toy company starts the year with 400 toys in inventory, made last year. During the year it makes 5,000 toys and sells 5,150. What is the change in its inventories this year, in toys? Use a minus sign for a fall.
Answer: -150
Tolerance: 0
Suffix: " toys"
Common wrong:
- 150: "Check the sign: the change is end minus start, and inventories fell."
- 250: "250 toys is the inventory at the end of the year. The change is end minus start."
- -400: "Not every toy in inventory was sold. Find the end-of-year inventory first: start + made − sold."
Solution:
- "End of year: 400 + 5,000 − 5,150 = 250 toys."
- "Change in inventories: 250 − 400 = −150 toys."
- "GDP = final sales + change in inventories = 5,150 + (−150) = 5,000 toys: exactly what was made this year."
Explanation: When a firm sells more than it makes, inventories fall. The negative change takes last year's toys back out of this year's GDP.
Review: ps ["Problem Set 3, Question 19"], labs [follow-chain], decks [disc-gdp]

U3-Q021 · name_type · section U3-S3.1 · goals U3-G6
Prompt: Last year a winery made and sold 10,000 bottles. This year it again sold 10,000 bottles, but it made 12,000 and stored the rest in its cellar. Compared with last year, the winery's contribution to GDP is
Choices:
- ✓ "Higher by 2,000 bottles: it produced more, even though it sold no more" — feedback: "Right. Final sales are the same, but inventories rose by 2,000, and GDP = final sales + change in inventories."
- "The same, since its final sales did not change" — feedback: "GDP measures production, not sales. Did the winery produce the same amount as last year?"
- "Lower, since unsold wine is not counted" — feedback: "Unsold wine made this year is counted, as a rise in inventories. Was any of it produced this year?"
- "Higher by 12,000 bottles, since stored wine is counted twice" — feedback: "Nothing is counted twice. The 2,000 stored bottles are counted once, this year, as a rise in inventories."
Explanation: GDP counts what was produced this year. Goods made but not sold are added through the change in inventories, so production can rise while sales stay flat.
Review: ps ["Problem Set 3, Question 19", "Problem Set 3, Question 20"], labs [follow-chain], decks [disc-gdp]

U3-Q022 · classify · section U3-S3.1 · goals U3-G6
Prompt: In each case, would measuring GDP by final sales alone overestimate this year's production, underestimate it, or get it exactly right?
Categories: ["Overestimate", "Underestimate", "Exactly right"]
Items:
- "A bakery makes 500 loaves and sells 450; the rest are still on the shelf at year's end." → Underestimate — why: "50 loaves were produced this year but not sold, so final sales leave them out."
- "A car dealer sells cars this year that were built and delivered to its lot last year." → Overestimate — why: "Those cars were produced, and counted, last year."
- "A furniture maker sells exactly what it builds, and its inventory does not change." → Exactly right — why: "Final sales equal production when the change in inventories is zero."
- "A phone maker builds more phones than it can sell, and its warehouse fills up." → Underestimate — why: "The unsold phones were produced this year, so final sales leave them out."
Explanation: GDP = final sales + change in inventories. A rise in inventories is added back; a fall is taken out.
Review: ps ["Problem Set 3, Question 19", "Problem Set 3, Question 20"], labs [follow-chain], decks [disc-gdp]

U3-Q023 · commit_compare · section U3-S3.1 · goals U3-G6
Prompt: Why do we need to track changes in inventories when we use final sales to measure GDP?
Model answer: GDP measures what was produced this year, but final sales measure what was sold. If firms make goods they do not sell, final sales leave out production that happened this year, so they underestimate GDP. If firms sell goods made last year out of inventory, final sales include production from an earlier year, so they overestimate GDP. Adding the change in inventories fixes both: GDP = final sales + change in inventories.
Look for:
- "GDP measures production this year, not sales."
- "Unsold goods mean final sales underestimate production; selling out of inventory means they overestimate it."
- "GDP = final sales + change in inventories corrects both cases."
Explanation: The change in inventories is the bridge between what was sold and what was produced.
Review: ps ["Problem Set 3, Question 20"], labs [follow-chain], decks [disc-gdp]

### Section U3-S3.2: The Expenditure Approach (8)

U3-Q024 · classify · section U3-S3.2 · goals U3-G7
Prompt: Which component of U.S. GDP does each purchase go in? Everything here was produced in the U.S. this year.
Categories: ["Consumption (C)", "Investment (I)", "Government purchases (G)", "Exports (in NX)"]
Items:
- "A family pays for a monthly streaming subscription." → Consumption (C) — why: "A service bought by a household for its own use."
- "A couple buys a newly built condo." → Investment (I) — why: "New housing is residential investment, even when a household buys it."
- "A bookstore ends the year with more unsold books than it started with." → Investment (I) — why: "The increase in business inventories is part of investment."
- "A county pays a company to plow its roads in winter." → Government purchases (G) — why: "The county is buying a service."
- "A Texas factory sells pickup trucks to drivers in Mexico." → Exports (in NX) — why: "Produced in the U.S. and bought abroad: an export."
- "A farm buys a new tractor." → Investment (I) — why: "New equipment for a business is nonresidential investment."
Explanation: Ask who is buying and what. Households' purchases are C, except new housing, which is I. New capital and increases in inventories are I. Government purchases of goods and services are G. U.S.-made goods bought abroad are exports.
Review: ps ["Problem Set 3, Question 21", "Problem Set 3, Question 22", "Problem Set 3, Question 23"], labs [which-component], decks [disc-gdp]

U3-Q025 · name_type · section U3-S3.2 · goals U3-G7
Prompt: The federal government sends a monthly disability payment to a veteran. How is this payment treated in GDP?
Choices:
- ✓ "It is not in G: it is a transfer payment, and nothing is bought in return" — feedback: "Right. G counts only government purchases of goods and services."
- "It is in G, since the government is spending money" — feedback: "The government spends money, but buys no good or service in return. Does that make it a purchase?"
- "It is in C, since the veteran is a household" — feedback: "Receiving a payment is not buying anything. Is any good or service being bought here?"
- "It is in I, since the veteran may save part of it" — feedback: "Saving is not investment. Investment is spending on new capital."
Explanation: Transfer payments are not government purchases, because no good or service is produced in exchange for them.
Review: ps ["Problem Set 3, Question 25"], labs [which-component, whats-in-gdp], decks [disc-gdp]

U3-Q026 · spot_flaw · section U3-S3.2 · goals U3-G8
Prompt: Two of these statements about investment are correct. Which one is not?
Statements:
- "A solar company building a new panel factory is investment." (sound)
- ✗ FLAWED: "Jamal buying $3,000 of shares in the solar company is investment, because he is investing in green energy."
- "A family buying a newly built house is investment." (sound)
Explanation: In everyday speech, buying shares is "investing." To economists, investment means spending on new capital. Buying shares is a paper transaction that produces nothing new, which economists call saving.
Review: ps ["Problem Set 3, Question 24"], labs [which-component], decks [disc-gdp]

U3-Q027 · name_type · section U3-S3.2 · goals U3-G8
Prompt: A restaurant owner and her family do four things this year. Which one adds to investment (I) in GDP?
Choices:
- ✓ "The restaurant has a new kitchen built" — feedback: "Right. A new kitchen is new capital the restaurant will use to produce meals."
- "The family buys shares in a restaurant chain" — feedback: "Buying shares is a paper transaction: nothing new is produced. Economists call it saving, not investment."
- "The restaurant buys a used oven from another restaurant" — feedback: "The oven was counted when it was built. Buying it secondhand produces nothing new."
- "The owner puts $10,000 into a savings account" — feedback: "That is saving. Investment means spending on new capital."
Explanation: To economists, investment means spending on newly produced capital, such as buildings, equipment, new housing and inventories. Moving money into stocks, bonds or bank accounts is saving.
Review: ps ["Problem Set 3, Question 24"], labs [which-component], decks [disc-gdp]

U3-Q028 · predict_direction · section U3-S3.2 · goals U3-G7, U3-G9
Prompt: A U.S. hospital buys a new $2 million scanner made in Germany. Mark what happens to each part of Y = C + I + G + NX.
Rows:
- "I (investment)" → up — why: "New equipment for a business is investment, even when it was made abroad."
- "IM (imports)" → up — why: "The scanner was made in Germany, so it is an import."
- "NX (net exports)" → down — why: "NX = EX − IM, and IM rose by $2 million."
- "Y (U.S. GDP)" → same — why: "I rose $2 million and NX fell $2 million. No U.S. production took place."
Explanation: Imports are subtracted because spending on them is already inside C, I or G. The two entries cancel, so U.S. GDP is unchanged.
Review: ps ["Problem Set 3, Question 31"], labs [which-component], decks [disc-gdp]

U3-Q029 · calculation · section U3-S3.2 · goals U3-G7, U3-G9
Prompt: An economy has C = $14 trillion, I = $4 trillion, G = $4 trillion, exports EX = $3 trillion and imports IM = $4 trillion. What is GDP, in trillions of dollars?
Answer: 21
Tolerance: 0
Prefix: "$"
Suffix: " trillion"
Common wrong:
- 22: "That is C + I + G. Add net exports too: NX = EX − IM."
- 25: "You added exports but left out imports. NX = EX − IM."
- 29: "Imports are subtracted, not added: NX = EX − IM = 3 − 4 = −1."
Solution:
- "NX = EX − IM = 3 − 4 = −1."
- "Y = C + I + G + NX = 14 + 4 + 4 + (−1) = 21."
Explanation: Net exports are negative here, so they lower the total. That does not mean imports lowered production; they were already counted in C, I and G.
Review: ps ["Problem Set 3, Question 29"], labs [which-component], decks []

U3-Q030 · name_type · section U3-S3.2 · goals U3-G9
Prompt: Why are imports subtracted in Y = C + I + G + NX?
Choices:
- ✓ "C, I and G include spending on goods made abroad, so imports are subtracted to leave only domestic production" — feedback: "Right. The minus sign removes foreign production that was already swept into C, I and G."
- "Imports lower domestic production, so they are a penalty on GDP" — feedback: "Buying a foreign good does not change anything a U.S. factory produced. What was already counted in C, I and G?"
- "Imports are intermediate goods, which GDP never counts" — feedback: "Many imports are final goods, such as a car bought by a household. The reason is where they were produced."
- "Paying for imports is a factor payment to abroad" — feedback: "Factor payments (wages, profits, rent, interest) matter for GNP. Imports are goods and services bought from abroad."
Explanation: Spending is used to measure production. Because the spending in C, I and G includes foreign-made goods, imports are subtracted so that only domestic production is left.
Review: ps ["Problem Set 3, Question 30", "Problem Set 3, Question 32"], labs [which-component], decks [disc-gdp]

U3-Q031 · spot_flaw · section U3-S3.2 · goals U3-G9
Prompt: Two of these statements about imports are correct. Which one is not?
Statements:
- ✗ FLAWED: "Because imports are subtracted in Y = C + I + G + NX, a country that buys fewer imports will produce more."
- "Imports are subtracted because spending on them is already counted in C, I and G." (sound)
- "Expenditure is used to measure GDP; it does not determine how much is produced." (sound)
Explanation: Every imported good appears twice: in C, I or G as spending and in IM as the correction. If people buy fewer imports, both fall by the same amount, and nothing about domestic production has changed.
Review: ps ["Problem Set 3, Question 31", "Problem Set 3, Question 32"], labs [which-component], decks [disc-gdp]

### Section U3-S3.3: The Income Approach (4)

U3-Q032 · predict_direction · section U3-S3.3 · goals U3-G10
Prompt: This year, firms produce and sell $10 billion more of services to households than last year, and nothing else changes. Mark what happens to each.
Rows:
- "Production of final goods and services" → up — why: "$10 billion more services were produced."
- "Expenditure on final goods and services" → up — why: "Households spent $10 billion more buying them."
- "Income earned by the people who produce them" → up — why: "The $10 billion households paid is paid out as wages, rent, interest and profit."
Explanation: Production, expenditure and income are three ways of counting the same output, so they move together.
Review: ps ["Problem Set 3, Question 33", "Problem Set 3, Question 34"], labs [follow-chain], decks [disc-gdp]

U3-Q033 · name_type · section U3-S3.3 · goals U3-G10
Prompt: The restaurants in a town take in $2 million from diners this year. Which statement about income must be true?
Choices:
- ✓ "$2 million of income is earned by the people who produced the meals and their ingredients" — feedback: "Right. Every dollar diners spend is paid out to someone: workers, landlords, lenders, owners and the suppliers' own workers and owners."
- "Income is less than $2 million, since only wages count as income" — feedback: "Rent, interest and profit are income too. Where does the rest of the $2 million go?"
- "Income is less than $2 million, since diners saved part of their pay" — feedback: "Saving happens before the meal is bought. The question is what the $2 million that was spent becomes."
- "Income is more than $2 million, since the restaurants' suppliers also earn money" — feedback: "The suppliers are paid out of the $2 million. Their income is part of it, not extra."
Explanation: The income approach works because every expenditure for one person is income for another. Spending and income are two sides of the same payments.
Review: ps ["Problem Set 3, Question 33", "Problem Set 3, Question 34"], labs [follow-chain], decks [disc-gdp]

U3-Q034 · calculation · section U3-S3.3 · goals U3-G5, U3-G10
Prompt: A nursery grows plants without buying any inputs and sells them to a landscaper for $150. The landscaper uses the plants in $800 of services for a homeowner. How much income, in total, do the nursery's and the landscaper's production create, in dollars?
Answer: 800
Tolerance: 0
Prefix: "$"
Common wrong:
- 950: "The landscaper's $800 already includes the $150 paid to the nursery. Adding them counts the plants twice."
- 650: "That is only the landscaper's income. The nursery's $150 is income too, for its own workers and owners."
- 150: "That is only the nursery's income. The landscaper's workers and owners earn the rest."
Solution:
- "Nursery: value added $150, paid out as $150 of income."
- "Landscaper: value added $800 − $150 = $650, paid out as $650 of income."
- "Total income = $150 + $650 = $800, the same as the homeowner's spending."
Explanation: Each stage's value added is paid out as income at that stage, so total income equals total value added, which equals spending on the final service.
Review: ps ["Problem Set 3, Question 34"], labs [follow-chain], decks []

U3-Q035 · commit_compare · section U3-S3.3 · goals U3-G10
Prompt: Explain why GDP measures production, expenditure and income at the same time.
Model answer: GDP is the value of the final goods and services produced. Those goods are bought, so spending on them, with unsold goods counted as investment in inventories, adds up to the same value. And every dollar spent is paid to the people who produced the goods, as wages, rent, interest or profit, so total income adds up to the same value too.
Look for:
- "GDP is the value of final goods and services produced."
- "Spending on those goods (with inventory changes in I) equals that value."
- "Every dollar spent is income for someone, so total income equals it too."
Explanation: Production, expenditure and income are three ways of counting the same output, not three different numbers.
Review: ps ["Problem Set 3, Question 33"], labs [follow-chain], decks [disc-gdp]

### Section U3-S4: Limitations of GDP as a Concept (4)

U3-Q036 · classify · section U3-S4 · goals U3-G11
Prompt: How does each change show up in measured GDP?
Categories: ["Raises measured GDP", "Not counted in GDP", "Lowers measured GDP"]
Items:
- "A homeowner stops paying a lawn service and mows her own lawn." → Lowers measured GDP — why: "The lawn service was counted. Mowing your own lawn is nonmarket activity, so it is not."
- "Workers take an extra week of vacation, and slightly less is produced." → Lowers measured GDP — why: "Well-being may rise, but GDP counts output, not leisure, so measured GDP falls."
- "Neighbors volunteer to tutor children for free." → Not counted in GDP — why: "Nothing is sold, so this nonmarket activity is not counted."
- "A street vendor sells food for cash and never reports it." → Not counted in GDP — why: "Unreported sales are part of the informal economy, which GDP misses."
- "A family hires a tutor instead of tutoring their own child." → Raises measured GDP — why: "The same tutoring is now sold, so it is counted."
Explanation: GDP counts reported market production. Changes in well-being that involve no sale, or no reported sale, do not show up the way they should.
Review: ps ["Problem Set 3, Question 35", "Problem Set 3, Question 37"], labs [whats-in-gdp], decks []

U3-Q037 · name_type · section U3-S4 · goals U3-G11
Prompt: A country starts requiring cash-only businesses to report their sales. The next year, measured GDP rises 2%. Did the economy produce 2% more?
Choices:
- ✓ "Not necessarily: some of the rise is production that was already happening but was not reported" — feedback: "Right. Moving activity out of the informal economy raises measured GDP even if production is unchanged."
- "Yes: GDP measures production, so a 2% rise means 2% more output" — feedback: "GDP measures reported production. Was any of this production happening before it was reported?"
- "No: reporting rules cannot change measured GDP" — feedback: "Unreported sales are left out of GDP. What happens to measured GDP when they start being reported?"
- "No: the rise must be due only to higher prices" — feedback: "Prices may matter for nominal GDP, but this change is about which sales get counted at all."
Explanation: The informal economy is real production that GDP misses. When it becomes reported, measured GDP rises even if nothing more is produced.
Review: ps ["Problem Set 3, Question 37"], labs [], decks []

U3-Q038 · spot_flaw · section U3-S4 · goals U3-G11
Prompt: Two of these statements about GDP are correct. Which one is not?
Statements:
- "GDP says nothing about how output is shared among people." (sound)
- ✗ FLAWED: "GDP rose this year, so the typical household must be better off."
- "Housework people do for themselves is not counted in GDP." (sound)
Explanation: GDP is a total. It can rise while most of the gain goes to a few people, so a higher GDP does not tell you how the typical household is doing.
Review: ps ["Problem Set 3, Question 36"], labs [], decks []

U3-Q039 · fill_blank · section U3-S4 · goals U3-G11
Prompt: When people choose to work fewer hours and enjoy more {1}, well-being can rise even though measured GDP falls.
Blanks: {1} accept ["leisure"]
Bank: ["leisure", "income", "investment", "consumption"]
Wrong:
- "income": "Working fewer hours usually lowers income. What do people gain instead?"
- "investment": "Investment is spending on new capital. What do people gain when they work fewer hours?"
- "consumption": "Consumption is spending on goods and services, and it is counted in GDP. What do people gain that GDP leaves out?"
Explanation: GDP counts output, not free time. An increase in leisure raises well-being, but it is not production, so GDP can fall while people are better off.
Review: ps ["Problem Set 3, Question 36"], labs [], decks []