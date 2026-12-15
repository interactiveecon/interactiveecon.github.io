# Claude Code prompt: ECON 002 Unit 5 lab — Nominal vs. Real Interest Rates (rebuild)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

Rebuild the lab in `classes/econ002/inflation/ex-ante-ex-post/` (today
"Ex Ante vs. Ex Post Real Interest Rates") as a phone-first,
tap-to-answer lab. One savings account or loan at a time, then two
questions:

1. What real interest rate did they actually get?
2. For a savings account: did the saver's purchasing power rise, fall
   or stay the same? For a loan: who came out ahead?

This is a practice lab: **no score, unlimited tries.** A wrong choice
is marked ✗ with feedback, and the student taps another. A right choice
is marked ✓, the choices lock, and a Next button appears.

The lab practices these Unit 5 goals:
- U5-G15: use r = i − π
- U5-G16: the nominal rate is what the bank pays; the real rate is the
  increase in purchasing power
- U5-G18: unexpectedly high inflation helps borrowers and hurts
  lenders; unexpectedly low inflation does the reverse

**Vocabulary rule:** use the notes' words. Never write "ex ante", "ex
post", "Fisher", "priced in" or "priced into i". The loan stories may
say what both sides **expected** inflation to be when they signed,
because "unexpected" inflation needs it. Use `r = i − π` exactly as the
notes do (never the exact formula).

The folder name stays `ex-ante-ex-post` so old links keep working; it
is not shown to students.

