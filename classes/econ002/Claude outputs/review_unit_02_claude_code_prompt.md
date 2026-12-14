# Claude Code prompt: ECON 002 Review App — Unit 2: Review of Supply and Demand

Read CLAUDE.md in full, especially "Course Notation — ECON 002" and
"ECON 002 Review App". The engine already exists. Do not edit engine.js.

## Task
1. Create classes/econ002/review/units/unit-02.js calling
   REVIEW.registerUnit with the content below, in the CLAUDE.md format.
   Use the content exactly; do not add, drop or reword questions.
2. Add its <script> line to the unit block in index.html, in syllabus
   order (after unit-01.js).
3. Run index.html?selftest and fix any problem in unit-02.js only.
4. Run the CLAUDE.md per-unit checklist and report the result.

Notes on the content below:
- Choice-based questions list the correct choice first, marked ✓. The
  engine shuffles choices, so write them in this order.
- `spot_flaw` statements are marked (sound) or ✗ FLAWED.
- Q<sup>D</sup> and Q<sup>S</sup> are written with `<sup>`; subscripts
  such as S<sub>1</sub> with `<sub>`. In graph curve labels (plain
  text), write "S₁", "S₂", "D′".
- In `predict_direction` rows about a whole curve, "up" means the
  curve's amount at every price rises (a shift right). Keep the row
  labels exactly as written, so no student reads "up" as the curve
  moving up.
- Every graph is the gas market from the lecture notes unless the
  question says otherwise: demand P = 10 − 0.5Q<sup>D</sup>, supply
  P = 2 + 0.5Q<sup>S</sup>, equilibrium $6 and 8 gallons; after the
  income rise, D′ is P = 12 − 0.5Q<sup>D</sup>.
- Notes section 4 has a short introduction (the definitions of
  equilibrium price and quantity) with no subsection of its own.
  Questions on it are filed under U2-S4.1.
- Problem Set 2 references use the revised 36-question problem set
  (December 2026).

## Unit
unit: 2
title: "Review of Supply and Demand"

## Goals
U2-G1: Explain the difference between demand (the whole curve or equation) and quantity demanded (the amount bought at one price).
U2-G2: Explain the difference between supply and quantity supplied.
U2-G3: Tell a movement along a demand or supply curve apart from a shift of the curve, and name what causes each.
U2-G4: Explain why excess supply pushes the price down and excess demand pushes it up, so the market moves to equilibrium.
U2-G5: State what an equilibrium is, and find the equilibrium price and quantity from a table or a graph.
U2-G6: Show how the equilibrium price and quantity change when demand or supply shifts.

## Sections
U2-S1.1: "1.1 The Law of Demand"
U2-S1.2: "1.2 What Shifts Demand?"
U2-S2: "2 Supply: Same Logic, Opposite Slope"
U2-S3: "3 What Shifts the Curves?"
U2-S4.1: "4.1 Excess Supply"
U2-S4.2: "4.2 Excess Demand"
U2-S5: "5 Changes in Market Equilibrium"

## Resources
labs:
  along-shift: "Movement Along vs. Shift: Supply and Demand", /classes/econ002/supplyanddemand/
decks:
  disc-sd: "Discussion 3: Along It, or Move It?", /classes/econ002/discussion/supply-and-demand/

## Questions

### Section U2-S1.1: The Law of Demand (5)

U2-Q001 · fill_blank · section U2-S1.1 · goals U2-G1
Prompt: {1} is the amount consumers are willing and able to buy at one given price. {2} is the whole relationship between price and quantity demanded: the entire curve, or the equation P = 10 − 0.5Q<sup>D</sup>.
Blanks: {1} accept ["Quantity demanded"]; {2} accept ["Demand"]
Bank: ["Quantity demanded", "Demand", "Quantity supplied", "Supply"]
Wrong:
- "Quantity supplied": "Quantity supplied is about sellers. Consumers buying at one price is quantity demanded."
- "Supply": "Supply is the sellers' relationship. The relationship between price and what consumers buy is demand."
Explanation: Quantity demanded is one number at one price: a single point. Demand is the whole curve. Keeping the two words apart is the key idea of this unit.
Review: ps ["Problem Set 2, Question 2", "Problem Set 2, Question 4"], labs [], decks [disc-sd]

U2-Q002 · tap_graph · section U2-S1.1 · goals U2-G1, U2-G3
Prompt: You are at point C on the demand curve for gas ($6, 8 gallons). The price of gas rises to $8, and nothing else changes. Tap where you end up.
Graph:
  x: { label: "Quantity (gallons)", max: 24 }
  y: { label: "Price (per gallon)", max: 12 }
  curves:
    - { label: "D", points: [[0,10],[20,0]], style: "solid" }
    - { label: "D′", points: [[4,10],[24,0]], style: "dashed" }
