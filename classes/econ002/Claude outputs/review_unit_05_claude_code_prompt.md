# Claude Code prompt: ECON 002 Review App — Unit 5: Inflation

Read CLAUDE.md in full, especially "Course Notation — ECON 002" (including
the "Inflation (Unit 5)" block) and "ECON 002 Review App". The engine
already exists. Do not edit engine.js.

## Task
1. Create classes/econ002/review/units/unit-05.js calling
   REVIEW.registerUnit with the content below, in the CLAUDE.md format.
   Use the content exactly; do not add, drop or reword questions.
2. Add its <script> line to the unit block in index.html, in syllabus
   order (after unit-04.js).
3. Run index.html?selftest and fix any problem in unit-05.js only.
4. Run the CLAUDE.md per-unit checklist and report the result.

Notes on the content below:
- Run this prompt after the eight Unit 5 lab prompts, the Unit 5 lab
  cleanup prompt and the Discussion 6 deck prompt. The labs
  `gdp-deflator` and `costs-of-inflation` are new folders; the other six
  labs keep their existing URLs. If any resource URL below does not
  open, stop and tell me rather than changing it.
- Choice-based questions list the correct choice first, marked ✓. The
  engine shuffles choices, so write them in this order.
- `spot_flaw` statements are marked (sound) or ✗ FLAWED.
- In `predict_direction` rows, "up" / "down" / "same" mean the value
  rises, falls or does not change.
- `calculation` answers may be negative (U5-Q034, U5-Q049); the engine
  must accept a leading minus sign. If it does not, tell me rather than
  changing the question.
- Every scenario uses goods, people and numbers that do not appear in
  the lecture notes, Problem Set 5, the Unit 5 labs, the deck or the
  test bank, so the questions test understanding rather than recall. Do
  not swap in examples from those materials.
- Notation follows the notes and CLAUDE.md: π for inflation, i for the
  nominal interest rate, r for the real interest rate, r = i − π,
  π = %ΔM − %ΔY ("the quantity equation"), P = M ÷ Y when each dollar is
  spent once. No velocity, no MV = PY, no "disinflation", no "ex ante" /
  "ex post", and never "expected inflation is priced into the nominal
  rate".
- The `tap_graph` in U5-Q008 is one path drawn as four straight
  segments, each its own curve through two points. Only the first
  segment carries the label; give the others the same label if the
  engine requires one, but draw the label once.
- Problem Set 5 references use the revised 44-question problem set
  (December 2026). Deck question numbers are not cited; the deck is
  linked by key only.

## Unit
unit: 5
title: "Inflation"

## Goals
U5-G1: Define inflation as an overall increase in prices, measured with the price level, and deflation as an overall fall in prices (π < 0); explain why inflation does not mean every price rises.
U5-G2: Explain what the CPI is and how it is calculated: the cost of a fixed base-year basket at current prices ÷ its cost at base-year prices × 100, so the base year is always 100.
U5-G3: Tell the price level (the CPI) apart from the inflation rate (its percentage change), and calculate inflation from two CPI values.
U5-G4: Explain the three potential problems with the CPI (substitution bias, new goods, unmeasured quality changes) and why each makes the CPI overstate inflation.
U5-G5: Explain what the GDP deflator is and calculate it as 100 × nominal GDP ÷ real GDP.
U5-G6: Calculate the inflation rate from GDP deflator values.
U5-G7: Identify how the CPI and GDP deflator differ: capital goods, imported consumer goods, and a fixed vs. changing basket.
U5-G8: Explain the advantages and disadvantages of the CPI and the GDP deflator.
U5-G9: Explain what the PCE deflator is: the ratio of nominal to real consumer spending (C).
U5-G10: Relate the PCE deflator (a price level) to the inflation rate, in words.
U5-G11: Explain why the Fed prefers the PCE deflator: it covers only consumer spending, including imports (like the CPI), and its basket changes (like the GDP deflator).
U5-G12: Explain what core inflation leaves out (food and energy prices) and why economists use it (those prices are volatile and a considerable portion of the basket).
U5-G13: Relate the price level, the money supply and output (P = M ÷ Y when each dollar is spent once).
U5-G14: Use the quantity equation π = %ΔM − %ΔY: inflation, zero inflation or deflation depending on whether money grows faster than, as fast as, or more slowly than output.
U5-G15: Use r = i − π to find any one of the nominal rate, real rate and inflation from the other two.
U5-G16: Distinguish the nominal interest rate (what the bank pays) from the real interest rate (the increase in purchasing power).
U5-G17: Explain the costs of expected inflation (shoe-leather, menu and tax costs) and of unexpected inflation (redistribution).
U5-G18: Identify who wins and who loses when inflation is unexpectedly high (borrowers win; lenders and people on fixed pensions lose) or unexpectedly low (the reverse).
U5-G19: Explain the costs of deflation: spending is postponed, debt burdens grow in real terms, monetary policy is less effective, wages are hard to cut, and profits shrink.

## Sections
U5-S1: "1 What is Inflation and How is it Measured?"
U5-S1.1.1: "1.1.1 The Consumer Price Index"
U5-S1.2: "1.2 GDP Deflator"
U5-S1.3: "1.3 CPI vs. GDP Deflator"
U5-S1.4: "1.4 Another option: The PCE Deflator"
U5-S1.5: "1.5 Core Inflation"
U5-S2: "2 Where Does Inflation Come From in the Long-Run?"
U5-S3: "3 Inflation and Interest Rates"
U5-S4.1: "4.1 The Costs of Expected Inflation"
U5-S4.2: "4.2 The Costs of Unexpected Inflation"
U5-S4.3: "4.3 The Costs of Deflation"

## Resources
labs:
  same-cart: "Same Cart, New Year", /classes/econ002/inflation/cpi-same-cart/
  cpi-problems: "Is the CPI Overstating Inflation?", /classes/econ002/inflation/cpi-biases/
  gdp-deflator: "Same Economy, New Prices", /classes/econ002/inflation/gdp-deflator/
  measures: "CPI, GDP Deflator or PCE?", /classes/econ002/inflation/cpi-deflator/
  core: "Why Watch Core Inflation?", /classes/econ002/inflation/cpi-weights-core/
  money-prices: "Money, Goods, and Prices", /classes/econ002/inflation/quantity-theory-money/
  interest: "Nominal vs. Real Interest Rates", /classes/econ002/inflation/ex-ante-ex-post/
  costs: "What Does Inflation Cost?", /classes/econ002/inflation/costs-of-inflation/
decks:
  disc-infl: "Discussion 6: Inflation: A Rate, Not a Level", /classes/econ002/discussion/inflation-a-rate-not-a-level/

## Questions

### Section U5-S1: What is Inflation and How is it Measured? (4)

U5-Q001 · name_type · section U5-S1 · goals U5-G1
Prompt: Over one year, the prices of laptops, televisions and airline tickets fall, while rent, groceries and car insurance rise. Overall, the price level rises 3%. Which term describes this economy over the year?
Choices:
- ✓ "Inflation: the overall price level rose, even though some prices fell" — feedback: "Right. Inflation is about the overall level of prices, which rose 3%. Some prices falling does not change that."
- "Deflation, because several prices fell" — feedback: "Deflation is a fall in the overall price level. Here the overall level rose 3%."
- "Neither, because inflation requires every price to rise" — feedback: "Inflation does not require every price to rise. What happened to the overall price level?"
- "Inflation for rent and groceries, deflation for laptops and TVs" — feedback: "Inflation and deflation describe the overall price level, not single goods. Individual prices always move in different directions."
Explanation: The price level is effectively the average level of prices. It can rise while some of the prices in it fall, so an economy can have inflation even when some goods get cheaper.
Review: ps ["Problem Set 5, Question 1"], labs [same-cart], decks [disc-infl]

