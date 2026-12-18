// app.js — Capital, Labor or Neither?
// Practice lab: one item at a time, one tap-to-answer question, no score,
// unlimited tries. Items are drawn at random from a shuffled deck, so no
// item repeats until every item has been shown.
//
// The model (choices, feedback, deck) is pure and is also exposed as
// CL_MODEL so it can be checked outside the browser.

(function (root) {
  'use strict';

  const LAB_LABEL = 'Capital, Labor or Neither?';

  // ════════════════════════════════════════════════════════════════════
  //  MODEL
  // ════════════════════════════════════════════════════════════════════
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
                                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const QUESTION = 'Is this capital, labor, or neither?';

  // Fixed order, never shuffled.
  const CHOICES = [
    { key: 'K', text: 'Capital (K)' },
    { key: 'L', text: 'Labor (L)' },
    { key: 'N', text: 'Neither' }
  ];

  // Feedback for a wrong choice when the item has no trap for it.
  const GENERAL = {
    K: 'Capital is the set of tools workers use. Is this a tool someone works with?',
    L: 'Labor is the time people spend working. Is this time spent working?',
    N: 'Is this a tool workers use, or the time they spend working? Either one is a factor of production.'
  };

  // Feedback for tapping `key` on `item` → { correct, text }
  function feedback(item, key) {
    if (key === item.answer) return { correct: true, text: item.why };
    const trap = item.trap && item.trap[key];
    return { correct: false, text: trap || GENERAL[key] };
  }

  // Every item in random order, drawn from the end with pop(). The item
  // with id `lastId` (the one just shown) is never drawn first.
  function shuffledDeck(items, lastId, rand) {
    rand = rand || Math.random;
    const deck = items.slice();
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const top = deck.length - 1;
    if (top > 0 && deck[top].id === lastId) [deck[0], deck[top]] = [deck[top], deck[0]];
    return deck;
  }

  root.CL_MODEL = { LAB_LABEL, QUESTION, CHOICES, GENERAL, feedback, shuffledDeck };

  if (typeof document === 'undefined') return;   // model-only (Node checks)

  // ════════════════════════════════════════════════════════════════════
  //  APP
  // ════════════════════════════════════════════════════════════════════
  const $ = id => document.getElementById(id);
  const els = {
    newBtn: $('newBtn'), whyBtn: $('whyBtn'), whyBox: $('whyBox'),
    itemCard: $('itemCard'), itemHeading: $('itemHeading'), itemDesc: $('itemDesc'),
    qText: $('qText'), choices: $('choices'), feedback: $('feedback'),
    nextBtn: $('nextBtn')
  };

  const DATA = root.CL_DATA;
  if (!DATA || !Array.isArray(DATA.items) || !DATA.items.length) {
    els.itemDesc.textContent = 'ERROR: data.js did not load.';
    return;
  }
  const ALL = DATA.items;

  // ── State ──────────────────────────────────────────────────────────
  let current = null;   // item on screen
  let deck = [];        // items not yet shown in this round
  let answered = false; // current item answered correctly

  // ── Why? box ───────────────────────────────────────────────────────
  els.whyBtn.addEventListener('click', () => {
    const open = els.whyBox.classList.contains('hidden');
    els.whyBox.classList.toggle('hidden', !open);
    els.whyBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Items: random, no repeats until all have been shown ────────────
  function pickItem() {
    if (!deck.length) deck = shuffledDeck(ALL, current && current.id);
    return deck.pop();
  }

  function showItem(item) {
    current = item;
    deck = deck.filter(it => it.id !== item.id);
    els.itemDesc.textContent = item.desc;
    renderChoices();
  }

  // After New item / Next item: focus the new item's heading, so the
  // item is read out first and the question follows it.
  function nextItem() {
    showItem(pickItem());
    els.itemHeading.focus({ preventScroll: true });
    els.itemCard.scrollIntoView({ block: 'start' });
  }

  // ── Question ───────────────────────────────────────────────────────
  function renderChoices() {
    answered = false;
    els.qText.textContent = QUESTION;
    els.choices.innerHTML = CHOICES.map(c => `
      <button type="button" class="choice" data-k="${esc(c.key)}">
        <span class="choiceText">${esc(c.text)}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
        <span class="sr-only choice-sr"></span>
      </button>`).join('');
    els.feedback.innerHTML = '';
    els.nextBtn.classList.add('hidden');
  }

  function choiceBtn(k) { return els.choices.querySelector(`.choice[data-k="${k}"]`); }

  // ✓/✗ symbol + screen-reader text: never color alone.
  function markChoice(k, kind) {
    const b = choiceBtn(k);
    b.classList.add(kind);
    const ind = b.querySelector('.choice-indicator');
    ind.textContent = kind === 'correct' ? '✓' : '✗';
    ind.classList.add(kind);
    b.querySelector('.choice-sr').textContent =
      kind === 'correct' ? ' (correct answer)' : ' (your answer, not correct)';
    b.setAttribute('aria-disabled', 'true');
  }

  function handleChoice(k) {
    if (!current || answered) return;
    const b = choiceBtn(k);
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const fb = feedback(current, k);

    if (!fb.correct) {
      markChoice(k, 'incorrect');
      els.feedback.innerHTML = `<span class="tagBad">Not quite ✗</span> ${esc(fb.text)}`;
      return;
    }

    answered = true;
    markChoice(k, 'correct');
    els.choices.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-disabled', 'true'));
    els.feedback.innerHTML = `<span class="tagOK">Correct ✓</span> ${esc(fb.text)}`;
    els.nextBtn.classList.remove('hidden');
    els.nextBtn.focus();
  }

  els.choices.addEventListener('click', e => {
    const b = e.target.closest('.choice');
    if (b) handleChoice(b.dataset.k);
  });
  els.nextBtn.addEventListener('click', nextItem);
  els.newBtn.addEventListener('click', nextItem);

  // ── Start: ?item=<id> opens a given item (for instructors) ─────────
  // The first round's deck is built before the first item, so a
  // deep-linked item is taken out of it and not shown again that round.
  deck = shuffledDeck(ALL, null);
  const want = new URLSearchParams(location.search).get('item');
  showItem(ALL.find(it => it.id === want) || pickItem());
})(typeof window !== 'undefined' ? window : globalThis);