Targets:
- B at [4,8] — feedback: "Right. The price is on the vertical axis, so a higher price slides you up along the same curve, to 4 gallons."
- D at [12,4] — feedback: "You stayed on the curve, which is right, but D is at a lower price. Which way does $8 lie from $6?"
- Y at [8,8] — feedback: "A change in the good's own price never moves the curve. At $8, where does the original demand curve D put you?"
Answer: B
Explanation: A change in the good's own price moves you along the demand curve. Quantity demanded falls from 8 to 4 gallons; demand, the curve, does not change.
Review: ps ["Problem Set 2, Question 15"], labs [along-shift], decks [disc-sd]

U2-Q003 · spot_flaw · section U2-S1.1 · goals U2-G1
Prompt: The price of gas falls from $8 to $4, and consumers buy 12 gallons a week instead of 4. Two of these statements are correct. Which one is not?
Statements:
- "Quantity demanded rose from 4 to 12 gallons, and the demand curve stayed where it was." (sound)
- ✗ FLAWED: "Demand rose from 4 to 12 gallons, because consumers bought more gas."
- "Both ($8, 4) and ($4, 12) are points on the same demand curve, P = 10 − 0.5Q<sup>D</sup>." (sound)
Explanation: Consumers did buy more, but that alone does not mean demand changed. Both points were already on the demand curve; only the price changed. That is a change in quantity demanded, not in demand.
Review: ps ["Problem Set 2, Question 5"], labs [along-shift], decks [disc-sd]

U2-Q004 · name_type · section U2-S1.1 · goals U2-G1
Prompt: Which of these is a quantity demanded?
Choices:
- ✓ "12 gallons a week, at a price of $4" — feedback: "Right. One amount at one price: a single point on the demand curve."
- "The equation P = 10 − 0.5Q<sup>D</sup>" — feedback: "The equation gives every price–quantity pair at once. That is demand, the whole relationship."
- "The whole demand schedule for gas" — feedback: "The schedule lists every price with its quantity. That is demand; quantity demanded is one row of it."
- "The fact that buyers want more when the price falls" — feedback: "That is the law of demand: how quantity demanded responds to price. It is not one quantity."
Explanation: Quantity demanded is a single number tied to a single price. Demand is the whole relationship, shown as a schedule, a curve or an equation.
Review: ps ["Problem Set 2, Question 2", "Problem Set 2, Question 3"], labs [], decks [disc-sd]

U2-Q005 · predict_direction · section U2-S1.1 · goals U2-G1
Prompt: The price of gas rises from $6 to $8, and nothing else changes. Mark what happens to each.
Rows:
- "Quantity demanded" → down — why: "The law of demand: a higher price means consumers want less, 4 gallons instead of 8."
- "Demand (the curve)" → same — why: "Only the good's own price changed, so you move along the curve. The curve itself stays put."
Explanation: A change in the good's own price changes quantity demanded, not demand. On the graph, the dot moves and the curve does not.
Review: ps ["Problem Set 2, Question 5", "Problem Set 2, Question 15"], labs [along-shift], decks [disc-sd]

### Section U2-S1.2: What Shifts Demand? (5)

U2-Q006 · classify · section U2-S1.2 · goals U2-G3
Prompt: In the market for gas, what does each change do to the demand curve? SUVs are a complement to gas; electric vehicles (EVs) are a substitute.
Categories: ["Demand shifts right", "Demand shifts left", "Movement along demand"]
Items:
- "Consumers' incomes rise." → Demand shifts right — why: "With more income, consumers buy more gas at every price."
- "The price of SUVs falls." → Demand shifts right — why: "Cheaper SUVs mean more SUVs on the road, and so more gas wanted at every gas price."
- "The price of SUVs rises." → Demand shifts left — why: "Fewer SUVs bought means less gas wanted at every gas price."
- "The price of EVs falls." → Demand shifts left — why: "Consumers switch to the cheaper EVs and want less gas at every price."
- "The price of gas rises." → Movement along demand — why: "Gas's own price is on the vertical axis, so it moves you along the curve."
Explanation: Ask one question: at the same price of gas, do consumers now want more or less? If yes, the curve shifts. A change in gas's own price only moves you along it.
Review: ps ["Problem Set 2, Question 6", "Problem Set 2, Question 7", "Problem Set 2, Question 8"], labs [along-shift], decks [disc-sd]

U2-Q007 · name_type · section U2-S1.2 · goals U2-G3
Prompt: Burritos and tacos are substitutes. The price of tacos rises. What happens to the demand curve for burritos?
Choices:
- ✓ "It shifts to the right" — feedback: "Right. Tacos are what people eat instead of burritos. When tacos cost more, people want more burritos at every burrito price."
- "It shifts to the left" — feedback: "Substitutes are bought instead of each other. If the other option gets more expensive, do people want more or fewer burritos?"
- "It does not move, because the price of burritos has not changed" — feedback: "Burritos' own price has not changed, so there is no movement along the curve. But could something else change how many burritos people want at the same price?"
- "There is a movement down along it" — feedback: "A movement along the burrito demand curve needs a change in the burrito's own price. The price of tacos is a different price."
Explanation: The price of a related good is not on the axes, so a change in it shifts the curve. A substitute getting more expensive shifts demand right; a complement getting more expensive shifts it left.
Review: ps ["Problem Set 2, Question 8", "Problem Set 2, Question 17"], labs [along-shift], decks [disc-sd]