U5-Q002 · spot_flaw · section U5-S1 · goals U5-G1
Prompt: Two of these statements about inflation reason correctly. Which one does not?
Statements:
- "During an inflation, the price of a particular good can fall." (sound)
- ✗ FLAWED: "Gasoline prices jumped 40% this month, so the economy must be experiencing high inflation."
- "Inflation is measured with the price level, which is effectively the average level of prices." (sound)
Explanation: One price is not the price level. Gasoline could jump while many other prices hold steady or fall, so a large rise in one price says little about inflation. To know whether there is inflation, you need the overall price level.
Review: ps ["Problem Set 5, Question 1"], labs [same-cart], decks [disc-infl]

U5-Q003 · classify · section U5-S1 · goals U5-G1, U5-G3
Prompt: Does each situation describe inflation, deflation, or neither?
Categories: ["Inflation", "Deflation", "Neither"]
Items:
- "The price level rises 2% over the year." → Inflation — why: "An overall increase in prices is inflation."
- "The price level falls 1% over the year, even though some prices rise." → Deflation — why: "An overall fall in the price level is deflation, whatever a few prices do."
- "The price of eggs doubles, while the price level does not change." → Neither — why: "One price is not the price level. With the overall level unchanged, there is neither inflation nor deflation."
- "The inflation rate falls from 5% to 2%." → Inflation — why: "Inflation of 2% is still positive: prices are still rising, just more slowly."
- "The price level ends the year exactly where it started." → Neither — why: "No overall change in prices means the inflation rate is zero."
Explanation: Inflation and deflation describe the direction of the overall price level. A falling inflation rate is still inflation as long as the rate stays positive.
Review: ps ["Problem Set 5, Question 1", "Problem Set 5, Question 9"], labs [same-cart], decks [disc-infl]

U5-Q004 · fill_blank · section U5-S1 · goals U5-G1
Prompt: Inflation is an {1} increase in prices. We measure it using the price {2}, which is effectively the {3} level of prices in the economy. An overall fall in that level is called {4}.
Blanks: {1} accept ["overall"]; {2} accept ["level"]; {3} accept ["average"]; {4} accept ["deflation"]
Bank: ["overall", "individual", "level", "growth", "average", "highest", "deflation", "recession"]
Wrong:
- "individual": "Inflation is not about any one price. It is an increase in prices across the economy."
- "growth": "The measure is a level: how high prices are. Its growth rate is the inflation rate."
- "highest": "The price level reflects all prices together, not the most expensive ones."
- "recession": "A recession is a period of falling output (Unit 1). A fall in the price level is deflation."
Explanation: Inflation is about the overall level of prices, and deflation is the same idea in reverse: the overall level falls.
Review: ps ["Problem Set 5, Question 1"], labs [same-cart], decks [disc-infl]

### Section U5-S1.1.1: The Consumer Price Index (8)

U5-Q005 · name_type · section U5-S1.1.1 · goals U5-G2
Prompt: Suppose the BLS changed the CPI so that each year it priced whatever quantities people actually bought that year. What would go wrong?
Choices:
- ✓ "A rise in the cost of the basket could come from people buying more, not only from higher prices" — feedback: "Right. The CPI holds quantities fixed so that a change in the cost of the basket can only come from prices."
- "The CPI would no longer equal 100 in the base year" — feedback: "In the base year the current and base costs would still be the same number. The problem shows up in later years. What else besides prices could change the basket's cost?"
- "The CPI would start to include capital goods" — feedback: "What goes in the basket is still what consumers buy. The change here is about quantities, not which goods are covered."
- "The cost of the basket could never fall" — feedback: "Costs could still fall. The problem is that you could no longer tell whether a change came from prices or from quantities."
Explanation: The CPI asks how much more the same basket costs. Freezing the quantities at the base year means any change in the cost must come from prices.
Review: ps ["Problem Set 5, Question 6"], labs [same-cart], decks [disc-infl]

U5-Q006 · calculation · section U5-S1.1.1 · goals U5-G2
Prompt: A CPI basket (base year 2020) holds 50 boxes of tea, 12 months of a gym membership and 40 notebooks. In 2020 these cost $4, $40 and $3 each. In 2021 they cost $4.40, $42 and $3.10. What is the CPI in 2021?
Answer: 106
Tolerance: 0.05
Common wrong:
- 848: "That is the cost of the basket in 2021. The CPI compares it with the base-year cost: 100 × current cost ÷ base-year cost."
- 6: "That is how much the CPI rose since 2020 (106 − 100). The question asks for the CPI itself."
- 94.34: "You divided the base-year cost by the current cost. Put the current year's cost on top."
- 1.06: "Multiply the ratio by 100. The base year's CPI is 100, not 1."
Solution:
- "Base-year cost: 50 × $4 + 12 × $40 + 40 × $3 = $200 + $480 + $120 = $800."
- "2021 cost, same quantities: 50 × $4.40 + 12 × $42 + 40 × $3.10 = $220 + $504 + $124 = $848."
- "CPI = 100 × $848 ÷ $800 = 106."
Explanation: The CPI prices the same base-year quantities at each year's prices and compares the cost with the base year, scaled so the base year is 100.
Review: ps ["Problem Set 5, Question 2", "Problem Set 5, Question 3", "Problem Set 5, Question 4"], labs [same-cart], decks [disc-infl]

U5-Q007 · name_type · section U5-S1.1.1 · goals U5-G2
Prompt: In the base year, a typical household bought 50 boxes of tea. This year tea got more expensive, and the household bought 40 boxes. To find this year's CPI, the BLS uses
Choices:
- ✓ "50 boxes at this year's price" — feedback: "Right. The basket keeps the base-year quantity, priced at this year's price."
- "40 boxes at this year's price" — feedback: "That uses this year's quantity. The CPI's basket is fixed at the base year."
- "40 boxes at the base-year price" — feedback: "This year's CPI needs this year's prices, and the base-year quantity."
- "50 boxes at the base-year price" — feedback: "That is the cost of tea in the base year. For this year's CPI, which prices do you need?"
Explanation: Base-year quantities, current-year prices. Because the household actually cut back on tea, this is also where substitution bias comes from.
Review: ps ["Problem Set 5, Question 6", "Problem Set 5, Question 10"], labs [same-cart], decks [disc-infl]

U5-Q008 · tap_graph · section U5-S1.1.1 · goals U5-G3, U5-G1
Prompt: The graph shows an economy's CPI over eight years. Tap the point after which the economy has deflation.
Graph:
  x: { label: "Year", max: 8 }
  y: { label: "CPI", max: 200 }
  curves (one path, drawn as four segments):
    - { label: "CPI", points: [[0,100],[2,140]], style: "solid" }
    - { label: "CPI", points: [[2,140],[4,160]], style: "solid" }
    - { label: "CPI", points: [[4,160],[6,170]], style: "solid" }
    - { label: "CPI", points: [[6,170],[8,150]], style: "solid" }
