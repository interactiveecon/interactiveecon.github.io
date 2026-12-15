# Claude Code prompt: ECON 002 Unit 5 labs — archive unlinked labs, order the tiles

Run this prompt **after** the other eight Unit 5 lab prompts
(`unit05_lab_same_cart`, `unit05_lab_cpi_problems`,
`unit05_lab_gdp_deflator`, `unit05_lab_measures`,
`unit05_lab_core_inflation`, `unit05_lab_money_goods_prices`,
`unit05_lab_interest_rates`, `unit05_lab_costs_of_inflation`).

Read CLAUDE.md in full, especially "Course Notation — ECON 002".

Never use `rm` on any file in this task.

## Part 1: Archive two unlinked labs

Two old labs are not linked from anywhere on the site:
- `classes/econ002/inflation/fisher-equation/` ("Fisher Equation &
  Inflation: Who Wins and Who Loses?": `index.html`, `app.js`)
- `classes/econ002/inflation/cpi-calculator/` ("CPI Basket Builder",
  retired in September: `index.html`, `app.js`)

For each:
1. Create `classes/econ002/inflation/archive/<folder>/`.
2. `git mv` every file in the folder into it. Do not edit the archived
   files and do not link to the archive.

Then `grep -r` the whole repo for "fisher-equation", "cpi-calculator",
"Fisher Equation" and "CPI Basket Builder". The only remaining hits
should be inside `inflation/archive/`. If any other page links to
either, list the file and tell me rather than changing it.

## Part 2: Order the Unit 5 tiles

In `classes/econ002/labs/index.html`, the Unit 5 section should end up
with exactly these eight tiles, in the order of the notes, using the
markup the page already uses for its tiles:

1. Same Cart, New Year →
   `/classes/econ002/inflation/cpi-same-cart/index.html`
2. Is the CPI Overstating Inflation? →
   `/classes/econ002/inflation/cpi-biases/index.html`
3. Same Economy, New Prices →
   `/classes/econ002/inflation/gdp-deflator/index.html`
4. CPI, GDP Deflator or PCE? →
   `/classes/econ002/inflation/cpi-deflator/index.html`
5. Why Watch Core Inflation? →
   `/classes/econ002/inflation/cpi-weights-core/index.html`
6. Money, Goods, and Prices →
   `/classes/econ002/inflation/quantity-theory-money/index.html`
7. Nominal vs. Real Interest Rates →
   `/classes/econ002/inflation/ex-ante-ex-post/index.html`
8. What Does Inflation Cost? →
   `/classes/econ002/inflation/costs-of-inflation/index.html`

Keep each tile's title and description as the earlier prompts set them.
Each tile's title must match that lab's `LAB_LABEL`.

## Check before finishing

- Open all eight Unit 5 labs from the labs homepage: each link loads the
  right lab with no console errors.
- Confirm the archived labs open at
  `/classes/econ002/inflation/archive/fisher-equation/` and
  `/classes/econ002/inflation/archive/cpi-calculator/`, and that the
  archive copies made by the earlier prompts (`cpi-same-cart`,
  `cpi-biases`, `cpi-deflator`, `cpi-weights-core`,
  `quantity-theory-money`, `ex-ante-ex-post`) are all present under
  `inflation/archive/`.
- Report the grep results from Part 1.
- Run the CLAUDE.md labs-homepage checklist and report the result.