U2-Q008 · tap_graph · section U2-S1.2 · goals U2-G1, U2-G3
Prompt: You are at point C ($6, 8 gallons) on the demand curve for gas. Your income rises, and demand shifts to D′. The price is still $6. Tap where you end up.
Graph:
  x: { label: "Quantity (gallons)", max: 24 }
  y: { label: "Price (per gallon)", max: 12 }
  curves:
    - { label: "D", points: [[0,10],[20,0]], style: "solid" }
    - { label: "D′", points: [[4,10],[24,0]], style: "solid" }
Targets:
- X at [12,6] — feedback: "Right. At the same $6, you now want 12 gallons instead of 8. No point on D could show that, so the curve had to move."
- B at [4,8] — feedback: "B is on the old curve at a higher price. Your income changed, not the price of gas."
- D at [12,4] — feedback: "D shows 12 gallons too, but at $4, on the old curve. The price is still $6."
- Y at [8,8] — feedback: "Y is on D′, but at $8. A shift is read at the same price: at $6, where does D′ put you?"
Answer: X
Explanation: A shift means a new quantity at the same price. In the notes, a rise in income moves you from 8 to 12 gallons at $6, because you buy more gas at every price.
Review: ps ["Problem Set 2, Question 6", "Problem Set 2, Question 16"], labs [along-shift], decks [disc-sd]

U2-Q009 · fill_blank · section U2-S1.2 · goals U2-G3
Prompt: Demand shifts when something makes us buy more or less at the {1} price. Anything that makes us buy more at the same price shifts demand to the {2}.
Blanks: {1} accept ["same"]; {2} accept ["right"]
Bank: ["same", "higher", "lower", "right", "left"]
Wrong:
- "higher": "If the price changed, you would move along the curve. A shift is about buying more or less at the same price."
- "lower": "If the price changed, you would move along the curve. A shift is about buying more or less at the same price."
- "left": "More at the same price means a larger quantity, which lies further to the right on the graph."
Explanation: A shift is a change in how much is wanted at a given price. More at every price shifts demand right; less at every price shifts it left.
Review: ps ["Problem Set 2, Question 6"], labs [along-shift], decks [disc-sd]

U2-Q010 · commit_compare · section U2-S1.2 · goals U2-G1, U2-G3
Prompt: Your income rises and you buy more gas. Explain why this is a shift of the demand curve and not a movement along it.
Model answer: A movement along the demand curve happens only when the price of gas changes, and here it did not. My income rose, so I want more gas at $6, at $8 and at every other price. The old demand curve already pairs each price with one quantity, so it cannot also show the new, larger quantities. A new curve is needed, further to the right: demand increased.
Look for:
- "Says the price of gas did not change, so it cannot be a movement along the curve."
- "Says you want more at every price (or at the same price)."
- "Concludes that the whole curve shifts right: demand increased."
Explanation: Only a change in the good's own price moves you along a curve. A change in anything else that affects buyers, such as income, shifts the whole curve.
Review: ps ["Problem Set 2, Question 6", "Problem Set 2, Question 18"], labs [along-shift], decks [disc-sd]

### Section U2-S2: Supply: Same Logic, Opposite Slope (4)

U2-Q011 · fill_blank · section U2-S2 · goals U2-G2
Prompt: Supply works like demand, with one difference: a {1} price makes sellers want to sell more, so the supply curve slopes {2}.
Blanks: {1} accept ["higher"]; {2} accept ["upward"]
Bank: ["higher", "lower", "upward", "downward"]
Wrong:
- "lower": "Would a gas company want to sell more gas when it gets paid less for each gallon?"
- "downward": "Price and quantity supplied move in the same direction, so the curve rises from left to right."
Explanation: The law of supply: all else equal, price and quantity supplied move in the same direction, so the supply curve slopes upward.
Review: ps ["Problem Set 2, Question 9"], labs [], decks [disc-sd]

U2-Q012 · name_type · section U2-S2 · goals U2-G2
Prompt: At $4 a gallon, gas companies want to sell 4 gallons; at $6, they want to sell 8. The price rises from $4 to $6, and nothing else changes. What happened?
Choices:
- ✓ "Quantity supplied rose, but supply did not change" — feedback: "Right. Both points are on the same supply curve; only the price changed."
- "Supply increased" — feedback: "Sellers do offer more, but only because the price rose. Were both points already on the supply schedule?"
- "Supply and quantity supplied both increased" — feedback: "Quantity supplied did rise. Did the whole relationship between price and quantity change, or only the point you are at?"
- "Demand increased" — feedback: "Nothing happened to buyers here. The question is about what sellers offer."
Explanation: The same distinction applies to supply: a change in the good's own price changes quantity supplied (a movement along S). Only a change in costs or technology changes supply (a shift of S).
Review: ps ["Problem Set 2, Question 10", "Problem Set 2, Question 11"], labs [], decks [disc-sd]

