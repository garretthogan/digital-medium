import './style.css';
import { TAROT_DECK, SPREADS, shuffleDeck, drawCards } from './tarot-data.js';
import { generateCardSVG } from './tarot-card-svg.js';

const app = document.querySelector('#app');
let state = { phase: 'deck', deckIndex: 0, spreadId: null, cards: [], deck: null, question: '' };

const DECK_CARDS = TAROT_DECK.map((c) => ({ ...c, isReversed: false }));

/** Infer a short topic phrase from the user's question for context-aware framing. */
function inferQuestionContext(question) {
  if (!question || typeof question !== 'string') return null;
  const q = question.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ');
  const topics = [
    { keys: ['career', 'job', 'work', 'employment', 'boss', 'colleague', 'promotion', 'profession'], phrase: 'your career' },
    { keys: ['love', 'relationship', 'partner', 'romance', 'dating', 'marriage', 'heart'], phrase: 'love and relationships' },
    { keys: ['money', 'financ', 'wealth', 'income', 'budget', 'pay'], phrase: 'finances' },
    { keys: ['health', 'wellness', 'body', 'healing', 'illness'], phrase: 'health' },
    { keys: ['decision', 'choice', 'choose', 'should i', 'whether'], phrase: 'this decision' },
    { keys: ['future', 'will i', 'what will', 'going to', 'ahead'], phrase: 'the future' },
    { keys: ['past', 'what happened', 'why did', 'before'], phrase: 'the past' },
    { keys: ['family', 'parent', 'child', 'sibling', 'home'], phrase: 'family and home' },
    { keys: ['spirit', 'purpose', 'path', 'calling', 'meaning'], phrase: 'your path' },
  ];
  for (const { keys, phrase } of topics) {
    if (keys.some((k) => q.includes(k))) return phrase;
  }
  return 'your situation';
}

/** Wrap a card meaning with context-aware phrasing when we have a question. */
function contextualizeMeaning(meaning, question) {
  if (!meaning) return '';
  const context = inferQuestionContext(question);
  if (!context) return meaning;
  return `Regarding ${context}, this suggests: ${meaning}`;
}

/** Symbolism: map card id prefix to thematic label for interpretation. */
function getCardSymbolism(card) {
  const id = (card?.id || '').toLowerCase();
  if (id.startsWith('major')) return 'archetypal life theme';
  if (id.includes('wands')) return 'energy, action, and inspiration';
  if (id.includes('cups')) return 'emotions, connection, and intuition';
  if (id.includes('swords')) return 'mind, truth, and challenge';
  if (id.includes('pentacles')) return 'material world, security, and growth';
  return 'symbolic guidance';
}

