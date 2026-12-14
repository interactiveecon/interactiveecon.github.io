# Claude Code prompt: ECON 002 Unit 4 lab — Employed, Unemployed or Out of the Labor Force? (rebuild)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002".

## Goal

Replace the drag-and-drop lab in `classes/econ002/unemployment/unemploymentrate/`
("Unemployment Flows": 12–16 cards with random head counts, three bins,
Check, "Use these counts", a 9-option prediction dropdown and move cards)
with a simple, phone-first lab: **one person at a time, then up to two
tap-to-answer questions:**

1. Is this person in the working-age population?
2. If yes: employed, unemployed, or out of the labor force?

This is a practice lab: **no score, unlimited tries.** A wrong choice is
marked ✗ with feedback, and the student taps another. A right choice is
marked ✓, the choices lock, and a Next button appears.

The lab practices these Unit 4 goals:
- U4-G1: who is in the working-age population and the labor force, and
  who is out of the labor force
- U4-G2: the three conditions for being unemployed
- U4-G4: discouraged workers are not counted as unemployed

The rates (unemployment rate, participation rate) are **not** in this
lab; a separate lab, "Why Did the Unemployment Rate Change?", covers
them.

Every rule in this lab comes from the Unit 4 notes, Section 1.1 and 1.3.
Do not add any other rule: no temporary layoffs or recall, no "waiting
to start a new job", no unpaid family work, no "temporarily absent from
a job", no unemployment benefits, no U1 or U2.

## Step 1: Archive the old lab (do not delete anything)

1. Create `classes/econ002/unemployment/archive/unemploymentrate/`.
2. `git mv` every file now in `classes/econ002/unemployment/unemploymentrate/`
   (`index.html`, `app.js`) into it. Do not edit the archived files, and
   do not link to the archive from anywhere.
3. Never use `rm` on any file in this task.

## Step 2: Build the new lab in the same folder

Build it on `classes/econ002/measuringgdp/which-component/` (the newest
tap-to-answer lab): copy its file layout (`index.html`, `app.js`,
`data.js`, shared `/assets/style.css`), header, `.choice` buttons (with
the ✓/✗ indicator and `.sr-only` result text), feedback area, Next
button, Why? box, focus handling, status line and `?item=<id>` deep link.
Leave out the chain card. Keep the folder name, so the URL
`/classes/econ002/unemployment/unemploymentrate/` still works. No
MathJax and no other script from the web (Google Fonts and the three
`/assets/` scripts are fine).

### Layout (phone first)

One column, in this order: person card → question ("Question N of 2")
→ choices → feedback → Next. Only the current question is on screen.
Above the person card: **New person** and **Why?**.

- Choices are full-width `.choice` buttons, at least 44px tall, in the
  fixed order given below (do not shuffle).
- No dropdowns, no dragging.
- After a correct answer, move focus to Next. After Next, move focus to
  the new question's heading. Feedback lives in an
  `aria-live="polite" aria-atomic="true"` region.
- Lead every feedback message with "Correct ✓" or "Not quite ✗" in text.
- Never repeat the person just shown. Draw people at random from the
  bank.

### Q1. "Is this person in the working-age population?"

Choices, in order: "Yes" / "No".
- Correct: "Right." If the answer is No, add the person's `takeaway`;
  the person is finished and Next reads "New person".
- Wrong: the person's `hint1`.

If the answer is Yes, Next reads "Next question" and leads to Q2.

### Q2. "Which group is this person in?"

Choices, in order: `E` "Employed" / `U` "Unemployed" / `N` "Out of the
labor force".

Feedback for a wrong choice is fixed by the choice tapped:
- `E`: "To be employed, a person must have a full-time job, or do
  part-time or temporary work, during the survey week. Did this person
  work?"
- `U`: "To be unemployed, all three must be true: no job, available to
  work, and actively looked for a job in the last four weeks. Which one
  is not true here?"