U2-Q013 · predict_direction · section U2-S2 · goals U2-G2
Prompt: The price of gas falls from $7 to $5, and nothing else changes. Mark what happens to each.
Rows:
- "Quantity supplied" → down — why: "The law of supply: at a lower price, gas companies want to sell less, 6 gallons instead of 10."
- "Supply (the curve)" → same — why: "Only the good's own price changed, so sellers move along the supply curve. The curve stays put."
Explanation: A change in the good's own price moves sellers along the supply curve. Supply changes only when something else, such as costs or technology, changes.
Review: ps ["Problem Set 2, Question 10", "Problem Set 2, Question 19"], labs [along-shift], decks [disc-sd]

U2-Q014 · spot_flaw · section U2-S2 · goals U2-G2
Prompt: Two of these statements about supply are correct. Which one is not?
Statements:
- "At $7, gas companies want to sell 10 gallons. That is one point on the supply curve: a quantity supplied." (sound)
- ✗ FLAWED: "When the price of gas rises, supply increases, because sellers want to sell more."
- "Better technology changes supply: the whole supply curve moves." (sound)
Explanation: Sellers do want to sell more at a higher price, but that is a movement along the supply curve: quantity supplied rises. Supply itself changes only when something other than the good's own price changes.
Review: ps ["Problem Set 2, Question 10", "Problem Set 2, Question 19"], labs [along-shift], decks [disc-sd]

### Section U2-S3: What Shifts the Curves? (6)

U2-Q015 · classify · section U2-S3 · goals U2-G3
Prompt: In the market for gas, which curve does each change shift, and which way? SUVs are a complement to gas; EVs are a substitute.
Categories: ["Demand right", "Demand left", "Supply right", "Supply left"]
Items:
- "Wages for oil drillers rise." → Supply left — why: "Higher input costs: gas companies produce less at every price."
- "Better drilling technology lowers the cost of producing gas." → Supply right — why: "Lower costs: gas companies produce more at every price."
- "The price of SUVs falls." → Demand right — why: "A cheaper complement: consumers want more gas at every price."
- "The price of EVs falls." → Demand left — why: "A cheaper substitute: consumers want less gas at every price."
- "Drilling rigs could earn more drilling for natural gas, whose price has risen." → Supply left — why: "A better alternative use for the inputs raises the opportunity cost of producing gas, so less is produced at every price."
Explanation: First ask whom the change affects directly: buyers (demand) or sellers (supply). Then ask whether they want more or less at the same price.
Review: ps ["Problem Set 2, Question 7", "Problem Set 2, Question 12", "Problem Set 2, Question 13", "Problem Set 2, Question 14"], labs [along-shift], decks [disc-sd]

U2-Q016 · tap_graph · section U2-S3 · goals U2-G2, U2-G3
Prompt: This is the supply graph from the notes' problem set example. You are at point E on S<sub>1</sub>, at a price of $2.50. Wages for oil drillers rise and supply shifts to S<sub>2</sub>. Tap where sellers are at the same price of $2.50.
Graph:
  x: { label: "Quantity (gallons)", max: 14 }
  y: { label: "Price (per gallon)", max: 4 }
  curves:
    - { label: "S₁", points: [[0,0.5],[12,3.5]], style: "solid" }
    - { label: "S₂", points: [[0,1],[10,3.5]], style: "solid" }
Targets:
- G at [6,2.5] — feedback: "Right. At the same $2.50, sellers now offer 6 gallons instead of 8. Higher costs mean less at every price."
- F at [10,3] — feedback: "F is on the old curve at a higher price. A rise in the price of gas would take you there, but here wages rose, not the price."
- C at [4,1.5] — feedback: "C is on the old curve at a lower price. Wages are not the price of gas, so you do not move along S₁."
- H at [8,3] — feedback: "H is on S₂, but at a higher price. A shift is read at the same price: at $2.50, how much does S₂ say sellers offer?"
Answer: G
Explanation: A rise in input costs shifts supply left: at every price, sellers offer less. Read the shift at the same price, not by asking what the price will do.
Review: ps ["Problem Set 2, Question 19", "Problem Set 2, Question 20"], labs [along-shift], decks [disc-sd]

U2-Q017 · spot_flaw · section U2-S3 · goals U2-G3
Prompt: Wages for oil drillers rise, and the supply curve for gas shifts left. All three sentences reach that conclusion. Which one gets there with bad reasoning?
Statements:
- "At every price, gas companies now offer less gas, so the supply curve sits further left." (sound)
- "Wages are not the price of gas, so this cannot be a movement along the supply curve." (sound)
- ✗ FLAWED: "Supply shifts left because gas companies will charge more for gas."
Explanation: A shift is about what sellers will offer at each given price, with the price held fixed. Saying they will charge more brings in a change in price, which is a movement along the curve, not a shift. The right conclusion with the wrong reasoning will fail you in later units.
Review: ps ["Problem Set 2, Question 22"], labs [], decks [disc-sd]

