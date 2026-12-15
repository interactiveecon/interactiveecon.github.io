# Claude Code prompt: ECON 002 Unit 5 lab — Money, Goods, and Prices (trim)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

The lab in `classes/econ002/inflation/quantity-theory-money/` teaches
the right things and never uses velocity, but it has five visuals plus
drills plus three more check questions. Cut it to the notes' main point:
**more money chasing the same goods raises prices; π = %ΔM − %ΔY.**

The lab practices these Unit 5 goals:
- U5-G13: the price level, money supply and output are related by
  P = M ÷ Y when each dollar is spent once
- U5-G14: π = %ΔM − %ΔY (inflation, zero inflation or deflation)

Edit `index.html` only (all of the lab's code is inline). Keep the
folder and URL, `LAB_LABEL`, the three `/assets/` scripts and the
overall look. Do not touch any other lab. Never use `rm`.

**Keep:**
- Part 1, Steps 1.1–1.3 (the notes' $300/100, $600/100 and $600/200
  examples) with the bills-and-crates animation, the predictions, the
  chain pill and the notes quotes.
- Part 2's intro card, the 5%/5% prediction gate, the two growth
  sliders, the one-line arithmetic readout (`π = 5% − 3% = 2%`), the
  case label and the three-cases table with its "← you are here"
  marker.
- Practice: Quantity equation drills.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/quantity-theory-money/`.
2. **Copy** the current `index.html` into it (the live page stays in
   place and is edited below). Do not edit the copy or link to it.

## Step 2: Cut

Remove each of these, with any JS and CSS used only by them:
- **Step 1.4 Sandbox** (`sbTitle`): the M and Y steppers, the bars, the
  multiplier readout, **Reset**, both challenges and the "Money, goods,
  and the price" graph and its description.
- **The "Growth-rate tug of war" canvas**, its title, caption and
  description. Keep the arithmetic line above it.
- **The "10 years at these growth rates" chart**, its legend, end
  labels, caption ("Prices rose to 122…") and description, and the
  "After 10 years M … · Y … · P …" part of the readout strip.
- **The Check your understanding block** (`cyuTitle`): the drills
  already practice the same three skills.

Remove the `#graphsDesc` entries for the removed canvases. The bills and
crates canvas keeps its `role="img"`, `aria-labelledby` and live
description.

## Step 3: Fix text that pointed at what was cut

- Instructions: Part 1 becomes "Predict the price of a good in three
  scenarios and watch the money get spent." Part 2 becomes "Make one
  prediction, then move the growth-rate sliders and see which case you
  are in." Remove the "Check your understanding" item.
- Prediction gate reveal: replace "Look at the price level line: it
  stays flat at 100." with "π = 5% − 5% = 0%: money and output grow at
  the same rate, so prices stay the same."
- After Step 1.3, nothing unlocks a sandbox any more: remove "Finish
  Step 1.3 to unlock the sandbox." and any status text about it.
- Breadcrumb: make it read "← ECON 002 Practice Labs" and link where the
  other Unit 5 labs' breadcrumbs link (copy it from
  `classes/econ002/inflation/cpi-same-cart/index.html`).

Grep for "sandbox", "challenge", "tug", "10 years", "year 10" and
"Check your understanding" and confirm none remain.

## Labs homepage

No change in this prompt (the cleanup prompt orders the Unit 5 tiles).

## Check before finishing

- Load with `?selftest`: remove the sandbox and year-10 assertions; keep
  the notes scenarios (P = 3, 6, 3; bills per crate 3, 6, 3) and the
  1,000 random practice problems. It passes.
- Work Steps 1.1–1.3, the 5%/5% gate, move both sliders through all
  three cases (e.g. 5/3, 4/4, 2/5) and confirm the arithmetic line, case
  label and "← you are here" marker update; then do 5 drills.
- Grep for "velocity", "MV" and "V =" and confirm there are still no
  matches.
- Reduced-motion mode still skips the dealing animation.
- No console errors. At a 360px-wide viewport: no horizontal scroll;
  tap targets at least 44px tall.
- Keyboard only: every control works with Tab, Enter and Space.
- Run the CLAUDE.md accessibility pre-completion checklist and report
  the result.
