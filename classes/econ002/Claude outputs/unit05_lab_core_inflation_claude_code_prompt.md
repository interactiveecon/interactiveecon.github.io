# Claude Code prompt: ECON 002 Unit 5 lab — Why Watch Core Inflation? (trim and retitle)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

The lab in `classes/econ002/inflation/cpi-weights-core/` (today "Why
Gas Matters More Than Movies") spends most of its length on a rule the
notes don't teach: change in CPI = 100 × share × % price change. Its
last card, headline vs. core inflation, teaches the notes' point well.
Cut the lab down to that point and retitle it **Why Watch Core
Inflation?**

The lab practices U5-G12: core inflation excludes food and energy
prices, because they are volatile and make up a considerable portion of
the CPI basket, so they make measured inflation jumpy.

Edit `index.html` only (all of the lab's code is inline). Keep the
folder and URL, the three `/assets/` scripts, the lecture basket, the
"Where the money goes" pie and table, and the "Headline vs. core
inflation" card with its prediction, toggle, chart, readout and callout.
Do not touch any other lab. Never use `rm`.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/cpi-weights-core/`.
2. **Copy** the current `index.html` into it (the live page stays in
   place and is edited below). Do not edit the copy or link to it.

## Step 2: Cut

Remove each of these, with any JS and CSS used only by them:
- The "Price-change duels" card (`c2Title`): all three rounds, the Lock
  in buttons, the bars and the reveals.
- The "Key result" box ("A good's effect on the CPI = its share of
  spending × its % price change…").
- The "Sandbox" card (`c3Title`): the four sliders, the new-CPI
  readout, the contribution chart, **Reset**, the "Challenges" block,
  the 60-second hint and the challenge checks.

Then grep the file for "share ×", "× share", "duel", "sandbox",
"challenge" and "contribution" and confirm none remain.

## Step 3: Re-aim the pie card

Keep the pie, the table and the note about the real CPI's shelter
share. Replace the sentence "Rent is about two-thirds of this basket, so
a small change in rent moves the CPI a lot." with:

"Food and gasoline (energy) together are about **28%** of this basket
(18.69% + 9.35%): a considerable portion. When their prices jump around,
the CPI jumps around with them."

## Step 4: Check your understanding

Replace questions 1 and 2. Keep question 3 ("Why do economists watch
core inflation?") and its feedback as it is. Keep the existing
per-option feedback pattern and random option order.

**New Q1. "Core inflation excludes the prices of…"**
- ✓ "Food and energy" — "Right. They are volatile and a considerable
  portion of the basket."
- "Rent and housing" — "Rent stays in core inflation. In this lab it
  rises steadily, which is what the core line shows."
- "Imported goods" — "Leaving out imports is a feature of the GDP
  deflator, not core inflation."
- "All services" — "Core inflation keeps services. It leaves out two
  specific groups. Which ones?"

**New Q2. "In the chart, monthly headline inflation swings between
−1.00% and 1.23%, while core stays near 0.32%. Why is the headline line
so much jumpier?"**
- ✓ "Food and gas prices bounce around, and they are a sizable share of
  the basket" — "Right. Both parts matter: volatile prices, and enough
  weight in the basket to move the total."
- "Rent rises every month" — "Rent rises by the same $4 every month.
  Steady increases make a smooth line, which is what the core line
  shows."
- "Headline inflation leaves out entertainment" — "Headline inflation
  uses the whole basket, entertainment included. Which goods does core
  leave out?"
- "Core inflation uses a different base year" — "Both use the same base,
  month 0. The difference is which goods are in each."

## Step 5: Title and text

- `<title>`: "Why Watch Core Inflation? — ECON 002".
- `LAB_LABEL` and `<h1>`: "Why Watch Core Inflation?"
- Subtitle: "See how volatile food and energy prices make measured
  inflation jumpy, and why economists also track core inflation."
- Instructions (`<details>`): rewrite to match the two cards that remain:
  "This lab uses the basket and 2023 prices from the lecture example."
  Then: **Where the money goes.** See each good's share of base-year
  spending, including food and gasoline. **Headline vs. core
  inflation.** Predict what happens when food and energy are removed,
  then compare the two lines. Then the existing sentence about the
  three Check your understanding questions.
- Grep for "Why Gas Matters More Than Movies" and "Gas Matters" in this
  file and confirm none remain.

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, change this lab's
tile title to "Why Watch Core Inflation?" and its description to "See
how volatile food and energy prices make measured inflation jumpy, and
why economists also track core inflation." Keep its link.

Grep the whole repo (outside `archive/`) for "Why Gas Matters More Than
Movies". If a discussion week page (its `LABS` array) or any other page
names it, list the file and tell me rather than changing it.

## Check before finishing

- Load with `?selftest`: remove the assertions for the duels and the
  sandbox; keep the base-year shares (67.29%, 9.35%, 18.69%, 4.67%) and
  every row of the monthly headline/core table. It passes.
- Lock in each prediction, switch Headline / Core / Both, and confirm
  the chart, legend, readout and canvas description still update.
- Answer all three check questions with every option and confirm the
  feedback.
- No console errors. At a 360px-wide viewport: no horizontal scroll;
  tap targets at least 44px tall.
- Keyboard only: every control works with Tab, Enter and Space.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