/** Build per-card position interpretations and a single summary (relationship + intuitive) for the bottom. */
function getPerCardInterpretations(cards, spreadId) {
  if (!cards?.length) return { perCard: [], summary: '' };
  const spread = SPREADS.find((s) => s.id === spreadId);
  const positions = spread?.positions ?? cards.map((_, i) => `Card ${i + 1}`);
  const byPosition = cards.map((card, i) => {
    const pos = positions[i] || `Position ${i + 1}`;
    return { pos, card };
  });

  const suitCounts = { major: 0, wands: 0, cups: 0, swords: 0, pentacles: 0 };
  cards.forEach((c) => {
    const id = (c.id || '').toLowerCase();
    if (id.startsWith('major')) suitCounts.major++;
    else if (id.includes('wands')) suitCounts.wands++;
    else if (id.includes('cups')) suitCounts.cups++;
    else if (id.includes('swords')) suitCounts.swords++;
    else if (id.includes('pentacles')) suitCounts.pentacles++;
  });
  const reversedCount = cards.filter((c) => c.isReversed).length;
  const dominant = Object.entries(suitCounts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])[0];
  const dominantLabel =
    dominant?.[0] === 'major'
      ? 'Major Arcana'
      : dominant?.[0] === 'wands'
        ? 'Wands'
        : dominant?.[0] === 'cups'
          ? 'Cups'
          : dominant?.[0] === 'swords'
            ? 'Swords'
            : dominant?.[0] === 'pentacles'
              ? 'Pentacles'
              : null;

  let relationship = '';
  if (dominantLabel && (dominant?.[1] ?? 0) >= 2)
    relationship += `The spread has a strong ${dominantLabel} presence, linking the cards around a common theme. `;
  if (reversedCount > 0)
    relationship +=
      reversedCount === cards.length
        ? 'All cards reversed suggests inner work and reflection are central. '
        : `${reversedCount} reversed card${reversedCount > 1 ? 's' : ''} indicate${reversedCount === 1 ? 's' : ''} internal or hidden influences. `;
  if (cards.length >= 2)
    relationship += `From ${byPosition[0].card.name} through ${byPosition[byPosition.length - 1].card.name}, the narrative moves from the ${byPosition[0].pos.toLowerCase()} toward the ${byPosition[byPosition.length - 1].pos.toLowerCase()}. `;

  const intuitive = [];
  if (suitCounts.major >= 2) intuitive.push('The major arcana emphasize a turning point or life theme.');
  if (suitCounts.cups >= 2) intuitive.push('The reading carries an emotional, relational quality.');
  if (suitCounts.swords >= 2) intuitive.push('Clarity and mental clarity are highlighted.');
  if (suitCounts.wands >= 2) intuitive.push('Energy and action are at the forefront.');
  if (suitCounts.pentacles >= 2) intuitive.push('Practical and material matters are in focus.');
  if (reversedCount >= cards.length / 2) intuitive.push('The overall impression suggests looking inward before acting.');
  if (intuitive.length === 0) intuitive.push('The cards together offer a cohesive message for your question.');
  const intuitiveText = intuitive.join(' ');
  const summary = (relationship + intuitiveText).trim();

  const perCard = byPosition.map(({ pos, card }) =>
    `In the ${pos} position, ${card.name} (${card.isReversed ? 'reversed' : 'upright'}) brings the symbolism of ${getCardSymbolism(card)}.`
  );
  return { perCard, summary };
}

/** Render interpretation as HTML (bold labels, plain text). */
function interpretationToHTML(text) {
  if (!text) return '';
  return text
    .replace(/\*\*([^*]+)\*\* — /g, '<strong>$1</strong> — ')
    .replace(/\n/g, '<br>');
}

function deckCardFaceHTML(card) {
  const svg = generateCardSVG(card, { width: 70, height: 120 });
  return `<div class="deck-card-art">${svg}</div><span class="deck-card-name">${card.name}</span>`;
}

function render() {
  if (state.phase === 'deck') {
    app.innerHTML = renderDeckViewer();
    bindDeckViewer();
    return;
  }
  if (state.phase === 'choose') {
    app.innerHTML = renderChooseSpread();
    bindSpreadButtons();
    return;
  }
  if (state.phase === 'reveal') {
    app.innerHTML = renderReveal();
    bindCardClicks();
    bindNewReading();
    return;
  }
}

function isDesktopBrowser() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(pointer: fine)').matches;
}