- `N`: "Out of the labor force means of working age, without a job and
  not looking for one. Is this person working, or actively looking?"

Correct Q2 feedback: "Right." plus the person's `takeaway`. Next reads
"New person".

## People (`data.js`)

Each person has `id`, `title`, `desc`, `wap` (true/false: in the
working-age population), `group` ("E", "U", "N", or null when `wap` is
false), `hint1` (Q1 wrong-answer feedback) and `takeaway`. Use this text
exactly.

| id | title | desc | wap | group | hint1 | takeaway |
|---|---|---|---|---|---|---|
| w1 | Sam, age 15 | Sam is 15 and delivers newspapers for pay every weekend. | no | — | How old do you have to be to be in the working-age population? | The working-age population starts at 16. Sam's paid work is real, but he is outside the count: not employed, not unemployed and not out of the labor force. |
| w2 | Alex, a soldier | Alex is on active duty in the Army. | no | — | Are people on active duty in the Armed Forces counted? | People on active duty in the Armed Forces are left out of the working-age population, so Alex is not in any of the three groups. |
| w3 | An inmate | Marcus is serving a two-year sentence in a state prison. | no | — | Are inmates of institutions, such as prisons, counted? | Inmates of institutions (prisons, mental health facilities, homes for the aged) are left out of the working-age population. |
| w4 | Lena in Paris | Lena is a U.S. citizen who lives and works in Paris. | no | — | Where must a person live to be counted? | The working-age population counts only people who live in the 50 states and the District of Columbia. |
| e1 | Dev, part time | Dev works 10 hours a week at a coffee shop. He wants full-time work and is applying for it. | yes | E | Dev is 16 or older and lives here. Is anything keeping him out of the count? | Dev has a job, so he is employed, even though he wants more hours. He is counted in U6, not in the official rate. |
| e2 | Maria, a nurse | Maria works full time as a nurse. | yes | E | Maria is 16 or older and lives here. Is anything keeping her out of the count? | A full-time job means employed. |
| e3 | Jordan, temp work | Jordan did two days of temporary work at a warehouse during the survey week. | yes | E | Jordan is 16 or older and lives here. Is anything keeping him out of the count? | Temporary work during the survey week counts as employed, even if it is only a few days. |
| e4 | A working retiree | Gloria, 70, retired from teaching but now works 15 hours a week at the public library. | yes | E | Is there an upper age limit on the working-age population? | There is no upper age limit. Gloria works part time, so she is employed. |
| e5 | A working student | A full-time college student works 12 hours a week at the campus bookstore. | yes | E | The student is 16 or older and lives here. Is anything keeping them out of the count? | Being a student does not matter. The student has a part-time job, so they are employed. |
| u1 | Maya, new graduate | Maya graduated in May. She has no job, applied to twelve jobs last week, and could start right away. | yes | U | Maya is 16 or older and lives here. Is anything keeping her out of the count? | No job, available, and actively looking: all three conditions hold, so Maya is unemployed. You do not need to have had a job before. |
| u2 | Carlos, laid off | Carlos was laid off last month. He has sent out resumes every week since then and can start any time. | yes | U | Carlos is 16 or older and lives here. Is anything keeping him out of the count? | No job, available, and actively looking: Carlos is unemployed. |
| u3 | A retiree looking for work | Helen retired last year, but she is bored. She has applied for three part-time jobs this month and could start next week. | yes | U | Is there an upper age limit on the working-age population? | Once a retiree starts actively looking for work, she is unemployed, not out of the labor force. |
| u4 | Priya, between jobs | Priya quit her job to find a better one. She has no job now, is interviewing at three firms, and could start any time. | yes | U | Priya is 16 or older and lives here. Is anything keeping her out of the count? | It does not matter that Priya quit. She has no job, is available and is actively looking, so she is unemployed. |
| n1 | Ruth, discouraged | Ruth was laid off eight months ago. She would take a job if one were offered, but she stopped applying in March because she believes no jobs are available. | yes | N | Ruth is 16 or older and lives here. Is anything keeping her out of the count? | Ruth is a **discouraged worker**: she wants a job but has stopped looking. Because she is not actively looking, she is out of the labor force, not unemployed. |
| n2 | A full-time student | A full-time college student is not working and is not looking for a job. | yes | N | The student is 16 or older and lives here. Is anything keeping them out of the count? | Not working and not looking: out of the labor force. |
| n3 | A retiree | Frank, 72, is retired and is not looking for work. | yes | N | Is there an upper age limit on the working-age population? | Frank is in the working-age population (there is no upper age limit), but he is not working or looking, so he is out of the labor force. |
| n4 | Nina, caregiver | Nina left her job to care for an aging parent and is not looking for work. | yes | N | Nina is 16 or older and lives here. Is anything keeping her out of the count? | Nina is not working and not looking, so she is out of the labor force, the same group as a stay-at-home parent. |
| n5 | Looked two months ago | Omar has no job. He would take one if offered, but the last time he applied for a job was two months ago. | yes | N | Omar is 16 or older and lives here. Is anything keeping him out of the count? | To be unemployed, you must have actively looked in the **last four weeks**. Omar last looked two months ago, so he is out of the labor force. |

