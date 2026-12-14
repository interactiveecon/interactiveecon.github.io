# Claude Code prompt: ECON 002 Discussion 4 deck — "What GDP Actually Counts" (cut to 50 minutes)

Read CLAUDE.md in full, especially "ECON 002 Discussion Section Decks"
and "Course Notation — ECON 002".

## Goal

Edit `classes/econ002/discussion/measuring-gdp/index.html` so the deck
fits a 50-minute section. It now has 37 slides and 12 questions (about
80–90 minutes). Cut what students find easy or what the labs and
problem set already cover (GDP vs. GNP, the one-good setup, the
component lists, the limitations), and keep the time on the four
hardest ideas:

1. Final vs. intermediate depends on the use; value added avoids double
   counting.
2. Why prices, and why fixed prices: nominal GDP can rise with no more
   production.
3. Produced isn't sold: GDP = final sales + change in inventories.
4. The minus sign on imports is not a penalty: spending is used to
   measure GDP, it does not determine it.

Keep the look, the CSS, the navigation, the write-first /
reveal-second discipline, the slide types, the four parts and the
breadcrumb trail (What counts → Prices → Inventories → Three views),
and every slide, animation and sentence not named below, unchanged. The
result is **27 slides with questions Q1–Q10**.

Also edit the deck's card in `classes/econ002/discussion/index.html`
and its entry in `classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html`
(see section 8). Change nothing else.

Before you start, copy the current file to
`classes/econ002/discussion/archive/measuring-gdp/index.html` (create
the folder). Do not edit the copy or link to it. Never use `rm`.

## 1. Delete these slides

Find each one by its content and delete the whole `<section>`:

1. **Question 3, "Where it happens, or whose it is"** (the GDP vs. GNP
   poll, What Counts part).
2. **"Setup · no question yet": "An economy that makes one thing"**
   (the three coffee roasters and the "Add them up" animation, Prices
   part). One line of it moves to the next slide (section 2.2).
3. **"Which one gets the name? 40% or 25%"** (Prices part). Its content
   moves into the worked example (section 2.3).
4. **"Key result · copy this into your notes": "Why prices, and why
   fixed"** (Prices part).
5. **"Punchline · the sentence students usually get wrong":
   "Intermediate goods are not unimportant"** (Inventories part). One
   sentence moves into the Q6 reveal (section 2.5).
6. **"Punchline · and the hinge into Part 4": "Unsold output was still
   produced"** (Inventories part). Its two cards move onto the repair
   slide (section 2.7).
7. **"The expenditure approach · the other two": "G and NX"** (Three
   Views part). It is merged into the C and I slide (section 2.8).
8. **"Punchline · the most misused minus sign in macro": "Subtracting
   imports is not a penalty on trade"** (Three Views part). One line
   moves into the Q10 reveal (section 2.9).
9. **"The income approach · conceptual only": "One number, seen three
   ways"** (Three Views part). Its core moves into the synthesis
   (section 2.10).
10. **"Limitations · brief, but do not skip it": "What this number
    cannot tell you"** (Three Views part).

Remove the JavaScript that drives only these slides (the roaster "Add
them up" play/reset and its `r9r…` ids, the deleted polls' and reveals'
handlers, the C/I/G subcomponent toggles if they are removed in 2.8).
Any shared handler that looks up an element by id must not throw when
that element is gone. Check the browser console for errors on every
remaining slide.

## 2. Edits to the slides that stay

### 2.1 Q1 slide ("Three words are doing all the work")

In the **Final** card, replace "Produced for use, not for resale by
another firm. A good bought by a firm to make something else is an
intermediate good." with: "Bought by its final user. A good that one
firm produces for another firm to use in production is an intermediate
good." (This matches the notes' definition.)

### 2.2 Q3 slide (was Q4, "Now the economy makes laptops too")

Replace the lede with: "Three roasters together make **400 cups** of
coffee a day. With one good, counting is measuring: total production is
400 cups. Now, in the same year, a factory in the same economy also
turns out **20 laptops**." Keep the rest of the slide.

### 2.3 Worked example (was Q6, "Now let both columns move")

This slide is no longer a numbered question.
- Eyebrow: "Worked example · both columns move".
- Remove the "Q6 · two numbers, on paper" prompt box. Put in its place
  one line: "Walk through it together: same quantities in both
  calculations, different price lists."
- Keep the two tables and the "Reveal the four figures" button and its
  arithmetic. At the end of that reveal, add the growth table from the
  deleted "Which one gets the name?" slide (Nominal $20,000 → $28,000,
  +40%; Real $20,000 → $25,000, +25%) and this sentence: "Economic
  growth means the growth of real GDP: 25%. The 40% is correct
  arithmetic about dollars, but it mixes 'we made more things' with
  'things got more expensive.'"

