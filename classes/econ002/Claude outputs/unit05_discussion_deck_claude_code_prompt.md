# Claude Code prompt: ECON 002 Discussion 6 deck — "Inflation: A Rate, Not a Level" (cut to 50 minutes)

Read CLAUDE.md in full, especially "ECON 002 Discussion Section Decks"
and "Course Notation — ECON 002" (including the "Inflation (Unit 5)"
block).

## Goal

Edit `classes/econ002/discussion/inflation-a-rate-not-a-level/index.html`
so the deck fits a 50-minute section. It now has 31 slides and 12
questions (about 80–90 minutes). Cut the arithmetic drills, the lists
to memorize and what the labs and Problem Set 5 already practice, and
keep the time on the hardest ideas:

1. Inflation is a **rate**, not a level: falling inflation is not
   falling prices, and a CPI of 110 is not 10% inflation this year.
2. The CPI prices a **fixed basket**, so it cannot see people switching
   goods: substitution bias makes it overstate inflation.
3. Which index sees which price: **who buys it** and **where it was
   made**, plus fixed vs. changing baskets.
4. It is **money relative to output** that sets the price level;
   printing money does not make anyone richer.
5. **Nominal vs. real** (r = i − π), and that it is the **surprise**
   that moves purchasing power between borrowers and lenders.

Also remove four things that go beyond the notes: the word
"disinflation", "expected inflation is priced into the nominal rate",
the CPI "re-surveyed" and "standard of living" sentences, and a Q7
table that leaves out the PCE.

Keep the look, the CSS, the navigation, the write-first /
reveal-second discipline, the slide types, the four parts, the
breadcrumb trail (What it is → Measuring → Where it comes from → Why it
matters), the throughline, and every slide, animation and sentence not
named below, unchanged. The result is **23 slides with questions
Q1–Q8**.

Also edit this deck's entry in
`classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html` (section
7). Change nothing else.

Before you start, copy the current file to
`classes/econ002/discussion/archive/inflation-a-rate-not-a-level/index.html`
(create the folder). Do not edit the copy or link to it. Never use `rm`.

## 1. Delete these slides

Find each one by its content and delete the whole `<section>`:

1. **Question 4 · compute**: "The basket, in its base year" (the 2024
   basket, $2,000). Practiced in Problem Set 5, Q2–5 and the Same Cart
   lab.
2. **Question 5 · compute**: "The same basket, one year later" (the 2024
   basket at 2025 prices, $2,200, and the CPI formula). The formula and
   one sentence move onto the "Inflation is the percent change in the
   CPI" slide (section 2.2).
3. **"Hold one thing still, and measure the other"** (real GDP vs. the
   CPI). No unit goal.
4. **"The GDP deflator"** ("A second route to a price level", the
   coffee-and-laptop economy). Practiced in Problem Set 5, Q14–17 and
   the Same Economy, New Prices lab. Its formula line moves onto the Q5
   slide (section 2.4).
5. **"Core inflation"** ("One adjustment, and one more index"). Practiced
   in Problem Set 5, Q26–27 and the core inflation lab. Its PCE sentence
   moves into the Q5 reveal (section 2.4).