Targets:
- C at [6,170] — feedback: "Right. After C the CPI falls: the price level is dropping, which is deflation."
- A at [2,140] — feedback: "After A the CPI keeps rising, just less steeply. Inflation fell, but prices were still going up."
- B at [4,160] — feedback: "After B the CPI still rises, more slowly again. Slower inflation is not deflation."
- D at [8,150] — feedback: "D is where the data end. The CPI was already falling before D. Where did it start to fall?"
Answer: C
Explanation: The height of the line is the price level; its steepness is the inflation rate. A flatter rising line is lower inflation. Only a falling line is deflation.
Review: ps ["Problem Set 5, Question 8", "Problem Set 5, Question 9"], labs [same-cart], decks [disc-infl]

U5-Q009 · name_type · section U5-S1.1.1 · goals U5-G3
Prompt: With 2015 as the base year, the CPI was 140 in 2023 and 147 in 2024. Which statement is correct?
Choices:
- ✓ "Inflation in 2024 was 5%" — feedback: "Right. (147 − 140) ÷ 140 = 7 ÷ 140 = 0.05."
- "Inflation in 2024 was 7%" — feedback: "7 is the change in index points. Inflation is a percentage change: divide by last year's CPI."
- "Inflation in 2024 was 47%" — feedback: "47% is how much prices rose since 2015, the base year. Inflation in 2024 compares 2024 with 2023."
- "Prices in 2024 were 147% higher than in 2015" — feedback: "The base year's CPI is 100. How much higher than 100 is 147, in percent?"
Explanation: A CPI value is a price level relative to the base year. The inflation rate for a year is the percentage change from the previous year's CPI: (new − old) ÷ old.
Review: ps ["Problem Set 5, Question 7", "Problem Set 5, Question 8"], labs [same-cart], decks [disc-infl]

U5-Q010 · classify · section U5-S1.1.1 · goals U5-G4
Prompt: Which problem with the CPI, if any, does each story show?
Categories: ["Substitution bias", "Introduction of new goods", "Unmeasured changes in quality", "Not a CPI problem"]
Items:
- "Butter prices jump 30%, and many families switch to margarine." → Substitution bias — why: "Families switch toward a good whose relative price fell. The fixed basket keeps the old amount of butter."
- "Electric scooters that can be rented by the minute appear in cities, a cheaper way to cross town than a taxi." → Introduction of new goods — why: "The scooters were not in the base-year basket, so the gain to riders never shows up in the CPI."
- "This year's refrigerator costs the same as last year's but uses half the electricity." → Unmeasured changes in quality — why: "The same price buys a better refrigerator, so the dollar is worth more, but the CPI may record no change."
- "A visit to the dentist costs 4% more. The visit is the same, and people go as often as before." → Not a CPI problem — why: "Nothing changed but the price: no switching, no new product, no better product. The fixed basket measures this correctly."
Explanation: Each problem is something the fixed basket misses: people switching goods, products that did not exist in the base year, or products that got better. A plain price rise on an unchanged product is measured correctly.
Review: ps ["Problem Set 5, Question 10", "Problem Set 5, Question 11", "Problem Set 5, Question 12"], labs [cpi-problems], decks [disc-infl]

U5-Q011 · spot_flaw · section U5-S1.1.1 · goals U5-G4
Prompt: Two of these statements about the CPI's problems reason correctly. Which one does not?
Statements:
- "Because the CPI's basket is fixed, it misses people switching toward goods whose relative price fell." (sound)
- ✗ FLAWED: "The CPI understates inflation, because it misses new products that make life better."
- "When a product improves but its price stays the same, the value of the dollar has risen, but the CPI may not show it." (sound)
Explanation: The flawed statement gets the problem right and the direction wrong. Missing a new product means missing a gain to consumers, so the true cost of living rose by less than the CPI shows. The CPI overstates inflation, not understates it.
Review: ps ["Problem Set 5, Question 11", "Problem Set 5, Question 13"], labs [cpi-problems], decks [disc-infl]

U5-Q012 · commit_compare · section U5-S1.1.1 · goals U5-G2, U5-G4
Prompt: Explain why the same feature of the CPI, its fixed basket, is both what makes it a measure of prices and the source of substitution bias.
Model answer: The CPI prices the same base-year quantities every year. Because the quantities never change, any change in the cost of the basket must come from prices, so the CPI measures prices and nothing else. But people do change what they buy: when one good's price rises, they buy less of it and more of goods whose relative price fell. The fixed basket keeps counting the old quantities at the new high prices, so the CPI shows a bigger rise in the cost of living than people actually face. That is substitution bias, and it makes the CPI overstate inflation.
Look for:
- "Says the CPI uses the same (base-year) quantities every year."
- "Explains why that isolates prices: quantities can't change the cost of the basket."
- "Explains that people switch away from goods that became relatively more expensive."
- "Concludes that the fixed basket misses the switch, so the CPI overstates the rise in the cost of living."
Explanation: Holding quantities fixed is what lets the CPI measure prices. The cost of that choice is that it cannot follow people when they substitute.
Review: ps ["Problem Set 5, Question 6", "Problem Set 5, Question 10", "Problem Set 5, Question 13"], labs [same-cart, cpi-problems], decks [disc-infl]

### Section U5-S1.2: GDP Deflator (5)

U5-Q013 · name_type · section U5-S1.2 · goals U5-G5
Prompt: Why does dividing nominal GDP by real GDP give a measure of the price level?
Choices:
- ✓ "Both value the same output; nominal uses this year's prices and real uses base-year prices, so their ratio reflects only prices" — feedback: "Right. Same quantities in both, so the only thing that can make them differ is prices."
- "Real GDP is always larger than nominal GDP, so the ratio shows growth" — feedback: "When prices have risen since the base year, nominal GDP is the larger one. And the ratio is about prices, not growth in output."
- "The ratio measures how much more output was produced than in the base year" — feedback: "Real GDP alone tracks output. Nominal and real GDP use the same output, so their ratio cannot measure it."
- "Nominal GDP leaves out inflation, while real GDP includes it" — feedback: "It is the other way around: real GDP holds prices at the base year, so it strips out price changes."
Explanation: Nominal and real GDP value this year's output at two sets of prices. Dividing one by the other cancels the quantities and leaves only the change in prices: GDP deflator = 100 × nominal GDP ÷ real GDP.
Review: ps ["Problem Set 5, Question 14"], labs [gdp-deflator], decks [disc-infl]

U5-Q014 · calculation · section U5-S1.2 · goals U5-G5
Prompt: This year, a country's nominal GDP is $27 trillion and its real GDP is $22.5 trillion. What is the GDP deflator?
Answer: 120
Tolerance: 0.05
Common wrong:
- 83.33: "You divided real GDP by nominal GDP. Nominal GDP goes on top."
- 1.2: "Multiply the ratio by 100. The deflator is scaled so the base year is 100."
- 4.5: "That is the difference between nominal and real GDP. The deflator is a ratio, times 100."
Solution:
- "GDP deflator = 100 × nominal GDP ÷ real GDP."
- "= 100 × 27 ÷ 22.5 = 100 × 1.2 = 120."
Explanation: A deflator of 120 means this year's output costs 20% more at this year's prices than at base-year prices.
Review: ps ["Problem Set 5, Question 14", "Problem Set 5, Question 15"], labs [gdp-deflator], decks [disc-infl]

U5-Q015 · predict_direction · section U5-S1.2 · goals U5-G5, U5-G6
Prompt: Last year is the base year. This year every price in the economy is exactly the same as last year, but the economy produces 5% more of every good. Mark what happens to each, compared with last year.
Rows:
- "Nominal GDP" → up — why: "More output at the same prices is worth more dollars."
- "Real GDP" → up — why: "Real GDP tracks output, and output rose 5%."
- "The GDP deflator" → same — why: "Nominal and real GDP both rose 5%, so their ratio did not change. The deflator only moves when prices move."
Explanation: The deflator is a ratio of nominal to real GDP. When only quantities change, both rise together and the deflator stays put, so measured inflation is zero.
Review: ps ["Problem Set 5, Question 14", "Problem Set 5, Question 16"], labs [gdp-deflator], decks [disc-infl]