U2-Q018 · name_type · section U2-S3 · goals U2-G3
Prompt: A furniture workshop can use its tools and workers to make either tables or guitars. The price of guitars rises sharply. In the market for tables,
Choices:
- ✓ "supply shifts to the left" — feedback: "Right. Every hour spent on a table is now an hour not spent on a more valuable guitar, so the workshop makes fewer tables at every price."
- "supply shifts to the right" — feedback: "It is a shift, but check the direction. If guitars now pay more, is making tables more or less attractive?"
- "demand for tables shifts to the left" — feedback: "Who uses the tools and workers: buyers of tables or the workshop that sells them? Which curve does that point to?"
- "nothing changes, because the price of tables has not changed" — feedback: "Tables' own price has not changed, so there is no movement along the curve. But what does the workshop give up each time it makes a table?"
Explanation: A better alternative use for the inputs raises the opportunity cost of producing this good, so less is produced at every price: supply shifts left.
Review: ps ["Problem Set 2, Question 14"], labs [along-shift], decks []

U2-Q019 · connect_units · section U2-S3 · goals U2-G3 · units [1, 2]
Prompt: In the furniture workshop, nothing the workshop buys has become more expensive. Why does a rise in the price of guitars still count as a higher cost of making tables?
Choices:
- ✓ "Making a table now means giving up a more valuable guitar, so the opportunity cost of a table has risen" — feedback: "Right. Cost means opportunity cost (Unit 1): what you give up by choosing this use of your resources."
- "The workshop has to pay its workers more to make guitars" — feedback: "Nothing in the story raises wages. The cost that rose is what the workshop gives up, not what it pays."
- "Buyers of tables now want guitars instead" — feedback: "That would be about buyers, and the question is about the workshop's cost. Tables and guitars are not substitutes here."
- "It does not count as a cost, because no money changes hands" — feedback: "A cost does not have to be paid in money. Unit 1: cost means opportunity cost."
Explanation: One of the four assumptions in Unit 1 is that cost means opportunity cost. A better alternative use for the inputs raises what producers give up, so it shifts supply left just as higher input prices do.
Review: ps ["Problem Set 2, Question 14"], labs [along-shift], decks []
Extra notes: ["Unit 1 notes, Section 2.1: The Four Assumptions"]

U2-Q020 · predict_direction · section U2-S3 · goals U2-G3
Prompt: Better technology lowers the cost of producing gas. Before the price has had time to change, mark what happens to each.
Rows:
- "Supply (how much is offered at each price)" → up — why: "Lower costs mean gas companies offer more at every price: supply increases, and the curve shifts right."
- "Demand (the curve)" → same — why: "Nothing changed for buyers, so demand does not shift."
- "Quantity supplied at the old price of $6" → up — why: "On the new supply curve, sellers offer more at $6 than they did before."
Explanation: Technology affects sellers, not buyers, so only the supply curve moves. It moves right because sellers offer more at every price.
Review: ps ["Problem Set 2, Question 13", "Problem Set 2, Question 21"], labs [along-shift], decks [disc-sd]

### Section U2-S4.1: Excess Supply (6)

U2-Q021 · fill_blank · section U2-S4.1 · goals U2-G5
Prompt: At the equilibrium price, the amount consumers want to buy {1} the amount firms want to sell. In the gas market from the notes, that happens at a price of ${2}.
Blanks: {1} accept ["equals"]; {2} accept ["6"]
Bank: ["equals", "exceeds", "is less than", "6", "8", "4"]
Wrong:
- "exceeds": "If consumers want more than firms sell, there is a shortage, so it is not an equilibrium."
- "is less than": "If firms sell more than consumers want, there is a surplus, so it is not an equilibrium."
- "8": "8 is the equilibrium quantity, in gallons, not the price. At $8 there is a surplus."
- "4": "At $4, consumers want 12 gallons but firms sell only 4: a shortage."
Explanation: The equilibrium price is the price at which quantity demanded equals quantity supplied. In the gas market, that is $6, where both are 8 gallons.
Review: ps ["Problem Set 2, Question 23", "Problem Set 2, Question 24"], labs [], decks [disc-sd]

U2-Q022 · tap_graph · section U2-S4.1 · goals U2-G4
Prompt: The price of gas is $8. Tap the point that shows how much gas firms want to sell.
Graph:
  x: { label: "Quantity (gallons)", max: 20 }
  y: { label: "Price (per gallon)", max: 12 }
  curves:
    - { label: "D", points: [[0,10],[20,0]], style: "solid" }
    - { label: "S", points: [[0,2],[16,10]], style: "solid" }
