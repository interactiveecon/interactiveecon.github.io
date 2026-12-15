# Claude Code prompt: ECON 002 Unit 5 lab — Same Economy, New Prices (new)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

Build a new, short lab in `classes/econ002/inflation/gdp-deflator/`.
Students work the notes' GDP deflator example themselves: nominal GDP,
real GDP, the deflator and the inflation rate, then one question on
why the deflator's basket changes every year.

The lab practices these Unit 5 goals:
- U5-G5: what the GDP deflator is, and how to calculate it as
  100 × nominal GDP ÷ real GDP
- U5-G6: the inflation rate is the percentage change in the GDP deflator
- U5-G7 (in part): the GDP deflator's basket changes every year; the
  CPI's is fixed

Keep it short: no random economies, no charts, no sliders and no
Check your understanding block. Do not create, edit or delete any
other lab in this task, apart from adding this lab's tile (below).
Never use `rm`.

## Build

A **single self-contained `index.html`**, built on
`classes/econ002/inflation/cpi-same-cart/index.html`: copy its header,
instructions dropdown, card and step styles, numeric answer parser,
Check Answer → hint → Show solution pattern ("revealed" vs "correct"
badges), step unlocking, summary table, footer and the three
`/assets/` scripts. Leave out its receipts, chart, random cart
generator and Check your understanding block. No MathJax: write the
formula in plain HTML with the same stacked-fraction component.

Answer checking, as in Same Cart:
- Accept input with or without `$`, commas or `%`.
- Dollar amounts: exact.
- Deflator: correct within ±0.05 (so 125.37 and 125.4 are both right).
- Inflation: correct within ±0.05 percentage points; accept the decimal
  form (0.254) with the note "You entered a decimal; as a percent that's
  25.4%."
- A wrong answer first gets a targeted hint (below, or a general hint if
  none matches), then **Show solution** becomes available.

## The economy (the notes' example; 2024 is the base year)

| Good | Q 2024 | P 2024 | Q 2025 | P 2025 |
|---|---|---|---|---|
| Apples | 500 | $2 | 600 | $3 |
| Orange BMWs | 3 | $20,000 | 4 | $25,000 |

## Cards

**Card 1: Meet the economy.** The table above, then: "This economy
makes two goods. 2024 is the base year. The GDP deflator compares the
value of this year's output at this year's prices with its value at
base-year prices. The only difference between the two is **prices**."

**Card 2, Step 1: Nominal and real GDP in 2025.**
- 1a. "Nominal GDP in 2025 (2025 quantities × 2025 prices)" →
  **$101,800**.
  - Hint for 76,500: "That uses the 2024 quantities. Nominal GDP in 2025
    uses the quantities produced in 2025."
  - Hint for 81,200: "That uses 2024 prices. Nominal GDP uses this
    year's prices."
  - Hint for 61,000: "That is 2024's nominal GDP. Use 2025's quantities
    and prices."
- 1b. "Real GDP in 2025 (2025 quantities × 2024 prices)" → **$81,200**.
  - Hint for 101,800: "That is nominal GDP. Real GDP values 2025's
    quantities at base-year (2024) prices."
  - Hint for 61,000: "That is 2024's output. Real GDP in 2025 uses the
    quantities produced in 2025."
- Solution text, shown with each answer: "600 × $3 + 4 × $25,000 =
  $1,800 + $100,000 = $101,800" and "600 × $2 + 4 × $20,000 = $1,200 +
  $80,000 = $81,200".
- A note under 1b once both are done: "In 2024, the base year, nominal
  and real GDP are the same: $61,000."

**Card 3, Step 2: The GDP deflator.** Unlocks after Step 1. Show the
formula: GDP Deflator = 100 × Nominal GDP ÷ Real GDP.
- 2a. "GDP deflator in 2024" → **100**. Explanation: "In the base year,
  nominal and real GDP are equal, so the deflator is 100 × 1 = 100."
- 2b. "GDP deflator in 2025" → **125.4** (±0.05).
  - Hint for 79.76 (±0.05): "The ratio is upside down. Put nominal GDP on
    top."
  - Hint for 1.254 (±0.0005): "Multiply by 100."
- Solution: "100 × $101,800 ÷ $81,200 = 100 × 1.254 = 125.4".

