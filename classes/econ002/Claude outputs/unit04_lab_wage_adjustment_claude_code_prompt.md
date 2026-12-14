# Claude Code prompt: ECON 002 Unit 4 lab — How Fast Does the Wage Fall? (trim)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Unemployment and the labor market
(Unit 4)" block).

## Goal

The lab in `classes/econ002/unemployment/labor-wage-adjustment/` is good
and stays. Make four changes:
1. Add a short warm-up on the original graph, before the recession.
2. Fix the prediction so it can tell the two wage worlds apart.
3. Cut the "What about a boom?" box.
4. Correct the historical range of the unemployment rate.

The lab practices these Unit 4 goals:
- U4-G6, U4-G7: why labor demand slopes down and labor supply slopes up
- U4-G8: there is zero unemployment where labor demand equals labor
  supply
- U4-G9: with a flexible wage, a fall in labor demand pushes the real
  wage down until the market clears, so the model cannot explain
  long-term unemployment
- U4-G13: sticky wages turn a fall in labor demand into cyclical
  unemployment

Edit `index.html` only (all of the lab's code is inline). Keep the
folder and URL, `LAB_LABEL`, the three `/assets/` scripts, the graphs,
the wage paths and the overall look. Do not touch any other lab. Never
use `rm`.

## Step 1: Archive first

1. Create `classes/econ002/unemployment/archive/labor-wage-adjustment/`.
2. **Copy** the current `index.html` into it (the live page stays in
   place and is edited below). Do not edit the copy or link to it.

## Step 2: Warm-up: "Before the recession: read the graph"

Add a new card **above** the "Run the recession" card, titled "Before
the recession: read the graph". It refers to the labor-market graph,
which shows LS, LD and point A at month 0. Three questions, each a
`role="group"` of full-width tap buttons (at least 44px tall, in the
order given; do not shuffle), with unlimited tries:

- Wrong choice: mark it ✗ (text, not color alone), show its feedback in
  an `aria-live="polite" aria-atomic="true"` region; the student taps
  another.
- Right choice: mark it ✓, lock the group, show "Correct ✓" plus the
  correct feedback.
- Lead every feedback message with "Correct ✓" or "Not quite ✗".
- The warm-up does **not** gate the rest of the lab.
- Reset does not clear the warm-up.

**W1. "Why does labor demand (LD) slope down?"**
- ✓ "A higher real wage makes each worker cost more, so firms hire fewer
  workers." — "Correct ✓ Labor demand is the number of workers firms
  want to hire (think: the number of jobs)."
- "A higher real wage makes more people look for jobs." — "Not quite ✗
  That is true, but it describes the people looking for work. Which
  curve is about them?"
- "Workers want to work less when the real wage is higher." — "Not quite
  ✗ Labor demand is about firms, not workers. What does a higher wage
  mean for a firm?"

**W2. "Why does labor supply (LS) slope up?"**
- "Firms hire more workers when the real wage is higher." — "Not quite ✗
  Firms want *fewer* workers when each one costs more. Labor supply is
  about the people looking for jobs."
- ✓ "A higher real wage makes working pay more compared with not
  working, so more people look for jobs." — "Correct ✓ Labor supply is
  the number of people looking for jobs."
- "The population grows when the real wage rises." — "Not quite ✗ The
  population is the same at every point on the curve. Why would more of
  those people want a job at a higher wage?"

**W3. "At point A, how many people are unemployed?"**
- "5 million, the number employed" — "Not quite ✗ Those 5 million have
  jobs. Is anyone who wants a job at W/P\* = 5 without one?"
- "Everyone who is not working at W/P\* = 5" — "Not quite ✗ People who
  do not want a job at this wage are not looking for one. That puts them
  out of the labor force, not unemployed."
- ✓ "Zero: everyone who wants a job at W/P\* = 5 has one." — "Correct ✓
  At the equilibrium, the number of jobs equals the number of people
  looking for jobs."

Write W/P\* as `W/P<sup>*</sup>`, as the lab already does.

## Step 3: Predict at month 2, not month 6

The sticky wage path reaches point C at month 6, so "after 6 months" has
the same answer (C) in both worlds and the prediction teaches nothing.
Change every "6 months" / "month 6" in the predict box, the
instructions, the status text and the prediction check to **month 2**:

- Question: "After 2 months, where will this economy be?"
- Reveal the result when month 2 is reached. Correct answers: Flexible →
  **C**, Sticky → **B**.
- Reveal text, Flexible: "At month 2 the economy is at C. The real wage
  fell right away, so the market cleared." Sticky: "At month 2 the
  economy is still at B. The real wage has not started to fall, so 2
  million people who want jobs cannot find one."

Grep afterwards for "6 months" and "month 6" and confirm none remain.

## Step 4: Cut "What about a boom?"

Remove the whole `<details>` block whose summary is "What about a
boom?", and any JS or CSS that only it uses. Its claim (stickiness only
matters in recessions) is not in the notes.

## Step 5: Fix the range

In the note under the readout, replace "between about 2.5% and 10%" with
"between about 2.5% and 14.7%".

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 4 section, update this lab's
tile description to: "Read the labor-market graph, then watch it adjust
to a recession when wages are flexible versus sticky." Keep its title and
link.

## Check before finishing

- Answer W1–W3 with every choice and confirm each feedback shows, the
  right answer locks the group, and the rest of the lab works without
  finishing the warm-up.
- Run Flexible with prediction C and Sticky with prediction B: both are
  marked right at month 2. Run Sticky with prediction C: marked wrong at
  month 2.
- Grep for "6 months", "month 6", "boom" and "10%" and confirm none
  remain (apart from unrelated numbers such as axis labels).
- The existing self-test values (40.0%, 31.6%, 22.2%, 11.8%, 0.0%)
  still pass, and the console shows no errors.
- At a 360px-wide viewport: no horizontal scroll; tap targets at least
  44px tall.
- Keyboard only: every warm-up choice, the mode toggle, the predict
  buttons, Lock in, Advance, Run, Reset and the check questions work
  with Tab, Enter and Space.
- Run the CLAUDE.md accessibility pre-completion checklist and report
  the result.
