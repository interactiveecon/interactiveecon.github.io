# Claude Code prompt: ECON 002 Unit 5 lab — Is the CPI Overstating Inflation? (rebuild)

Read CLAUDE.md in full, especially the accessibility rules and "Course
Notation — ECON 002" (including the "Inflation (Unit 5)" block).

## Goal

Rebuild the lab in `classes/econ002/inflation/cpi-biases/` as a
phone-first, tap-to-answer lab. One story at a time, then two
questions:

1. Which problem with the CPI is this?
2. Compared with the true change in the cost of living, does the CPI
   overstate it, understate it, or get it right?

This is a practice lab: **no score, unlimited tries.** A wrong choice
is marked ✗ with feedback, and the student taps another. A right choice
is marked ✓, the choices lock, and a Next button appears.

The lab practices U5-G4: the three potential problems with the CPI
(substitution bias, the introduction of new goods, unmeasured changes
in quality), and that each makes the CPI **overstate** inflation.

The old lab's indifference-curve carts ("equally happy") and its
quality-adjustment slider are not in the notes. Do not carry them over.

Do not create, edit or delete any other lab in this task. Never use
`rm`.

## Step 1: Archive first

1. Create `classes/econ002/inflation/archive/cpi-biases/`.
2. `git mv classes/econ002/inflation/cpi-biases/index.html` into it. Do
   not edit the archived file or link to it.

## Build

Build the new lab in `classes/econ002/inflation/cpi-biases/` on
`classes/econ002/unemployment/rates-change/` (the newest tap-to-answer
lab): copy its file layout (`index.html`, `app.js`, `data.js`, shared
`/assets/style.css`), header, `.choice` buttons (with the ✓/✗ indicator
and `.sr-only` result text), feedback area, Next button, Why? box, focus
handling, status line and `?item=<id>` deep link. No canvas, no
MathJax, no script from the web apart from Google Fonts and the three
`/assets/` scripts.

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

### Q1. "Which problem with the CPI is this?"

Choices, in this order (keys in brackets):
- "Substitution bias" [`sub`]
- "Introduction of new goods" [`new`]
- "Unmeasured changes in quality" [`qual`]
- "No problem: prices really rose" [`none`]

Correct: "Correct ✓ " + the story's `why1`.

Wrong: "Not quite ✗ " + the feedback for the choice the student tapped:
- `sub`: "Substitution bias is about consumers switching toward goods
  whose relative price fell. Did anyone switch to a different good
  here?"
- `new`: "The new-goods problem is about a product that was not in the
  base-year basket at all. Is this a brand-new kind of product?"
- `qual`: "Unmeasured quality changes are about a product getting better
  for a similar price. Did the product itself change?"
- `none`: "Something here makes consumers better off than the price
  change alone suggests. What does the fixed basket miss?"

### Q2. "Compared with the true change in the cost of living, the CPI…"

Choices, in this order:
- "Overstates it" [`over`]
- "Understates it" [`under`]
- "Gets it right" [`right`]

The answer is `over` for every `sub`, `new` and `qual` story, and
`right` for every `none` story.

Correct: "Correct ✓ " + the story's `why2`.

Wrong:
- For a `sub`, `new` or `qual` story:
  - `under`: "Not quite ✗ Consumers end up better off than the CPI
    shows. Does that make the CPI's rise too big or too small?"
  - `right`: "Not quite ✗ The fixed basket misses something that helps
    consumers. Is the CPI's rise too big or too small?"
- For a `none` story (`over` or `under`): "Not quite ✗ Nothing changed
  except the price: the same product, bought the same way. Does the
  fixed basket miss anything here?"

## Stories (`data.js`)

Each story has `id`, `desc`, `problem` (`sub`, `new`, `qual` or `none`),
`why1`, `why2` and `takeaway`. Use this text exactly. Render `**…**` as
`<strong>`.

