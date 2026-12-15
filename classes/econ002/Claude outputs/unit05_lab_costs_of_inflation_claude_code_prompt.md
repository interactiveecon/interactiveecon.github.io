# Claude Code prompt: ECON 002 Unit 5 lab — What Does Inflation Cost? (new)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

Build a new, phone-first lab in
`classes/econ002/inflation/costs-of-inflation/`. One story at a time,
then two tap-to-answer questions:

1. When does this cost arise: expected inflation, unexpected inflation
   or deflation?
2. Which cost is it? (The choices are the costs the notes list under
   the answer to Q1.)

This is a practice lab: **no score, unlimited tries.** A wrong choice is
marked ✗ with feedback, and the student taps another. A right choice is
marked ✓, the choices lock, and a Next button appears.

The lab practices these Unit 5 goals:
- U5-G17: the costs of expected inflation (shoe-leather, menu and tax
  costs) and of unexpected inflation (redistribution)
- U5-G18: who wins and who loses when inflation is unexpectedly high or
  unexpectedly low
- U5-G19: the costs of deflation

Do not create, edit or delete any other lab in this task, apart from
adding this lab's tile (below). Never use `rm`.

## Build

Build it on `classes/econ002/unemployment/rates-change/` (the newest
tap-to-answer lab): copy its file layout (`index.html`, `app.js`,
`data.js`, shared `/assets/style.css`), header, `.choice` buttons (with
the ✓/✗ indicator and `.sr-only` result text), feedback area, Next
button, Why? box, focus handling, status line and `?item=<id>` deep
link. No canvas, no MathJax, no script from the web apart from Google
Fonts and the three `/assets/` scripts.

### Layout (phone first)

One column, in this order:
1. **New story** and **Why?** buttons.
2. Story card ("The story").
3. Question ("Question N of 2"), choices, feedback.
4. After Q2 is answered correctly: the story's `takeaway`.
5. Next.

- Choices are full-width `.choice` buttons, at least 44px tall, in the
  fixed orders below. Do not shuffle.
- After a correct answer, move focus to Next. After Next, move focus to
  the new question's heading. Feedback lives in an
  `aria-live="polite" aria-atomic="true"` region.
- Lead every feedback message with "Correct ✓" or "Not quite ✗" in text.
- Next reads "Next question" after Q1 and "New story" after Q2.
- Draw stories at random; never repeat the story just shown.

### Q1. "When does this cost arise?"

Choices, in this order (keys in brackets):
- "Expected inflation: everyone sees it coming" [`exp`]
- "Unexpected inflation: higher or lower than people expected" [`unexp`]
- "Deflation: prices are falling" [`defl`]

Correct: "Correct ✓ " + the story's `why1`.

Wrong, by what the student tapped and the right answer:
- tapped `exp`, answer `unexp`: "Not quite ✗ Did inflation turn out
  different from what people expected? The surprise is what matters
  here."
- tapped `unexp`, answer `exp`: "Not quite ✗ Everyone in this story
  sees the inflation coming. Would this cost happen anyway?"
- tapped `exp` or `unexp`, answer `defl`: "Not quite ✗ Are prices rising
  in this story, or falling?"
- tapped `defl`, answer `exp` or `unexp`: "Not quite ✗ Are prices
  falling in this story, or rising?"

### Q2. "Which cost is it?"

The choices are the group that matches the story's Q1 answer, in this
order (keys in brackets). Show this question only after Q1 is right.

Expected inflation (`exp`):
- "Shoe-leather cost" [`shoe`]
- "Menu cost" [`menu`]
- "Tax cost: taxes on gains that only reflect rising prices" [`tax`]

Unexpected inflation (`unexp`):
- "Borrowers gain and lenders lose" [`borrow`]
- "Lenders gain and borrowers lose" [`lend`]
- "People on fixed pensions lose" [`pens-lose`]
- "People on fixed pensions gain" [`pens-gain`]

Deflation (`defl`):
- "Spending gets postponed" [`postpone`]
- "The debt burden grows in real terms" [`debt`]
- "Wages are hard to cut" [`wages`]
- "Profits shrink" [`profits`]

Correct: "Correct ✓ " + the story's `why2`.

Wrong: "Not quite ✗ " + the definition of the cost the student tapped,
then "Is that what happens in this story?":
- `shoe`: "The shoe-leather cost is the inconvenience of holding less
  money because inflation erodes its value."
- `menu`: "Menu costs are the costs of changing prices."
- `tax`: "Tax laws that don't account for inflation can tax gains that
  only reflect rising prices."
