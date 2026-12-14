# Claude Code prompt: ECON 002 Unit 4 lab — Why Did the Unemployment Rate Change? (new)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002".

## Goal

Build a new, phone-first lab in
`classes/econ002/unemployment/rates-change/`. One town, **one event at a
time**, then two tap-to-answer questions:

1. What happens to the unemployment rate?
2. What happens to the labor force participation rate?

After both are answered, the lab shows the before-and-after numbers and
a one-sentence takeaway. This is a practice lab: **no score, unlimited
tries.** A wrong choice is marked ✗ with feedback, and the student taps
another. A right choice is marked ✓, the choices lock, and a Next button
appears.

The lab practices these Unit 4 goals:
- U4-G3: the unemployment rate = unemployed ÷ labor force
- U4-G4: discouraged workers leave the labor force, so the unemployment
  rate falls even though nobody found a job
- U4-G5: the participation rate = labor force ÷ working-age population

The main lesson: **the two rates have different denominators, so ask
which group each person left and which group they joined.**

Do not create, edit or delete any other lab in this task, apart from
adding this lab's tile (below). Never use `rm`.

## Build

Build it on `classes/econ002/measuringgdp/which-component/` (the newest
tap-to-answer lab): copy its file layout (`index.html`, `app.js`,
`data.js`, shared `/assets/style.css`), header, `.choice` buttons (with
the ✓/✗ indicator and `.sr-only` result text), feedback area, Next
button, Why? box, focus handling, status line and `?item=<id>` deep
link. Leave out the chain card. No canvas, no MathJax, no script from
the web apart from Google Fonts and the three `/assets/` scripts.

### Layout (phone first)

One column, in this order:
1. **The town** card, always visible: a small table with the starting
   numbers (below) and the two starting rates.
2. Event card ("What happens").
3. Question ("Question N of 2"), choices, feedback.
4. After Q2 is answered correctly: a **Before / After** table and the
   event's `takeaway`.
5. Next.

Above the town card: **New event** and **Why?**.

- Every event starts from the **same starting town**. Do not carry one
  event's result into the next.
- Choices are full-width `.choice` buttons, at least 44px tall, in the
  fixed order "Rises" / "Falls" / "Stays the same".
- No dropdowns, no dragging, no free-play sliders.
- After a correct answer, move focus to Next. After Next, move focus to
  the new question's heading. Feedback lives in an
  `aria-live="polite" aria-atomic="true"` region.
- Lead every feedback message with "Correct ✓" or "Not quite ✗" in text.
- Next reads "Next question" after Q1 and "New event" after Q2.
- Never repeat the event just shown. Draw events at random.

### The starting town

| | People |
|---|---|
| Employed (E) | 570 |
| Unemployed (U) | 30 |
| Out of the labor force (N) | 400 |
| Working-age population | 1,000 |

Labor force = 600. Unemployment rate = 30 ÷ 600 = 5.0%. Participation
rate = 600 ÷ 1,000 = 60.0%.

### Q1. "What happens to the unemployment rate?"
### Q2. "What happens to the labor force participation rate?"

- Correct: "Right." For Q2, then show the Before / After table and the
  takeaway.
- Wrong: the event's hint for that question (`hintU` or `hintP`).

### Before / After table

Rows: Employed, Unemployed, Out of the labor force, Working-age
population, Labor force, Unemployment rate, Participation rate. Columns:
Before, After. Rates to one decimal place with "%". Compute the After
column in `app.js` from the event's moves; do not hard-code it. Bold
the rows that changed. Use a real `<table>` with `<th scope>` headers.

## Events (`data.js`)

Each event has `id`, `title`, `desc`, `move` (`from`, `to`, `n`; `from`
is null when people join the working-age population), `u` and `p` (the
answers: "up", "down" or "same"), `hintU`, `hintP` and `takeaway`. Use
this text exactly.

| id | title | desc | move | u | p |
|---|---|---|---|---|---|
| hired | Job seekers are hired | 10 unemployed people find jobs. | U → E, 10 | down | same |
| discouraged | Job seekers give up | 10 unemployed people stop looking because they believe no jobs are available. Nobody is hired. | U → N, 10 | down | down |
| students | Students start looking | 40 students who were not looking for work start applying for jobs. None is hired yet. | N → U, 40 | up | up |
| layoffs | Layoffs | 30 workers are laid off, and all of them start looking for new jobs. | E → U, 30 | up | same |
| retire | Workers retire | 30 workers retire and do not look for work. | E → N, 30 | up | down |
| parents | Parents go back to work | 30 stay-at-home parents take jobs right away, without spending any time searching. | N → E, 30 | down | up |
| birthdays | Teenagers turn 16 | 20 teenagers in town turn 16. None of them works or looks for work. | (none) → N, 20 | same | down |

Hints and takeaways:

- **hired**
  - hintU: "The 10 move from unemployed to employed. Both groups are in the labor force. What happens to the numerator (unemployed) and the denominator (labor force)?"
  - hintP: "Both groups are in the labor force. Did the labor force or the working-age population change?"
  - takeaway: "The good way for the unemployment rate to fall: people found jobs. The labor force did not change, so the participation rate stayed at 60%."