function renderDeckViewer() {
  const i = Math.min(Math.max(0, state.deckIndex), DECK_CARDS.length - 1);
  const current = DECK_CARDS[i];
  const nextCard = DECK_CARDS[i + 1];
  const currentHTML = deckCardFaceHTML(current);
  const revealHTML = nextCard ? deckCardFaceHTML(nextCard) : '';
  const showNextButton = isDesktopBrowser();

  return `
    <header id="deck-header" style="
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--tui-pad-2);
      border-bottom: 2px solid var(--tui-line-strong);
    ">
      <h1 style="margin: 0; font-size: 1.125rem;">Tarot</h1>
      <button type="button" class="tab primary" id="btn-get-reading">Ask the cards</button>
    </header>
    <div class="deck-scroll-wrap" style="
      flex: 1;
      min-height: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    ">
      <div class="deck-pager" style="
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--tui-gap);
        padding: var(--tui-pad-2);
      ">
        ${showNextButton ? '<button type="button" class="tab deck-nav" id="deck-next" aria-label="Next card">→</button>' : ''}
      </div>
      <div class="deck-viewport" id="deck-viewport">
        <div class="deck-card-stack">
          <div class="deck-stack-layer" aria-hidden="true"></div>
          <div class="deck-stack-layer" aria-hidden="true"></div>
          <div class="deck-stack-layer" aria-hidden="true"></div>
          <div class="deck-reveal-card" id="deck-reveal-card">
            <div class="deck-card-face">${revealHTML}</div>
            <div class="deck-card-back" aria-hidden="true"></div>
          </div>
          <div class="deck-current-card" id="deck-current-card">
            <div class="deck-card-face">${currentHTML}</div>
            <div class="deck-card-back" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="modal hidden" id="card-modal" aria-hidden="true" aria-modal="true" role="dialog" aria-labelledby="modal-title">
      <div class="modal-backdrop" id="modal-backdrop"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">Card</h2>
        </div>
        <div class="modal-body">
          <div id="modal-card-art" style="width: 140px; height: 240px; margin: 0 auto var(--tui-gap); flex-shrink: 0;"></div>
          <p id="modal-meaning" style="margin: 0;"></p>
        </div>
        <div class="modal-actions">
          <button type="button" id="modal-close">Close</button>
        </div>
      </div>
    </div>

    <div class="modal hidden" id="question-modal" aria-hidden="true" aria-modal="true" role="dialog" aria-labelledby="question-modal-title">
      <div class="modal-backdrop" id="question-modal-backdrop"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title" id="question-modal-title">Ask the cards</h2>
        </div>
        <div class="modal-body">
          <label for="question-input" class="hint" style="display: block; margin-bottom: var(--tui-gap-sm);">What would you like to ask?</label>
          <textarea id="question-input" rows="3" placeholder="e.g. What should I focus on this week?" style="width: 100%; padding: var(--tui-pad-2); resize: vertical; box-sizing: border-box;"></textarea>
        </div>
        <div class="modal-actions">
          <button type="button" id="question-modal-cancel">Cancel</button>
          <button type="button" class="tab primary" id="question-modal-confirm">Confirm</button>
        </div>
      </div>
    </div>

    <div class="modal hidden" id="reading-modal" aria-hidden="true" aria-modal="true" role="dialog" aria-labelledby="reading-modal-title">
      <div class="modal-backdrop" id="reading-modal-backdrop"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title" id="reading-modal-title">Choose a spread</h2>
        </div>
        <div class="modal-body">
          <p class="hint" style="margin: 0 0 var(--tui-gap-lg); text-align: center;">Choose a spread and draw cards.</p>
          <div class="reading-modal-options" id="reading-modal-options">
            ${SPREADS.map(
              (s) =>
                `<button type="button" class="entity-picker-option spread-option" data-spread="${s.id}">
                  <span style="font-weight: bold;">${s.name}</span>
                  <span class="hint">${s.count} card${s.count > 1 ? 's' : ''}</span>
                </button>`
            ).join('')}
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" id="reading-modal-close">Cancel</button>
        </div>
      </div>
    </div>
  `;
}