- `borrow`: "When inflation is unexpectedly high, borrowers repay in
  less valuable dollars, so borrowers gain and lenders lose."
- `lend`: "When inflation is unexpectedly low, borrowers repay in more
  valuable dollars, so lenders gain and borrowers lose."
- `pens-lose`: "People on a fixed pension lose when inflation is
  unexpectedly high: the payment is fixed, but the cost of living
  rises."
- `pens-gain`: "People on a fixed pension gain when inflation is
  unexpectedly low: the payment is fixed, and the cost of living rises
  less than expected."
- `postpone`: "When prices are falling, buyers have a reason to wait,
  so spending gets postponed."
- `debt`: "When prices fall, each dollar of debt is worth more, so the
  burden of a fixed debt grows in real terms."
- `wages`: "Wages are hard to cut, even when prices and revenue fall."
- `profits`: "Falling prices lower revenue, but costs were incurred
  ahead of time, so profits shrink."

## Stories (`data.js`)

Each story has `id`, `desc`, `when` (`exp`, `unexp` or `defl`), `cost`
(a Q2 key), `why1`, `why2` and `takeaway`. Use this text exactly. Render
`**…**` as `<strong>`.

**atm** (`exp`, `shoe`)
- desc: "Prices rise about 10% a year, and everyone knows it. Maria
  keeps less cash in her wallet and makes extra trips to the ATM every
  week."
- why1: "Everyone expects this inflation, and Maria still pays a cost."
- why2: "Holding money is costly when it loses value, so Maria holds
  less and makes extra trips: the inconvenience is the shoe-leather
  cost."
- takeaway: "**Shoe-leather cost:** inflation makes it costly to hold
  money, and holding less of it is inconvenient."

**menu-board** (`exp`, `menu`)
- desc: "Its costs keep rising with steady, expected inflation, so a
  coffee shop reprints its menu board every few months."
- why1: "The inflation is steady and expected, and the shop still pays
  a cost."
- why2: "Reprinting the menu is a cost of changing prices: a menu
  cost."
- takeaway: "**Menu costs** are the costs of changing prices. Firms pay
  them even when everyone expects the inflation."

**price-tags** (`exp`, `menu`)
- desc: "Prices rise every month, as everyone expects. A grocery store
  pays workers to change the price tags on its shelves each time."
- why1: "The inflation is expected, and the store still pays a cost."
- why2: "Paying workers to change price tags is a cost of changing
  prices: a menu cost."
- takeaway: "**Menu costs** are the costs of changing prices. Firms pay
  them even when everyone expects the inflation."

**stock-tax** (`exp`, `tax`)
- desc: "Jordan buys a share of stock for $1,000 and sells it a year
  later for $1,100. All prices rose 10% over the year, as expected, but
  Jordan owes tax on a $100 gain."
- why1: "The inflation was expected, and Jordan still pays a cost."
- why2: "The $1,100 buys only what $1,000 bought a year ago, so the real
  gain is zero. The tax law ignores inflation and taxes the $100
  anyway."
- takeaway: "**Tax cost:** tax laws may tax inflation because they don't
  account for changes in prices, as with capital gains on stocks."

**bank-loan** (`unexp`, `borrow`)
- desc: "A bank lent a business money at 6%, expecting 2% inflation.
  Inflation turns out to be 7%."
- why1: "Inflation turned out much higher than the bank expected."
- why2: "The business repays in dollars worth less than the bank
  expected. The borrower gains and the lender loses."
- takeaway: "Unexpectedly **high** inflation helps borrowers and hurts
  lenders, because the borrower pays back in less valuable dollars."

**car-loan** (`unexp`, `lend`)
- desc: "Sam took out a car loan at 5%, expecting 3% inflation.
  Inflation turns out to be 0%."
- why1: "Inflation turned out lower than Sam and the lender expected."
- why2: "Sam repays in dollars worth more than expected, so the lender
  gains and Sam loses."
- takeaway: "Unexpectedly **low** inflation does the reverse: it helps
  lenders and hurts borrowers."

**pension-high** (`unexp`, `pens-lose`)
- desc: "Rosa retired with a pension that pays a fixed $2,000 a month.
  Inflation turns out much higher than anyone expected."
- why1: "Inflation turned out much higher than expected."
- why2: "Rosa's payment is fixed, but her cost of living is rising, so
  her $2,000 buys less and less."
- takeaway: "People on **fixed pensions** are harmed by unexpectedly
  high inflation."

**pension-low** (`unexp`, `pens-gain`)
- desc: "Ken retired with a pension that pays a fixed $2,500 a month.
  Inflation turns out lower than everyone expected."