**sub-beef** (`sub`)
- desc: "Beef doubles from $5 to $10 a pound. Chicken stays at $5. The
  Rivera family starts buying less beef and more chicken."
- why1: "The family switched toward chicken, whose relative price fell.
  The CPI's fixed basket keeps the old amount of beef."
- why2: "The CPI prices the old basket, with all that beef at $10. The
  family avoids part of the increase by switching, so its cost of living
  rose less than the CPI says."
- takeaway: "**Substitution bias:** the fixed basket cannot show people
  switching toward goods that became relatively cheaper."

**sub-cereal** (`sub`)
- desc: "A name-brand cereal goes up 30% in price. Store-brand cereal
  stays the same, and many shoppers switch to the store brand."
- why1: "Shoppers switched toward the store brand, whose relative price
  fell. The fixed basket keeps the old amount of the name brand."
- why2: "The CPI counts the full 30% rise on the name brand as if
  shoppers kept buying it. Many did not, so their cost of living rose
  less."
- takeaway: "**Substitution bias:** the fixed basket cannot show people
  switching toward goods that became relatively cheaper."

**sub-apples** (`sub`)
- desc: "A frost ruins the apple crop and apple prices jump 50%. Pear
  prices do not change, so families buy more pears and fewer apples."
- why1: "Families switched toward pears, whose relative price fell. The
  CPI's fixed basket keeps the old amount of apples."
- why2: "The CPI prices the old basket, with all those apples at the
  higher price. Families avoid part of the increase by switching."
- takeaway: "**Substitution bias:** the fixed basket cannot show people
  switching toward goods that became relatively cheaper."

**new-streaming** (`new`)
- desc: "The Riveras used to see 4 movies a month in a theater at $15
  each: $60. A streaming service appears: unlimited movies for $15 a
  month. They switch. The price of a movie ticket does not change."
- why1: "Streaming did not exist when the basket was chosen, so it is
  not in the fixed basket."
- why2: "The CPI does not move, because the ticket price did not change.
  But the family now gets more entertainment for less: each dollar goes
  further. The CPI misses that gain."
- takeaway: "**New goods** make consumers better off and raise the real
  value of the dollar, but they do not reduce the CPI."

**new-rideshare** (`new`)
- desc: "Ride-sharing apps appear. Getting across town becomes cheaper
  and easier than a taxi, but the price of a taxi ride does not change."
- why1: "Ride-sharing did not exist when the basket was chosen, so it is
  not in the fixed basket."
- why2: "The CPI keeps pricing taxi rides, which did not change. People
  who switch to ride-sharing are better off, and the CPI misses it."
- takeaway: "**New goods** make consumers better off and raise the real
  value of the dollar, but they do not reduce the CPI."

**new-video-call** (`new`)
- desc: "Free video-calling apps appear. Families who used to pay for
  long-distance phone calls now talk face to face for free. The price
  of a long-distance call does not change."
- why1: "Video calling did not exist when the basket was chosen, so it
  is not in the fixed basket."
- why2: "The CPI keeps pricing long-distance calls, which did not
  change. Families are better off, and the CPI misses it."
- takeaway: "**New goods** make consumers better off and raise the real
  value of the dollar, but they do not reduce the CPI."

**qual-phone** (`qual`)
- desc: "Last year's phone cost $800. This year's model costs $840, but
  its battery lasts twice as long and its camera is much better. The
  CPI records a 5% price increase."
- why1: "The phone itself got better. Part of the extra $40 buys a
  better product, not a higher price for the same product."
- why2: "The CPI counts the whole 5% as a price rise. Part of it is
  really a better phone, so the true price increase is smaller."
- takeaway: "**Unmeasured changes in quality:** quality improvements
  raise the value of the dollar but are often not fully measured."

**qual-laptop** (`qual`)
- desc: "A new laptop costs the same as last year's model but runs twice
  as fast. The CPI records no change in the laptop's price."
- why1: "The laptop itself got better for the same price."
- why2: "The same dollars now buy a much better laptop, so the
  effective price fell. Recording 'no change' makes the CPI's rise too
  big."