function bindDeckViewer() {
  const currentCard = app.querySelector('#deck-current-card');
  const revealCard = app.querySelector('#deck-reveal-card');
  const counter = app.querySelector('#deck-counter');
  const nextBtn = app.querySelector('#deck-next');
  const viewport = app.querySelector('#deck-viewport');
  const total = DECK_CARDS.length;
  let isFlipping = false;
  // After each flip we swap: the card that slid becomes the reveal (under), the card that flipped becomes the slider (on top).
  let sliderEl = currentCard;
  let flipperEl = revealCard;

  function updateCounter() {
    if (counter) counter.textContent = state.deckIndex >= total ? `${total} / ${total}` : `${state.deckIndex + 1} / ${total}`;
  }

  function getFace(el) {
    return el?.querySelector('.deck-card-face');
  }

  function onSlideOffEnd(slider) {
    if (!slider || !flipperEl) return;
    const newIndex = state.deckIndex + 1;
    if (newIndex >= total) {
      state.deckIndex = total;
      flipperEl.classList.add('deck-exhausted');
      updateCounter();
      isFlipping = false;
      return;
    }
    state.deckIndex = newIndex;
    const flipperFace = getFace(flipperEl);
    if (flipperFace) flipperFace.innerHTML = deckCardFaceHTML(DECK_CARDS[state.deckIndex]);
    flipperEl.classList.add('flip-in-from-right');
    flipperEl.offsetHeight; // force reflow so 180deg is committed before we animate to 0deg
    requestAnimationFrame(() => {
      flipperEl.classList.add('flip-in-done');
    });
  }

  function onFlipInEnd() {
    if (!sliderEl || !flipperEl) return;
    if (!flipperEl.classList.contains('flip-in-done')) return;
    flipperEl.classList.remove('flip-in-done'); // guard against double transitionend
    // Add face-up state before removing other flip classes so we never show the back for a frame
    flipperEl.classList.add('deck-card-on-top');
    flipperEl.classList.remove('deck-card-under');
    flipperEl.style.zIndex = '4';
    flipperEl.classList.remove('flip-in-from-left', 'flip-in-from-right');
    // Reset the card that slid: put it at center, face-down, under the deck (no transition so user doesn't see it).
    clearCardDragStyle(sliderEl);
    sliderEl.classList.remove('slide-off-left', 'slide-off-right');
    sliderEl.classList.add('deck-card-under');
    const nextForReveal = state.deckIndex + 1;
    const face = getFace(sliderEl);
    if (face) face.innerHTML = deckCardFaceHTML(DECK_CARDS[nextForReveal] ?? DECK_CARDS[state.deckIndex]);
    sliderEl.style.zIndex = '3';
    const tmp = sliderEl;
    sliderEl = flipperEl;
    flipperEl = tmp;
    flipperEl.classList.remove('deck-card-on-top');
    updateCounter();
    isFlipping = false;
  }

  function onTransitionEnd(e) {
    const el = e.target;
    if (el !== currentCard && el !== revealCard || e.propertyName !== 'transform') return;
    if (touchCommitHandled) {
      touchCommitHandled = false;
      return;
    }
    if (el.classList.contains('slide-off-left') || el.classList.contains('slide-off-right')) {
      onSlideOffEnd(el);
    } else if (el.classList.contains('flip-in-done')) {
      onFlipInEnd();
    }
  }

  currentCard?.addEventListener('transitionend', onTransitionEnd);
  revealCard?.addEventListener('transitionend', onTransitionEnd);

  function goNext() {
    if (isFlipping || state.deckIndex >= total) return;
    isFlipping = true;
    sliderEl?.classList.add('slide-off-right');
  }

  nextBtn?.addEventListener('click', goNext);

  const SWIPE_THRESHOLD = 80;
  const ROTATION_FACTOR = 0.12;
  let touchStartX = 0;
  let touchStartY = 0;
  let isDragging = false;
  let touchCommitHandled = false;

  function setCardDragTransform(el, dx, dy, rot) {
    if (!el) return;
    el.style.transition = 'none';
    el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) rotateY(0deg)`;
  }

  function clearCardDragStyle(el) {
    if (!el) return;
    el.style.transition = '';
    el.style.transform = '';
  }

  function clearCardDragTransitionOnly(el) {
    if (!el) return;
    el.style.transition = '';
  }

  viewport?.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    isDragging = false;
  }, { passive: true });

  viewport?.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 1 || isFlipping || !sliderEl) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    if (!isDragging) {
      isDragging = true;
    }
    e.preventDefault();
    const rot = dx * ROTATION_FACTOR;
    setCardDragTransform(sliderEl, dx, dy, rot);
  }, { passive: false });

  viewport?.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const dx = endX - touchStartX;
    const dy = endY - touchStartY;

    if (isDragging) {
      const swipeRight = dx > SWIPE_THRESHOLD;
      const swipeLeft = dx < -SWIPE_THRESHOLD;
      const canGoNext = state.deckIndex < total;

      if ((swipeLeft || swipeRight) && canGoNext) {
        isFlipping = true;
        const goRight = swipeRight;
        sliderEl.style.transition = 'transform 0.35s ease-in-out';
        sliderEl.style.transform = goRight ? 'translateX(120%) rotateY(0deg)' : 'translateX(-120%) rotateY(0deg)';
        const onCommitEnd = (e) => {
          if (e.propertyName !== 'transform') return;
          sliderEl.removeEventListener('transitionend', onCommitEnd, true);
          sliderEl.classList.add(goRight ? 'slide-off-right' : 'slide-off-left');
          clearCardDragTransitionOnly(sliderEl);
          touchCommitHandled = true;
          onSlideOffEnd(sliderEl);
        };
        sliderEl.addEventListener('transitionend', onCommitEnd, true);
      } else if (swipeLeft || swipeRight) {
        sliderEl.style.transition = 'transform 0.25s ease-out';
        sliderEl.style.transform = 'translate(0, 0) rotate(0deg) rotateY(0deg)';
        const onSnapEnd = (e) => {
          if (e.propertyName !== 'transform') return;
          sliderEl.removeEventListener('transitionend', onSnapEnd);
          clearCardDragStyle(sliderEl);
        };
        sliderEl.addEventListener('transitionend', onSnapEnd);
      } else {
        sliderEl.style.transition = 'transform 0.25s ease-out';
        sliderEl.style.transform = 'translate(0, 0) rotate(0deg) rotateY(0deg)';
        const onSnapEnd = (e) => {
          if (e.propertyName !== 'transform') return;
          sliderEl.removeEventListener('transitionend', onSnapEnd);
          clearCardDragStyle(sliderEl);
        };
        sliderEl.addEventListener('transitionend', onSnapEnd);
      }
      isDragging = false;
      return;
    }

    const deltaX = Math.abs(touchStartX - endX);
    if (deltaX > 50) goNext();
  }, { passive: true });

  const questionModal = app.querySelector('#question-modal');
  const questionInput = app.querySelector('#question-input');
  const openQuestionModal = () => {
    if (!questionModal || !questionInput) return;
    questionInput.value = state.question || '';
    questionModal.classList.remove('hidden');
    questionModal.setAttribute('aria-hidden', 'false');
    questionInput.focus();
  };
  const closeQuestionModal = () => {
    if (!questionModal) return;
    questionModal.setAttribute('aria-hidden', 'true');
    questionModal.classList.add('hidden');
    app.querySelector('#btn-get-reading')?.focus();
  };

  const readingModal = app.querySelector('#reading-modal');
  const openReadingModal = () => {
    if (!readingModal) return;
    readingModal.classList.remove('hidden');
    readingModal.setAttribute('aria-hidden', 'false');
    app.querySelector('#reading-modal-close')?.focus();
  };
  const closeReadingModal = () => {
    if (!readingModal) return;
    readingModal.setAttribute('aria-hidden', 'true');
    readingModal.classList.add('hidden');
    app.querySelector('#btn-get-reading')?.focus();
  };

  app.querySelector('#btn-get-reading')?.addEventListener('click', (e) => {
    e.preventDefault();
    openQuestionModal();
  });

  if (state.openQuestionModal) {
    state.openQuestionModal = false;
    openQuestionModal();
  }

  app.querySelector('#question-modal-backdrop')?.addEventListener('click', closeQuestionModal);
  app.querySelector('#question-modal-cancel')?.addEventListener('click', closeQuestionModal);
  app.querySelector('#question-modal-confirm')?.addEventListener('click', () => {
    if (questionInput) state.question = questionInput.value.trim();
    closeQuestionModal();
    openReadingModal();
  });

  app.querySelector('#reading-modal-backdrop')?.addEventListener('click', closeReadingModal);
  app.querySelector('#reading-modal-close')?.addEventListener('click', closeReadingModal);

  app.querySelectorAll('#reading-modal-options .spread-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spreadId = btn.dataset.spread;
      const spread = SPREADS.find((s) => s.id === spreadId);
      if (!spread) return;
      state.spreadId = spreadId;
      state.deck = shuffleDeck();
      state.cards = drawCards(state.deck, spread.count);
      state.phase = 'reveal';
      closeReadingModal();
      render();
    });
  });

  let lastDeckTrigger = null;
  const openModalForCard = (card) => {
    lastDeckTrigger = getFace(sliderEl);
    const modal = app.querySelector('#card-modal');
    const title = app.querySelector('#modal-title');
    const meaning = app.querySelector('#modal-meaning');
    const closeBtn = app.querySelector('#modal-close');
    if (modal && title && meaning && card) {
      title.textContent = card.name;
      meaning.textContent = card.upright;
      const artEl = app.querySelector('#modal-card-art');
      if (artEl) artEl.innerHTML = generateCardSVG(card, { width: 70, height: 120 });
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden', 'false');
      closeBtn?.focus();
    }
  };

  viewport?.addEventListener('click', (e) => {
    if (isFlipping) return;
    const face = e.target.closest('.deck-card-face');
    if (!face || !sliderEl?.contains(face)) return;
    e.preventDefault();
    openModalForCard(DECK_CARDS[state.deckIndex]);
  });
  [currentCard, revealCard].forEach((el) => {
    const face = getFace(el);
    if (face) {
      face.setAttribute('role', 'button');
      face.setAttribute('tabindex', '0');
      face.setAttribute('aria-label', 'View card meaning');
    }
  });

  const closeModal = () => {
    const modal = app.querySelector('#card-modal');
    if (!modal) return;
    lastDeckTrigger?.focus();
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.add('hidden');
  };
  app.querySelector('#modal-backdrop')?.addEventListener('click', closeModal);
  app.querySelector('#modal-close')?.addEventListener('click', closeModal);
}

function renderChooseSpread() {
  const spreadOptions = SPREADS.map(
    (s) =>
      `<button type="button" class="entity-picker-option spread-option" data-spread="${s.id}" style="flex-direction: column; align-items: flex-start;">
        <span style="font-weight: bold;">${s.name}</span>
        <span class="hint">${s.count} card${s.count > 1 ? 's' : ''}</span>
      </button>`
  ).join('');

  return `
    <header id="header" style="flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; padding: var(--tui-pad-2); border-bottom: 2px solid var(--tui-line-strong);">
      <a href="#" id="link-deck" style="color: var(--tui-muted);">← Deck</a>
      <h1 style="margin: 0; font-size: 1.125rem;">Ask the cards</h1>
      <span style="width: 4rem;"></span>
    </header>
    <div id="viewport" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: var(--tui-pad-3); min-height: 0;">
      <p class="hint" style="margin-bottom: var(--tui-gap-lg); max-width: 360px; text-align: center;">Choose a spread and draw cards.</p>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--tui-gap); max-width: 560px;">
        ${spreadOptions}
      </div>
    </div>
    <div id="controls-area">
      <div class="controls-area-header-row">
        <button type="button" class="controls-area-header" aria-expanded="true">
          <span class="controls-area-chevron">▼</span>
          About
        </button>
      </div>
      <div class="controls-area-content">
        <div class="panel">
          <div class="panel-content">
            <p class="hint" style="margin: 0;">This deck uses 78 cards: 22 Major Arcana and 56 Minor Arcana (Wands, Cups, Swords, Pentacles). Cards may appear upright or reversed—each has a different meaning.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindSpreadButtons() {
  app.querySelector('#link-deck')?.addEventListener('click', (e) => {
    e.preventDefault();
    state.phase = 'deck';
    render();
  });

  app.querySelectorAll('.spread-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spreadId = btn.dataset.spread;
      const spread = SPREADS.find((s) => s.id === spreadId);
      if (!spread) return;
      state.spreadId = spreadId;
      state.deck = shuffleDeck();
      state.cards = drawCards(state.deck, spread.count);
      state.phase = 'reveal';
      render();
    });
  });

  const header = app.querySelector('.controls-area-header');
  const content = app.querySelector('.controls-area-content');
  const chevron = app.querySelector('.controls-area-chevron');
  if (header && content) {
    header.addEventListener('click', () => {
      app.querySelector('#controls-area').classList.toggle('collapsed');
      if (chevron) chevron.textContent = app.querySelector('#controls-area').classList.contains('collapsed') ? '▶' : '▼';
    });
  }
}