- **discouraged**
  - hintU: "Discouraged workers are not counted as unemployed. They leave the unemployed **and** the labor force. Compare 30 ÷ 600 with 20 ÷ 590."
  - hintP: "They leave the labor force but are still of working age. What happens to the numerator of the participation rate? The denominator?"
  - takeaway: "The unemployment rate fell from 5.0% to 3.4%, yet nobody found a job. When both rates fall together, it can be a sign that people are giving up."
- **students**
  - hintU: "Once they start looking, the students are unemployed. Both the unemployed and the labor force grow by 40. Compare 30 ÷ 600 with 70 ÷ 640."
  - hintP: "The students join the labor force. Did the working-age population change?"
  - takeaway: "More people looking for work raises the unemployment rate, even though nobody lost a job. The participation rate rises too."
- **layoffs**
  - hintU: "The 30 move from employed to unemployed. Did the labor force change? What about the number unemployed?"
  - hintP: "Employed and unemployed are both in the labor force. Did the labor force change?"
  - takeaway: "Job losers who keep looking stay in the labor force, so only the unemployment rate moves."
- **retire**
  - hintU: "Nobody became unemployed, but the labor force shrank from 600 to 570. What happens to 30 ÷ 600 when the denominator gets smaller?"
  - hintP: "Retirees leave the labor force but stay in the working-age population."
  - takeaway: "A surprise: the unemployment rate rose (5.0% to 5.3%) even though nobody lost a job they wanted. The labor force, the denominator, got smaller."
- **parents**
  - hintU: "Nobody joined the unemployed, but the labor force grew from 600 to 630. What happens to 30 ÷ 600 when the denominator gets bigger?"
  - hintP: "The parents join the labor force as employed. Did the working-age population change?"
  - takeaway: "The unemployment rate fell (5.0% to 4.8%) because the labor force grew, not because any job seeker was hired."
- **birthdays**
  - hintU: "The teenagers are not working and not looking. Are they in the labor force? Then did the unemployed or the labor force change?"
  - hintP: "They join the working-age population (the denominator) but not the labor force (the numerator)."
  - takeaway: "New people who are out of the labor force leave the unemployment rate unchanged but lower the participation rate (60.0% to 58.8%)."

Render `**…**` as `<strong>`.

Expected After values (the Node check below must reproduce them):

| id | E | U | N | Working-age | Labor force | u | Participation |
|---|---|---|---|---|---|---|---|
| hired | 580 | 20 | 400 | 1,000 | 600 | 3.3% | 60.0% |
| discouraged | 570 | 20 | 410 | 1,000 | 590 | 3.4% | 59.0% |
| students | 570 | 70 | 360 | 1,000 | 640 | 10.9% | 64.0% |
| layoffs | 540 | 60 | 400 | 1,000 | 600 | 10.0% | 60.0% |
| retire | 540 | 30 | 430 | 1,000 | 570 | 5.3% | 57.0% |
| parents | 600 | 30 | 370 | 1,000 | 630 | 4.8% | 63.0% |
| birthdays | 570 | 30 | 420 | 1,020 | 600 | 5.0% | 58.8% |

## Why? box

- "**Unemployment rate** = unemployed ÷ labor force."
- "**Participation rate** = labor force ÷ working-age population."
- "Labor force = employed + unemployed. Working-age population = labor
  force + out of the labor force."
- "The two rates have **different denominators**. For any event, ask:
  which group did these people leave, and which did they join? Then
  check each rate's numerator and denominator."
- "Discouraged workers want a job but have stopped looking, so they are
  out of the labor force, not unemployed."
- One line at the end: "Notes: Unit 4, Section 1.1 (Definitions) and
  Section 1.3 (Labor Force Participation Rate)."

## Text

- `<title>`: "Why Did the Unemployment Rate Change? — ECON 002".
- `LAB_LABEL`: "Why Did the Unemployment Rate Change?"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "Why Did the
  Unemployment Rate Change?"
- Subtitle: "One town, one event at a time: predict what happens to the
  unemployment rate and the participation rate, then check the
  numbers."
- Instructions (`<details>`):
  1. Tap **New event**.
  2. Predict what happens to each rate. Tap an answer to check it. If it
     is marked ✗, read the hint and try again.
  3. Compare the Before and After numbers, and read the takeaway.

  Tip: "Ask **which group the people left and which group they
  joined.** Then look at each rate's top and bottom."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 4 section, add a tile for
this lab right after the "Employed, Unemployed or Out of the Labor
Force?" tile, using the markup the page already uses for its tiles:
title "Why Did the Unemployment Rate Change?", description "One event
at a time: predict what happens to the unemployment rate and the
participation rate, then check the numbers." Link:
`/classes/econ002/unemployment/rates-change/index.html`.

## Check before finishing

- In a quick Node script, load `data.js` and the rate function from
  `app.js` (or a copy of it), apply each event to the starting town and
  confirm every value in the Expected After table, and that each
  event's `u` and `p` answers match the computed direction. Report the
  result.
- For the `discouraged` and `birthdays` events, tap every choice of both
  questions and confirm the right feedback shows, then confirm the
  Before / After table matches.
- At a 360px-wide viewport: no horizontal scroll; the town table and
  the Before / After table fit (let a table scroll inside its own box
  if needed); all tap targets are at least 44px tall.
- Keyboard only: New event, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