U5-Q016 · name_type · section U5-S1.2 · goals U5-G6
Prompt: An economy's GDP deflator was 100 in its base year, 120 five years later, and 126 the year after that. What was inflation in that last year?
Choices:
- ✓ "5%" — feedback: "Right. (126 − 120) ÷ 120 = 6 ÷ 120 = 0.05."
- "6%" — feedback: "6 is the change in index points. Divide it by last year's deflator."
- "26%" — feedback: "26% is the rise since the base year. Inflation compares this year with last year."
- "126%" — feedback: "126 is the price level, not a rate. Inflation is the percentage change in it."
Explanation: The GDP deflator is a price level. Inflation measured by the deflator is its percentage change from one year to the next.
Review: ps ["Problem Set 5, Question 16", "Problem Set 5, Question 17"], labs [gdp-deflator], decks [disc-infl]

U5-Q017 · connect_units · section U5-S1.2 · goals U5-G5 · units [3, 5]
Prompt: In Unit 3, real GDP values each year's output at base-year prices so that only quantities can change it. How does the GDP deflator use that idea?
Choices:
- ✓ "It compares nominal GDP with real GDP: real GDP strips out price changes, so the gap between them is the change in prices" — feedback: "Right. The deflator turns the nominal–real gap from Unit 3 into a measure of the price level."
- "It replaces real GDP as the measure of how much is produced" — feedback: "Real GDP still measures output. The deflator measures prices."
- "It adds nominal and real GDP to measure total spending" — feedback: "Adding them has no meaning. The deflator divides one by the other."
- "It uses real GDP to measure how much more was produced than in the base year" — feedback: "That is what real GDP growth tells you. The deflator uses nominal and real GDP together to isolate prices."
Explanation: Unit 3 fixed prices to measure quantities. The GDP deflator uses the same two numbers the other way around: comparing output at current and base-year prices measures how much prices changed.
Review: ps ["Problem Set 5, Question 14"], labs [gdp-deflator], decks [disc-infl]
Extra notes: ["Unit 3 notes, Section 2: Measuring Output: How do we determine how much was produced?"]

### Section U5-S1.3: CPI vs. GDP Deflator (4)

U5-Q018 · classify · section U5-S1.3 · goals U5-G7
Prompt: Does each price appear in the CPI, the GDP deflator, both, or neither?
Categories: ["CPI only", "GDP deflator only", "Both", "Neither"]
Items:
- "A household buys a sofa made in North Carolina." → Both — why: "Consumers buy it, so it is in the CPI. It was produced here, so it is part of GDP."
- "A hospital buys an MRI machine made in Wisconsin." → GDP deflator only — why: "It is a capital good produced here: part of GDP, but not something consumers buy."
- "A household buys a bicycle made in Taiwan." → CPI only — why: "Consumers buy it, so it is in the CPI. It was made abroad, so it is not part of GDP."
- "A trucking company buys new trucks made in Sweden." → Neither — why: "It is a capital good, so not in the CPI, and it was made abroad, so not in the GDP deflator."
- "A family pays a local plumber to fix a leak." → Both — why: "A consumer service produced here passes both tests."
Explanation: Two questions decide every case: did consumers buy it (CPI), and was it produced in this country (GDP deflator)?
Review: ps ["Problem Set 5, Question 18", "Problem Set 5, Question 19"], labs [measures], decks [disc-infl]

U5-Q019 · predict_direction · section U5-S1.3 · goals U5-G7, U5-G11
Prompt: This year the prices of imported consumer goods rise sharply, and every other price stays the same. Mark what happens to each index.
Rows:
- "CPI" → up — why: "Imported consumer goods are in the CPI basket."
- "GDP deflator" → same — why: "The GDP deflator covers only what is produced in this country, so import prices do not enter it."
- "PCE deflator" → up — why: "Like the CPI, the PCE deflator covers consumer spending, imports included."
Explanation: Import prices reach the consumer measures, the CPI and the PCE deflator, but not the GDP deflator, which measures the prices of domestic production.
Review: ps ["Problem Set 5, Question 19"], labs [measures], decks [disc-infl]

U5-Q020 · spot_flaw · section U5-S1.3 · goals U5-G8
Prompt: Two of these statements weigh the CPI and the GDP deflator correctly. Which one does not?
Statements:
- "The CPI's fixed basket shows how much more the same purchases cost, but it misses people substituting." (sound)
- "The GDP deflator's basket changes every year, but it includes goods households never buy." (sound)
- ✗ FLAWED: "The GDP deflator is the better measure of the cost of living, because it covers more goods than the CPI."
Explanation: Covering more goods is not an advantage for measuring the cost of living. The extra goods are capital goods that households don't buy, and the GDP deflator leaves out imported consumer goods that they do buy.
Review: ps ["Problem Set 5, Question 20", "Problem Set 5, Question 21", "Problem Set 5, Question 22"], labs [measures], decks [disc-infl]

U5-Q021 · name_type · section U5-S1.3 · goals U5-G8
Prompt: A retiree wants a price index that tracks the prices of what she buys, including imported goods. Choosing between only the CPI and the GDP deflator, which fits better, and what is its drawback?
Choices:
- ✓ "The CPI; but its fixed basket misses her switching to cheaper goods" — feedback: "Right. The CPI covers consumer purchases, imports included. Its weakness is the fixed basket."
- "The GDP deflator; but it leaves out services" — feedback: "The GDP deflator includes services produced here. Its real problem for her is that it includes capital goods and leaves out imports."
- "The GDP deflator; but its basket never changes" — feedback: "The GDP deflator's basket changes every year. And it leaves out the imported goods she buys."
- "The CPI; but it includes capital goods she never buys" — feedback: "The CPI covers only consumer purchases. Capital goods are in the GDP deflator."
Explanation: Each measure has a strength the other lacks: the CPI covers what consumers buy, the GDP deflator has a basket that changes. That is why the PCE deflator, which has both, is a third option.
Review: ps ["Problem Set 5, Question 21", "Problem Set 5, Question 22"], labs [measures], decks [disc-infl]

### Section U5-S1.4: Another option: The PCE Deflator (5)

U5-Q022 · connect_units · section U5-S1.4 · goals U5-G9 · units [3, 5]
Prompt: In Unit 3, GDP = C + I + G + NX. The PCE deflator compares nominal and real values of which part?
Choices:
- ✓ "C: personal consumption expenditures" — feedback: "Right. The PCE deflator is nominal consumer spending divided by real consumer spending."
- "I: investment" — feedback: "Investment goods such as equipment are capital goods. The PCE deflator covers only what households buy."
- "G: government purchases" — feedback: "Government purchases are not consumer spending. The name says which part: personal consumption expenditures."
- "All of GDP" — feedback: "Nominal ÷ real for all of GDP is the GDP deflator. The PCE deflator uses only one part."
Explanation: The PCE deflator is built like the GDP deflator, but only for consumption (C), so it covers what households buy, including imports, with a basket that changes over time.
Review: ps ["Problem Set 5, Question 23"], labs [measures], decks [disc-infl]
Extra notes: ["Unit 3 notes, Section 3.2: The Expenditure Approach"]