function renderReveal() {
  const spread = SPREADS.find((s) => s.id === state.spreadId);
  const positions = spread?.positions ?? state.cards.map((_, i) => `Card ${i + 1}`);
  const { perCard, summary } = getPerCardInterpretations(state.cards, state.spreadId);
  state.readingInterpretations = perCard;
  state.readingSummary = summary;

  const cardsHtml = state.cards
    .map(
      (card, i) => {
        const svg = generateCardSVG(card, { width: 70, height: 120 });
        return `
    <button type="button" class="tarot-card-slot" data-index="${i}" style="
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--tui-gap-sm);
      padding: var(--tui-pad-2);
      border: 2px solid var(--tui-line-strong);
      background: var(--tui-controls-surface-bg);
      cursor: pointer;
      text-align: center;
      min-width: 140px;
    ">
      <span class="hint" style="font-size: var(--tui-font-size-sm);">${positions[i]}</span>
      <div class="tarot-card-art" style="width: 70px; height: 120px; flex-shrink: 0;">${svg}</div>
      <span style="border: 2px solid var(--tui-cyan); padding: var(--tui-pad-1) var(--tui-pad-2); font-weight: bold;">${card.name}</span>
      <span style="font-size: var(--tui-font-size-sm); color: var(--tui-muted);">${card.isReversed ? 'Reversed' : 'Upright'}</span>
      <span class="hint" style="font-size: 0.75rem;">${contextualizeMeaning(card.isReversed ? card.reversed : card.upright, state.question)}</span>
    </button>
  `;
      }
    )
    .join('');

  return `
    <div id="viewport" style="display: flex; flex-direction: column; padding: var(--tui-pad-3); min-height: 0;">
      <header id="header" style="flex-shrink: 0;">
        <h1 style="margin: 0;">${spread?.name ?? 'Reading'}</h1>
        ${state.question ? `<p class="hint" style="margin: 0.25rem 0 0; font-style: italic;">"${state.question.replace(/"/g, '&quot;')}"</p>` : ''}
        <div style="display: flex; gap: var(--tui-gap);">
          <button type="button" class="tab primary" id="btn-ask-question">Ask the cards</button>
        </div>
      </header>
      <div class="tarot-spread" style="
        flex: 1;
        display: flex;
        padding: var(--tui-pad-3);
        overflow: auto;
        min-height: 0;
      ">
        ${cardsHtml}
      </div>
      ${state.readingSummary ? `<div class="reading-summary hint" style="flex-shrink: 0; padding: var(--tui-pad-3); border-top: 1px solid var(--tui-line-strong); font-size: var(--tui-font-size-sm); line-height: 1.5;">${state.readingSummary}</div>` : ''}
    </div>

    <div class="modal hidden" id="card-modal" aria-hidden="true" aria-modal="true" role="dialog" aria-labelledby="modal-title">
      <div class="modal-backdrop" id="modal-backdrop"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">Card</h2>
        </div>
        <div class="modal-body">
          <div id="modal-card-art" style="width: 140px; height: 240px; margin: 0 auto var(--tui-gap); flex-shrink: 0;"></div>
          <p id="modal-meaning" style="margin: 0;"></p>
          <div id="modal-interpretation" class="hint" style="margin-top: var(--tui-gap); font-size: var(--tui-font-size-sm); line-height: 1.5; display: none;"></div>
        </div>
        <div class="modal-actions">
          <button type="button" id="modal-close">Close</button>
        </div>
      </div>
    </div>
  `;
}

function bindCardClicks() {
  let lastCardTrigger = null;

  app.querySelectorAll('.tarot-card-slot').forEach((el) => {
    el.addEventListener('click', () => {
      const index = parseInt(el.dataset.index, 10);
      const card = state.cards[index];
      if (!card) return;
      lastCardTrigger = el;
      const modal = app.querySelector('#card-modal');
      const title = app.querySelector('#modal-title');
      const meaning = app.querySelector('#modal-meaning');
      const interpretationEl = app.querySelector('#modal-interpretation');
      const closeBtn = app.querySelector('#modal-close');
      if (modal && title && meaning) {
        title.textContent = `${card.name} (${card.isReversed ? 'Reversed' : 'Upright'})`;
        meaning.textContent = contextualizeMeaning(card.isReversed ? card.reversed : card.upright, state.question);
        if (interpretationEl && state.readingInterpretations?.[index]) {
          interpretationEl.innerHTML = interpretationToHTML(state.readingInterpretations[index]);
          interpretationEl.style.display = 'block';
        } else if (interpretationEl) {
          interpretationEl.innerHTML = '';
          interpretationEl.style.display = 'none';
        }
        const artEl = app.querySelector('#modal-card-art');
        if (artEl) artEl.innerHTML = generateCardSVG(card, { width: 70, height: 120 });
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
        closeBtn?.focus();
      }
    });
  });

  const closeModal = () => {
    const modal = app.querySelector('#card-modal');
    if (!modal) return;
    lastCardTrigger?.focus();
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.add('hidden');
  };
  app.querySelector('#modal-backdrop')?.addEventListener('click', closeModal);
  app.querySelector('#modal-close')?.addEventListener('click', closeModal);
}

function bindNewReading() {
  app.querySelector('#btn-ask-question')?.addEventListener('click', () => {
    state.phase = 'deck';
    state.spreadId = null;
    state.cards = [];
    state.deck = null;
    state.readingInterpretations = null;
    state.readingSummary = null;
    state.openQuestionModal = true;
    render();
  });
}

document.body.classList.add('tui');
render();