**Card 4, Step 3: The inflation rate.** Unlocks after Step 2.
- 3a. "Inflation from 2024 to 2025" → **25.4%** (±0.05).
  - Hint for 125.4: "That is the price level in 2025. Inflation is its
    percentage change: (New − Old) ÷ Old."
- Solution: "(125.4 − 100) ÷ 100 = 0.254 = 25.4%".
- 3b. "Suppose the deflator rises from 125.4 in 2025 to 131.67 in 2026.
  What is inflation in 2026?" → **5%** (±0.05).
  - Hint for 31.67: "That compares 2026 with the base year. Inflation in
    2026 compares 2026 with 2025."
  - Hint for 6.27: "You found the change in index points. Divide by the
    old deflator, 125.4."
- Solution: "(131.67 − 125.4) ÷ 125.4 = 6.27 ÷ 125.4 = 0.05 = 5%".

**Summary table** (fills in as students finish each step): Year,
Nominal GDP, Real GDP, GDP deflator, Inflation rate: 2024 → $61,000,
$61,000, 100, —; 2025 → $101,800, $81,200, 125.4, 25.4%.

**Card 5: Why the 2025 quantities?** Unlocks after Step 3. One
tap-to-answer question (full-width `.option-btn` buttons in a
`role="group"`, at least 44px tall, in this order, unlimited tries,
✓/✗ in text, feedback in an `aria-live="polite" aria-atomic="true"`
region, leading with "Correct ✓" or "Not quite ✗"):

"Real GDP in 2025 values the **2025** quantities at 2024 prices. Why use
2025's quantities, and not 2024's?"
- "Because 2024's quantities are not known" — "Not quite ✗ They are in
  the table. Think about what the deflator is trying to compare."
- ✓ "So nominal and real GDP measure the same output, and differ only
  because of prices" — "Correct ✓ The deflator's 'basket' is whatever
  the economy produced this year, so it changes every year."
- "So that the GDP deflator always equals 100" — "Not quite ✗ The
  deflator is 100 only in the base year. In 2025 it is 125.4."
- "Because that is how the CPI does it" — "Not quite ✗ The CPI does the
  opposite: it keeps the base-year quantities every year."

After the correct answer, show a key result: "**CPI vs. GDP deflator.**
The CPI prices a fixed base-year basket. The GDP deflator uses this
year's output, so its basket changes every year."

## Text

- `<title>`: "Same Economy, New Prices — ECON 002".
- `LAB_LABEL`: "Same Economy, New Prices"
- Kicker: "ECON 002 — Inflation". `<h1>`: "Same Economy, New Prices"
- Subtitle: "Use the notes' two-good economy to build nominal GDP, real
  GDP and the GDP deflator, then find the inflation rate."
- Instructions (`<details>`): "The GDP deflator is another measure of
  the price level: 100 × nominal GDP ÷ real GDP. You will work the
  example from the Unit 5 notes, Section 1.2." Then the list: Step 1
  Nominal and real GDP; Step 2 The GDP deflator; Step 3 The inflation
  rate; then one question on why the deflator uses this year's
  quantities. Then the Check Answer / hint / Show solution sentence from
  Same Cart.
- Add `?selftest`: assert 101,800; 81,200; 61,000; 125.37 (unrounded);
  25.4% from the rounded 125.4; 5.00% for 125.4 → 131.67; and that every
  targeted hint fires for its value.

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, add a tile using
the markup the page already uses for its tiles: title "Same Economy, New
Prices", description "Use the notes' two-good economy to build nominal
GDP, real GDP and the GDP deflator, then find the inflation rate."
Link: `/classes/econ002/inflation/gdp-deflator/index.html`. Put it right
after the "Is the CPI Overstating Inflation?" tile (the cleanup prompt
fixes the final order).

## Check before finishing

- `?selftest` passes.
- Work every step with right answers, then again with each targeted
  wrong answer; confirm each hint, then Show solution, then the
  "revealed" badge.
- At a 360px-wide viewport: no horizontal scroll; the tables fit (or
  scroll inside their own box); tap targets at least 44px tall.
- Keyboard only: every input and button works with Tab, Enter and Space.
- No console errors.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