In `takeaway` text, render `**…**` as `<strong>`.

## Why? box

- "Working-age population: people **16 and older** (no upper age limit)
  who live in the 50 states and D.C., are not inmates of institutions,
  and are not on active duty in the Armed Forces."
- "**Employed:** has a full-time job, or does part-time or temporary
  work, during the survey week."
- "**Unemployed:** all three must be true: (1) no job, (2) available to
  work, (3) actively looked for a job in the last four weeks
  (contacting firms, sending resumes, applying to vacancies)."
- "**Out of the labor force:** of working age, but without a job and
  not looking for one (retirees, students, stay-at-home parents,
  discouraged workers)."
- "Labor force = employed + unemployed."
- One line at the end: "Notes: Unit 4, Section 1.1 (Definitions) and
  Section 1.3 (Labor Force Participation Rate)."

## Text

- `<title>`: "Employed, Unemployed or Out of the Labor Force? — ECON 002".
- `LAB_LABEL`: "Employed, Unemployed or Out of the Labor Force?"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "Employed, Unemployed
  or Out of the Labor Force?"
- Subtitle: "Read about one person, then answer two short questions: are
  they in the working-age population, and which group are they in?"
- Instructions (`<details>`):
  1. Tap **New person**.
  2. Answer the questions. Tap an answer to check it. If it is marked ✗,
     read the hint and try again.
  3. Read the takeaway before moving on.

  Tip: "For anyone without a job, check all three conditions: **no
  job, available, and looked in the last four weeks.** Wanting a job is
  not enough."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 4 section, update this lab's
tile, keeping the markup the page already uses: title "Employed,
Unemployed or Out of the Labor Force?", description "One person at a
time: are they in the working-age population, and are they employed,
unemployed or out of the labor force?" Keep the link to
`/classes/econ002/unemployment/unemploymentrate/index.html`. Keep it as
the first tile in the Unit 4 section.

## Check before finishing

- In a quick Node script, load `data.js` and confirm: 18 people, unique
  `id`s, every person has every field, `group` is null exactly when
  `wap` is false, and the counts are 4 not in the working-age
  population, 5 E, 4 U, 5 N. Report the result.
- For one person with `wap` false and one with `group` "N", tap every
  choice of each question and confirm the right feedback shows.
- Grep the new files for "layoff", "recall", "family business",
  "temporarily absent", "MathJax", "U1" and "U2" and confirm none
  appear.
- At a 360px-wide viewport: no horizontal scroll, and all tap targets
  are at least 44px tall.
- Keyboard only: New person, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- Confirm the archived lab still opens at
  `/classes/econ002/unemployment/archive/unemploymentrate/`.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