Targets:
- B at [12,8] — feedback: "Right. At $8, the supply curve says firms want to sell 12 gallons."
- A at [4,8] — feedback: "A is on the demand curve: it shows how much consumers want to buy at $8. Firms are on the supply curve."
- E at [8,6] — feedback: "E is the equilibrium, at $6. The question asks about $8."
Answer: B
Explanation: At $8, firms want to sell 12 gallons (point B) but consumers want only 4 (point A). The gap of 8 gallons between them is the excess supply.
Review: ps ["Problem Set 2, Question 25", "Problem Set 2, Question 26"], labs [], decks [disc-sd]

U2-Q023 · calculation · section U2-S4.1 · goals U2-G4
Prompt: At a price of $8, firms want to sell 12 gallons of gas, but consumers want to buy only 4. How large is the excess supply, in gallons?
Answer: 8
Tolerance: 0
Suffix: " gallons"
Common wrong:
- 12: "12 gallons is quantity supplied. Excess supply is the gap between quantity supplied and quantity demanded."
- 4: "4 gallons is quantity demanded. Excess supply is the gap between quantity supplied and quantity demanded."
- 16: "Excess supply is the difference between the two quantities, not their sum."
Solution:
- "Excess supply = quantity supplied − quantity demanded."
- "12 − 4 = 8 gallons."
Explanation: Excess supply (a surplus) is the amount firms want to sell but cannot, at the current price.
Review: ps ["Problem Set 2, Question 26"], labs [], decks [disc-sd]

U2-Q024 · predict_direction · section U2-S4.1 · goals U2-G4
Prompt: The price of gas is $8, above the equilibrium price of $6. As the market adjusts, mark what happens to each.
Rows:
- "The price" → down — why: "Firms cannot sell everything they produce, so they lower their prices."
- "Quantity demanded" → up — why: "A lower price means consumers want more, moving down along the demand curve."
- "Quantity supplied" → down — why: "A lower price means firms want to sell less, moving down along the supply curve."
- "Demand (the curve)" → same — why: "Only the price changes during the adjustment, so no curve shifts."
Explanation: With excess supply, the price falls. Quantity demanded rises and quantity supplied falls until the surplus disappears at $6 and 8 gallons.
Review: ps ["Problem Set 2, Question 27"], labs [along-shift], decks [disc-sd]

U2-Q025 · spot_flaw · section U2-S4.1 · goals U2-G4
Prompt: The price of gas is $8, and there is a surplus. Two of these statements describe the adjustment correctly. Which one does not?
Statements:
- "Firms cannot sell everything they produce, so they cut their prices." (sound)
- "As the price falls, quantity demanded rises along the same demand curve." (sound)
- ✗ FLAWED: "As the price falls, demand increases until the surplus is gone."
Explanation: The price falls, but no curve shifts. A falling price raises quantity demanded and lowers quantity supplied; both are movements along unchanged curves. Demand would increase only if something other than the price changed.
Review: ps ["Problem Set 2, Question 27"], labs [along-shift], decks [disc-sd]

U2-Q026 · name_type · section U2-S4.1 · goals U2-G5
Prompt: Why is $6 the equilibrium price in the gas market?
Choices:
- ✓ "At $6, quantity demanded equals quantity supplied (8 gallons), so there is no surplus or shortage to push the price" — feedback: "Right. At any other price there is a gap, and the gap pushes the price toward $6."
- "Sellers decided that $6 was a fair price" — feedback: "Nobody chose $6. Sellers at $8 end up with a surplus, and that surplus pushes the price down."
- "At $6, consumers buy the most gas" — feedback: "Consumers would buy more at a lower price, such as $4. But at $4 firms sell only 4 gallons."
- "At $6, firms sell the most gas" — feedback: "Firms would sell more at a higher price, such as $8. But at $8 consumers want only 4 gallons."
Explanation: Equilibrium is the one price where the amount consumers want to buy equals the amount firms want to sell. Any other price leaves a surplus or a shortage that pushes the price back toward it.
Review: ps ["Problem Set 2, Question 23"], labs [], decks [disc-sd]

### Section U2-S4.2: Excess Demand (4)

U2-Q027 · calculation · section U2-S4.2 · goals U2-G4
Prompt: At a price of $3, consumers want to buy 14 gallons of gas, but firms want to sell only 2. How large is the excess demand, in gallons?
Answer: 12
Tolerance: 0
Suffix: " gallons"
Common wrong:
- 14: "14 gallons is quantity demanded. Excess demand is the gap between quantity demanded and quantity supplied."
- 2: "2 gallons is quantity supplied. Excess demand is the gap between quantity demanded and quantity supplied."
- 16: "Excess demand is the difference between the two quantities, not their sum."
Solution:
- "Excess demand = quantity demanded − quantity supplied."
- "14 − 2 = 12 gallons."
Explanation: Excess demand (a shortage) is the amount consumers want to buy but cannot get, at the current price.
Review: ps ["Problem Set 2, Question 28"], labs [], decks []