- takeaway: "**Unmeasured changes in quality:** quality improvements
  raise the value of the dollar but are often not fully measured."

**qual-car** (`qual`)
- desc: "This year's car costs 2% more than last year's model, but it
  now comes with automatic emergency braking and better gas mileage."
- why1: "The car itself got better. Part of the extra 2% buys a better
  product."
- why2: "The CPI counts the whole 2% as a price rise. With the
  improvements, the true price change is smaller."
- takeaway: "**Unmeasured changes in quality:** quality improvements
  raise the value of the dollar but are often not fully measured."

**none-haircut** (`none`)
- desc: "A haircut goes from $20 to $22. It is exactly the same haircut,
  and people get haircuts as often as before."
- why1: "Nothing changed except the price: no switching, no new product
  and no better product. This is simply a price increase."
- why2: "The fixed basket fits this case: the same haircut, bought as
  often, now costs 10% more. The CPI shows exactly that."
- takeaway: "Not every price rise is a measurement problem. When the
  product and people's buying stay the same, the CPI gets it right."

**none-bus** (`none`)
- desc: "Bus fares rise from $2.00 to $2.20. The buses and routes are
  the same, and riders take the bus as often as before."
- why1: "Nothing changed except the price: no switching, no new product
  and no better product. This is simply a price increase."
- why2: "The same rides, taken as often, now cost 10% more. The fixed
  basket measures this correctly."
- takeaway: "Not every price rise is a measurement problem. When the
  product and people's buying stay the same, the CPI gets it right."

## Why? box

- "The CPI uses a **fixed basket**: the same quantities of the same
  goods every year."
- "**Substitution bias:** the fixed basket cannot reflect consumers
  substituting toward goods whose relative prices have fallen."
- "**Introduction of new goods:** new goods make consumers better off
  and raise the real value of the dollar, but they do not reduce the
  CPI."
- "**Unmeasured changes in quality:** quality improvements raise the
  value of the dollar but are often not fully measured."
- "All three push the same way: the CPI **overstates** the increase in
  the cost of living."
- One line at the end: "Notes: Unit 5, Section 1.1.1 (The Consumer Price
  Index: Potential Problems with the CPI)."

## Text

- `<title>`: "Is the CPI Overstating Inflation? — ECON 002".
- `LAB_LABEL`: "Is the CPI Overstating Inflation?"
- Kicker: "Macroeconomics Practice Lab". `<h1>`: "Is the CPI Overstating
  Inflation?"
- Subtitle: "One story at a time: name the problem with the CPI, then
  decide whether the CPI overstates the rise in the cost of living."
- Instructions (`<details>`):
  1. Tap **New story**.
  2. Answer the two questions. Tap an answer to check it. If it is
     marked ✗, read the hint and try again.
  3. Read the takeaway.

  Tip: "Ask **what the fixed basket misses**: people switching goods, a
  product that didn't exist, or a better product."

## Labs homepage

In `classes/econ002/labs/index.html`, Unit 5 section, update this lab's
tile description to: "One story at a time: name the problem with the
CPI, and decide whether the CPI overstates the rise in the cost of
living." Keep its title and link.

## Check before finishing

- In a quick Node script, load `data.js` and confirm: 11 stories, unique
  ids, every `problem` is one of the four keys, and the Q2 answer is
  `over` for the 9 problem stories and `right` for the 2 `none` stories.
- For `sub-beef`, `qual-laptop` and `none-haircut`: tap every choice of
  both questions and confirm the right feedback shows.
- `?item=new-streaming` opens that story.
- At a 360px-wide viewport: no horizontal scroll; all tap targets at
  least 44px tall.
- Keyboard only: New story, Why?, every choice and Next work with Tab,
  Enter and Space, and focus moves as described.
- No console errors.
- Run the CLAUDE.md accessibility pre-completion checklist and the
  labs-homepage checklist, and report the result.
