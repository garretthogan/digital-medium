/**
 * Rider-Waite style 78-card tarot deck: names and meanings for readings.
 * Each card: { id, name, upright, reversed }
 */

const MAJOR_ARCANA = [
  { id: 'major-0', name: 'The Fool', upright: 'New beginnings, spontaneity, free spirit, innocence.', reversed: 'Recklessness, risk-taking, holding back.' },
  { id: 'major-1', name: 'The Magician', upright: 'Manifestation, willpower, skill, resourcefulness.', reversed: 'Trickery, manipulation, untapped talent.' },
  { id: 'major-2', name: 'The High Priestess', upright: 'Intuition, mystery, the subconscious, inner voice.', reversed: 'Secrets, repressed feelings, superficiality.' },
  { id: 'major-3', name: 'The Empress', upright: 'Abundance, nurturing, creativity, femininity, nature.', reversed: 'Creative block, dependence, smothering.' },
  { id: 'major-4', name: 'The Emperor', upright: 'Authority, structure, leadership, stability.', reversed: 'Tyranny, rigidity, lack of control.' },
  { id: 'major-5', name: 'The Hierophant', upright: 'Tradition, spiritual guidance, conformity, belief systems.', reversed: 'Rebellion, unconventional ideas, freedom.' },
  { id: 'major-6', name: 'The Lovers', upright: 'Love, harmony, partnership, values, choices.', reversed: 'Imbalance, self-love, misalignment.' },
  { id: 'major-7', name: 'The Chariot', upright: 'Willpower, determination, victory, control.', reversed: 'Self-doubt, lack of direction, opposition.' },
  { id: 'major-8', name: 'Strength', upright: 'Courage, inner strength, patience, compassion.', reversed: 'Self-doubt, weakness, low energy.' },
  { id: 'major-9', name: 'The Hermit', upright: 'Soul-searching, introspection, inner guidance, solitude.', reversed: 'Isolation, loneliness, withdrawal.' },
  { id: 'major-10', name: 'Wheel of Fortune', upright: 'Change, cycles, fate, turning point.', reversed: 'Bad luck, resistance to change, external forces.' },
  { id: 'major-11', name: 'Justice', upright: 'Fairness, truth, cause and effect, law.', reversed: 'Unfairness, lack of accountability, dishonesty.' },
  { id: 'major-12', name: 'The Hanged Man', upright: 'Pause, surrender, new perspective, letting go.', reversed: 'Delays, resistance, stalling.' },
  { id: 'major-13', name: 'Death', upright: 'Transformation, endings, transition, release.', reversed: 'Resistance to change, stagnation, fear.' },
  { id: 'major-14', name: 'Temperance', upright: 'Balance, moderation, patience, purpose.', reversed: 'Imbalance, excess, lack of harmony.' },
  { id: 'major-15', name: 'The Devil', upright: 'Shadow self, bondage, materialism, temptation.', reversed: 'Releasing limiting beliefs, independence.' },
  { id: 'major-16', name: 'The Tower', upright: 'Sudden change, upheaval, revelation, chaos.', reversed: 'Avoiding disaster, fear of change, delay.' },
  { id: 'major-17', name: 'The Star', upright: 'Hope, inspiration, renewal, faith.', reversed: 'Despair, lack of faith, disconnection.' },
  { id: 'major-18', name: 'The Moon', upright: 'Illusion, intuition, subconscious, uncertainty.', reversed: 'Releasing fear, clarity, inner truth.' },
  { id: 'major-19', name: 'The Sun', upright: 'Joy, success, vitality, positivity.', reversed: 'Temporary depression, inner child, blocked joy.' },
  { id: 'major-20', name: 'Judgement', upright: 'Reflection, reckoning, awakening, absolution.', reversed: 'Self-doubt, ignoring the call, lack of awareness.' },
  { id: 'major-21', name: 'The World', upright: 'Completion, accomplishment, wholeness, travel.', reversed: 'Seeking closure, almost there.' },
];

const SUIT_CARDS = (suit, suitName) => [
  { id: `${suit}-ace`, name: `Ace of ${suitName}`, upright: 'New beginnings, potential, inspiration.', reversed: 'Missed opportunities, lack of direction.' },
  { id: `${suit}-2`, name: `Two of ${suitName}`, upright: 'Partnership, balance, duality.', reversed: 'Imbalance, broken partnership, conflict.' },
  { id: `${suit}-3`, name: `Three of ${suitName}`, upright: 'Collaboration, growth, creativity.', reversed: 'Lack of teamwork, delays, creative block.' },
  { id: `${suit}-4`, name: `Four of ${suitName}`, upright: 'Stability, structure, foundation.', reversed: 'Rigidity, feeling restricted, instability.' },
  { id: `${suit}-5`, name: `Five of ${suitName}`, upright: 'Conflict, challenge, loss.', reversed: 'Reconciliation, moving on, inner conflict.' },
  { id: `${suit}-6`, name: `Six of ${suitName}`, upright: 'Harmony, communication, resolution.', reversed: 'Miscommunication, imbalance, unresolved issues.' },
  { id: `${suit}-7`, name: `Seven of ${suitName}`, upright: 'Reflection, assessment, choices.', reversed: 'Self-doubt, lack of progress, confusion.' },
  { id: `${suit}-8`, name: `Eight of ${suitName}`, upright: 'Movement, progress, action.', reversed: 'Internal resistance, procrastination, setbacks.' },
  { id: `${suit}-9`, name: `Nine of ${suitName}`, upright: 'Fruition, nearing completion, resilience.', reversed: 'Obstacles, doubt, lack of closure.' },
  { id: `${suit}-10`, name: `Ten of ${suitName}`, upright: 'Completion, legacy, culmination.', reversed: 'Burden, letting go, incomplete cycles.' },
  { id: `${suit}-page`, name: `Page of ${suitName}`, upright: 'Curiosity, exploration, new ideas.', reversed: 'Lack of direction, procrastination, recklessness.' },
  { id: `${suit}-knight`, name: `Knight of ${suitName}`, upright: 'Action, passion, pursuit.', reversed: 'Impulsiveness, recklessness, delays.' },
  { id: `${suit}-queen`, name: `Queen of ${suitName}`, upright: 'Nurturing, intuition, inner strength.', reversed: 'Insecurity, dependence, smothering.' },
  { id: `${suit}-king`, name: `King of ${suitName}`, upright: 'Authority, leadership, mastery.', reversed: 'Dominance, tyranny, abuse of power.' },
];

const WANDS = SUIT_CARDS('wands', 'Wands');
const CUPS = SUIT_CARDS('cups', 'Cups');
const SWORDS = SUIT_CARDS('swords', 'Swords');
const PENTACLES = SUIT_CARDS('pentacles', 'Pentacles');

export const TAROT_DECK = [...MAJOR_ARCANA, ...WANDS, ...CUPS, ...SWORDS, ...PENTACLES];

export const SPREADS = [
  { id: 'single', name: 'Single Card', count: 1, positions: ['Your card'] },
  { id: 'three', name: 'Past, Present, Future', count: 3, positions: ['Past', 'Present', 'Future'] },
  { id: 'five', name: 'Five-Card Spread', count: 5, positions: ['Situation', 'Challenge', 'Past', 'Present', 'Outcome'] },
];

export function shuffleDeck() {
  const deck = TAROT_DECK.map(card => ({ ...card }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function drawCards(deck, count) {
  const drawn = [];
  for (let i = 0; i < count && deck.length > 0; i++) {
    const card = deck.pop();
    drawn.push({ ...card, isReversed: Math.random() < 0.5 });
  }
  return drawn;
}
