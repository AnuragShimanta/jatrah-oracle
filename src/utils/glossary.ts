/**
 * Knowledge Base - Glossary of Mystical Terms
 */

export interface GlossaryEntry {
  term: string;
  category: 'tarot' | 'numerology' | 'astrology' | 'runes' | 'general';
  definition: string;
  example?: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  // Tarot
  {
    term: 'Major Arcana',
    category: 'tarot',
    definition: 'The 22 cards representing major life themes and spiritual lessons (0-21)',
    example: 'The Fool, The Magician, Death, The Tower'
  },
  {
    term: 'Minor Arcana',
    category: 'tarot',
    definition: 'The 56 cards divided into four suits representing everyday life aspects',
    example: 'Cups (emotions), Wands (creativity), Swords (conflict), Pentacles (material)'
  },
  {
    term: 'Reversed Card',
    category: 'tarot',
    definition: 'A card appearing upside-down, often indicating blocked or inverted energy'
  },
  {
    term: 'Spreads',
    category: 'tarot',
    definition: 'Specific layouts of cards used for readings (3-card, Celtic Cross, etc.)'
  },

  // Numerology
  {
    term: 'Life Path Number',
    category: 'numerology',
    definition: 'Calculated from your birth date; represents your life\'s purpose and journey'
  },
  {
    term: 'Destiny Number',
    category: 'numerology',
    definition: 'Calculated from your full name; reveals your talents and potential'
  },
  {
    term: 'Master Numbers',
    category: 'numerology',
    definition: 'Double-digit numbers (11, 22, 33) with heightened spiritual significance'
  },
  {
    term: 'Numerological Reduction',
    category: 'numerology',
    definition: 'Process of adding digits together until reaching a single digit (except master numbers)'
  },

  // Astrology
  {
    term: 'Zodiac Sign',
    category: 'astrology',
    definition: '12 constellations representing personality types and cosmic influence based on birth date'
  },
  {
    term: 'Moon Sign',
    category: 'astrology',
    definition: 'Your inner emotional self; calculated from moon\'s position at birth'
  },
  {
    term: 'Rising Sign (Ascendant)',
    category: 'astrology',
    definition: 'The zodiac sign on the eastern horizon at birth; your outward personality'
  },
  {
    term: 'Lunar Nodes',
    category: 'astrology',
    definition: 'Points where the moon\'s orbit intersects the ecliptic; represent karma and destiny'
  },

  // Runes
  {
    term: 'Elder Futhark',
    category: 'runes',
    definition: 'Set of 24 ancient Norse runes used for divination and magic'
  },
  {
    term: 'Rune Reversal',
    category: 'runes',
    definition: 'A rune appearing upside-down, modifying or opposing its upright meaning'
  },
  {
    term: 'Rune Staves',
    category: 'runes',
    definition: 'Individual runes; also refers to carved objects used in rune casting'
  },

  // General
  {
    term: 'Synchronicity',
    category: 'general',
    definition: 'Meaningful coincidences that reveal hidden connections in the universe'
  },
  {
    term: 'Divination',
    category: 'general',
    definition: 'Practice of seeking knowledge about the future or unknown through various methods'
  },
  {
    term: 'Chakras',
    category: 'general',
    definition: 'Seven energy centers in the body corresponding to physical and spiritual aspects'
  },
  {
    term: 'Aura',
    category: 'general',
    definition: 'Energy field surrounding living beings, visible to those with spiritual sight'
  },
  {
    term: 'Intuition',
    category: 'general',
    definition: 'Inner knowing or spiritual guidance beyond rational thought'
  },
  {
    term: 'Manifestation',
    category: 'general',
    definition: 'Process of bringing thoughts and desires into physical reality through energy and intention'
  },
  {
    term: 'Karmic Debt',
    category: 'general',
    definition: 'Spiritual lessons or obligations from past lives that must be resolved'
  },
  {
    term: 'Soul Contract',
    category: 'general',
    definition: 'Agreement made before birth with others to experience specific lessons together'
  },
  {
    term: 'Energy Clearing',
    category: 'general',
    definition: 'Practice of removing stagnant or negative energy from a person or space'
  },
  {
    term: 'Resonance',
    category: 'general',
    definition: 'Vibrational match between consciousness and external reality'
  }
];

export function getGlossaryEntry(term: string): GlossaryEntry | undefined {
  return GLOSSARY.find(entry => entry.term.toLowerCase() === term.toLowerCase());
}

export function getGlossaryByCategory(category: string): GlossaryEntry[] {
  return GLOSSARY.filter(entry => entry.category === category);
}

export function searchGlossary(query: string): GlossaryEntry[] {
  const lowerQuery = query.toLowerCase();
  return GLOSSARY.filter(entry =>
    entry.term.toLowerCase().includes(lowerQuery) ||
    entry.definition.toLowerCase().includes(lowerQuery)
  );
}

export function getRandomGlossaryEntry(): GlossaryEntry {
  return GLOSSARY[Math.floor(Math.random() * GLOSSARY.length)];
}
