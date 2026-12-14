
# CLAUDE.md — interactiveecon.github.io
 
This file documents conventions, design tokens, and requirements
for all interactive labs on this site. Read this file before
writing any code. Follow every convention here exactly.
 
---
 
## Project Overview
 
Static GitHub Pages site hosting interactive economics labs.
Labs are self-contained HTML files with embedded CSS and JS.
No build step. No frameworks. Vanilla HTML/CSS/JS only.
 
Each course has a `labs/index.html` that lists every lab as a card,
grouped by topic. Every new lab must be added to its course's labs
homepage in the same pass — see "Course labs homepage" below.
 
Assets: `/assets/session.js`, `/assets/discussion-modal.js`,
        `/assets/discussion-pdf.js`

ECON 002 also has a review app at `/classes/econ002/review/`. It has
its own rules — see "ECON 002 Review App" at the end of this file.
It uses the "Course Notation — ECON 002" section, as do all ECON 002
labs and discussion decks.
 
---
 
## File Structure
 
Every lab is a single `.html` file containing:
1. `<head>` with fonts, `<style>` block
2. `<body>` with skip link, header, `<main>`, footer
3. Three `<script>` tags at end of body (session, discussion-modal,
   discussion-pdf), followed by one inline `<script>` with all JS
---
 
## Design Tokens
 
Use these CSS custom properties in every lab. Do not deviate.
 
```css
:root {
  --font-sans:"Inter",ui-sans-serif,system-ui,-apple-system,sans-serif;
  --font-serif:"Source Serif 4",ui-serif,Georgia,serif;
  --paper:#f6f2ea;
  --panel:#ffffff;
  --ink:#1f2937;
  --ink-2:#374151;
  --muted:#596878;       /* 5.85:1 on white — WCAG AA ✓ */
  --line:#e7dfd2;
  --line-2:#d9cfbf;
  --accent:#2f5d7c;      /* 6.4:1  on white — WCAG AA ✓ */
  --good:#155c38;        /* 7.7:1  on white — WCAG AA ✓ */
  --bad:#b42318;         /* 6.2:1  on white — WCAG AA ✓ */
  --shadow:0 1px 2px rgba(17,24,39,.06),
           0 10px 24px rgba(17,24,39,.06);
}
```
 
**Do not use lighter versions of these colors for text.**
The values above are the minimum-darkness verified to pass
WCAG 2.1 AA contrast on both `--paper` and `--panel` backgrounds.
 
Additional accessible text colors (not in token set but verified):
- SR/amber text:   `#8c4800`  (6.3:1 on white)
- Button borders:  `#8c7f72`  (3.5:1 on white — non-text contrast)
---
 
## Required CSS Block
 
Include this verbatim in the `<style>` block of every lab:
 
```css
/* ── Skip link (WCAG 2.4.1) ─────────────────────────────── */
.skip-link{position:absolute;top:-100%;left:0;padding:8px 16px;
  background:var(--accent);color:#fff;font-weight:700;
  text-decoration:none;border-radius:0 0 8px 0;z-index:999;}
.skip-link:focus{top:0;}
 
/* ── Visually hidden / AT-readable (WCAG 1.1.1) ─────────── */
.sr-only{position:absolute;width:1px;height:1px;padding:0;
  margin:-1px;overflow:hidden;clip:rect(0,0,0,0);
  white-space:nowrap;border:0;}
 
/* ── Focus indicator (WCAG 2.4.7) ───────────────────────── */
:focus-visible{outline:3px solid var(--accent);outline-offset:2px;}
button:focus-visible{border-radius:10px;}
 
/* ── Reduced motion (WCAG 2.3.3 / good practice) ────────── */
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important;
    transition-duration:.01ms!important;}}
```
 
---
 
## Font Sizes — Use rem Only
 
**Never use `px` for font sizes in CSS.** Use `rem` so text
scales with the user's browser font-size preference (WCAG 1.4.4).
 
| px  | rem        |
|-----|------------|
| 10  | 0.625rem   |
| 11  | 0.6875rem  |
| 12  | 0.75rem    |
| 13  | 0.8125rem  |
| 14  | 0.875rem   |
| 15  | 0.9375rem  |
| 16  | 1rem       |
| 18  | 1.125rem   |
| 24  | 1.5rem     |
| 32  | 2rem       |
 
---
 
## HTML Page Structure
 
Every lab must follow this structure exactly:
 
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>[Lab Title] — ECON [Course]</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap" rel="stylesheet">
  <style>
    /* tokens + required CSS block + lab-specific styles */
  </style>
</head>
<body>
 
<!-- FIRST element in body — skip link (WCAG 2.4.1) -->
<a class="skip-link" href="#main-content">Skip to main content</a>
 
<header class="page-header">
  <div class="container">
    <nav class="crumbbar" aria-label="Breadcrumb">
      <a class="crumb-link" href="/classes/econ[N]/">← ECON [N]</a>
    </nav>
    <div class="header-inner">
      <div class="kicker">ECON [N] — [Topic]</div>
      <h1>[Lab Title]</h1>
      <p class="sub">[One-sentence description.]</p>
    </div>
  </div>
</header>
 
<main id="main-content" class="lab-wrap">
  <!-- lab content -->
</main>
 
<footer>
  <div class="lab-wrap">
    <div class="footer-inner">
      <span>ECON [N] — [Course Name]</span>
      <span>interactiveecon.github.io</span>
    </div>
  </div>
</footer>
 