U2-Q028 · predict_direction · section U2-S4.2 · goals U2-G4
Prompt: The price of gas is $4, below the equilibrium price of $6. As the market adjusts, mark what happens to each.
Rows:
- "The price" → up — why: "Consumers want more than is available, so firms raise their prices."
- "Quantity demanded" → down — why: "A higher price means consumers want less, moving up along the demand curve."
- "Quantity supplied" → up — why: "A higher price means firms want to sell more, moving up along the supply curve."
- "Supply (the curve)" → same — why: "Only the price changes during the adjustment, so no curve shifts."
Explanation: With excess demand, the price rises. Quantity demanded falls and quantity supplied rises until the shortage disappears at $6 and 8 gallons.
Review: ps ["Problem Set 2, Question 29"], labs [along-shift], decks [disc-sd]

U2-Q029 · name_type · section U2-S4.2 · goals U2-G4
Prompt: At $4 there is a shortage of gas. What happens next?
Choices:
- ✓ "Firms raise the price; quantity demanded falls and quantity supplied rises until both equal 8 gallons" — feedback: "Right. Both quantities slide along unchanged curves until the shortage is gone."
- "The price rises, and the supply curve shifts right until the shortage is gone" — feedback: "The price direction is right. But when only the price changes, does a curve move, or do we move along the curves?"
- "Firms lower the price so more consumers can afford gas" — feedback: "Consumers already want more than is available. Would a lower price make that gap bigger or smaller?"
- "The price rises, and quantity demanded and quantity supplied both rise" — feedback: "The price direction is right. Apply the law of demand: when the price rises, what happens to quantity demanded?"
Explanation: A shortage pushes the price up. As it rises, consumers move up along the demand curve (wanting less) and firms move up along the supply curve (offering more), until the two meet at equilibrium.
Review: ps ["Problem Set 2, Question 29"], labs [along-shift], decks [disc-sd]

U2-Q030 · fill_blank · section U2-S4.2 · goals U2-G4
Prompt: When quantity demanded exceeds quantity supplied, there is excess {1}, also called a {2}. The price {3} until the market reaches equilibrium.
Blanks: {1} accept ["demand"]; {2} accept ["shortage"]; {3} accept ["rises"]
Bank: ["demand", "supply", "shortage", "surplus", "rises", "falls"]
Wrong:
- "supply": "Excess supply is when firms want to sell more than consumers want to buy. Here consumers want more."
- "surplus": "A surplus is excess supply. When consumers want more than is available, it is a shortage."
- "falls": "Consumers want more than is available. Does that push the price up or down?"
Explanation: Excess demand and a shortage are the same thing. Firms respond by raising the price, which closes the gap from both sides.
Review: ps ["Problem Set 2, Question 28", "Problem Set 2, Question 29"], labs [], decks [disc-sd]

### Section U2-S5: Changes in Market Equilibrium (7)

U2-Q031 · tap_graph · section U2-S5 · goals U2-G6
Prompt: The gas market starts at equilibrium E ($6, 8 gallons). Incomes rise, and demand shifts from D to D′. Tap the new equilibrium.
Graph:
  x: { label: "Quantity (gallons)", max: 24 }
  y: { label: "Price (per gallon)", max: 12 }
  curves:
    - { label: "D", points: [[0,10],[20,0]], style: "dashed" }
    - { label: "S", points: [[0,2],[20,12]], style: "solid" }
    - { label: "D′", points: [[4,10],[24,0]], style: "solid" }
Targets:
- N at [10,7] — feedback: "Right. The new demand curve crosses the unchanged supply curve at $7 and 10 gallons."
- E at [8,6] — feedback: "E was the equilibrium before demand shifted. Do D′ and S still cross there?"
- X at [12,6] — feedback: "X is what consumers want at the old price of $6. Firms sell only 8 there, so it is a shortage, not an equilibrium."
Answer: N
Explanation: After demand shifts right, there is excess demand at the old price, so the price rises. The market settles where D′ crosses S: $7 and 10 gallons.
Review: ps ["Problem Set 2, Question 30", "Problem Set 2, Question 32"], labs [along-shift], decks [disc-sd]

U2-Q032 · calculation · section U2-S5 · goals U2-G4, U2-G6
Prompt: Incomes rise and demand for gas shifts right. At the old price of $6, consumers now want 12 gallons, but firms still sell only 8. How large is the excess demand, in gallons?
Answer: 4
Tolerance: 0
Suffix: " gallons"
Common wrong:
- 12: "12 gallons is the new quantity demanded at $6. Excess demand is the gap between it and quantity supplied."
- 2: "2 gallons is the change in equilibrium quantity (8 to 10). The question asks about the gap at the old price of $6."
- 20: "Excess demand is the difference between the two quantities, not their sum."
Solution:
- "At $6, quantity demanded on D′ is 12 gallons; quantity supplied on S is still 8."
- "Excess demand = 12 − 8 = 4 gallons."
Explanation: The shift creates excess demand at the old price, and that excess demand is what pushes the price up to the new equilibrium.
Review: ps ["Problem Set 2, Question 31"], labs [], decks [disc-sd]