### 2.4 Q5 diagnose (was Q7, "All three sentences use the same true numbers")

- Sentence 3 becomes: "Nominal GDP grew faster than real GDP because
  prices rose between 2025 and 2026." It stays sound; sentence 1 stays
  the flaw.
- In the reveal, change "including the Q5 story" to "including the Q4
  story", and change "The remaining gap is price." to "The rest of the
  rise in nominal GDP came from higher prices."

### 2.5 Q6 reveal (was Q8, "$6.90 for a $3.50 loaf")

After the Route 1 / Route 2 boxes, add one line in the reveal: "So
intermediate goods are excluded **not because their value does not
matter, but because their value is already inside the final price.**"

### 2.6 Q7 and Q8 (were Q9 and Q10, the bicycle company)

Change the Q7 numbers so they no longer match Problem Set 3, Question
19. **Sold during 2026 becomes 4,200** (500 in stock on January 1 and
4,000 built stay the same). Update everything that follows from it:
- Q7 slide: "records **4,200** bikes. Is 4,200…" and "where the extra
  **200** came from".
- Q7 reveal: sold 4,200; end-of-year inventory **300**; change in
  inventories **−200**; "The other **200** came off the shelf"; chain
  "sold 4,200 > produced 4,000 → sales overstate production". Also the
  slide's HTML comment ("sells 4,300").
- Q8 reveal: "Two years, two sales figures **600** bikes apart, one
  production number." (4,200 vs. 3,600.) Q8's own numbers (3,600 sold,
  900 at year end, +400) do not change.

### 2.7 The repair slide ("GDP = final sales + change in inventories")

- Update scenario A of the animation to 4,200 sold, drawn to the same
  scale as the other bars: the "RECEIPTS · 4,200 SOLD IN 2026" label,
  the "4,200 sold" bar label, "200 built in 2025", the step button
  ("Step A · sells 4,200"), the readouts and every `aria-label` and
  `.sr-only` description that states these numbers. Recompute the bar
  geometry from the numbers; do not just change the labels.
- Under the figure, add the two cards from the deleted hinge slide,
  using the existing `.models`/`.model` card classes:
  - "**Sold more than built** · change in inventories < 0 → subtract.
    Some of what sold this year was produced last year."
  - "**Built more than sold** · change in inventories > 0 → add. Some
    of this year's production is still on a shelf."
- Then one line: "A bicycle nobody bought is still a bicycle that was
  made. It belongs to the year it was built."

The slide must fit without clipping at 1280×720 and 1024×768; if it is
tight, shorten the lede, not the figure.

### 2.8 The four buckets (was "The expenditure approach · first two components: C and I")

Turn this slide into one slide for all four components.
- Eyebrow: "The expenditure approach · four buckets". Title: "C, I, G
  and NX".
- Lede: keep "The expenditure approach computes GDP by measuring the
  total amount spent on all final goods and services in a period."
- Four compact cards (two by two on wide screens, stacked on narrow),
  using the existing `.models`/`.model` classes, with no reveal
  buttons:
  - **C · consumption** — "Household spending on durable goods,
    nondurable goods and services."
  - **I · investment** — "Spending on new capital: equipment and
    buildings, new houses, and the change in inventories (your unsold
    bicycles). Inventories fit here because, like capital, they earn
    firms revenue in the future."
  - **G · government purchases** — "Government purchases of goods and
    services. Transfer payments such as Social Security are not in G:
    nothing is bought."
  - **NX · net exports** — "NX = EX − IM. Why the minus sign? That is
    Q9 and Q10."
- The equation line: "Y = C + I + G + NX".
- One trap line under the cards: "Two everyday words mean something
  else here: buying shares is **not** investment (nothing new is
  produced; economists call it saving), and a newly built house **is**
  investment, not consumption."

Remove the old wording that "the accounts treat the firm as buying its
own unsold output" and the sentence that transfers show up later as
part of C; neither is in the Unit 3 notes. Grep the file afterwards to
confirm "buying its own" no longer appears anywhere.

### 2.9 Q10 reveal (was Q12, "One of these sentences would fail an exam")

At the end of the reveal, add the line from the deleted punchline:
"**Expenditure is used to figure out what GDP is. It does not determine
what GDP is.**"

### 2.10 Synthesis ("Everything today was machinery")

Keep the slide. Under the five-line list, add a short box: "**Why
income gives the same number:** every expenditure by one person is
income to another: wages, rent, interest and profit. So GDP measures
production, expenditure and income at the same time." Keep the rest,
including "Income showed up because every payment has two ends." The
slide must still fit at 1280×720.

## 3. Renumber the questions

