# Claude Code prompt: ECON 002 Discussion 5 deck — "Who Counts as Unemployed?" (cut to 50 minutes)

Read CLAUDE.md in full, especially "ECON 002 Discussion Section Decks"
and "Course Notation — ECON 002" (including the "Unemployment and the
labor market (Unit 4)" block).

## Goal

Edit `classes/econ002/discussion/who-counts-as-unemployed/index.html` so
the deck fits a 50-minute section. It now has 34 slides and 12 questions
(about 80–90 minutes). Cut what students find easy, what has no unit
goal, and what the labs and problem set already drill, and keep the time
on the hardest ideas:

1. The unemployment rate can fall because people give up looking.
2. At the labor-market equilibrium, unemployment is zero; a person who
   would not work at the going wage is out of the labor force, not
   unemployed.
3. Frictional vs. structural: does a matching vacancy exist?
4. A wage floor does not go away; a sticky wage eventually does.
5. Cyclical unemployment needs two ingredients: a fall in labor demand
   **and** a wage that will not fall.

Keep the look, the CSS, the navigation, the write-first /
reveal-second discipline, the slide types, the four parts, the
breadcrumb trail (Who counts → The puzzle → Natural rate → Cyclical),
the throughline, and every slide, animation and sentence not named
below, unchanged. The result is **26 slides with questions Q1–Q7**.

Also edit this deck's entry in
`classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html` (section
7). Change nothing else.

Before you start, copy the current file to
`classes/econ002/discussion/archive/who-counts-as-unemployed/index.html`
(create the folder). Do not edit the copy or link to it. Never use `rm`.

## 1. Delete these slides

Find each one by its content and delete the whole `<section>`:

1. **Setup · two formulas, two denominators**: "The unemployment rate
   everyone quotes, and the participation rate that checks it". Its two
   formula cards move onto the Q2 slide (section 2.3).
2. **The habit to carry out of Part 1**: "A moving unemployment rate has
   two stories, always". One sentence moves into the Q2 reveal
   (section 2.4).
3. **Question 3 · diagnose**: "One of these three does not follow" (the
   unemployment rate fell, so more people found jobs).
4. **Question 4 · read the graph**: "Enter from the wage axis at $18".
5. **Setup · the crossing point, two ways**: "Where the two curves
   agree". Its equilibrium marks and algebra move onto the curves slide
   (section 2.5).
6. **Question 6 · commit yes or no**: "Six weeks and one refused offer".
   Its story moves onto the frictional slide (section 2.7).
7. **Question 9 · quick check**: "Zero was never the goal". (Notes
   Section 1.2 has no unit goal, and the slide showed the answer before
   the question.)
8. **Question 12 · label all three before any reveal**: "Three stories,
   one of each". (The Classify the Unemployment lab and Problem Set 4,
   Question 22 practice this; the synthesis slide summarizes it.)

Remove the JavaScript that drives only these slides (for example the
deleted reveals' and polls' handlers and their element ids, such as the
Q12 `s12…` ids). Any shared handler that looks up an element by id must
not throw when that element is gone. Check the browser console for
errors on every remaining slide.

## 2. Edits to the slides that stay

### 2.1 Q1 slide ("Six people. Four boxes.")

Cut it to the two people worth stopping on.
- Title: "Two people. Which box?"
- Prompt: "Write one of these beside each name: **employed**,
  **unemployed** or **not in the labor force**. Add a few words for
  why." Keep the cue "Q1 · commit on paper".
- The list keeps only **Dev** and **Ruth**, with their current
  sentences, numbered 1 and 2.

### 2.2 Q1 reveal ("Run the three conditions, in order, every time")

- Delete the six-row table, the six per-person buttons and "Short on
  time · reveal all six".
- Keep the "Dev and Ruth" reveal (its button and both paragraphs) as
  the slide's only reveal. Relabel its button "Reveal Dev and Ruth".
- In Ruth's paragraph, replace "Hold on to that. The next three slides
  are about what it does to the unemployment rate." with "Hold on to
  that. The next slide is about what it does to the unemployment rate."

### 2.3 Q2 slide ("Two thousand people stop looking")

Between the lede and the predict box, add the two formula cards from
the deleted "two formulas" slide, compact, using the existing
`.models`/`.model` classes: **Unemployment rate** = unemployed ÷
**labor force**; **Participation rate** = labor force ÷ **working-age
population**. Keep only each card's tag and equation line (drop the
card body text). Keep the rest of the slide. It must fit without
clipping at 1280×720 and 1024×768; if tight, remove the footnote "Do not
compute yet…", not the cards.

