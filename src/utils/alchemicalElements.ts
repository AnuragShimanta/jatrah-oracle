/**
 * Alchemical Elements - Personal Element Analysis
 * Fire, Water, Air, Earth, and Ether compositions
 */

export interface AlchemicalProfile {
  primaryElement: string;
  secondaryElement: string;
  elementalBalance: Record<string, number>;
  characteristics: string[];
  strengths: string[];
  challenges: string[];
  advice: string;
  elementalPath: string;
}

export interface AlchemicalElement {
  name: string;
  symbol: string;
  emoji: string;
  color: string;
  characteristics: string[];
  affinity: string;
  challenge: string;
  strength: string;
}

const ELEMENTS: Record<string, AlchemicalElement> = {
  fire: {
    name: 'Fire',
    symbol: '▲',
    emoji: '🔥',
    color: '#FF3333',
    characteristics: ['Passion', 'Energy', 'Transformation', 'Willpower'],
    affinity: 'Creation and Change',
    challenge: 'Control and Direction',
    strength: 'Burning away limitations'
  },
  water: {
    name: 'Water',
    symbol: '▼',
    emoji: '💧',
    color: '#0066FF',
    characteristics: ['Intuition', 'Emotion', 'Flow', 'Depth'],
    affinity: 'Emotions and Subconscious',
    challenge: 'Stagnation and Drowning',
    strength: 'Flowing around obstacles'
  },
  air: {
    name: 'Air',
    symbol: '◇',
    emoji: '💨',
    color: '#FFD700',
    characteristics: ['Communication', 'Intellect', 'Movement', 'Clarity'],
    affinity: 'Mind and Ideas',
    challenge: 'Fragmentation and Confusion',
    strength: 'Rising above limitations'
  },
  earth: {
    name: 'Earth',
    symbol: '■',
    emoji: '🌍',
    color: '#228B22',
    characteristics: ['Stability', 'Grounding', 'Manifestation', 'Physicality'],
    affinity: 'Material Realms',
    challenge: 'Rigidity and Heaviness',
    strength: 'Building solid foundations'
  },
  ether: {
    name: 'Ether/Spirit',
    symbol: '◎',
    emoji: '✨',
    color: '#9D00FF',
    characteristics: ['Connection', 'Spirituality', 'Wholeness', 'Balance'],
    affinity: 'All Realms',
    challenge: 'Disconnection',
    strength: 'Unifying all elements'
  }
};

function calculateElementalComposition(name: string, birthDate: string): Record<string, number> {
  const composition: Record<string, number> = {
    fire: 0,
    water: 0,
    air: 0,
    earth: 0,
    ether: 0
  };

  // Calculate based on name length and letters
  const nameLength = name.length;
  const vowelCount = (name.match(/[aeiouAEIOU]/g) || []).length;
  const consonantCount = nameLength - vowelCount;

  // Parse date
  const [year, month, day] = birthDate.split('-').map(Number);

  // Elemental distribution (simplified alchemical calculation)
  composition.fire = (consonantCount + day) % 5;
  composition.water = (vowelCount + month) % 5;
  composition.air = (nameLength + year % 12) % 5;
  composition.earth = (consonantCount * vowelCount) % 5;
  composition.ether = (nameLength * 2) % 5;

  // Normalize
  const total = Object.values(composition).reduce((a, b) => a + b, 0);
  Object.keys(composition).forEach(key => {
    composition[key] = Math.round((composition[key] / total) * 100);
  });

  return composition;
}

function getDominantElement(composition: Record<string, number>): string {
  return Object.entries(composition).reduce((a, b) => b[1] > a[1] ? b : a)[0];
}

function getSecondaryElement(composition: Record<string, number>, primary: string): string {
  return Object.entries(composition)
    .filter(([key]) => key !== primary)
    .reduce((a, b) => b[1] > a[1] ? b : a)[0];
}

export function analyzeAlchemicalProfile(name: string, birthDate: string): AlchemicalProfile {
  const composition = calculateElementalComposition(name, birthDate);
  const primary = getDominantElement(composition);
  const secondary = getSecondaryElement(composition, primary);

  const primaryElement = ELEMENTS[primary];
  const secondaryElement = ELEMENTS[secondary];

  const characteristics = [...primaryElement.characteristics, ...secondaryElement.characteristics].slice(0, 6);
  const strengths = [
    `${primaryElement.strength}`,
    `${secondaryElement.strength}`,
    'Unique alchemical transmutation'
  ];

  const challenges = [
    `Avoiding ${primaryElement.challenge}`,
    `Managing ${secondaryElement.challenge}`,
    'Integrating opposing forces'
  ];

  const elementalPath = `Your alchemical essence is primarily ${primary.toUpperCase()} with ${secondary.toUpperCase()} influence. You are a transmuter of energies, capable of transforming challenges into wisdom.`;

  return {
    primaryElement: primary,
    secondaryElement: secondary,
    elementalBalance: composition,
    characteristics,
    strengths,
    challenges,
    advice: `Embrace your ${primaryElement.name} nature while honoring your ${secondaryElement.name} foundation. Your unique alchemy creates powerful transformation.`,
    elementalPath
  };
}

export function getElementData(elementKey: string): AlchemicalElement {
  return ELEMENTS[elementKey.toLowerCase()] || ELEMENTS.ether;
}

export function getAllElements(): Record<string, AlchemicalElement> {
  return ELEMENTS;
}
