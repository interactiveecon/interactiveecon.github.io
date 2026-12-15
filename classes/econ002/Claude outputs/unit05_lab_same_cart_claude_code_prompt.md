# Claude Code prompt: ECON 002 Unit 5 lab — Same Cart, New Year (trim)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

The lab in `classes/econ002/inflation/cpi-same-cart/` is good and stays.
Its main point is: **the same basket every year → the CPI → the
inflation rate.** Make two cuts so that point is not buried:

1. Make the 2023 receipt total-only, like 2024 and 2025.
2. Cut the "What if?" card.

The lab practices these Unit 5 goals:
- U5-G1: inflation is an overall increase in prices; some prices can
  fall during an inflation
- U5-G2: what the CPI is and how it is calculated (fixed base-year
  basket, base year = 100)
- U5-G3: the price level (CPI) is not the inflation rate; inflation is
  the percentage change in the CPI

Edit `index.html` only (all of the lab's code is inline). Keep the
folder and URL, `LAB_LABEL`, the three `/assets/` scripts, the lecture
example, the random cart generator, the "Where the money goes" chart,
the summary table, the "Some prices fell. Did the CPI?" card and the
Check your understanding block. Do not touch any other lab. Never use
`rm`.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/cpi-same-cart/`.
2. **Copy** the current `index.html` into it (the live page stays in
   place and is edited below). Do not edit the copy or link to it.

## Step 2: The 2023 receipt is total-only

Today the 2023 receipt asks for all four line amounts and the total,
while 2024 and 2025 ask for the total only. Students type 12 answers
before the check questions. Make 2023 work exactly like 2024 and 2025:

- Show the four lines with quantity and price (`Rent  12 × $1,200`),
  but no line-amount inputs.
- One TOTAL input, **Check Answer**, **Show solution**, and the **Show
  line items** button that reveals the P × Q amounts.
- Keep the total hints ("Check that you added all four lines." and "Use
  the same quantities every year.").
- Remove the line-amount inputs, their marks, their checking code and
  the line-amount hint ("Multiply the base-year quantity by this year's
  price."), plus any CSS used only by them.

Update the text:
- Instructions, Step 1 item: "**Step 1: Cost of the basket.** Find the
  total cost of the basket in 2023, 2024 and 2025."
- Card intro under "Cost of the basket": "Here are the receipts for the
  same cart in each year. Enter the total cost of the basket for each
  year. Use **Show line items** if you want to check your work line by
  line."

## Step 3: Cut "What if?"

Remove the whole "What if?" card (`c6Title`): the good toggle, the 2025
price slider, the live readout, **Reset slider** and the prompt "Try
raising gas by 20%… The next lab explains why." Remove any JS and CSS
used only by it, and any line in the instructions that mentions it.

Then grep the file for "Lab B", "Lab C", "next lab" and "Why Gas
Matters". Replace any remaining reference to another lab with that
lab's title in quotes: "Is the CPI Overstating Inflation?" (the CPI
problems lab) or "Why Watch Core Inflation?" (the core inflation lab).

## Labs homepage

No change in this prompt (the cleanup prompt orders the Unit 5 tiles).

## Check before finishing

- Load with `?selftest`: it still passes. Remove only the assertions
  for line-amount hints; keep the lecture example (21,400 / 22,760 /
  23,860; 100 / 106.36 / 111.50; 6.36% / 4.83%), the 1,000 random carts,
  the parser and the total, CPI and inflation hints.
- With the lecture example: enter the three totals, the three CPIs and
  the two inflation rates. Every step unlocks, the summary table fills
  in, and the "Some prices fell" card names gasoline (2024 → 2025).
- Enter 11.50 for 2025 inflation: the "That's how much prices rose since
  2023" hint shows. Enter 5.14: the "change in index points" hint shows.
- Grep for "c6Title", "What if", "slider" and "next lab" and confirm none
  remain (apart from unrelated uses).
- No console errors. At a 360px-wide viewport: no horizontal scroll, the
  receipts stack, tap targets at least 44px tall.
- Keyboard only: every input and button works with Tab, Enter and Space.
- Run the CLAUDE.md accessibility pre-completion checklist and report
  the result.