Map old to new, everywhere a number appears: eyebrows ("Question
N · …"), the "Qn ·" cue labels inside prompts, the "Reveal · Qn"
labels, and any in-text reference (for example "the Q5 story" in 2.4,
"Q11 and Q12" anywhere that survives):

| Old | New | Slide |
|---|---|---|
| Q1 | Q1 | Three words are doing all the work (and its reveal) |
| Q2 | Q2 | A sack of flour (quick check) |
| Q3 | — | deleted (GDP vs. GNP) |
| Q4 | Q3 | Now the economy makes laptops too / 420 what? |
| Q5 | Q4 | A year passes. Nothing is built differently / Up 12% |
| Q6 | — | now the unnumbered worked example |
| Q7 | Q5 | All three sentences use the same true numbers |
| Q8 | Q6 | One loaf of bread, four receipts / $6.90 for a $3.50 loaf |
| Q9 | Q7 | The bicycle company's books / Final sales overstates |
| Q10 | Q8 | Now nobody buys |
| Q11 | Q9 | A small open economy / Two routes to domestic production |
| Q12 | Q10 | One of these sentences would fail an exam |

"The used-car mistake from Q1" in the Q7 reveal stays Q1.

## 4. The final order (27 slides)

| # | Slide | data-section |
|---|---|---|
| 1 | Opening | Opening |
| 2 | Part 1 divider | What Counts |
| 3 | Q1 | What Counts |
| 4 | Q1 reveal | What Counts |
| 5 | Q2 flour | What Counts |
| 6 | Part 2 divider | Prices |
| 7 | Q3 | Prices |
| 8 | Q3 reveal | Prices |
| 9 | Q4 | Prices |
| 10 | Q4 reveal | Prices |
| 11 | Hold the prices still | Prices |
| 12 | Worked example | Prices |
| 13 | Q5 diagnose | Prices |
| 14 | Part 3 divider | Inventories |
| 15 | Q6 | Inventories |
| 16 | Q6 reveal | Inventories |
| 17 | Q7 | Inventories |
| 18 | Q7 reveal | Inventories |
| 19 | Q8 | Inventories |
| 20 | The repair | Inventories |
| 21 | Part 4 divider | Three Views |
| 22 | C, I, G and NX | Three Views |
| 23 | Q9 | Three Views |
| 24 | Q9 reveal | Three Views |
| 25 | Q10 diagnose | Three Views |
| 26 | Synthesis | Three Views |
| 27 | Close | Close |

`data-section` values stay "Discussion 4 · …". Counts: Opening 1, What
Counts 4, Prices 8, Inventories 7, Three Views 6, Close 1.

## 5. Dividers and opening

- The Part 1 divider's lede ("a definition with three moving parts,
  and four transactions…") stays.
- The "Part N of 4" eyebrows and the breadcrumb trail stay as they
  are.
- Nothing on the opening or dividers should mention GNP, limitations
  or "where it happens"; grep and remove any such mention.

## 6. Slide counter

The counter is hard-coded to 38 (`#tot`), but the deck has 37 slides.
Compute the denominator from the number of `.slide` elements instead.
It should read 27.

## 7. Things that must not change

- The Q1, Q2, Q3, Q4, Q6, Q9 and Q10 content, apart from the edits
  above.
- Every remaining animation's behavior and its `prefers-reduced-motion`
  branch.
- The close slide ("GDP measures ___ but not ___, because ___").

## 8. Cards

- `classes/econ002/discussion/index.html`, the "What GDP Actually
  Counts" card: change "38 slides" to "27 slides". Keep "4 parts".
- `classes/econ002/discussion/ta-guide-vcw5itxp8n6k/index.html`, the
  Discussion 4 entry: change "38 slides · Q1–Q12 · 2 diagnose · 2
  quick checks · 1 shift reveal" to "27 slides · Q1–Q10 · 2 diagnose ·
  1 quick check · 1 animated figure". Keep the rest of that entry.

## Check before finishing

- Step through all 27 slides with the arrow keys. On every slide, every
  button works (play, reset, reveal, poll, diagnose, step), no reveal is
  visible on load, and the console shows no errors.
- The question numbers on screen run Q1–Q10 in order, with no gaps.
- Grep the file for "Q11", "Q12", "GNP", "4,300", "−300", "&minus;300",
  "700 bikes", "buying its own", "resale" and "limitation", and confirm
  nothing stale remains.
- The repair slide's scenario A bar is drawn to scale (4,200 sold vs.
  4,000 built) and its `aria-label` states the new numbers.
- Slides 12, 20, 22 and 26 fit without clipping at 1280×720 and at
  1024×768.
- `prefers-reduced-motion` still jumps every remaining animation
  straight to its end state.
- Run the CLAUDE.md deck accessibility rules (focus visible on every
  control, live regions on readouts and the counter, no meaning by
  color alone) and report the result.