U5-Q023 · name_type · section U5-S1.4 · goals U5-G11
Prompt: A central bank wants a price index with two features: it covers only what households buy, imports included, and its basket updates as people change what they buy. Which index fits?
Choices:
- ✓ "The PCE deflator" — feedback: "Right. That combination is exactly why the Fed prefers the PCE deflator."
- "The CPI" — feedback: "The CPI covers what households buy, imports included, but its basket is fixed."
- "The GDP deflator" — feedback: "Its basket changes, but it includes capital goods and leaves out imports."
- "Core inflation" — feedback: "Core inflation is a version of the CPI without food and energy. Its basket is still fixed."
Explanation: The PCE deflator takes the CPI's coverage (consumer spending, including imports) and the GDP deflator's changing basket.
Review: ps ["Problem Set 5, Question 24"], labs [measures], decks [disc-infl]

U5-Q024 · fill_blank · section U5-S1.4 · goals U5-G9, U5-G11
Prompt: The PCE deflator is like the CPI because it includes only {1} spending, including {2} goods. It is like the GDP deflator because its basket {3} over time.
Blanks: {1} accept ["consumer"]; {2} accept ["imported"]; {3} accept ["changes"]
Bank: ["consumer", "government", "imported", "capital", "changes", "stays fixed"]
Wrong:
- "government": "Government purchases are not part of the PCE. It covers what households buy."
- "capital": "Capital goods are bought by businesses. The PCE deflator, like the CPI, leaves them out."
- "stays fixed": "A fixed basket is the CPI's feature. The PCE deflator shares the GDP deflator's changing basket."
Explanation: The PCE deflator combines the positive attributes of both other measures, which is why the Fed prefers it.
Review: ps ["Problem Set 5, Question 23", "Problem Set 5, Question 24"], labs [measures], decks [disc-infl]

U5-Q025 · name_type · section U5-S1.4 · goals U5-G10, U5-G3
Prompt: The PCE deflator rose from 125 last year to 130 this year. A classmate says, "PCE inflation was 30%." What went wrong?
Choices:
- ✓ "She treated the price level as an inflation rate; inflation is the percentage change, 5 ÷ 125 = 4%" — feedback: "Right. 130 is a price level relative to the base year. This year's inflation compares 130 with 125."
- "Nothing; she is right" — feedback: "30% is how far prices are above the base year, which could be many years ago. Inflation compares this year with last year."
- "She should have used the CPI, because the PCE deflator does not measure inflation" — feedback: "The PCE deflator is a price level, like the CPI, and inflation is its percentage change. It is the Fed's preferred measure of inflation."
- "She should have subtracted: 130 − 125 = 5%" — feedback: "5 is the change in index points. A percentage change divides by the starting value, 125."
Explanation: The CPI, the GDP deflator and the PCE deflator are all price levels. An inflation rate is the percentage change in one of them from one year to the next.
Review: ps ["Problem Set 5, Question 25"], labs [measures], decks [disc-infl]

U5-Q026 · predict_direction · section U5-S1.4 · goals U5-G10
Prompt: An economy's PCE deflator goes from 100 to 103 in the first year and from 103 to 105 in the second year. Compared with the first year, mark what happens in the second year.
Rows:
- "The price level of consumer spending" → up — why: "The PCE deflator rose again, from 103 to 105."
- "PCE inflation" → down — why: "Inflation was 3% in the first year and 2 ÷ 103 ≈ 1.9% in the second: prices rose, but more slowly."
Explanation: A price level and its inflation rate can move in opposite directions: the level keeps rising while the rate at which it rises falls.
Review: ps ["Problem Set 5, Question 9", "Problem Set 5, Question 25"], labs [measures], decks [disc-infl]

### Section U5-S1.5: Core Inflation (4)

U5-Q027 · classify · section U5-S1.5 · goals U5-G12
Prompt: Would each price change be counted in core inflation, or left out?
Categories: ["Counted in core inflation", "Left out of core inflation"]
Items:
- "Electricity bills rise 15%." → Left out of core inflation — why: "Electricity is energy, and core inflation excludes energy prices."
- "Grocery prices rise 6%." → Left out of core inflation — why: "Groceries are food, and core inflation excludes food prices."
- "Rents rise 4%." → Counted in core inflation — why: "Rent is neither food nor energy, so it stays in core inflation."
- "Heating oil prices fall 20%." → Left out of core inflation — why: "Heating oil is energy. Falls are left out just like rises."
- "Car insurance premiums rise 8%." → Counted in core inflation — why: "Insurance is neither food nor energy, so it stays in."
Explanation: Core inflation is the same calculation with food and energy prices removed. Everything else stays in.
Review: ps ["Problem Set 5, Question 26"], labs [core], decks []

U5-Q028 · predict_direction · section U5-S1.5 · goals U5-G12
Prompt: A cold snap sends natural gas and heating oil prices up sharply this month. All other prices rise at their usual pace. Compared with last month, mark what happens to each.
Rows:
- "Headline inflation this month" → up — why: "Headline inflation includes energy, and energy prices jumped."
- "Core inflation this month" → same — why: "Core inflation leaves out energy, and every other price rose at its usual pace."
Explanation: A swing in food or energy prices moves headline inflation but not core inflation. That is why economists watch core inflation to see the underlying trend.
Review: ps ["Problem Set 5, Question 27"], labs [core], decks []

U5-Q029 · spot_flaw · section U5-S1.5 · goals U5-G12
Prompt: Two of these statements about core inflation are correct. Which one is not?
Statements:
- "Core inflation leaves out food and energy because their prices are volatile." (sound)
- "Food and energy are a considerable share of the basket, so their swings move headline inflation." (sound)
- ✗ FLAWED: "Because core inflation leaves out food and energy, it is a better measure of how much households' cost of living rose."
Explanation: Households really do pay for food and energy, so leaving them out cannot make a better cost-of-living measure. Core inflation is a tool for seeing the trend underneath the noise, not a measure of what households pay.
Review: ps ["Problem Set 5, Question 27"], labs [core], decks []

U5-Q030 · name_type · section U5-S1.5 · goals U5-G12
Prompt: Rent is a large share of the CPI basket. Why don't economists leave rent out of core inflation too?
Choices:
- ✓ "Rents change fairly steadily rather than jumping around, so they don't hide the trend" — feedback: "Right. Core inflation removes prices that are volatile, not prices that are simply large."
- "Households spend very little on rent" — feedback: "Rent is a large share of the basket. Size alone is not the reason to remove a price."
- "Rent is not part of the CPI" — feedback: "Rent is in the CPI, and it is one of its largest parts."
- "Rent is counted as an energy price" — feedback: "Rent is housing, not energy. Core inflation leaves out food and energy only."
Explanation: Core inflation leaves out prices that are both volatile and a considerable share of the basket. A large but steady price, like rent, shows the trend rather than hiding it.
Review: ps ["Problem Set 5, Question 27"], labs [core], decks []

### Section U5-S2: Where Does Inflation Come From in the Long-Run? (7)

U5-Q031 · calculation · section U5-S2 · goals U5-G13
Prompt: In an economy, each dollar is spent exactly once. It produces 250 goods, and the money supply is $1,500. What is the average price of a good, in dollars?
Answer: 6
Tolerance: 0
Prefix: "$"
Common wrong:
- 0.17: "You divided goods by money. The price is dollars per good: money ÷ goods."
- 1750: "Adding money and goods does not give a price. All $1,500 is spent on 250 goods."
- 375000: "Multiplying gives a huge number. The price is dollars per good: divide."
Solution:
- "Each dollar is spent once, so all $1,500 is spent on the 250 goods."
- "P = M ÷ Y = $1,500 ÷ 250 = $6."
Explanation: When each dollar is spent exactly once, the value of everything bought equals the money supply, so the average price is money divided by goods.
Review: ps ["Problem Set 5, Question 28"], labs [money-prices], decks [disc-infl]