U2-Q033 · predict_direction · section U2-S5 · goals U2-G6
Prompt: Wages for oil drillers fall. Once the gas market has reached its new equilibrium, mark what happened to each.
Rows:
- "Supply (how much is offered at each price)" → up — why: "Lower input costs: gas companies offer more at every price, so supply shifts right."
- "Equilibrium price" → down — why: "At the old price there is excess supply, so the price falls."
- "Equilibrium quantity" → up — why: "As the price falls, consumers move down along the demand curve and buy more."
- "Demand (the curve)" → same — why: "Nothing changed for buyers. They bought more only because the price fell."
Explanation: When supply shifts right, the price falls and the quantity rises: they move in opposite directions, because buyers move along a demand curve that did not shift.
Review: ps ["Problem Set 2, Question 33", "Problem Set 2, Question 35"], labs [along-shift], decks [disc-sd]

U2-Q034 · spot_flaw · section U2-S5 · goals U2-G1, U2-G6
Prompt: Wages for oil drillers fall. The price of gas falls, and more gas is sold than before. Two of these statements are correct. Which one is not?
Statements:
- "Supply increased. Consumers then moved down along the same demand curve." (sound)
- ✗ FLAWED: "Demand increased, because consumers bought more gas."
- "Quantity demanded rose because the price of gas fell." (sound)
Explanation: Consumers really did buy more gas, but that is a change in quantity demanded, not in demand. Nothing that affects buyers changed; the price fell, and they moved along the demand curve they already had.
Review: ps ["Problem Set 2, Question 36"], labs [along-shift], decks [disc-sd]

U2-Q035 · name_type · section U2-S5 · goals U2-G6
Prompt: Electric vehicles (EVs) are a substitute for gas. The price of EVs falls. Compared with the old equilibrium in the gas market, the new one has
Choices:
- ✓ "a lower price and a smaller quantity" — feedback: "Right. Demand for gas shifts left, so there is excess supply at the old price. The price falls, and firms move down along supply, selling less."
- "a lower price and a larger quantity" — feedback: "The price direction is right. As the price falls, firms move along the supply curve. Do they sell more or less?"
- "a higher price and a smaller quantity" — feedback: "Cheaper EVs mean less gas wanted at every price. Does that create a shortage or a surplus at the old price?"
- "a higher price and a larger quantity" — feedback: "Cheaper EVs mean less gas wanted at every price. Does that create a shortage or a surplus at the old price?"
Explanation: A cheaper substitute shifts demand left. The resulting surplus pushes the price down, and quantity falls as firms move down along the supply curve.
Review: ps ["Problem Set 2, Question 32"], labs [along-shift], decks []

U2-Q036 · commit_compare · section U2-S5 · goals U2-G4, U2-G6
Prompt: Incomes rise. Explain, step by step, how the gas market gets from its old equilibrium ($6, 8 gallons) to its new one ($7, 10 gallons).
Model answer: Higher incomes mean consumers want more gas at every price, so demand shifts right. At the old price of $6, consumers now want 12 gallons but firms still sell 8: there is excess demand of 4 gallons. Firms raise the price. As the price rises, quantity supplied rises along the supply curve and quantity demanded falls along the new demand curve, until they are equal at $7 and 10 gallons.
Look for:
- "Demand shifts right because consumers want more at every price."
- "At the old price there is excess demand (a shortage)."
- "The shortage pushes the price up."
- "Quantities move along the curves (quantity supplied up, quantity demanded down) until they are equal at $7 and 10 gallons."
Explanation: Every change in equilibrium works the same way: a curve shifts, there is excess supply or demand at the old price, and the price adjusts until the gap closes.
Review: ps ["Problem Set 2, Question 30", "Problem Set 2, Question 31", "Problem Set 2, Question 32"], labs [along-shift], decks [disc-sd]

U2-Q037 · classify · section U2-S5 · goals U2-G6
Prompt: For the gas market, what happens to the equilibrium price and quantity after each change? SUVs are a complement to gas; EVs are a substitute.
Categories: ["Price ↑, quantity ↑", "Price ↓, quantity ↓", "Price ↓, quantity ↑", "Price ↑, quantity ↓"]
Items:
- "Consumers' incomes rise." → Price ↑, quantity ↑ — why: "Demand shifts right: excess demand at the old price pushes the price up, and firms sell more."
- "The price of EVs falls." → Price ↓, quantity ↓ — why: "Demand shifts left: excess supply at the old price pushes the price down, and firms sell less."
- "Better drilling technology lowers costs." → Price ↓, quantity ↑ — why: "Supply shifts right: excess supply pushes the price down, and consumers buy more."
- "Wages for oil drillers rise." → Price ↑, quantity ↓ — why: "Supply shifts left: excess demand pushes the price up, and consumers buy less."
Explanation: When demand shifts, price and quantity move in the same direction. When supply shifts, they move in opposite directions.
Review: ps ["Problem Set 2, Question 32", "Problem Set 2, Question 35"], labs [along-shift], decks [disc-sd]
