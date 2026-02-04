/**
 * Angel & Oracle Cards - 44 Card Celestial Deck
 * Messages from the divine realm
 */

export interface OracleCard {
  id: string;
  name: string;
  number: number;
  emoji: string;
  message: string;
  guidance: string;
  affirmation: string;
  element: 'light' | 'water' | 'fire' | 'earth' | 'ether';
}

export const ORACLE_CARDS: OracleCard[] = [
  {
    id: 'divine_love',
    name: 'Divine Love',
    number: 1,
    emoji: '✨',
    message: 'Unconditional love surrounds you',
    guidance: 'Open your heart to receive the infinite love of the universe',
    affirmation: 'I am loved beyond measure',
    element: 'light'
  },
  {
    id: 'angel_wings',
    name: 'Angel Wings',
    number: 2,
    emoji: '👼',
    message: 'Divine protection is upon you',
    guidance: 'Your guardian angels are guiding every step',
    affirmation: 'I am guided and protected',
    element: 'light'
  },
  {
    id: 'sacred_light',
    name: 'Sacred Light',
    number: 3,
    emoji: '💫',
    message: 'Your inner light shines brightly',
    guidance: 'Let your light illuminate the world',
    affirmation: 'My light is powerful and radiant',
    element: 'light'
  },
  {
    id: 'healing_waters',
    name: 'Healing Waters',
    number: 4,
    emoji: '💧',
    message: 'Healing flows through you',
    guidance: 'Allow yourself to be cleansed and restored',
    affirmation: 'I am healed and whole',
    element: 'water'
  },
  {
    id: 'celestial_fire',
    name: 'Celestial Fire',
    number: 5,
    emoji: '🔥',
    message: 'Your passion ignites transformation',
    guidance: 'Burn away what no longer serves you',
    affirmation: 'I am transformed by divine fire',
    element: 'fire'
  },
  {
    id: 'earth_wisdom',
    name: 'Earth Wisdom',
    number: 6,
    emoji: '🌍',
    message: 'Ground yourself in truth',
    guidance: 'Connect with the stable foundation beneath you',
    affirmation: 'I am grounded in divine truth',
    element: 'earth'
  },
  {
    id: 'manifestation',
    name: 'Manifestation',
    number: 7,
    emoji: '🌟',
    message: 'Your dreams become reality',
    guidance: 'Believe in what you are creating',
    affirmation: 'I am a powerful manifestor',
    element: 'ether'
  },
  {
    id: 'grace',
    name: 'Divine Grace',
    number: 8,
    emoji: '🙏',
    message: 'Grace surrounds every moment',
    guidance: 'Surrender to the flow of divine grace',
    affirmation: 'I live in divine grace',
    element: 'light'
  },
  {
    id: 'intuition',
    name: 'Trust Your Intuition',
    number: 9,
    emoji: '🔮',
    message: 'Your inner knowing is true',
    guidance: 'Listen to the whispers of your soul',
    affirmation: 'I trust my inner guidance',
    element: 'ether'
  },
  {
    id: 'miracles',
    name: 'Miracles Manifest',
    number: 10,
    emoji: '✨',
    message: 'The impossible becomes possible',
    guidance: 'Open yourself to divine miracles',
    affirmation: 'I believe in miracles',
    element: 'light'
  },
  {
    id: 'balance',
    name: 'Perfect Balance',
    number: 11,
    emoji: '☯️',
    message: 'Harmony flows through your life',
    guidance: 'Find equilibrium in all things',
    affirmation: 'I am in perfect balance',
    element: 'ether'
  },
  {
    id: 'abundance',
    name: 'Infinite Abundance',
    number: 12,
    emoji: '💎',
    message: 'All you desire flows to you',
    guidance: 'Release blocks to receiving abundance',
    affirmation: 'I am worthy of abundance',
    element: 'earth'
  },
  {
    id: 'patience',
    name: 'Divine Timing',
    number: 13,
    emoji: '⏳',
    message: 'Everything unfolds in perfect timing',
    guidance: 'Trust the journey, not the destination',
    affirmation: 'I trust divine timing',
    element: 'water'
  },
  {
    id: 'courage',
    name: 'Courageous Heart',
    number: 14,
    emoji: '💪',
    message: 'Your courage is limitless',
    guidance: 'Face challenges with divine strength',
    affirmation: 'I am brave and bold',
    element: 'fire'
  },
  {
    id: 'forgiveness',
    name: 'Forgiveness Heals',
    number: 15,
    emoji: '🕊️',
    message: 'Release and forgive',
    guidance: 'Free yourself through forgiveness',
    affirmation: 'I forgive and am forgiven',
    element: 'water'
  },
  {
    id: 'gratitude',
    name: 'Gratitude Elevates',
    number: 16,
    emoji: '🙌',
    message: 'Gratitude opens all doors',
    guidance: 'Give thanks for all blessings',
    affirmation: 'I am grateful for everything',
    element: 'light'
  },
  {
    id: 'connection',
    name: 'Divine Connection',
    number: 17,
    emoji: '🔗',
    message: 'You are connected to all',
    guidance: 'Feel your unity with the universe',
    affirmation: 'I am connected to infinity',
    element: 'ether'
  },
  {
    id: 'peace',
    name: 'Inner Peace',
    number: 18,
    emoji: '🌸',
    message: 'Tranquility dwells within',
    guidance: 'Cultivate peace in your sacred space',
    affirmation: 'I am at peace',
    element: 'water'
  },
  {
    id: 'creativity',
    name: 'Creative Expression',
    number: 19,
    emoji: '🎨',
    message: 'Express your divine creativity',
    guidance: 'Let your authentic self shine',
    affirmation: 'I am a creative channel',
    element: 'fire'
  },
  {
    id: 'renewal',
    name: 'Renewal and Rebirth',
    number: 20,
    emoji: '🌱',
    message: 'New beginnings bloom',
    guidance: 'Release the past and embrace new growth',
    affirmation: 'I am renewed and reborn',
    element: 'earth'
  },
  {
    id: 'strength',
    name: 'Inner Strength',
    number: 21,
    emoji: '⛰️',
    message: 'You are stronger than you know',
    guidance: 'Call upon your reserves of power',
    affirmation: 'I am strong and resilient',
    element: 'earth'
  },
  {
    id: 'ascension',
    name: 'Spiritual Ascension',
    number: 22,
    emoji: '🚀',
    message: 'Rise to your highest self',
    guidance: 'Elevate your consciousness and spirit',
    affirmation: 'I am ascending spiritually',
    element: 'light'
  }
];

export function drawOracleCard(): OracleCard {
  return ORACLE_CARDS[Math.floor(Math.random() * ORACLE_CARDS.length)];
}

export function drawOracleSpread(count: number = 3): OracleCard[] {
  const shuffled = [...ORACLE_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getCardByNumber(number: number): OracleCard | undefined {
  return ORACLE_CARDS.find(card => card.number === number);
}