<script src="/assets/session.js"></script>
<script src="/assets/discussion-modal.js"></script>
<script src="/assets/discussion-pdf.js"></script>
<script>
(function(){
'use strict';
/* lab JS */
})();
</script>
</body>
</html>
```
 
---
 
## Canvas Labs — Conventions
 
### HiDPI setup
 
```js
function setupCanvas(canvas, wrap){
  const dpr = window.devicePixelRatio || 1;
  const rect = wrap.getBoundingClientRect();
  const W = Math.round(rect.width * dpr);
  const H = Math.round(rect.height * dpr);
  if(!W || !H) return null;
  if(canvas.width !== W || canvas.height !== H){
    canvas.width = W; canvas.height = H;
  }
  return { ctx: canvas.getContext('2d'), dpr, W, H };
}
```
 
### Padding and coordinate system
 
```js
const PAD = { l:52, r:16, t:16, b:48 }; // CSS px
 
function makeCoords(W, H, dpr, xMax, yMax){
  const p = { l:PAD.l*dpr, r:PAD.r*dpr, t:PAD.t*dpr, b:PAD.b*dpr };
  const PW = W - p.l - p.r, PH = H - p.t - p.b;
  return {
    xC: x => p.l + (x / xMax) * PW,
    yC: y => H - p.b - (y / yMax) * PH,
    p, PW, PH
  };
}
```
 
### Clipping — always clip curve/line draws to plot area
 
```js
ctx.save();
ctx.beginPath();
ctx.rect(p.l, p.t, W - p.l - p.r, H - p.t - p.b);
ctx.clip();
// ... draw ...
ctx.restore();
```
 
### Axis helpers
 
```js
function tickStep(mx){
  if(mx<=10) return 1; if(mx<=20) return 2; if(mx<=50) return 5;
  if(mx<=100) return 10; if(mx<=200) return 20; if(mx<=500) return 50;
  return 100;
}
function snapUp(raw){
  const s=[5,8,10,12,15,20,25,30,40,50,60,80,100,120,
           150,200,250,300,400,500,600,800,1000];
  return s.find(v => v >= raw) || Math.ceil(raw/100)*100;
}
```
 
### Font scaling — canvas text must respect user font preference
 
Canvas font calls cannot use `rem`. Instead, multiply all font
pixel sizes by a scale factor derived from the root element's
computed font size. This satisfies WCAG 1.4.4 for canvas text.
 
```js
// Module-level variable — recomputed at the start of every redraw
let _fs = 1;
 
