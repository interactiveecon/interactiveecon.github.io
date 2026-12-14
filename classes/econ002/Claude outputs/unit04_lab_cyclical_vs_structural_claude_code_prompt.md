# Claude Code prompt: ECON 002 Unit 4 lab — Does It Go Away on Its Own? (trim)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Unemployment and the labor market
(Unit 4)" block).

## Goal

The lab in `classes/econ002/unemployment/labor-cyclical-vs-structural/`
has the right lesson, but it is lost under too much: three scenarios
plus a long-run toggle (four runs to fill the table), two graphs, a
seven-number readout and a natural-rate line that steps up. Trim it to
**one comparison: a recession vs. a minimum wage.** Both look alike at
quarter 1; only one goes away on its own.

The lab practices these Unit 4 goals:
- U4-G11: structural unemployment (a wage held above equilibrium) persists
- U4-G13: cyclical unemployment (a fall in labor demand with sticky wages)
  fades as wages fall
- U4-G12: structural unemployment is part of the natural rate; cyclical
  unemployment is not

Edit `index.html` only (all of the lab's code is inline). Keep the
folder and URL, `LAB_LABEL`, the three `/assets/` scripts, the labor
market model (LS: W/P = L, LD: W/P = 10 − L, LD′: W/P = 8 − L) and the
overall look. Do not touch any other lab. Never use `rm`.

## Step 1: Archive first

1. Create `classes/econ002/unemployment/archive/labor-cyclical-vs-structural/`.
2. **Copy** the current `index.html` into it (the live page stays in
   place and is edited below). Do not edit the copy or link to it.

## Step 2: Two scenarios only

1. **Remove the "Efficiency wages" scenario**: its card, its data
   (floor 5.5, u = 18.2%), its summary-table row and every reference to
   it. Efficiency wages are still taught in the Classify the
   Unemployment lab.
2. **Remove the "Long-run adjustment" toggle** ("Wages eventually fall" /
   "Demand recovers") and the demand-recovers path. The recession always
   uses the wages-fall path:

   | Quarter | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|---|
   | Recession: W/P | 5 | 5 | 5 | 4.75 | 4.5 | 4.25 | 4 | 4 | 4 |
   | Recession: u (%) | 0 | 40.0 | 40.0 | 31.6 | 22.2 | 11.8 | 0 | 0 | 0 |
   | Minimum wage: W/P | 5 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 |
   | Minimum wage: u (%) | 0 | 33.3 | 33.3 | 33.3 | 33.3 | 33.3 | 33.3 | 33.3 | 33.3 |

3. Renumber the scenario cards "1. Recession" and "2. Minimum wage".
   Keep their descriptions.

## Step 3: Timeline: drop the natural-rate line, compare the two paths

The notes treat the natural rate as not varying over time, so the lab
must not show it stepping up.

1. Remove the dashed natural-rate line, the shaded "cyclical
   unemployment" area, the "Structural unemployment raises the natural
   rate" label, and their legend entries.
2. When a scenario run finishes at quarter 8, **keep its path on the
   timeline** while the student runs the other one (as the wage lab
   does with Flexible and Sticky). Recession: solid `--accent` line with
   circle markers. Minimum wage: dashed `#8c4800` line with square
   markers. Legend with both, text labels on both, and the canvas
   description updated to describe whichever paths are drawn.
3. When both paths are complete, show a callout under the timeline:
   "Same size of unemployment at quarter 1. The recession's unemployment
   is gone by quarter 6; the minimum wage's is still there at quarter 8."

## Step 4: Readout and summary

1. **Readout:** keep only Quarter (with its stage label), Real wage W/P
   and Unemployment rate u. Remove Employment, Labor force, Natural rate
   and "Cyclical = u − natural". Keep it `aria-live`.
2. **Summary table:** two rows (Recession, Minimum wage) and three
   columns. Each row fills in when that scenario reaches quarter 8.

   | Scenario | What keeps the wage above equilibrium? | Does the unemployment disappear on its own? | Type of unemployment |
   |---|---|---|---|
   | Recession | Sticky wages: social contracts, explicit contracts and relative wages | Yes: the wage eventually falls (or labor demand recovers) | Cyclical |
   | Minimum wage | A legal wage floor that does not fall | No | Structural |

   When both rows are complete, show below the table: "Structural
   unemployment is part of the natural rate. Cyclical unemployment is
   the temporary deviation from the natural rate during the business
   cycle."
3. Keep the predict gate after quarter 1. Update the quarter-8 reveal
   text for the recession so it ends: "…the wage eventually falls (or
   labor demand recovers), so the unemployment disappears. This is
   cyclical."
4. Keep the note "This picture looks a lot like the recession at quarter
   1. Watch what happens over time." on the minimum-wage scenario.

## Step 5: Check your understanding

1. **Replace question 1** (it asked for the cyclical rate, which relied
   on the natural-rate line). New question, multiple choice: "At quarter
   8, which unemployment is still there?"
   - "Both" — "Not quite. Look at the recession's path at quarter 8.
     What happened to the wage?"
   - ✓ "Only the minimum wage's" — correct.
   - "Only the recession's" — "Not quite. Which wage is free to fall
     eventually, and which is held up by law?"
   - "Neither" — "Not quite. Can the wage fall below the minimum wage?"
   - Hint: "Compare what keeps the wage up in each story. Which one
     lasts?"
   - Worked solution: "In the recession, sticky wages hold the wage at 5
     only for a while; by quarter 6 it has fallen to 4 and u is 0. The
     minimum wage holds the wage at 6 for good, so u stays at 33.3%: the
     unemployment is structural."
2. Keep question 2 as it is.
3. Question 3: replace the choice "Expansionary fiscal policy" (a Unit 8
   term) with "Waiting for labor demand to recover", with feedback:
   "Waiting works for cyclical unemployment. When the jobs for a set of
   skills are gone, they do not come back."

## Step 6: Fix the range

In the note under the readout, replace "between about 2.5% and 10%" with
"between about 2.5% and 14.7%".

## Text

- Subtitle: "Compare a recession with a minimum wage, from short run to
  long run, and see why cyclical unemployment fades but structural
  unemployment persists."
- Instructions: update to two stories (Recession, Minimum wage), no
  long-run toggle, and "Complete both rows of the summary table."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 4 section, update this lab's
tile description to: "Compare a recession with a minimum wage from short
run to long run: which unemployment goes away on its own?" Keep its title
and link.

## Check before finishing

- Update the lab's `?selftest` to the four rows in the Step 2 table and
  confirm it passes (to 1 decimal place).
- Run both scenarios to quarter 8: both paths stay on the timeline, the
  callout appears, both summary rows fill in, and the closing sentence
  shows.
- Grep for "efficiency", "Demand recovers" (as a button), "natural rate"
  (only in the closing sentence and summary text), "Cyclical = u",
  "Expansionary" and "10%" (apart from axis labels), and confirm nothing
  stale remains.
- The console shows no errors.
- At a 360px-wide viewport: no horizontal scroll; tap targets at least
  44px tall.
- Keyboard only: scenario cards, Advance, Run, Reset, the predict
  buttons, Lock in and the check questions work with Tab, Enter and
  Space.
- Run the CLAUDE.md accessibility pre-completion checklist and report
  the result.