### 2.4 Q2 reveal ("The unemployment rate falls. Nobody was hired.")

At the end of the table reveal, add one sentence: "**A falling
unemployment rate has two stories:** people found work, or people
stopped looking. The rate alone cannot tell you which, so read the
participation rate alongside it."

### 2.5 The curves slide ("Labor is bought and sold like anything else")

1. **Notation:** "W = 24 − 2L" → "W/P = 24 − 2L" and "W = 4 + 2L" →
   "W/P = 4 + 2L" (W is the nominal wage in the course notation).
2. **Why the curves slope** (match the approved wording):
   - LD body: "How many workers **firms want to hire**. It falls in the
     real wage: a higher real wage makes each worker cost more, so
     firms hire fewer workers."
   - LS body: "How many people **are looking for jobs**. It rises in the
     real wage: a higher real wage makes working pay more compared with
     not working, so more people look for jobs."
3. **Add the crossing point as a reveal.** Copy the six equilibrium
   elements from the deleted crossing-point slide's SVG (`eqh`, `eqv`,
   `eqdot`, `eqp`, `eqq`, `eqlab`; same viewBox and coordinates) into
   this slide's SVG, hidden on load. Add a button "Find the crossing
   point" that shows them (use the deck's existing `data-reveal-svg`
   hook) and, with `data-reveal`, a hidden `.calc` block with the
   algebra: "24 − 2L = 4 + 2L → 20 = 4L → L = **5**; W/P = 4 + 2(5) =
   **$14**". Give the new ids a prefix so they do not clash. Update the
   SVG's `aria-label` so it ends: "Pressing Find the crossing point
   marks where they cross: five workers at a real wage of fourteen
   dollars."
4. The slide must fit without clipping at 1280×720 and 1024×768. If it
   is tight, shorten the "Why the vertical axis says real wage" box to
   its first two sentences and the W/P sentence; keep the footnote
   about stylized numbers.

### 2.6 Q3 (was Q5) and its reveal

- In the chain line, "LD: W = 24 − 2L | LS: W = 4 + 2L" → "LD: W/P = 24
  − 2L | LS: W/P = 4 + 2L".
- In the reveal ("be careful with the sixth person"), Nina is no longer
  in the deck. Replace "They are **out of the labor force**, exactly
  like Nina." (or the sentence that names Nina) with "They are **out of
  the labor force**, like anyone who is not looking for work."

### 2.7 The frictional slide (was the Q6 reveal, "Frictional unemployment")

It becomes a setup slide with nothing hidden.
- Eyebrow: "The first answer to the puzzle".
- Keep the title "Frictional unemployment".
- First, a lede with the story from the deleted Q6 slide: "A new
  graduate has been applying for **six weeks**. Interviews have
  happened. One offer came in, and it was **turned down**: wrong city,
  wrong work. Is that a sign that something is wrong with the labor
  market? **No.**"
- Then the two definition paragraphs from the old reveal box, as plain
  text (not a gold `.reveal` box, and not hidden: per CLAUDE.md, gold
  means a reveal, and nothing on this slide is a reveal). Remove the
  "Reveal · Q6" cue.
- Keep the three condition cards (The test / Duration / What it tells
  you) and the refused-offer sentence.
- Must fit at 1280×720 and 1024×768; if tight, shorten the first
  definition paragraph.

### 2.8 Q5 diagnose (was Q8, "The confusion this unit is built to prevent")

- Sentence 2 becomes: "A travel agent who was laid off after online
  booking put their agency out of business is frictionally unemployed,
  because they are between jobs." It stays the flaw.
- In the reveal, replace "If that industry shrank, the travel agent is
  structurally unemployed" with "So the travel agent is structurally
  unemployed". Keep the rest.

### 2.9 Part 4 notation

On Q6 (was Q10, "A recession hits this market"), the flexible-wage
slide and the sticky-wage slide: change every "W = 24 − 2L", "W = 20 −
2L" and "W = 4 + 2L" to "W/P = …", including model cards, body text
("LS is still W/P = 4 + 2L"), readouts, `aria-label`s and `.sr-only`
text. Do not change the animation geometry.

### 2.10 Q7 diagnose (was Q11, "One of these is not wrong. It is unfinished.")

In the reveal, replace "We ran that shock with a flexible wage two
slides ago" with "We ran that shock with a flexible wage on the
flexible-wage slide".

## 3. Renumber the questions