U5-Q032 · predict_direction · section U5-S2 · goals U5-G13
Prompt: Each dollar is spent exactly once. The money supply rises 50%, and the number of goods produced also rises 50%. Mark what happens to each.
Rows:
- "The average price of a good" → same — why: "P = M ÷ Y, and both rose by the same proportion, so the ratio is unchanged."
- "Total dollars spent" → up — why: "Every dollar is spent once, so total spending rises with the money supply."
- "Number of goods bought" → up — why: "Output rose 50%, and all of it is bought."
Explanation: More money raises prices only if the number of goods does not keep up. When money and goods grow together, the extra dollars have extra goods to buy, and prices stay the same.
Review: ps ["Problem Set 5, Question 28"], labs [money-prices], decks [disc-infl]

U5-Q033 · name_type · section U5-S2 · goals U5-G13
Prompt: Each dollar is spent exactly once. An economy has $900 of money and produces 300 goods. A drought cuts output to 200 goods, and the money supply does not change. What happens to the average price?
Choices:
- ✓ "It rises from $3 to $4.50" — feedback: "Right. The same $900 is now spent on fewer goods: $900 ÷ 200 = $4.50."
- "It stays at $3" — feedback: "The money supply is the same, but there are fewer goods to spend it on. What happens to dollars per good?"
- "It falls from $3 to $2" — feedback: "Fewer goods with the same money means more dollars per good, not fewer."
- "It rises from $3 to $6" — feedback: "Check the arithmetic: $900 ÷ 200 goods."
Explanation: P = M ÷ Y. Prices rise when money grows faster than output, and that includes output falling while money stays the same.
Review: ps ["Problem Set 5, Question 28"], labs [money-prices], decks [disc-infl]

U5-Q034 · calculation · section U5-S2 · goals U5-G14
Prompt: Over the long run, the money supply grows 4% a year and real output grows 6% a year. What is the inflation rate, in percent? (If it is negative, type a minus sign.)
Answer: -2
Tolerance: 0
Suffix: "%"
Common wrong:
- 2: "Check the order: π = %ΔM − %ΔY, money growth minus output growth. Output grows faster here, so the answer is negative."
- 10: "Output growth pulls inflation down. Subtract it; don't add it."
- 4: "That is money growth alone. Output growth matters too."
Solution:
- "π = %ΔM − %ΔY."
- "π = 4% − 6% = −2%."
- "Output grows faster than money, so the price level falls: deflation."
Explanation: When goods grow faster than the money spent on them, each dollar buys more, so prices fall.
Review: ps ["Problem Set 5, Question 29", "Problem Set 5, Question 30"], labs [money-prices], decks [disc-infl]

U5-Q035 · classify · section U5-S2 · goals U5-G14
Prompt: For each long-run growth pair, does the quantity equation predict inflation, stable prices or deflation?
Categories: ["Inflation", "Stable prices", "Deflation"]
Items:
- "Money grows 5%; output grows 2%." → Inflation — why: "π = 5% − 2% = 3%."
- "Money grows 3%; output grows 3%." → Stable prices — why: "π = 3% − 3% = 0."
- "Money grows 1%; output grows 4%." → Deflation — why: "π = 1% − 4% = −3%."
- "Money does not grow; output grows 2%." → Deflation — why: "π = 0% − 2% = −2%: more goods, the same money."
- "Money grows 6%; output shrinks 1%." → Inflation — why: "π = 6% − (−1%) = 7%: more money chasing fewer goods."
Explanation: Compare the two growth rates. Money growing faster than output means inflation; equal growth means stable prices; output growing faster means deflation.
Review: ps ["Problem Set 5, Question 29", "Problem Set 5, Question 30", "Problem Set 5, Question 31"], labs [money-prices], decks [disc-infl]

U5-Q036 · spot_flaw · section U5-S2 · goals U5-G14
Prompt: Two of these statements use the quantity equation correctly. Which one does not?
Statements:
- "If output grows 3% a year, money growth of 3% a year keeps prices stable on average." (sound)
- ✗ FLAWED: "Money growth causes inflation, so an economy whose money supply grows 5% a year must have 5% inflation."
- "Prices can fall even while the money supply grows, if output grows faster." (sound)
Explanation: Money growth is only half the equation. Inflation is money growth minus output growth, so 5% money growth gives 5% inflation only if output does not grow at all.
Review: ps ["Problem Set 5, Question 29", "Problem Set 5, Question 31"], labs [money-prices], decks [disc-infl]

U5-Q037 · commit_compare · section U5-S2 · goals U5-G13, U5-G14
Prompt: A country's money supply grows 10% a year. Explain why its prices do not necessarily rise 10% a year, and under what condition they would.
Model answer: Prices depend on money relative to the goods it is spent on. If output also grows, the extra money has extra goods to buy, so prices rise by less than 10%. In the long run inflation is money growth minus output growth, π = %ΔM − %ΔY. For example, with output growing 3% a year, inflation would be about 7%. Prices would rise 10% a year only if output did not grow at all.
Look for:
- "Says prices depend on money relative to output (goods), not money alone."
- "Uses π = %ΔM − %ΔY."
- "Gives the condition: inflation equals 10% only if output growth is zero."
- "Optional: an example, such as 3% output growth giving 7% inflation."
Explanation: The quantity equation is about two growth rates. More money raises prices only to the extent that it outpaces the growth of goods.
Review: ps ["Problem Set 5, Question 28", "Problem Set 5, Question 29", "Problem Set 5, Question 31"], labs [money-prices], decks [disc-infl]

### Section U5-S3: Inflation and Interest Rates (5)

U5-Q038 · calculation · section U5-S3 · goals U5-G15
Prompt: A certificate of deposit pays a nominal interest rate of 4.5% a year. Inflation over the year is 3%. What is the real interest rate, in percent?
Answer: 1.5
Tolerance: 0.05
Suffix: "%"
Common wrong:
- 7.5: "The real rate subtracts inflation from the nominal rate: r = i − π."
- -1.5: "Check the order: r = i − π, the nominal rate minus inflation."
- 4.5: "That is the nominal rate, what the bank pays. Subtract inflation to get the real rate."
Solution:
- "r = i − π."
- "r = 4.5% − 3% = 1.5%."
Explanation: The real interest rate is the increase in purchasing power: the nominal rate minus inflation.
Review: ps ["Problem Set 5, Question 32", "Problem Set 5, Question 34"], labs [interest], decks [disc-infl]

U5-Q039 · name_type · section U5-S3 · goals U5-G16
Prompt: Your savings account pays 3% a year. Over the year, prices rise 5%. Your statement shows more dollars than a year ago. Are you better off?
Choices:
- ✓ "No: you can buy about 2% less than a year ago" — feedback: "Right. r = 3% − 5% = −2%. You have more dollars, but each buys less."
- "Yes: you have 3% more dollars" — feedback: "3% is the nominal rate: more dollars. What matters is what those dollars can buy."
- "Yes: your real return is 8%" — feedback: "The real rate subtracts inflation: 3% − 5%."
- "You are exactly as well off, because the two rates cancel" — feedback: "They would cancel only if both were 5%. Here prices rose faster than your balance."
Explanation: The nominal rate counts dollars; the real rate counts purchasing power. When inflation is higher than the nominal rate, the real rate is negative and savers lose purchasing power.
Review: ps ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs [interest], decks [disc-infl]

