/**
 * Wheel of Fortune - Quick Fate Spinner
 * Spin the wheel of destiny for immediate insights
 */

export interface WheelSegment {
  id: string;
  label: string;
  emoji: string;
  message: string;
  affirmation: string;
}

export const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'fate',
    label: 'Destiny Calls',
    emoji: '⭐',
    message: 'Your path is clear. Trust the journey ahead.',
    affirmation: 'I am aligned with my highest purpose'
  },
  {
    id: 'fortune',
    label: 'Great Fortune',
    emoji: '💰',
    message: 'Abundance flows toward you in unexpected ways.',
    affirmation: 'I attract wealth and prosperity'
  },
  {
    id: 'love',
    label: 'Heart\'s Desire',
    emoji: '❤️',
    message: 'Love and connection await your embrace.',
    affirmation: 'I am worthy of deep, genuine love'
  },
  {
    id: 'power',
    label: 'Inner Strength',
    emoji: '⚡',
    message: 'Unlock your hidden power and potential.',
    affirmation: 'I am powerful beyond measure'
  },
  {
    id: 'wisdom',
    label: 'Ancient Wisdom',
    emoji: '🧠',
    message: 'Knowledge and insight reveal themselves to you.',
    affirmation: 'I access infinite wisdom within'
  },
  {
    id: 'transformation',
    label: 'Transformation',
    emoji: '🦋',
    message: 'Change brings you closer to your true self.',
    affirmation: 'I embrace positive change and growth'
  },
  {
    id: 'protection',
    label: 'Divine Shield',
    emoji: '🛡️',
    message: 'You are protected by forces beyond sight.',
    affirmation: 'I am safe and divinely protected'
  },
  {
    id: 'revelation',
    label: 'Truth Revealed',
    emoji: '👁️',
    message: 'Hidden truths surface to guide your way.',
    affirmation: 'I see clearly with spiritual eyes'
  },
  {
    id: 'harmony',
    label: 'Perfect Balance',
    emoji: '☯️',
    message: 'All forces align in divine harmony.',
    affirmation: 'I am in balance with the universe'
  },
  {
    id: 'eclipse',
    label: 'Cosmic Eclipse',
    emoji: '🌑',
    message: 'An ending and beginning merge as one.',
    affirmation: 'I welcome new beginnings with gratitude'
  },
  {
    id: 'void',
    label: 'The Void Calls',
    emoji: '🌌',
    message: 'Embrace the mystery and unknowable.',
    affirmation: 'I trust in the divine unknown'
  },
  {
    id: 'death',
    label: 'Rebirth Awaits',
    emoji: '🩸',
    message: 'Release the old to make way for new power.',
    affirmation: 'I rise renewed from every challenge'
  }
];

export function spinWheel(): WheelSegment {
  return WHEEL_SEGMENTS[Math.floor(Math.random() * WHEEL_SEGMENTS.length)];
}

export function getSegmentByRotation(rotation: number): WheelSegment {
  const index = Math.floor((rotation / 360) * WHEEL_SEGMENTS.length) % WHEEL_SEGMENTS.length;
  return WHEEL_SEGMENTS[index];
}