function redraw(){
  _fs = Math.max(0.75, Math.min(2.5,
    parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
  // ... all draw calls ...
}
 
// In every canvas ctx.font assignment, replace:
//   ${N * dpr}px
// with:
//   ${Math.round(N * dpr * _fs)}px
//
// Example:
//   ctx.font = `700 ${Math.round(11 * dpr * _fs)}px "Inter",sans-serif`;
```
 
### Canvases HTML — required ARIA attributes
 
Each canvas must have a visible heading with an `id`, a
`role="img"` with `aria-labelledby` pointing to that heading,
and `aria-describedby` pointing to a `.sr-only` paragraph
that is updated dynamically.
 
```html
<div class="graph-title" id="myGraphTitle">Graph Title</div>
<canvas id="myCanvas"
        role="img"
        aria-labelledby="myGraphTitle"
        aria-describedby="myGraphDesc"
        style="aspect-ratio:1/1;"></canvas>
```
 
The description element must live in a live region so updates
are announced by screen readers without requiring focus:
 
```html
<!-- Place once, below the canvas row -->
<section class="sr-only" id="graphsDesc"
         aria-live="polite" aria-atomic="true">
  <p id="myGraphDesc">Initial description.</p>
  <!-- add one <p> per canvas -->
</section>
```
 
Update descriptions in JS inside `redraw()`:
 
```js
const $myGraphDesc = document.getElementById('myGraphDesc');
 
function updateGraphDesc(){
  // Generate plain-language equivalent of what the canvas shows.
  // Cover: what curves/lines appear, where they intersect,
  // key values (price, quantity, profit), and what it means.
  $myGraphDesc.textContent = `[Full description of current state]`;
}
 
function redraw(){
  _fs = Math.max(0.75, Math.min(2.5,
    parseFloat(getComputedStyle(document.documentElement).fontSize) / 16));
  drawCanvas();
  updateGraphDesc(); // always call this
}
```
 
---
 
## Interactive Controls — Required ARIA Patterns
 
### Toggle / selector button groups
 
```html
<div class="shock-group" role="group" aria-label="Select an option">
  <button class="option-btn" aria-pressed="false">Option A</button>
  <button class="option-btn" aria-pressed="false">Option B</button>
</div>
```
 
Keep `aria-pressed` in sync via JS:
 
```js
const ALL_BTNS = [/* button refs */];
 
function selectOption(key){
  ALL_BTNS.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  const chosen = map[key];
  chosen.classList.add('active');
  chosen.setAttribute('aria-pressed', 'true');
}
 
function reset(){
  ALL_BTNS.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
}
```
 
### Dynamic status / phase text
 
Wrap any region that updates dynamically in an `aria-live`
container so screen readers announce changes without requiring
the user to move focus:
 
```html
<div id="phaseStrip" aria-live="polite" aria-atomic="true">
  <!-- updated by JS -->
</div>
```

 
## Course labs homepage
 
Each course has a labs index page that lists every lab as a card,
grouped into `<section class="section">` blocks by topic:
 
| Course   | File                                  |
|----------|---------------------------------------|
| ECON 002  | `/classes/econ002/labs/index.html`   |
| ECON 104A | `/classes/econ104a/labs/index.html`  |
| ECON 104B | `/classes/econ104b/labs/index.html`  |
 
**Every time a new lab is created, add a tile for it to the matching
course's labs homepage in the same pass.** Do not leave this for later.
 
### When the topic section already exists
 
Append a new `.tile` inside the topic's existing `.grid`:
 
```html
<div class="tile">
  <h3>[Human-Readable Lab Name]</h3>
  <div class="tile-desc">[One- or two-sentence description of what the
  student does in the lab.]</div>
  <a href="[folder-name]/">Open Lab &rarr;</a>
</div>
```
 
Use a trailing-slash relative href (`folder-name/`) — never an
absolute `/classes/...` path — so the link works regardless of how
the site is served.
 
### When the topic section does not yet exist
 
Add a new section immediately after the last existing one (and before
the `.ada-notice` block):
 
```html
<section class="section">
  <h2>[Topic Name]</h2>
  <div class="grid">
    <div class="tile">
      <h3>[Lab Name]</h3>
      <div class="tile-desc">[Description.]</div>
      <a href="[folder-name]/">Open Lab &rarr;</a>
    </div>
  </div>
</section>
```
 
Topic ordering should follow the course syllabus order
(e.g. "General Equilibrium" → "Welfare Economics" → "Externalities").
Inside a section, order tiles in the sequence students would
encounter the material.
 
### Pre-completion checklist additions
 
In addition to the standard WCAG and discussion-compatibility
checklists, verify:
 
- [ ] A tile for the new lab exists in `classes/econ[N]/labs/index.html`
      under the correct topic section
- [ ] The tile's `<h3>` matches the lab's `LAB_LABEL`
- [ ] The tile's `<a>` href is a relative path ending in `/`
- [ ] If the topic section is new, it is positioned in syllabus order
      and uses the same `<section class="section">` / `<h2>` / `.grid`
      markup as the existing sections
---
 
## Discussion Scripts
 
### Script load order
 
Discussion labs require jsPDF (for PDF export) in addition to the
three standard assets. Load scripts in this order:
 
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="/assets/session.js"></script>
<script src="/assets/discussion-modal.js"></script>
<script src="/assets/discussion-pdf.js"></script>
<script>
(function(){
'use strict';
/* lab JS */
})();
</script>
```
 
Non-discussion labs omit the jsPDF tag.
 
 
### Creating a new discussion week
 
1. Copy `classes/econ002/discussion/week-template.html` to a new
   folder, e.g. `week-03/index.html`.
2. Edit **only** the config block at the top of the `<script>`:
   - Set `WEEK_LABEL` (e.g. `'Week 3 — GDP & Measurement'`)
   - Replace the `LABS` array entries with the labs for that week
3. Add a card for the new week to `discussion/index.html`.
Everything else — HTML structure, CSS, modal, PDF, polling — is
identical across all week pages and requires no editing.
 
 
---
 
## Accessibility — WCAG 2.1 Level AA
 
All files must comply with WCAG 2.1 Level AA (required by the
ADA Title II rule for public universities). The patterns above
(skip link, sr-only, focus-visible, canvas ARIA, live regions,
rem fonts, _fs scaling) are the concrete implementation of this
requirement. The section below summarises what each pattern
satisfies and provides the pre-completion checklist.
 
### What each pattern covers
 
| Pattern | WCAG criterion |
|---|---|
| `<html lang="en">` | 3.1.1 Language of Page (A) |
| Descriptive `<title>` | 2.4.2 Page Titled (A) |
| Skip link → `#main-content` | 2.4.1 Bypass Blocks (A) |
| `<nav aria-label="...">` | 1.3.1 Info and Relationships (A) |
| `role="img"` + `aria-labelledby` on canvas | 4.1.2 Name, Role, Value (A) |
| `.sr-only` descriptions + `aria-live` | 1.1.1 Non-text Content (A) |
| Verified color token values | 1.4.3 Contrast Minimum (AA) |
| `rem` font sizes | 1.4.4 Resize Text (AA) |
| `_fs` canvas font scale | 1.4.4 Resize Text (AA) |
| Button border `#8c7f72` | 1.4.11 Non-text Contrast (AA) |
| `:focus-visible` rule | 2.4.7 Focus Visible (AA) |
| `aria-live` on status regions | 4.1.3 Status Messages (AA) |
| `aria-pressed` on toggle buttons | 4.1.2 Name, Role, Value (A) |
| `role="group"` + `aria-label` on button groups | 1.3.1 Info and Relationships (A) |
| `prefers-reduced-motion` | Good practice (2.3.3 AAA) |
| Color + secondary indicator (symbol/text) | 1.4.1 Use of Color (A) |
| Single-column reflow at ≤700 px | 1.4.10 Reflow (AA) |
 
### Pre-completion checklist
 
Run through this before marking any lab as done:
 
- [ ] `<html lang="en">` present
- [ ] `<title>` is descriptive
- [ ] Skip link is first focusable element in `<body>`
- [ ] `<main id="main-content">` present
- [ ] `<nav>` has `aria-label`
- [ ] All text contrast ratios verified against the token table
      (do not use lighter color values than those listed)
- [ ] All UI component borders ≥3:1 contrast on white
- [ ] All CSS font sizes in `rem`, not `px`
- [ ] `_fs` font-scale pattern present in any canvas lab
- [ ] All `<canvas>` elements have `role="img"` + `aria-labelledby`
      + `aria-describedby`
- [ ] Canvas descriptions update dynamically and live in an
      `aria-live="polite" aria-atomic="true"` section
- [ ] `:focus-visible` rule defined in CSS
- [ ] `aria-pressed` / `aria-expanded` / `aria-selected`
      kept in sync with visual state via JS
- [ ] Dynamic updates announced via `aria-live` or `role="status"`
- [ ] `prefers-reduced-motion` media query present
- [ ] Color-coded states have a secondary non-color indicator
      (text, symbol, border change, or +/− sign)
- [ ] Page tested with keyboard-only navigation (Tab, Shift+Tab,
      Enter, Space) before shipping
- [ ] Disabled components use the `disabled` HTML attribute
      (exempt from contrast requirements)
### Auditing existing labs
 
To audit and fix an existing lab, start a session with the
following prompt (replace the path):
 
---
 
Audit the file at [FILE_PATH] for WCAG 2.1 Level AA compliance —
the standard required by the ADA Title II rule.
 
Work in three steps:
 
STEP 1 — READ AND AUDIT
Read the full file. Check every item below and record PASS,
FAIL, or N/A for each.
 
LEVEL A
  1.1.1  Every canvas/img/non-text element has a programmatic
         text alternative (role="img" + aria-labelledby/describedby,
         or alt="..."). Canvas content that changes dynamically must
         have an equivalent description that updates with it.
  1.3.1  Information conveyed visually is also in DOM structure.
  1.4.1  Color is not the only means of conveying information.
         Every color-coded state has a secondary non-color indicator.
  2.1.1  All functionality is operable by keyboard alone.
  2.4.1  A skip link exists as the first focusable element in
         <body>, pointing to the main landmark.
  2.4.2  <title> is present and descriptive.
  3.1.1  <html lang="..."> is set.
  4.1.2  Every interactive element has an accessible name, role,
         and dynamic state (aria-pressed, aria-expanded,
         aria-selected, disabled) communicated programmatically.
 
LEVEL AA
  1.4.3  Normal text ≥4.5:1 contrast. Large text (≥18pt or
         ≥14pt bold) ≥3:1. Compute actual ratios for every
         foreground/background color pair used for text.
  1.4.4  CSS font sizes use rem not px. Canvas text multiplies
         by _fs derived from getComputedStyle(document
         .documentElement).fontSize.
  1.4.10 Content reflows at 320px viewport without horizontal
         scrolling.
  1.4.11 UI component boundaries have ≥3:1 contrast against
         adjacent color. Disabled components are exempt.
  2.4.7  A visible :focus-visible indicator is defined in CSS.
  4.1.3  Status messages and dynamic updates are announced via
         aria-live or role="status"/"alert".
 
STEP 2 — REPORT
List every FAIL with: WCAG criterion number and name, which
element or rule fails, and measured value where applicable
(e.g., contrast ratio).
 
STEP 3 — FIX EVERYTHING
Implement all fixes using the patterns in CLAUDE.md exactly —
verified colors, required CSS block, HTML patterns, canvas
font scaling. After applying all fixes, confirm each failing
criterion from Step 2 is now resolved.
 
---
 
### Important caveats
 
WCAG compliance cannot be fully certified through code review
alone. Before making a formal compliance claim, also:
1. Run the page through axe-core or WAVE (automated scanner)
2. Test with NVDA + Firefox and VoiceOver + Safari
3. Have a qualified accessibility consultant review it
4. Publish an accessibility statement with a contact for
   accommodation requests
---
 
# CLAUDE.md — ECON 002 Discussion Section Decks
 
## What these are
 
Self-contained HTML slide decks for the discussion section of ECON 002
(principles of macroeconomics). The lecture is separate; the
discussion section is run by a TA and exists to reinforce **critical thinking
and qualitative analysis**, not primarily problem-solving. Each deck drives one
discussion (~50–75 min) and is a single `.html` file with inline CSS and JS —
no build step, no external dependencies, no network calls. It must open by
double-click and run offline, and it's hosted as a static page on GitHub Pages.
 
## The pedagogical spine (do not deviate)
 
Every deck is built around **write-first, reveal-second**. The student commits
reasoning on their own paper before any answer appears. The TA drives; the slides
never auto-advance an answer. This is the whole point — preserve it in every unit.
 
The recurring slide *types*, which should reappear in each new deck:
 
- **Section dividers** — dark navy full-bleed slide opening each part, with a
  "Part N of M" eyebrow and a breadcrumb trail (`LM ✓ → IS → …`) showing progress.
- **Predict slides** (`.predict`, red) — ask students to commit an intuition
  *before* computing. Always phrased as a numbered Question.
- **Prompt slides** (`.prompt`, blue) — a "write" task, numbered Question.
- **Reveal blocks** (`.reveal`, gold) — the answer, uncovered by a button press
  after students have committed. Never visible on load.
- **Diagnose slides** — a silent poll: 2–3 numbered sentences, one subtly flawed.
  Students pick a number on paper/hands, then the TA reveals which is wrong and
  *why the reasoning* fails (not just that the conclusion is wrong). Prefer flaws
  that are "right answer, wrong reasoning" — those build the most transferable skill.
- **Quick-check polls** — multiple choice with a revealable correct option.
- **Animated graph slides** — a "Play the shock / rate cut" button sweeps a
  parameter and rides dots along fixed curves; a "Reset" returns to start.
- **Static shift diagrams** — a "Show the shift" button reveals the second curve,
  new equilibrium, guides, and axis arrows all at once.
- **Close slide** — a fill-in-the-blank sentence (`"____ because ____"`) that
  forces students to state the unit's core relationship in their own words.
Number the Questions continuously through the deck (Q1, Q2, …). Keep a running
"throughline" the TA can point back to — state it on the divider trail and restate
it in a synthesis slide near the end.
 

## Visual system — reuse verbatim
 
Use these exact CSS custom properties. Do not introduce new colors without reason.
 
    --ink:#14243A; --accent:#1F4E79; --accent-soft:#8FAADC;
    --paper:#F6F4EE; --paper-line:#E4E0D5;
    --gold:#8A5900; --gold-soft:#FBF1DC;
    --red:#C0392B; --grey:#5A5F66; --chalk:#FbFaF7;
    --mono:'Iosevka','SFMono-Regular',ui-monospace,'Cascadia Code',Menlo,Consolas,monospace;
 
- Body type is Georgia/serif; labels, equations, chains, and code use the mono stack.
- Color meaning is fixed: **blue = accent/prompts/"model A/flat"**, **red =
  "model B/steep"/the flaw/danger**, **gold = reveals**, **navy = dividers**.
- Reusable component classes already defined: `.slide`, `.divider`, `.eyebrow`,
  `.titlerule`, `.lede`, `.model`/`.models` (equation cards), `.prompt` `.reveal`
  `.predict` (colored callout boxes), `.cue` (the small uppercase label inside a
  box), `.chain` (mono causal-chain pill), `.poll`/`.poll-opt`, `.diag`/`.diag-opt`,
  `.condrow`/`.condcard` (the 3-across condition cards), `.readout`, `.btn`
  (+`.btn.ghost`). Reuse these rather than inventing new ones.
- Causal chains render as mono pills with arrows, e.g.
  `G↑ → PE↑ → U.I.↓ → Y↑ → r↑ → I↓`. Keep this notation across units.
## Graphs
 
- Hand-authored inline SVG, `viewBox` coordinates, no plotting library.
- Every graph needs a descriptive `role="img"` + `aria-label` that states what the
  diagram *shows and concludes*, in plain language.
- Animations: a `place(param)` function computes geometry from the actual
  equations and moves dots/guides; a cosine ease (`0.5-0.5*cos(π·p)`) over ~2600ms;
  elements that only make sense at the end start at `opacity:0` and fade in.
- Always honor `prefers-reduced-motion`: skip the sweep and jump straight to the
  finished state (there's a `reduced` branch in every animation — keep it).
- Keep numbers pedagogically clean and consistent (the deck uses M/P=1000,
  multiplier m=2.5, the 10×-sensitivity A vs B contrast). Reuse round, legible
  values so the arithmetic stays doable in a student's head.
## Navigation & structure (keep as-is)
 
- One `<section class="slide">` per slide inside `<div class="deck">`.
- Arrow keys / PageUp-Down / space advance; `F` toggles fullscreen; on-screen
  prev/next and a slide counter in the fixed `.chrome` bar; a top progress fill.
- Each slide carries `data-section="Discussion N · <Part>"`; the footer label reads
  from it. **Update the slide counter denominator and `data-section` values for the
  new unit** — the recovered file hardcodes "Discussion 1"; a new deck should say
  "Discussion 2", etc.
- The JS uses event delegation on data-attributes (`data-reveal`,
  `data-reveal-svg`, `data-poll-reveal`, `data-diag-reveal`, `data-cond`). Add new
  interactive elements by using these same hooks rather than writing bespoke handlers.
## Accessibility (non-negotiable, WCAG 2.1 AA)
 
- Visible keyboard focus on all interactive elements (`:focus-visible` outline).
- Live regions (`aria-live="polite"`) on animation readouts and the slide counter.
- Never encode meaning by color alone — pair it with a label, symbol, or line style
  (the deck uses ✓/✗, solid/dashed, and text labels alongside color).
- rem-based font sizing; content scrolls rather than clips if a slide overflows.
## When building a new unit
 
1. Copy the structural skeleton and CSS from the existing deck unchanged.
2. Swap in the new unit's models, equations, chains, and graphs — keeping the
    slide-type sequence (divider → read equations → predict → compute → animate →
    punchline → quick-check → diagnose → close).
3. Renumber Questions and update `data-section`, the "Part N of M" eyebrows, the
    breadcrumb trail, and the slide-count denominator.
4. Preserve the write-first/reveal-second discipline and the reasoning-focused
    answer text. Content changes; the pedagogy and the look do not.
## Standard Header / Footer CSS
 
```css
.page-header{border-bottom:1px solid var(--line);
  background:linear-gradient(180deg,rgba(255,255,255,.75),
  rgba(255,255,255,0));}
.container{max-width:1160px;margin:0 auto;padding:18px;}
.crumbbar{margin:8px 0 10px;}
.crumb-link{color:var(--accent);text-decoration:none;
  font-weight:800;font-size:0.8125rem;}
.crumb-link:hover{text-decoration:underline;}
.header-inner{padding:22px 0 14px;}
.kicker{font-size:0.75rem;letter-spacing:.08em;
  text-transform:uppercase;color:var(--muted);margin-bottom:6px;}
h1{font-family:var(--font-serif);font-size:2rem;
  line-height:1.1;margin:0 0 8px;}
.sub{margin:0;color:var(--ink-2);line-height:1.55;
  max-width:80ch;font-size:0.9375rem;}
.lab-wrap{max-width:1100px;margin:0 auto;padding:18px;}
.footer-inner{display:flex;justify-content:space-between;
  flex-wrap:wrap;gap:8px;font-size:0.75rem;color:var(--muted);
  padding-top:12px;border-top:1px solid var(--line);margin-top:24px;}
.hidden{display:none!important;}
```
 
---
 
## Standard Graph Card CSS
 
```css
.canvas-row{display:grid;grid-template-columns:1fr 1fr;
  gap:14px;margin-bottom:14px;}
@media(max-width:700px){.canvas-row{grid-template-columns:1fr;}}
.graph-card{background:var(--panel);border:1px solid var(--line);
  border-radius:18px;padding:16px;box-shadow:var(--shadow);}
.graph-title{font-size:0.75rem;font-weight:800;color:var(--accent);
  text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;}
.canvas-wrap{position:relative;width:100%;border-radius:10px;
  overflow:hidden;background:rgba(246,242,234,.45);
  border:1px solid var(--line);}
.canvas-wrap canvas{display:block;width:100%;height:100%;}
```
 
---
 
## Standard Button CSS
 
```css
/* Default button border #8c7f72 = 3.53:1 on white (WCAG 1.4.11 ✓) */
.option-btn{padding:8px 14px;border-radius:10px;
  border:1.5px solid #8c7f72;background:var(--panel);
  font-family:var(--font-sans);font-size:0.8125rem;font-weight:700;
  color:var(--ink-2);cursor:pointer;transition:all .12s;}
.option-btn:hover:not(:disabled){border-color:var(--accent);
  background:rgba(47,93,124,.07);color:var(--accent);}
.option-btn:disabled{opacity:.38;cursor:not-allowed;}
 
.primary-btn{padding:10px 22px;border-radius:12px;border:none;
  background:var(--accent);color:#fff;font-family:var(--font-sans);
  font-size:0.875rem;font-weight:700;cursor:pointer;
  transition:background .12s;white-space:nowrap;}
.primary-btn:hover{background:#264d68;}
.primary-btn:disabled{opacity:.4;cursor:not-allowed;}
```
 
---
 
## Instructions Dropdown
 
Labs may include a collapsible instructions box below the subtitle in the
`<header>`. Use a `<details>` element with these exact classes — the CSS
and markup are standardized across all labs.
 
### CSS (add to `<style>` block)
 
```css
.instructions-box{background:var(--panel);border:1px solid var(--line);
  border-radius:14px;margin-top:8px;overflow:hidden;
  box-shadow:var(--shadow);max-width:80ch;}
.instructions-box summary.instructions-toggle{list-style:none;
  display:flex;align-items:center;gap:8px;padding:12px 18px;
  cursor:pointer;font-size:0.8125rem;font-weight:700;
  color:var(--accent);text-transform:uppercase;letter-spacing:.07em;
  user-select:none;}
.instructions-box summary.instructions-toggle::-webkit-details-marker{display:none;}
.instructions-box summary.instructions-toggle::before{
  content:'▶';display:inline-block;font-size:0.625rem;transition:transform .18s;}
.instructions-box[open] summary.instructions-toggle::before{transform:rotate(90deg);}
.instructions-body{padding:8px 20px 18px;border-top:1px solid var(--line);
  font-size:0.875rem;color:var(--ink-2);line-height:1.6;}
.instructions-body p{margin:8px 0;}
.instructions-body ol{margin:8px 0;padding-left:22px;}
.instructions-body li{margin-bottom:6px;}
.instructions-body strong{color:var(--ink);}
```
 
### HTML (place after `.sub` paragraph, inside `.header-inner`)
 
```html
<details class="instructions-box">
  <summary class="instructions-toggle">Instructions</summary>
  <div class="instructions-body">
    <p>[One-paragraph overview of what the student will practice.]</p>
    <p>You will be asked to answer the following questions:</p>
    <ol>
      <li><strong>[Question 1 title.]</strong> [One-sentence description.]</li>
      <li><strong>[Question 2 title.]</strong> [One-sentence description.]</li>
    </ol>
    <p>For each step, enter your answer and click <strong>Check Answer</strong>.
    If your answer is incorrect, hints and the worked solution are available.</p>
  </div>
</details>
```
 
---
 
## Resize Handler Pattern
 
```js
let _resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(_resizeTimer);
  _resizeTimer = setTimeout(redraw, 80);
});
```
 
Always call `generateParams()` and `redraw()` once at the bottom
of the script (after all function definitions) to initialize.

---

# Course Notation — ECON 002

Every ECON 002 lab, discussion deck, exam question and review app
question uses this notation, matching the lecture notes. When a unit
chat settles a new notation decision, add it here in the same pass.
If a lab or deck disagrees with this list, this list wins.

## Causal chains

- Arrows and up/down marks: `G↑ → PE↑ → U.I.↓ → Y↑`.
- Unplanned inventory investment is always written `U.I.` (with both
  periods).
- Monetary chains go straight from M to r. Do **not** use M/P (real
  money balances) anywhere:
  - `M↑ → r↓ → I↑ → PE↑ → U.I.↓ → Y↑`
  - `P↑ → P×L(r,Y)↑ → r↑ → I↓ → PE↓ → U.I.↑ → Y↓`
  - `G↑ → PE↑ → U.I.↓ → Y↑ → P×L(r,Y)↑ → r↑`
- The Fed's reserve-ratio chain: `IOR↑ → rr↑ → m̂↓ → M↓`.

## Symbols

| Symbol | Meaning |
|---|---|
| `Y` | GDP: output, income, expenditure |
| `C`, `I`, `G`, `NX`, `T` | consumption, investment, government purchases, net exports, taxes |
| `PE` | planned expenditure, `PE = C + I + G` |
| `MPC` | marginal propensity to consume |
| `C₀` | autonomous consumption, `C = C₀ + MPC×(Y − T)` |
| `r` | interest rate |
| `M` | money supply (M1). The required reserve ratio is zero. |
| `R`, `D`, `rr` | reserves, deposits, reserve ratio `rr = R/D` |
| `m̂` | money multiplier, `m̂ = 1/rr`, and `M = m̂ × R` |
| `IOR` | interest on reserves |
| `P×L(r,Y)` | money demand. Always write `L(r,Y)` with its arguments: a bare `L` means labor. |
| `K`, `L` | capital, labor; `Y = F(K,L)` |
| `MP_L`, `MP_K` | marginal products of labor and capital |
| `W`, `R` (Unit 6), `W/P`, `R/P` | nominal wage, rental rate, real wage, real rental rate; `MP_L = W/P` |
| `Ȳ` | natural rate of output (potential GDP) |
| `SRAS`, `LRAS`, `AD` | short-run and long-run aggregate supply, aggregate demand |

## Equations and multipliers

- Interest rate rule (IR curve): `r = cP + dY − eM`, with c, d, e positive.
- Fed rule: `r = aY + bP + fZ`.
- Government purchases multiplier: `ΔY/ΔG = 1/(1 − MPC)`.
- Tax multiplier: `ΔY/ΔT = −MPC/(1 − MPC)`.

## The running goods-market model (Units 7, 8)

`C = 100 + 0.5(Y − T)`, `I = 100 − 10r`, `G = 100`, `T = 50`, `r = 5`
gives `Y = 450`. Reuse these numbers when a question refers to "our
model".

---

# ECON 002 Review App

A study app where students answer short questions on each section of
the lecture notes and get told exactly what to review. Read this whole
section before changing anything in `/classes/econ002/review/`.

## How it is used

- **Since last class.** The student picks a unit (default: the newest
  live unit), ticks the notes sections covered in the last lecture, and
  answers up to 10 questions (about 10–15 minutes). After "Start", a
  "Before you start: review your notes" screen lists the ticked notes
  sections (cited as text; the notes are on Canvas) and asks the student
  to reread them; "I’m ready. Start" begins the questions and "Change
  sections" goes back. Exam review has no such screen.
- **Exam review.** The student ticks whole units, or opens a unit to
  tick single sections, and picks a length: 10, 20 or 30 questions
  (about 10–15, 20–30 or 30–45 minutes).
- **At most one `commit_compare` question per session**, in both modes,
  because it takes the longest (2–3 minutes).
- After every question, the student sees right or wrong, the reasoning,
  and where to review. At the end of a session, a report lists every
  section practiced, weakest first, with what to study for each.
- **Nothing is remembered between visits.** Every session starts fresh.
  The report (on screen, and as a PDF the student can save or share)
  is the only record. See "No stored data".

## Who it is for

Students are not comfortable with technology. So:

- One main action per screen, with a big, clearly labeled button.
- No sign-up, no setup and no settings needed to start.
- Plain words in the interface: "Check", "Next", "See what to review".
  No jargon such as "localStorage", "session" or "export".
- Phone first. Tap targets at least 44×44 px. Nothing needs dragging.
- There is no Settings screen, no backup and no "erase my data" —
  there is nothing to manage.

## Privacy (FERPA) — never break these

- **Nothing is stored and nothing is sent.** All state lives in
  JavaScript variables for the current page only.
- No accounts, names, student IDs, emails, analytics or tracking. The
  only network requests are Google Fonts and jsPDF from cdnjs, as in
  the labs.
- A short line on the home screen says: "Nothing is saved. When you
  leave this page your answers are gone, so save or share your report
  at the end if you want to keep it."
- The report PDF is made on the device and shared or downloaded by
  the student. It contains no name or ID.

## Files

```
classes/econ002/review/
  index.html            app shell: markup, CSS, the unit <script> list
  engine.js             all app logic (only the engine prompt edits this)
  units/
    unit-00-demo.js     demo unit, loaded only with ?demo
    unit-01.js … unit-11.js
```

- Each unit is one file that calls `REVIEW.registerUnit({...})`.
- `index.html` has one clearly marked block of unit `<script>` tags in
  syllabus order. **Adding a unit = adding its file plus one line in
  that block.** Never edit `engine.js` to add a unit.
- A unit that is not in the block does not appear anywhere.
- Load jsPDF from
  `https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js`.
- Use the lab design tokens, the required CSS block, the standard
  header/footer, and a breadcrumb back to `/classes/econ002/`.

## Unit file format

```js
REVIEW.registerUnit({
  unit: 9,                                   // syllabus number, 1–11
  title: "Money and Monetary Policy",        // as in the notes
  goals: [
    { id: "U9-G1", text: "Explain the three functions of money." }
  ],
  sections: [                                // as numbered in the notes
    { id: "U9-S1.1", label: "1.1 What is Money?" },
    { id: "U9-S5.1", label: "5.1 What Changes the Interest Rate?" }
  ],
  resources: {                               // the only things that get links
    labs:  { "money-creation": { title: "You Are the Bank",
             url: "/classes/econ002/labs/money-creation/" } },
    decks: { "disc-09": { title: "Discussion 9: Money",
             url: "/classes/econ002/discussion/week-09/" } }
  },
  questions: [ /* see below */ ]
});
```

### Fields on every question

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Permanent ID, `U9-Q001` style. See "IDs never change". |
| `type` | yes | One of the nine types below. |
| `section` | yes | A section `id` from this unit. Its notes section is always shown as the place to review. |
| `goals` | yes | One or more goal `id`s from this unit. |
| `prompt` | yes | The question. Plain text plus `<sub>`, `<sup>`, `<strong>`, `<em>` only. |
| `explanation` | yes | 1–3 sentences on the *reasoning*, shown after every answer. |
| `review` | no | `{ ps: ["Problem Set 8, Question 3"], labs: ["money-creation"], decks: ["disc-09"] }`. `ps` is plain text (problem sets are on Canvas). `labs` and `decks` are keys in `resources`. |
| `extraNotes` | no | More notes sections to cite, as text: `["Unit 10 notes, Section 1.2"]`. |
| `units` | connect only | Every unit the question draws on, e.g. `[8, 10]`. |
| `retired` | no | `true` hides the question without deleting it, and keeps its ID from being reused. |

Lecture notes and problem sets are on Canvas, so they are cited as
text only ("Unit 9 notes, Section 5.1: What Changes the Interest
Rate?", "Problem Set 8, Question 3"), never linked. Only labs and
discussion decks get links.

### The nine question types

| `type` | What the student does | Extra fields |
|---|---|---|
| `fill_blank` | Fills each `{1}`, `{2}` … in the prompt by tapping a word in a word bank (default) or typing. | `blanks: [{ accept: ["fiat"] }]`, `bank: [...]` (omit to type), `wrong: { "commodity": "feedback" }` |
| `classify` | Puts each item into a category ("classify the person"). Each item has a row of category buttons. | `categories: [...]`, `items: [{ text, answer, why }]` |
| `calculation` | Types a number. Commas, `$` and `%` are ignored. | `answer`, `tolerance` (absolute, default 0), `prefix`, `suffix`, `commonWrong: [{ value, feedback }]`, `solution: ["step", "step"]` |
| `name_type` | Picks the term that names what is described. | `choices: [{ text, correct, feedback }]` |
| `predict_direction` | Marks each variable ↑, ↓ or no change. | `rows: [{ label: "rr", answer: "up"/"down"/"same", why }]` |
| `tap_graph` | Taps a labeled point on a graph (e.g. the new equilibrium). | `graph` (see below), `targets: [{ id: "B", at: [5,7], feedback }]`, `answer: "B"` |
| `spot_flaw` | Picks the one statement whose reasoning is wrong. | `statements: [{ text, flawed }]`. The explanation says why the *reasoning* fails. |
| `connect_units` | Multiple choice linking two or more units. | `choices` as in `name_type`, plus `units` |
| `commit_compare` | Writes an answer, taps "Show answer", then rates themselves "Got it", "Partly" or "Missed it". | `modelAnswer`, `lookFor: ["point", "point"]` |

- Choice-based types have exactly one correct choice. Every wrong
  choice has its own `feedback` explaining why it is tempting and why
  it is wrong. Choices are shuffled on each showing.
- `graph` format:
  `{ x: { label: "Money (M)", max: 10 }, y: { label: "Interest Rate (r)", max: 10 },
     curves: [{ label: "P×L(r,Y₁)", points: [[1,9],[9,1]], style: "solid" }] }`.
  Every curve is a straight line through its listed points; a vertical
  line repeats its x. The engine draws it as inline SVG.
  An axis starts at 0 unless it gives `min` (e.g. `{ label: "Quantity",
  min: 4, max: 14 }`); the engine then marks that axis with a break.
  Use `min` to zoom in when targets would sit too close to tap apart.
- Values on the axes: the engine draws a dashed guide from every target
  and marked point to both axes and writes its values there. List
  extra axis values with `ticks`, e.g. `y: { label, max: 10, ticks: [8] }`.
  Set `values: false` on a graph whose axes have no meaningful numbers
  (a business-cycle sketch).
- Marked points: `marks: [{ id: "C", at: [8, 6] }]` draws a labeled dot
  that is not an answer choice. Every point a prompt names ("you are at
  point C", "equilibrium E") must be on the graph, as a target or a mark;
  `id` may be left out for an unnamed point.
- Any question type may carry a `graph`; outside `tap_graph` it is shown
  as a figure under the prompt and has `marks` but no `targets`. Give a
  figure to every question whose prompt uses numbers from a graph in the
  notes, but never mark the point that is the answer.
- `?selftest` checks that every curve point, target, mark and tick lies
  within the axes, that values on an axis don't run into each other, and
  that no two targets are closer than 44 px on a phone.

### Question IDs

- Every ID is unique within the app. Never reuse an ID, even for a
  retired question; new questions take the next unused number in that
  unit.
- Because nothing is stored, editing, retiring or removing a question
  never breaks anything for students. Keep IDs stable anyway so chat
  drafts, prompts and the instructor's notes keep pointing at the same
  question.

## Scoring and feedback

Everything is worked out from the **current session only**.

- Only the **first try** at a question counts. Missed questions come
  back once at the end of the session, unscored.
- Self-ratings count: Got it = 1, Partly = 0.5, Missed it = 0.
- Strength of each section practiced (and of each goal) = its average
  first-try score in this session, shown with the count, e.g.
  "2 of 3 right":
  - 80% or more: "Strong ✓"
  - 50–79%: "Getting there ~"
  - under 50%: "Review this ✗"

  Always show the words and symbol, never color alone.
- Choosing questions for a session: give every chosen section at least
  one question if the length allows, then spread the rest evenly, at
  random within each section, mixing question types where possible. No
  more than one `commit_compare` question per session. No repeats
  within a session, and never a retired question. A
  `connect_units` question is eligible when its `section` is chosen and
  every unit in its `units` list is live. Because nothing is
  remembered, a new session may repeat questions from an earlier visit;
  that is fine.
- After each answer, show:
  1. "Correct ✓" or "Not quite ✗"
  2. the feedback for what they chose
  3. the explanation
  4. a "Review" line: notes section, problem set questions, lab and
     deck links
- End-of-session report, on screen and as a PDF:
  - date, mode, units and sections practiced, score
  - each section with its strength
  - "What to review": every section practiced, weakest first, strong
    sections included. For each, the notes section, problem set
    questions, labs and decks (resources from missed questions first),
    with no duplicates
- **Save / Share report** button: builds the PDF with jsPDF and opens
  the phone's share sheet (Web Share API with files). Where sharing
  isn't available, it downloads the file instead. File name:
  `ECON002-review-YYYY-MM-DD.pdf`.

## No stored data

- Do **not** use `localStorage`, `sessionStorage`, IndexedDB, cookies,
  the Cache API or a service worker. Assume anything stored would be
  erased.
- All session state lives in memory. Reloading or closing the page ends
  the session.
- While a session is in progress (from the first answer until the
  report shows), add a `beforeunload` handler so the browser asks
  before leaving. Remove it once the report is on screen.
- The report screen leads with **Save / Share report** and says
  "This report disappears when you leave this page."

## Accessibility (in addition to the lab rules)

- Every question type works by keyboard alone. There is no dragging
  anywhere.
- Graph targets are real `<button>`s placed over the SVG, named
  "Point B" and so on. The SVG has `role="img"` and an `aria-label`
  describing the curves.
- After "Check", move focus to the result heading. Announce the result
  in a `role="status"` region.
- Right and wrong are shown with text and a symbol (✓ ✗), not color
  alone.

## Self-test

`index.html?selftest` checks every loaded unit and lists any problems
on the page:

- duplicate IDs
- a `section`, `goal`, `labs` or `decks` key that doesn't exist
- a goal or section with no questions
- a choice-based question without exactly one correct answer
- a `tap_graph` answer that isn't one of its targets
- a `calculation` without a numeric answer
- a `classify` item whose answer isn't one of its categories

## Per-unit checklist

Before a unit counts as done:

- [ ] Every goal in `goals` has at least 2 live questions.
- [ ] Every section in `sections` has at least 1 live question, and
      most have 4–8.
- [ ] Each section uses at least 2 question types.
- [ ] Every answer matches the lecture notes and every number has
      been recomputed.
- [ ] Notation matches "Course Notation — ECON 002".
- [ ] Section labels match the notes' numbering and titles.
- [ ] Lab and deck URLs open the right page. Problem set references
      name the right question.
- [ ] `?selftest` reports no problems.
- [ ] The unit's line is in the `index.html` script block, in syllabus
      order.
- [ ] No question ID is reused.