U5-Q040 · predict_direction · section U5-S3 · goals U5-G15
Prompt: A savings account's nominal interest rate stays at 6% a year. Inflation rises from 2% to 4%. Mark what happens to each.
Rows:
- "The nominal interest rate" → same — why: "The bank still pays 6%."
- "The real interest rate" → down — why: "r = i − π falls from 4% to 2%."
- "How fast the saver's purchasing power grows" → down — why: "That growth is the real rate, which fell."
Explanation: With the nominal rate fixed, higher inflation takes a bigger bite out of each year's interest, so the real rate falls.
Review: ps ["Problem Set 5, Question 32", "Problem Set 5, Question 33"], labs [interest], decks [disc-infl]

U5-Q041 · fill_blank · section U5-S3 · goals U5-G16, U5-G15
Prompt: The interest rate the bank pays is the {1} interest rate. The increase in your purchasing power is the {2} interest rate. When inflation is higher than the rate the bank pays, the second of these is {3}.
Blanks: {1} accept ["nominal"]; {2} accept ["real"]; {3} accept ["negative"]
Bank: ["nominal", "real", "core", "negative", "positive", "zero"]
Wrong:
- "core": "Core is a kind of inflation measure, not an interest rate."
- "positive": "r = i − π. If π is bigger than i, what is the sign of r?"
- "zero": "The real rate is zero only when inflation exactly equals the nominal rate."
Explanation: r = i − π. The nominal rate counts dollars; the real rate counts what those dollars can buy, and it turns negative when prices rise faster than the nominal rate.
Review: ps ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs [interest], decks [disc-infl]

U5-Q042 · spot_flaw · section U5-S3 · goals U5-G15, U5-G16
Prompt: Two of these statements about interest rates reason correctly. Which one does not?
Statements:
- "A real interest rate can be negative even when the nominal rate is positive." (sound)
- "If inflation is zero, the nominal and real interest rates are equal." (sound)
- ✗ FLAWED: "A higher nominal interest rate always means savers gain more purchasing power."
Explanation: Purchasing power grows at the real rate, r = i − π, so it depends on inflation too. An account paying 8% when inflation is 9% leaves a saver worse off than one paying 4% when inflation is 1%.
Review: ps ["Problem Set 5, Question 33", "Problem Set 5, Question 35"], labs [interest], decks [disc-infl]

### Section U5-S4.1: The Costs of Expected Inflation (4)

U5-Q043 · classify · section U5-S4.1 · goals U5-G17
Prompt: Each story takes place while inflation is high but fully expected. Which cost of expected inflation does each show?
Categories: ["Shoe-leather cost", "Menu cost", "Tax cost"]
Items:
- "A vending-machine company reprograms thousands of machines each time its prices go up." → Menu cost — why: "Reprogramming machines is a cost of changing prices."
- "With prices rising fast, a shop owner deposits each day's cash every afternoon instead of once a week." → Shoe-leather cost — why: "Cash loses value while it sits, so she holds less of it, at the cost of extra trips."
- "A saver's interest only keeps up with prices, yet she pays income tax on all of it." → Tax cost — why: "The tax law treats the interest as a gain, even though her purchasing power did not grow."
- "An online store pays staff to update thousands of listed prices every quarter." → Menu cost — why: "Updating listed prices is a cost of changing prices."
Explanation: Shoe-leather costs come from holding less money, menu costs from changing prices, and tax costs from tax laws that ignore inflation. None needs anyone to be surprised.
Review: ps ["Problem Set 5, Question 36", "Problem Set 5, Question 37", "Problem Set 5, Question 38"], labs [costs], decks []

U5-Q044 · name_type · section U5-S4.1 · goals U5-G17
Prompt: Inflation has been a steady 8% a year for a decade, and everyone expects it to continue. Which cost of inflation would this economy still face?
Choices:
- ✓ "Firms keep paying to change their prices" — feedback: "Right. Menu costs, like shoe-leather and tax costs, arise even when inflation is fully expected."
- "Lenders keep losing purchasing power to borrowers" — feedback: "That transfer comes from inflation turning out different from what people expected. Here nobody is surprised."
- "Retirees on fixed pensions are caught off guard by rising prices" — feedback: "Being caught off guard requires a surprise. This inflation is steady and expected."
- "None: inflation that everyone expects has no costs" — feedback: "Some costs remain even when everyone sees the inflation coming. Think about what firms must keep doing as prices rise."
Explanation: The notes split the costs of inflation in two. Expected inflation still brings shoe-leather, menu and tax costs; the redistribution between borrowers and lenders comes from the unexpected part.
Review: ps ["Problem Set 5, Question 37", "Problem Set 5, Question 42"], labs [costs], decks []

U5-Q045 · spot_flaw · section U5-S4.1 · goals U5-G17
Prompt: Two of these statements about expected inflation are correct. Which one is not?
Statements:
- "Shoe-leather costs arise because money loses value while you hold it." (sound)
- ✗ FLAWED: "If everyone expects the inflation, it costs nothing, because people can plan around it."
- "Tax laws that ignore inflation can tax gains that only keep up with prices." (sound)
Explanation: Planning around inflation is itself costly. People hold less cash (shoe-leather costs), firms keep changing prices (menu costs), and tax laws still tax gains that only reflect rising prices.
Review: ps ["Problem Set 5, Question 36", "Problem Set 5, Question 38"], labs [costs], decks []

U5-Q046 · predict_direction · section U5-S4.1 · goals U5-G17
Prompt: Inflation rises from 2% to 10% a year, and everyone expects it to stay at 10%. Mark what happens to each.
Rows:
- "How much cash people choose to hold" → down — why: "Money now loses value faster, so people hold less of it."
- "How often firms change their prices" → up — why: "Prices have to be updated more often to keep up."
- "Shoe-leather costs" → up — why: "Holding less cash means more trips and more time managing money."
Explanation: Even fully expected inflation changes behavior: people economize on money and firms change prices more often, and both cost real time and resources.
Review: ps ["Problem Set 5, Question 36", "Problem Set 5, Question 37"], labs [costs], decks []

### Section U5-S4.2: The Costs of Unexpected Inflation (5)

U5-Q047 · classify · section U5-S4.2 · goals U5-G18
Prompt: Inflation turns out much higher than everyone expected. Does each one gain or lose?
Categories: ["Gains", "Loses"]
Items:
- "A credit union that made fixed-rate car loans" → Loses — why: "A lender: it is repaid in dollars worth less than it expected."
- "A couple repaying a fixed-rate home loan" → Gains — why: "Borrowers repay in dollars that are worth less than they expected."
- "A retired teacher with a pension fixed at $3,100 a month" → Loses — why: "The payment is fixed, but the cost of living rises faster than expected."
- "A saver holding a bond that pays a fixed interest rate" → Loses — why: "A bondholder is a lender, repaid in less valuable dollars."
- "A city that borrowed for a new bridge at a fixed rate" → Gains — why: "A borrower, repaying in dollars worth less than expected."
Explanation: Unexpectedly high inflation helps borrowers and hurts lenders, because loans are repaid in dollars that buy less than either side expected. Anyone with a fixed income, like a pension, loses too.
Review: ps ["Problem Set 5, Question 39", "Problem Set 5, Question 40"], labs [interest, costs], decks [disc-infl]