- why1: "Inflation turned out lower than expected."
- why2: "Ken's payment is fixed, and prices rise less than expected, so
  his $2,500 buys more than he planned on."
- takeaway: "The reverse also holds: people on fixed pensions gain when
  inflation is unexpectedly low."

**tv-wait** (`defl`, `postpone`)
- desc: "Prices have fallen for two years in a row. Many families put
  off buying a new TV, expecting it to be cheaper next year."
- why1: "Prices are falling: this is deflation."
- why2: "If prices will be lower later, buyers wait, so spending gets
  postponed."
- takeaway: "**Deflation:** spending gets postponed when people expect
  lower prices later."

**farm-loan** (`defl`, `debt`)
- desc: "Prices are falling, but a farmer still owes the same $50,000 on
  a loan. Each dollar she repays buys more than when she borrowed it."
- why1: "Prices are falling: this is deflation."
- why2: "She owes the same number of dollars, but each one is worth
  more, so the debt is a heavier burden in real terms."
- takeaway: "**Deflation:** the debt burden grows in real terms."

**pay-cut** (`defl`, `wages`)
- desc: "Prices fall 3%, so a firm's revenue falls. The firm would like
  to cut pay, but its workers refuse any pay cut."
- why1: "Prices are falling: this is deflation."
- why2: "Revenue fell with prices, but pay can't easily follow it down:
  wages are hard to cut."
- takeaway: "**Deflation:** wages are hard to cut, even when prices
  fall."

**furniture** (`defl`, `profits`)
- desc: "A furniture maker bought its wood a year ago. Furniture prices
  have since fallen, so it sells each table for less, but the wood
  already cost what it cost."
- why1: "Prices are falling: this is deflation."
- why2: "Falling prices cut the firm's revenue, while its costs were
  incurred ahead of time and stay the same, so profits shrink."
- takeaway: "**Deflation:** profits shrink when revenue falls but costs
  were paid ahead of time."

## Why? box

- "**Costs of expected inflation** (they happen even when everyone sees
  the inflation coming):"
  - "**Shoe-leather cost:** the inconvenience of holding less money,
    since inflation erodes its value."
  - "**Menu costs:** the costs of changing prices."
  - "**Tax costs:** tax laws that don't account for inflation, as with
    capital gains on stocks."
- "**Costs of unexpected inflation** (they come from the surprise):"
  - "Unexpectedly high inflation **helps borrowers and hurts lenders**,
    because the borrower pays back in less valuable dollars.
    Unexpectedly low inflation does the reverse."
  - "People on **fixed pensions** are harmed by unexpectedly high
    inflation: the payment is fixed, but the cost of living rises."
- "**Costs of deflation:** spending gets postponed; the debt burden
  grows in real terms; monetary policy becomes less effective (we will
  see this later in the course); wages are hard to cut; profits shrink."
- One line at the end: "Notes: Unit 5, Section 4 (The Social Costs of
  Inflation), Sections 4.1–4.3."

## Text

- `<title>`: "What Does Inflation Cost? — ECON 002".
- `LAB_LABEL`: "What Does Inflation Cost?"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "What Does Inflation
  Cost?"
- Subtitle: "One story at a time: is it a cost of expected inflation,
  unexpected inflation or deflation, and which cost is it?"
- Instructions (`<details>`):
  1. Tap **New story**.
  2. Answer the two questions. Tap an answer to check it. If it is
     marked ✗, read the hint and try again.
  3. Read the takeaway.

  Tip: "First ask **are prices rising or falling?** If rising, ask **did
  people see it coming?**"

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, add a tile using
the markup the page already uses for its tiles: title "What Does
Inflation Cost?", description "One story at a time: is it a cost of
expected inflation, unexpected inflation or deflation, and which cost is
it?" Link: `/classes/econ002/inflation/costs-of-inflation/index.html`.
Put it at the end of the Unit 5 section (the cleanup prompt fixes the
final order).

## Check before finishing

- In a quick Node script, load `data.js` and confirm: 12 stories, unique
  ids, every `when` is `exp`, `unexp` or `defl`, and every `cost` is in
  that group's Q2 list. Every Q2 choice is the right answer for at least
  one story.
- For `stock-tax`, `car-loan` and `furniture`: tap every choice of both
  questions and confirm the right feedback shows.
- `?item=pension-low` opens that story.
- At a 360px-wide viewport: no horizontal scroll; all tap targets at
  least 44px tall.
- Keyboard only: New story, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- No console errors.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
