# Claude Code prompt: ECON 002 Unit 5 lab — CPI, GDP Deflator or PCE? (rebuild)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

Rebuild the lab in `classes/econ002/inflation/cpi-deflator/` (today
"Measures of Inflation", an older drag-and-drop lab) as a phone-first,
tap-to-answer lab. One price at a time, then two questions:

1. Who buys it, and where is it made?
2. Which measures of the price level include it?

After the item rounds, a short fixed card asks three questions about
the basket (fixed or changing) and why the Fed prefers the PCE.

This is a practice lab: **no score, unlimited tries.** A wrong choice is
marked ✗ with feedback, and the student taps another. A right choice is
marked ✓, the choices lock, and a Next button appears.

The lab practices these Unit 5 goals:
- U5-G7: how the CPI and GDP deflator differ: capital goods, imported
  consumer goods, and a fixed vs. changing basket
- U5-G8: advantages and disadvantages of the CPI and the GDP deflator
- U5-G9: the PCE deflator is the ratio of nominal to real consumer
  spending
- U5-G11: why the Fed prefers the PCE deflator

The old lab's "PCE & GDP deflator: flexible/chain-weighted" bucket, its
government-purchase, export and asset-price cards, and its shock
simulation are not in the notes. Do not carry any of them over.

Do not create, edit or delete any other lab in this task. Never use
`rm`.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/cpi-deflator/`.
2. `git mv` all three files (`index.html`, `app.js`, `data.js`) from
   `classes/econ002/inflation/cpi-deflator/` into it. Do not edit the
   archived files or link to them.

## Build

Build the new lab in `classes/econ002/inflation/cpi-deflator/` on
`classes/econ002/unemployment/rates-change/` (the newest tap-to-answer
lab): copy its file layout (`index.html`, `app.js`, `data.js`, shared
`/assets/style.css`), header, `.choice` buttons (with the ✓/✗ indicator
and `.sr-only` result text), feedback area, Next button, Why? box, focus
handling, status line and `?item=<id>` deep link. No canvas, no
MathJax, no drag-and-drop, no script from the web apart from Google
Fonts and the three `/assets/` scripts.

### Layout (phone first)

One column, in this order:
1. **New price** and **Why?** buttons.
2. Item card ("The price").
3. Question ("Question N of 2"), choices, feedback.
4. After Q2 is answered correctly: the item's `takeaway`.
5. Next.
6. Below the item area, always visible: the **Basket and the PCE** card
   (see below).

- Choices are full-width `.choice` buttons, at least 44px tall, in the
  fixed orders below. Do not shuffle.
- After a correct answer, move focus to Next. After Next, move focus to
  the new question's heading. Feedback lives in an
  `aria-live="polite" aria-atomic="true"` region.
- Lead every feedback message with "Correct ✓" or "Not quite ✗" in text.
- Next reads "Next question" after Q1 and "New price" after Q2.
- Draw items at random; never repeat the item just shown.

### Q1. "Who buys it, and where is it made?"

Choices, in this order (keys in brackets):
- "Bought by households, made here" [`hh-dom`]
- "Bought by households, made abroad" [`hh-imp`]
- "Bought by a business as capital, made here" [`k-dom`]
- "Bought by a business as capital, made abroad" [`k-imp`]

Correct: "Correct ✓ " + the item's `why1`.

Wrong: "Not quite ✗ " + one sentence, chosen by what the student got
wrong (if both parts are wrong, show both sentences):
- Wrong buyer: "Look at who buys it: a household for its own use, or a
  business buying equipment or buildings to produce with?"
- Wrong place: "Look at where it was made: in this country or abroad?"

### Q2. "Which measures of the price level include this price?"

Choices, in this order:
- "CPI and PCE only" [`cpi-pce`]
- "GDP deflator only" [`gdp`]
- "All three" [`all`]
- "None of them" [`none`]

Answers follow from Q1: `hh-dom` → `all`; `hh-imp` → `cpi-pce`;
`k-dom` → `gdp`; `k-imp` → `none`. Compute the Q2 answer in `app.js`
from the item's `buyer` and `made`; do not store it separately.

Correct: "Correct ✓ " + the item's `why2`.

Wrong: "Not quite ✗ " + every sentence below that applies to the choice
tapped:
- The choice includes the CPI and PCE, but the buyer is a business: "The
  CPI and the PCE deflator cover only consumer spending. Do households
  buy this?"
- The choice leaves out the CPI and PCE, but the buyer is a household:
  "Households buy it, so it is part of consumer spending. Which
  measures cover consumer spending?"
- The choice includes the GDP deflator, but it was made abroad: "The GDP
  deflator covers only what is produced in this country. Where was this
  made?"
- The choice leaves out the GDP deflator, but it was made here: "It was
  produced here, so it is part of GDP. Which measure covers everything
  produced in this country?"

## Items (`data.js`)

Each item has `id`, `desc`, `buyer` (`hh` or `k`), `made` (`dom` or
`imp`), `why1`, `why2` and `takeaway`. Use this text exactly. Render
`**…**` as `<strong>`.

**robot** (`k`, `dom`)
- desc: "A car factory in Michigan buys a new robot built in Ohio."
- why1: "A factory robot is capital, bought by a business to produce
  with, and it was made here."
- why2: "It is part of domestic production, so it is in the GDP
  deflator. Consumers don't buy it, so it is not in the CPI or the PCE."
- takeaway: "Prices of **capital goods** are in the GDP deflator (if
  made here) but not in the CPI."

**tractor** (`k`, `dom`)
- desc: "A farm in Kansas buys a new tractor built in Iowa."
- why1: "The tractor is capital, bought by a business to produce with,
  and it was made here."
- why2: "It is part of domestic production, so it is in the GDP
  deflator. Consumers don't buy it, so it is not in the CPI or the PCE."
- takeaway: "Prices of **capital goods** are in the GDP deflator (if
  made here) but not in the CPI."

**office** (`k`, `dom`)
- desc: "A company pays a Texas builder to put up a new office
  building."
- why1: "A new building for a business is capital, and it was built
  here."
- why2: "It is part of domestic production, so it is in the GDP
  deflator. Consumers don't buy it, so it is not in the CPI or the PCE."
- takeaway: "Prices of **capital goods** are in the GDP deflator (if
  made here) but not in the CPI."

**espresso** (`hh`, `imp`)
- desc: "A household buys an espresso machine made in Italy."
- why1: "A household buys it for its own use, and it was made abroad."
- why2: "Consumers buy it, so it is in the CPI and the PCE. It was not
  produced here, so it is not in the GDP deflator."
- takeaway: "Prices of **imported consumer goods** are in the CPI and
  the PCE but not in the GDP deflator."

**imported-car** (`hh`, `imp`)
- desc: "A family buys a new car made in Japan."
- why1: "A household buys it for its own use, and it was made abroad."
- why2: "Consumers buy it, so it is in the CPI and the PCE. It was not
  produced here, so it is not in the GDP deflator."
- takeaway: "Prices of **imported consumer goods** are in the CPI and
  the PCE but not in the GDP deflator."

**coffee** (`hh`, `imp`)
- desc: "Shoppers buy coffee beans grown in Colombia."
- why1: "Households buy it for their own use, and it was grown abroad."
- why2: "Consumers buy it, so it is in the CPI and the PCE. It was not
  produced here, so it is not in the GDP deflator."
- takeaway: "Prices of **imported consumer goods** are in the CPI and
  the PCE but not in the GDP deflator."

**haircut** (`hh`, `dom`)
- desc: "A student pays $25 for a haircut at a barbershop in Ohio."
- why1: "A household buys the service for its own use, and it was
  produced here."
- why2: "Consumers buy it, so it is in the CPI and the PCE. It was
  produced here, so it is in the GDP deflator too."
- takeaway: "Consumer goods and services **made here** show up in all
  three measures."

**apples** (`hh`, `dom`)
- desc: "A family buys apples grown in Washington State."
- why1: "A household buys them for its own use, and they were grown
  here."
- why2: "Consumers buy them, so they are in the CPI and the PCE. They
  were produced here, so they are in the GDP deflator too."
- takeaway: "Consumer goods and services **made here** show up in all
  three measures."

**imported-machine** (`k`, `imp`)
- desc: "A U.S. factory buys a new machine tool made in Germany."
- why1: "The machine is capital, bought by a business, and it was made
  abroad."
- why2: "Consumers don't buy it, so it is not in the CPI or the PCE. It
  was not produced here, so it is not in the GDP deflator either."
- takeaway: "Apply both rules: the consumer measures need a **consumer**
  purchase, and the GDP deflator needs **domestic production**."

## The basket and the PCE (fixed card)

A card titled "The basket and the PCE" with three questions, each a
`role="group"` of full-width `.choice` buttons (in the order given; do
not shuffle), with the same ✓/✗ and feedback behavior. They do not gate
the item rounds, and New price does not clear them.

**B1. "Beef prices jump, and households switch from beef to chicken.
Which measures reflect the switch?"**
- "The CPI only" — "Not quite ✗ The CPI keeps the base-year quantities,
  so it keeps counting the old amount of beef. That is its substitution
  bias."
- ✓ "The GDP deflator and the PCE" — "Correct ✓ Their baskets change
  over time, so they reflect what people actually buy. The CPI's fixed
  basket does not."
- "All three" — "Not quite ✗ One of the three uses the same base-year
  quantities every year. Which one?"
- "None of them" — "Not quite ✗ Two of the measures use this year's
  quantities. Which ones?"

**B2. "The PCE deflator is the ratio of…"**
- "Nominal GDP to real GDP" — "Not quite ✗ That is the GDP deflator,
  which covers everything produced."
- ✓ "Nominal consumer spending to real consumer spending" — "Correct ✓
  It is built like the GDP deflator, but only for consumption (C)."
- "The cost of a fixed basket this year to its cost in the base year" —
  "Not quite ✗ That is the CPI."
- "Real consumer spending to nominal consumer spending" — "Not quite ✗
  The ratio is upside down: nominal goes on top."

**B3. "Why does the Federal Reserve prefer the PCE deflator?"**
- "It covers everything produced in the country" — "Not quite ✗ That
  describes the GDP deflator, which includes capital goods consumers
  don't buy."
- "It uses a fixed basket, like the CPI" — "Not quite ✗ A fixed basket
  is the source of the CPI's substitution bias. The PCE's basket
  changes."
- ✓ "It covers only consumer spending, like the CPI, and its basket
  changes, like the GDP deflator" — "Correct ✓ It has the positive
  attributes of both."
- "It leaves out food and energy prices" — "Not quite ✗ That is core
  inflation, a different idea (Section 1.5)."

## Why? box

A small real `<table>` with `<th scope>` headers, then the bullets:

| | CPI | GDP deflator | PCE deflator |
|---|---|---|---|
| Consumer goods made here | ✓ | ✓ | ✓ |
| Imported consumer goods | ✓ | ✗ | ✓ |
| Capital goods made here | ✗ | ✓ | ✗ |
| The basket | fixed | changes every year | changes over time |

Write ✓ and ✗ with `.sr-only` text "included" / "not included".

- "**CPI:** the cost of a fixed basket bought by a typical urban
  consumer, compared with the base year."
- "**GDP deflator:** 100 × nominal GDP ÷ real GDP. It covers everything
  produced in the country."
- "**PCE deflator:** the ratio of nominal to real consumer spending
  (C)."
- "The Fed prefers the **PCE**: like the CPI it includes only consumer
  spending, and like the GDP deflator its basket changes over time."
- One line at the end: "Notes: Unit 5, Sections 1.3 (CPI vs. GDP
  Deflator) and 1.4 (Another option: The PCE Deflator)."

## Text

- `<title>`: "CPI, GDP Deflator or PCE? — ECON 002".
- `LAB_LABEL`: "CPI, GDP Deflator or PCE?"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "CPI, GDP Deflator or
  PCE?"
- Subtitle: "One price at a time: who buys it and where it is made
  decide which measures of the price level include it."
- Instructions (`<details>`):
  1. Tap **New price**.
  2. Answer the two questions. Tap an answer to check it. If it is
     marked ✗, read the hint and try again.
  3. When you're ready, answer the three questions in **The basket and
     the PCE**.

  Tip: "Ask **who buys it** (a household or a business) and **where it
  was made** (here or abroad)."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, change this lab's
tile title from "Measures of Inflation" to "CPI, GDP Deflator or PCE?"
and its description to "One price at a time: who buys it and where it
is made decide which measures of the price level include it." Keep its
link.

## Check before finishing

- In a quick Node script, load `data.js` and the Q2 function from
  `app.js` (or a copy of it): 9 items, unique ids; the computed Q2
  answers are robot, tractor, office → `gdp`; espresso, imported-car,
  coffee → `cpi-pce`; haircut, apples → `all`; imported-machine →
  `none`.
- For `robot`, `espresso` and `imported-machine`: tap every choice of
  both questions and confirm the right feedback shows (including the
  two-sentence Q1 feedback when both parts are wrong).
- Tap every choice of B1–B3 and confirm the feedback.
- `?item=haircut` opens that item.
- At a 360px-wide viewport: no horizontal scroll; the Why? table fits
  (or scrolls inside its own box); all tap targets at least 44px tall.
- Keyboard only: New price, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- No console errors.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