Do not create, edit or delete any other lab in this task. Never use
`rm`.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/ex-ante-ex-post/`.
2. `git mv classes/econ002/inflation/ex-ante-ex-post/index.html` into
   it. Do not edit the archived file or link to it.

## Build

Build the new lab in `classes/econ002/inflation/ex-ante-ex-post/` on
`classes/econ002/unemployment/rates-change/` (the newest tap-to-answer
lab): copy its file layout (`index.html`, `app.js`, `data.js`, shared
`/assets/style.css`), header, `.choice` buttons (with the ✓/✗ indicator
and `.sr-only` result text), feedback area, Next button, Why? box, focus
handling, status line and `?item=<id>` deep link. The old page did not
load `/assets/session.js`, `/assets/discussion-modal.js` and
`/assets/discussion-pdf.js`; the new one must, like every lab. No
canvas, no MathJax, no script from the web apart from Google Fonts and
the three `/assets/` scripts.

### Layout (phone first)

One column, in this order:
1. **New story** and **Why?** buttons.
2. Story card ("The story"), with a small fact list under the text:
   nominal rate i, (for loans) inflation they expected, and inflation
   that actually happened π.
3. Question ("Question N of 2"), choices, feedback.
4. After Q2 is answered correctly: the story's `takeaway`.
5. Next.

- Choices are full-width `.choice` buttons, at least 44px tall. Do not
  shuffle.
- After a correct answer, move focus to Next. After Next, move focus to
  the new question's heading. Feedback lives in an
  `aria-live="polite" aria-atomic="true"` region.
- Lead every feedback message with "Correct ✓" or "Not quite ✗" in text.
- Next reads "Next question" after Q1 and "New story" after Q2.
- Draw stories at random; never repeat the story just shown.
- Write negative rates with a true minus sign (−2%).

### Q1. "What real interest rate did they actually get?"

Four number choices, built in `app.js` from the story's numbers and
**shown in ascending numeric order**:
- the right answer, `i − π` (using the inflation that actually
  happened)
- the trap values listed for that story (below)

Correct: "Correct ✓ r = i − π = [i]% − [π]% = [r]%."

Wrong, by which trap was tapped:
- `i + π`: "Not quite ✗ The real rate subtracts inflation: r = i − π."
- `i`: "Not quite ✗ That is the nominal rate, the rate the bank pays.
  The real rate is the increase in purchasing power: subtract
  inflation."
- `π − i`: "Not quite ✗ Order matters: r = i − π, the nominal rate minus
  inflation."
- `expected` (loans only): "Not quite ✗ That is the real rate they
  expected when they signed. Use the inflation that actually happened."

### Q2

**Savings stories:** "What happened to the saver's purchasing power?"
Choices, in this order: "It rose" [`up`] / "It fell" [`down`] / "It
stayed the same" [`same`]. The answer comes from the sign of r.
- Correct: "Correct ✓ " + the story's `why2`.
- Wrong: "Not quite ✗ The real rate is [r]%. A positive real rate means
  the saver can buy more than before; a negative one means less."

**Loan stories:** "Compared with what both sides expected, who came out
ahead?" Choices, in this order: "The borrower" [`borrower`] / "The
lender" [`lender`] / "Neither: it turned out as expected" [`neither`].
The answer comes from comparing actual and expected inflation (higher →
`borrower`, lower → `lender`, equal → `neither`).
- Correct: "Correct ✓ " + the story's `why2`.
- Wrong: "Not quite ✗ " + the story's `hint2`.

## Stories (`data.js`)

Each story has `id`, `kind` (`save` or `loan`), `desc`, `i`, `pi`
(actual inflation), `expected` (loans only), `traps` (the three wrong
values for Q1, each tagged with its trap type), `why2`, `hint2` (loans
only) and `takeaway`. Use this text exactly. Compute r and the Q2
answers in `app.js`; do not hard-code them.

**save-notes** (`save`): i = 8, π = 5. Traps: `i + π` 13, `i` 8,
`π − i` −3.
- desc: "You deposit $100 in a savings account that pays 8% a year.
  Over the year, inflation is 5%."
- why2: "A year from now you have $108, but goods that cost $100 now
  cost $105. You are only $3 richer in purchasing power: a 3% real
  rate."
- takeaway: "This is the notes' example. The **nominal** rate (8%) counts
  dollars; the **real** rate (3%) counts what those dollars buy."

**save-negative** (`save`): i = 1, π = 4. Traps: `i + π` 5, `i` 1,
`π − i` 3.
- desc: "A savings account pays 1% a year. Over the year, inflation is
  4%."
- why2: "The account adds 1% to your balance, but prices rise 4%. You
  end the year able to buy less than when you started."
- takeaway: "A **negative real rate**: your dollars grow, but prices grow
  faster."

**save-cd** (`save`): i = 6, π = 1. Traps: `i + π` 7, `i` 6, `π − i` −5.
- desc: "A certificate of deposit pays 6% a year. Over the year,
  inflation is 1%."
- why2: "Your balance grows 6% while prices rise only 1%, so you can buy
  5% more than before."
- takeaway: "With low inflation, most of the nominal rate is real gain
  in purchasing power."

**save-gap** (`save`): i = 5, π = 7. Traps: `i + π` 12, `i` 5, `π − i` 2.
- desc: "Your bank pays 5% on savings. Over the year, inflation is 7%."
- why2: "Prices rise faster than your balance, so your savings buy 2%
  less than a year ago."
- takeaway: "Earning interest is not the same as getting richer: compare
  the nominal rate with inflation."

**loan-high** (`loan`): i = 6, expected = 2, π = 5. Traps: `expected` 4,
`i + π` 11, `i` 6.
- desc: "A bank lends a business money at 6% for one year. When they
  sign, both sides expect 2% inflation, so they expect a real rate of
  4%. Inflation turns out to be 5%."
- why2: "Inflation was higher than expected, so the borrower pays back
  in dollars worth less than both sides expected. The real rate was
  only 1%, not 4%."
- hint2: "Inflation turned out **higher** than expected. Are the dollars
  the borrower repays worth more or less than both sides planned on?"
- takeaway: "**Unexpectedly high inflation helps borrowers and hurts
  lenders**, because the borrower pays back in less valuable dollars."

**loan-student** (`loan`): i = 4, expected = 2, π = 6. Traps:
`expected` 2, `i + π` 10, `i` 4.
- desc: "A student takes out a loan at 4%. Both sides expect 2%
  inflation, so they expect a real rate of 2%. Inflation turns out to
  be 6%."
- why2: "Inflation was much higher than expected. The real rate turned
  out negative: in purchasing power, the student repays less than she
  borrowed."
- hint2: "Inflation turned out **higher** than expected. Are the dollars
  the student repays worth more or less than both sides planned on?"
- takeaway: "**Unexpectedly high inflation helps borrowers and hurts
  lenders**, because the borrower pays back in less valuable dollars."

**loan-low** (`loan`): i = 7, expected = 3, π = 1. Traps: `expected` 4,
`i + π` 8, `i` 7.
- desc: "A family takes out a car loan at 7%. Both sides expect 3%
  inflation, so they expect a real rate of 4%. Inflation turns out to
  be only 1%."
- why2: "Inflation was lower than expected, so each dollar the family
  repays buys more than both sides expected. The lender earns a 6% real
  rate instead of 4%."
- hint2: "Inflation turned out **lower** than expected. Are the dollars
  the family repays worth more or less than both sides planned on?"
- takeaway: "**Unexpectedly low inflation** does the reverse: it helps
  lenders and hurts borrowers."

**loan-expected** (`loan`): i = 5, expected = 2, π = 2. Traps: `i + π`
7, `i` 5, `π − i` −3.
- desc: "A bank lends money at 5%. Both sides expect 2% inflation, so
  they expect a real rate of 3%. Inflation turns out to be exactly 2%."
- why2: "Inflation was what both sides expected, so the real rate was
  the 3% they planned on. Nobody gains at the other's expense."
- hint2: "Compare the inflation that happened with the inflation they
  expected. Was there a surprise?"
- takeaway: "The borrower–lender transfer comes from **unexpected**
  inflation. When inflation is what both sides expected, neither side
  gains."

## Why? box

- "The **nominal interest rate (i)** is the rate the bank pays."
- "The **real interest rate (r)** is the increase in your purchasing
  power: **r = i − π**."
- "Example from the notes: $100 at 8% becomes $108. With 5% inflation,
  goods that cost $100 now cost $105, so you are only $3 richer: r = 8%
  − 5% = 3%."
- "**Unexpectedly high inflation** helps borrowers and hurts lenders,
  because the borrower pays back in less valuable dollars.
  **Unexpectedly low inflation** does the reverse."
- One line at the end: "Notes: Unit 5, Section 3 (Inflation and Interest
  Rates) and Section 4.2 (The Costs of Unexpected Inflation)."

## Text

- `<title>`: "Nominal vs. Real Interest Rates — ECON 002".
- `LAB_LABEL`: "Nominal vs. Real Interest Rates"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "Nominal vs. Real
  Interest Rates"
- Subtitle: "One account or loan at a time: find the real interest
  rate, then see who comes out ahead when inflation surprises."
- Instructions (`<details>`):
  1. Tap **New story**.
  2. Answer the two questions. Tap an answer to check it. If it is
     marked ✗, read the hint and try again.
  3. Read the takeaway.

  Tip: "**r = i − π.** Then compare the inflation that happened with the
  inflation people expected."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, change this lab's
tile title from "Ex Ante vs. Ex Post Real Interest Rates" to "Nominal
vs. Real Interest Rates" and its description to "One account or loan at
a time: find the real interest rate, then see who comes out ahead when
inflation surprises." Keep its link.

Grep the whole repo (outside `archive/`) for "Ex Ante". If a discussion
week page (its `LABS` array) or any other page names it, list the file
and tell me rather than changing it.

## Check before finishing

- In a quick Node script, load `data.js` and the functions from
  `app.js` (or copies): for every story, r = i − π; the four Q1 values
  are distinct; the Q2 answers are save-notes `up`, save-negative
  `down`, save-cd `up`, save-gap `down`, loan-high `borrower`,
  loan-student `borrower`, loan-low `lender`, loan-expected `neither`.
  Expected r values: 3, −3, 5, −2, 1, −2, 6, 3.
- For `save-notes`, `loan-high` and `loan-expected`: tap every choice of
  both questions and confirm the right feedback shows.
- Grep the new files for "ex ante", "ex post", "Fisher" and "priced"
  (case-insensitive) and confirm none appear.
- `?item=loan-low` opens that story.
- At a 360px-wide viewport: no horizontal scroll; all tap targets at
  least 44px tall.
- Keyboard only: New story, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- No console errors.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