Map old to new everywhere a number appears: eyebrows ("Question N ·
…"), the "Qn ·" cue labels, the "Reveal · Qn" labels and any in-text
reference.

| Old | New | Slide |
|---|---|---|
| Q1 | Q1 | Two people (and its reveal) |
| Q2 | Q2 | Two thousand people stop looking (and its reveal) |
| Q3 | — | deleted |
| Q4 | — | deleted |
| Q5 | Q3 | So how many people are unemployed? / Zero |
| Q6 | — | now the unnumbered frictional setup slide |
| Q7 | Q4 | A wage floor at $18 |
| Q8 | Q5 | The confusion this unit is built to prevent |
| Q9 | — | deleted |
| Q10 | Q6 | A recession hits this market (and both reveals) |
| Q11 | Q7 | One of these is not wrong. It is unfinished. |
| Q12 | — | deleted |

## 4. The final order (26 slides)

| # | Slide | data-section |
|---|---|---|
| 1 | Opening | Opening |
| 2 | Part 1 divider | Who Counts |
| 3 | The population, cut twice | Who Counts |
| 4 | Q1 | Who Counts |
| 5 | Q1 reveal | Who Counts |
| 6 | Q2 | Who Counts |
| 7 | Q2 reveal | Who Counts |
| 8 | Part 2 divider | The Puzzle |
| 9 | Curves (with crossing-point reveal) | The Puzzle |
| 10 | Q3 | The Puzzle |
| 11 | Q3 reveal | The Puzzle |
| 12 | The unemployment rate has never been zero | The Puzzle |
| 13 | Part 3 divider | Natural Rate |
| 14 | Frictional unemployment | Natural Rate |
| 15 | Structural unemployment | Natural Rate |
| 16 | Q4 wage floor | Natural Rate |
| 17 | Q5 diagnose | Natural Rate |
| 18 | The natural rate of unemployment | Natural Rate |
| 19 | Part 4 divider | Cyclical |
| 20 | Q6 | Cyclical |
| 21 | Q6 reveal · flexible wage | Cyclical |
| 22 | Q6 reveal · wage stays at $14 | Cyclical |
| 23 | The shock is not what makes unemployment | Cyclical |
| 24 | Q7 diagnose | Cyclical |
| 25 | Synthesis | Cyclical |
| 26 | Close | Close |

`data-section` values stay "Discussion 5 · …". Counts: Opening 1, Who
Counts 6, The Puzzle 5, Natural Rate 6, Cyclical 7, Close 1.

## 5. Opening, dividers and hinge

- Keep the opening, the four dividers, the "Part N of 4" eyebrows, the
  breadcrumb trail and the hinge slide ("The unemployment rate has never
  been zero") as they are.
- Grep afterwards: no slide may mention Maya, Sam, Alex or Nina, "Zero
  was never the goal", "four months" or "Three stories".

## 6. Slide counter

The counter is hard-coded to 35 (`#tot`), but the deck has 34 slides.
Compute the denominator from the number of `.slide` elements instead.
It should read 26.

## 7. TA guide

In `classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html`, the
"Who Counts as Unemployed?" entry: change "35 slides · Q1–Q12 · 3
diagnose · 1 quick check · 3 shift reveals · 3 animated figures" to "26
slides · Q1–Q7 · 2 diagnose · 2 shift reveals · 3 animated figures".
Keep the rest of that entry. Leave the deck's card in
`classes/econ002/discussion/index.html` unchanged (it states no slide
count).

## 8. Things that must not change

- The content of Q2, Q3, Q4, Q6 and Q7 apart from the edits above.
- Every remaining animation's behavior (the 2,000-people blocks, the
  flexible-wage and sticky-wage shocks, the wage-floor gap) and each
  one's `prefers-reduced-motion` branch.
- The close slide ("___ unemployment exists even in a healthy economy,
  because ___").

## Check before finishing

- Step through all 26 slides with the arrow keys. On every slide, every
  button works (play, reset, reveal, diagnose, show the gap, find the
  crossing point), no reveal is visible on load, and the console shows
  no errors.
- The question numbers on screen run Q1–Q7 in order, with no gaps.
- Grep the file for "Q8", "Q9", "Q10", "Q11", "Q12" (as question labels),
  "W = 24", "W = 20", "W = 4 +", "two slides ago", "next three slides",
  "Nina", "Maya", "Alex", "four months" and "Zero was never", and confirm
  nothing stale remains.
- Slides 6, 9 and 14 fit without clipping at 1280×720 and at 1024×768.
- On slide 9, "Find the crossing point" shows the dot, both guides, the
  $14 and L = 5 labels and the algebra, and the `aria-label` describes
  them.
- `prefers-reduced-motion` still jumps every remaining animation
  straight to its end state.
- Run the CLAUDE.md deck accessibility rules (focus visible on every
  control, live regions on readouts and the counter, no meaning by
  color alone) and report the result.