U5-Q048 · name_type · section U5-S4.2 · goals U5-G18
Prompt: A lender and a borrower agree on a loan at 5%, both expecting 3% inflation. Inflation turns out to be 1%. Who comes out ahead?
Choices:
- ✓ "The lender" — feedback: "Right. Inflation was lower than expected, so each dollar repaid buys more than either side expected. The real rate is 4%, not 2%."
- "The borrower" — feedback: "Borrowers gain when inflation is higher than expected. Here it was lower. Are the dollars repaid worth more or less than expected?"
- "Neither: the loan was repaid in full" — feedback: "The dollars were repaid, but they buy more than both sides planned on. Who benefits from that?"
- "Both, because inflation fell" — feedback: "A surprise moves purchasing power from one side to the other. It can't help both."
Explanation: Unexpectedly low inflation is the reverse of unexpectedly high inflation: it helps lenders and hurts borrowers.
Review: ps ["Problem Set 5, Question 41"], labs [interest, costs], decks [disc-infl]

U5-Q049 · calculation · section U5-S4.2 · goals U5-G15, U5-G18
Prompt: A loan is made at a nominal interest rate of 7%. Both sides expect 3% inflation. Inflation turns out to be 9%. What real interest rate did the lender actually earn, in percent? (If it is negative, type a minus sign.)
Answer: -2
Tolerance: 0
Suffix: "%"
Common wrong:
- 4: "That is the real rate both sides expected (7% − 3%). Use the inflation that actually happened."
- 2: "Check the order: r = i − π = 7% − 9%."
- 16: "The real rate subtracts inflation from the nominal rate; it doesn't add them."
Solution:
- "r = i − π, using the inflation that actually happened."
- "r = 7% − 9% = −2%."
- "The lender expected +4% and got −2%: the surprise moved 6 percentage points of real return to the borrower."
Explanation: Unexpectedly high inflation lowers the real rate the lender earns, below what both sides expected, and the borrower gains what the lender loses.
Review: ps ["Problem Set 5, Question 32", "Problem Set 5, Question 39"], labs [interest], decks [disc-infl]

U5-Q050 · spot_flaw · section U5-S4.2 · goals U5-G18
Prompt: Two of these statements about unexpectedly high inflation are correct. Which one is not?
Statements:
- "It helps borrowers, because they repay in less valuable dollars." (sound)
- ✗ FLAWED: "It hurts everyone with a loan, borrowers and lenders alike, because prices are higher."
- "It harms people on fixed pensions, because their payments buy less." (sound)
Explanation: A loan has two sides, and a surprise moves purchasing power from one to the other. The borrower repays dollars that are worth less, which is a gain for the borrower and a loss for the lender.
Review: ps ["Problem Set 5, Question 39", "Problem Set 5, Question 40"], labs [interest, costs], decks [disc-infl]

U5-Q051 · commit_compare · section U5-S4.2 · goals U5-G18, U5-G15
Prompt: A grandparent lends a grandchild $10,000 at a fixed 4% a year. Then inflation turns out much higher than either of them expected. Explain who comes out ahead, and why.
Model answer: The grandchild, the borrower, comes out ahead. The repayment is fixed in dollars, but with inflation higher than expected, those dollars buy less than both of them planned. The real interest rate, r = i − π, ends up lower than they expected, and could even be negative. So the grandparent, the lender, gets back less purchasing power than expected, and the grandchild repays less in real terms.
Look for:
- "Names the borrower (grandchild) as the winner and the lender (grandparent) as the loser."
- "Says the repayment is fixed in dollars, and those dollars are worth less."
- "Uses r = i − π: the real rate is lower than expected."
- "Says it is the surprise (inflation higher than expected) that shifts purchasing power."
Explanation: Unexpectedly high inflation helps borrowers and hurts lenders, because the borrower pays back in less valuable dollars.
Review: ps ["Problem Set 5, Question 39", "Problem Set 5, Question 42"], labs [interest, costs], decks [disc-infl]

### Section U5-S4.3: The Costs of Deflation (4)

U5-Q052 · predict_direction · section U5-S4.3 · goals U5-G19
Prompt: Prices start falling 3% a year, and people expect them to keep falling. Mark what happens to each.
Rows:
- "The real burden of a debt fixed in dollars" → up — why: "Each dollar repaid buys more than when it was borrowed."
- "Households' willingness to buy a car now rather than later" → down — why: "If the car will be cheaper next year, waiting pays."
- "Profits of a firm that bought its materials last year" → down — why: "It sells for less, but its costs were paid at the old, higher prices."
Explanation: Deflation is not simply good news. It raises the real burden of debts, gives buyers a reason to wait, and squeezes firms whose costs were set before prices fell.
Review: ps ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs [costs], decks [disc-infl]

U5-Q053 · classify · section U5-S4.3 · goals U5-G19
Prompt: Prices are falling. Which cost of deflation does each story show?
Categories: ["Spending gets postponed", "Debt burden grows", "Wages are hard to cut", "Profits shrink"]
Items:
- "A bakery bought its flour last month. This month bread sells for less, but the flour already cost what it cost." → Profits shrink — why: "Revenue falls with prices, while costs were incurred ahead of time."
- "A family delays buying a new washing machine, expecting it to be cheaper next spring." → Spending gets postponed — why: "When prices are expected to fall, waiting is rewarded."
- "A city owes $50 million on bonds. As prices fall, repaying it costs taxpayers more goods and services than before." → Debt burden grows — why: "The debt is fixed in dollars, and each dollar is worth more."
- "A factory's revenue falls with prices, but its workers refuse any pay cut." → Wages are hard to cut — why: "Pay does not easily follow prices down."
Explanation: The notes list five costs of deflation. Four of them are about plans and contracts written in dollars while each dollar's value is rising; the fifth, that monetary policy becomes less effective, comes later in the course.
Review: ps ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs [costs], decks []

U5-Q054 · spot_flaw · section U5-S4.3 · goals U5-G19
Prompt: Two of these statements about deflation reason correctly. Which one does not?
Statements:
- "Deflation can hurt borrowers, because each dollar they repay buys more than the dollars they borrowed." (sound)
- ✗ FLAWED: "Deflation is good for the economy, because it makes everything cheaper for everyone."
- "When people expect prices to keep falling, they may put off purchases." (sound)
Explanation: Lower prices sound good to a buyer, but they also mean heavier real debts, postponed spending, shrinking profits and wages that are hard to cut. Cheaper goods are not the whole story.
Review: ps ["Problem Set 5, Question 43", "Problem Set 5, Question 44"], labs [costs], decks [disc-infl]

U5-Q055 · name_type · section U5-S4.3 · goals U5-G19, U5-G14
Prompt: Using the quantity equation, which situation leads to deflation, and what is one cost it brings?
Choices:
- ✓ "Output grows faster than the money supply; the real burden of debts grows" — feedback: "Right. π = %ΔM − %ΔY is negative, and debts fixed in dollars get heavier in real terms."
- "The money supply grows faster than output; spending is postponed" — feedback: "Money growing faster than output gives inflation, not deflation."
- "Money and output grow at the same rate; profits shrink" — feedback: "Equal growth gives stable prices: no deflation."
- "Output grows faster than the money supply; debts shrink in real terms" — feedback: "The first half is right. But when prices fall, each dollar of debt is worth more, so debts get heavier, not lighter."
Explanation: Deflation happens in the long run when output grows faster than the money supply. Its costs come from dollars gaining value: debts get heavier, buyers wait, and profits get squeezed.
Review: ps ["Problem Set 5, Question 30", "Problem Set 5, Question 44"], labs [money-prices, costs], decks []
