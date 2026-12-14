# Claude Code prompt: ECON 002 Unit 4 labs — Classify the Unemployment fixes, retire Types of Unemployment, order the tiles

Run this prompt **after** the other four Unit 4 lab prompts
(`unit04_lab_who_counts`, `unit04_lab_rates_change`,
`unit04_lab_wage_adjustment`, `unit04_lab_cyclical_vs_structural`).

Read CLAUDE.md in full, especially "Course Notation — ECON 002".

Never use `rm` on any file in this task.

## Part 1: Classify the Unemployment (two small fixes)

In `classes/econ002/unemployment/labor-classify-unemployment/index.html`
only:

1. **Notation:** the notes write U3 and U4 without a hyphen. Replace
   every "U-3" with "U3" and every "U-4" with "U4" (two feedback
   strings, for the discouraged-worker items). Grep afterwards and
   confirm no "U-3", "U-4" or "U-6" remains.
2. **One story:** in the item that begins "A city requires employers to
   pay entry-level workers far more than they earned before…", replace
   "far more than they earned before" with "well above the market
   wage". Keep the rest of the item, its type (Structural) and reason
   (R3).

Do not change anything else in this lab.

## Part 2: Retire Types of Unemployment

The lab in `classes/econ002/unemployment/typesofunemployment/` contradicts
the notes (frictional unemployment shrinks in booms; cyclical
unemployment is pinned at zero in expansions; a "2% trend growth" rule
that is not in the notes), and Classify the Unemployment does its sorting
better.

1. Create `classes/econ002/unemployment/archive/typesofunemployment/`.
2. `git mv` every file in `classes/econ002/unemployment/typesofunemployment/`
   (`index.html`, `app.js`) into it. Do not edit the archived files and
   do not link to the archive.
3. Remove its tile from `classes/econ002/labs/index.html`.
4. `grep -r` the whole repo for "typesofunemployment" and "Types of
   Unemployment". The only remaining hits should be inside
   `unemployment/archive/`. If a discussion week page (its `LABS` array)
   or any other page links to it, list the file and tell me rather than
   changing it.

## Part 3: Order the Unit 4 tiles

In `classes/econ002/labs/index.html`, the Unit 4 section should end up
with exactly these five tiles, in the order of the notes, using the
markup the page already uses for its tiles:

1. Employed, Unemployed or Out of the Labor Force? →
   `/classes/econ002/unemployment/unemploymentrate/index.html`
2. Why Did the Unemployment Rate Change? →
   `/classes/econ002/unemployment/rates-change/index.html`
3. How Fast Does the Wage Fall? →
   `/classes/econ002/unemployment/labor-wage-adjustment/index.html`
4. Does It Go Away on Its Own? →
   `/classes/econ002/unemployment/labor-cyclical-vs-structural/index.html`
5. Classify the Unemployment →
   `/classes/econ002/unemployment/labor-classify-unemployment/index.html`

Keep each tile's title and description as the earlier prompts set them.
Each tile's title must match that lab's `LAB_LABEL`.

## Check before finishing

- Open all five Unit 4 labs from the labs homepage: each link loads the
  right lab with no console errors.
- Confirm the archived lab opens at
  `/classes/econ002/unemployment/archive/typesofunemployment/`.
- Report the grep results from Part 2, step 4.
- Run the CLAUDE.md labs-homepage checklist and report the result.