6. **Question 9 · diagnose** in Part 3 (`data-section` "Discussion 6 ·
   Where It Comes From"), the one whose flawed sentence is "If the
   government printed twice as much money, the country would be twice
   as rich." It repeats Q8's "is anyone better off?" **Do not delete
   Question 3**, the Part 1 diagnose slide with the same title ("One of
   these three does not follow").
7. **"Three costs of expected inflation"** ("Costs that survive even
   when everyone sees it coming"). Practiced in Problem Set 5, Q36–38
   and the costs lab.
8. **Question 12**: "So why is deflation a problem?" Practiced in Problem
   Set 5, Q43–44 and the costs lab. Its hardest point (the debt burden)
   moves into the loan reveal (section 2.7).

Remove the JavaScript that drives only these slides (for example the
reveal targets `c1`–`c5`, `q5rev`, `e1`–`e3`, `defrev`, and the deleted
Q4, Q9 and Q12 reveal and diagnose ids). Any shared handler that looks
up an element by id must not throw when that element is gone. Check the
browser console for errors on every remaining slide.

## 2. Edits to the slides that stay

### 2.1 Q2 reveal ("What actually happened to the price level"): drop "disinflation"

The notes never use the word "disinflation". Keep the idea, drop the
term.
- In the SVG, the bracket label `DISINFLATION` becomes `STILL RISING`
  (same position and style; shorten the bracket text if it no longer
  fits, but do not move the brackets).
- In the SVG's `aria-label`, replace "disinflation at plus five percent
  where the level is still rising but more slowly" with "slower
  inflation at plus five percent, where the level is still rising but
  more slowly".
- In the reveal paragraph, replace the sentence that begins "Three
  words, three different claims…" with: "Three different claims about
  the same line: **inflation**, the level is rising; **slower
  inflation**, the level is still rising but the rate is smaller;
  **deflation**, the level is actually falling. Only the third is prices
  going down."

Grep the file for "disinflation" (case-insensitive) and confirm none
remain.

### 2.2 "Inflation is the percent change in the CPI" (the three-year table)

This slide now has to introduce the CPI itself, because the two compute
slides before it are gone.
1. Above the π formula, add the CPI formula in the same style:
   "CPI = 100 × (cost of the basket this year) ÷ (cost of the basket in
   the base year)". Add one line under it: "2024 is the base year, so
   its CPI is 100: you are dividing a number by itself."
2. In the table, hide the **2025 CPI** (110.0) on load like the other
   revealed cells (give it a new id, e.g. `d0`).
3. Add a first button, **"Show the 2025 CPI"**, before "Show the 2025
   rate", that reveals `d0` and a small `.calc` line: "100 × $2,200 ÷
   $2,000 = **110.0**". Use the existing `data-reveal` hook.
4. At the end of the 2025 reveal, add the sentence from the deleted Q5
   reveal: "And notice the textbook: its price fell, from $125 to $120,
   and the basket still cost 10% more. That is Q1, in this economy's own
   arithmetic."
5. The slide must fit without clipping at 1280×720 and 1024×768. If
   tight, shorten the 2026 reveal's last paragraph, not the formulas.

### 2.3 Q4 (was Q6, "Coffee doubles. Everybody switches to tea.")

In the reveal, replace "and it is the price of the trick from the last
slide" with "and it is the price of freezing the basket".

### 2.4 Q5 (was Q7, "Which index sees each of these?")

1. **Prompt.** Cue: "Q5 · write which indexes see each: CPI, GDP
   deflator, PCE". Before the list, add one line: "**GDP deflator** = 100
   × nominal GDP ÷ real GDP: everything produced in this country. The
   **CPI** and the **PCE deflator**: what households buy." Keep the
   three items and the two deciding questions.
2. **Table answers** (the hidden cells):
   - `f1`: "CPI and PCE". `f2`: "A household bought it, so it is in the
     CPI and the PCE. It was not produced here, so it is not in the GDP
     deflator."
   - `f3`: "GDP deflator only". Keep `f4`.
   - `f5`: "All three". `f6`: "Produced here and bought by a household.
     It clears both tests, which is why most of what you buy shows up in
     all three."
3. **The "And the deeper difference" reveal** (`q7rev`): replace both
   paragraphs with:
   - "Coverage is the easy half. The real difference is in the basket
     itself. **The CPI's basket is fixed** at base-year quantities. **The
     GDP deflator's basket is whatever the economy actually produced this
     year**, so it changes every year."
   - "That is why substitution bias is a CPI problem and not a deflator
     problem. The **PCE deflator** (nominal ÷ real consumer spending)
     takes the best of both: only consumer spending, like the CPI, and a
     basket that changes over time, like the GDP deflator. That is why
     the Federal Reserve prefers it."
4. The slide must fit without clipping at 1280×720 and 1024×768.

Grep for "re-surveyed" and "standard of living" and confirm none
remain.

### 2.5 Q6 (was Q8, "Five hundred goods, two thousand dollars")

No content change. Keep the question's second half ("whether anyone in
this economy is better off"): it now carries the point of the deleted
diagnose slide.

### 2.6 Q7 (was Q10, "Six percent, in the bank")

No content change.

### 2.7 Q8 reveal (was Q11, "The surprise is the whole story")

The "And the point to take out of the room" reveal (`q11pt`) says that
expected inflation "gets priced in" to the nominal rate. That is not in
the notes. Keep the button and replace the two cards' content (keep the
`.pair2` / `.pcard` / `.pcard.warn` classes):
- Card 1: tag "Unexpectedly high inflation"; big line "borrowers gain,
  lenders lose"; text: "The borrower pays back in less valuable dollars.
  Anyone whose income is fixed in dollars, like a pension, loses too."
- Card 2 (`warn`): tag "Unexpectedly low inflation, or deflation"; big
  line "the reverse"; text: "The dollars repaid are worth more than
  expected, so lenders gain and borrowers lose. Under deflation, the
  real burden of any debt fixed in dollars grows."
- Under the cards, one bold line: "**It is the surprise that moves
  purchasing power from one side of the contract to the other.**"

Grep for "priced in", "already inside" and "from the last slide" and
confirm none remain.

### 2.8 Synthesis ("The same confusion, in four disguises")

In the Part 4 card, replace the note "Six percent in the bank is a
nominal rate; 2% is what you gained. And the nominal rate already
carries expected inflation inside it — so it is the gap between expected
and actual that takes money from one person and gives it to another."
with: "Six percent in the bank is a nominal rate; 2% is what you gained:
r = i − π. When inflation turns out different from what people
expected, the gap moves purchasing power between borrowers and
lenders."

### 2.9 Close

"Inflation makes ___ worse off but not ___, because ___." becomes
"**Unexpectedly high** inflation makes ___ worse off but not ___,
because ___." Keep the blanks and the helper text.

## 3. Renumber the questions

Map old to new everywhere a number appears: eyebrows ("Question N ·
…"), the "Qn ·" cue labels, the "Reveal · Qn" / "Answer · Qn" labels,
table captions ("Q7 — what each index is built to see" → "Q5 — …",
"Q11 — the same loan…" → "Q8 — …") and any in-text reference.

| Old | New | Slide |
|---|---|---|
| Q1 | Q1 | Two numbers, and only one of them is inflation (and its reveal) |
| Q2 | Q2 | Inflation falls from 10% to 5% (and its reveal) |
| Q3 | Q3 | One of these three does not follow (Part 1) |
| Q4 | — | deleted |
| Q5 | — | deleted |
| Q6 | Q4 | Coffee doubles. Everybody switches to tea. |
| Q7 | Q5 | Which index sees each of these? |
| Q8 | Q6 | Five hundred goods, two thousand dollars (and its reveal) |
| Q9 | — | deleted |
| Q10 | Q7 | Six percent, in the bank (and its reveal) |
| Q11 | Q8 | A loan, and an inflation rate nobody expected (and its reveal) |
| Q12 | — | deleted |

In-text references to Q1 and Q2 (on the table slide and the synthesis)
keep their numbers.

## 4. The final order (23 slides)

| # | Slide | data-section |
|---|---|---|
| 1 | Opening | Opening |
| 2 | Part 1 divider | What It Is |
| 3 | Q1 | What It Is |
| 4 | Q1 reveal (four prices) | What It Is |
| 5 | Q2 | What It Is |
| 6 | Q2 reveal (animated price level) | What It Is |
| 7 | Q3 diagnose | What It Is |
| 8 | Part 2 divider | Measuring |
| 9 | Fix the basket, then price it again | Measuring |
| 10 | Inflation is the percent change in the CPI | Measuring |
| 11 | Q4 coffee and tea | Measuring |
| 12 | Q5 which index | Measuring |
| 13 | Part 3 divider | Where It Comes From |
| 14 | Q6 | Where It Comes From |
| 15 | Q6 reveal (two cases) | Where It Comes From |
| 16 | π = %ΔM − %ΔY | Where It Comes From |
| 17 | Part 4 divider | Why It Matters |
| 18 | Q7 | Why It Matters |
| 19 | Q7 reveal | Why It Matters |
| 20 | Q8 | Why It Matters |
| 21 | Q8 reveal | Why It Matters |
| 22 | Synthesis | Close |
| 23 | Close | Close |

`data-section` values stay "Discussion 6 · …". Counts: Opening 1, What
It Is 6, Measuring 5, Where It Comes From 4, Why It Matters 5, Close 2.

## 5. Opening, dividers and counter

- Keep the opening, the four dividers, the "Part N of 4" eyebrows, the
  breadcrumb trail and the throughline as they are.
- The slide counter already takes its denominator from the number of
  `.slide` elements; confirm it reads 23 (and fix the initial `31` in
  `#tot` to `23`).

## 6. TA guide

In `classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html`, the
"Inflation: A Rate, Not a Level" entry: change "31 slides · Q1–Q12 · 2
diagnose · 4 shift reveals · 2 animated figures" to "23 slides · Q1–Q8 ·
1 diagnose · N shift reveals · 2 animated figures", where N is the
number of shift reveals left, counted the same way the guide counted
them before (tell me what you counted). Keep the rest of that entry.
Leave the deck's card in `classes/econ002/discussion/index.html`
unchanged unless it states a slide count; if it does, update it and
tell me.

## 7. Things that must not change

- The content of Q1, Q2, Q3, Q4, Q6 and Q7 apart from the edits above.
- Both animations' behavior (the price-level line and the
  money-and-goods bars) and each one's `prefers-reduced-motion` branch.

## Check before finishing

- Step through all 23 slides with the arrow keys. On every slide, every
  button works (play, reset, reveal, diagnose), no reveal is visible on
  load, and the console shows no errors.
- The question numbers on screen run Q1–Q8 in order, with no gaps.
- Grep the file for "Q9", "Q10", "Q11", "Q12" (as question labels),
  "disinflation", "priced in", "already inside", "re-surveyed",
  "standard of living", "trick from the last slide", "from the last
  slide", "coffee-and-laptop" and "limit to how far", and confirm
  nothing stale remains.
- Slides 10, 12 and 21 fit without clipping at 1280×720 and at
  1024×768.
- On slide 10, "Show the 2025 CPI" reveals 110.0 and its calculation,
  and the textbook sentence appears in the 2025 reveal.
- `prefers-reduced-motion` still jumps both animations straight to
  their end state.
- Run the CLAUDE.md deck accessibility rules (focus visible on every
  control, live regions on readouts and the counter, no meaning by
  color alone) and report the result.
