/**
 * Norse Rune Reading System
 * 24 Elder Futhark Runes with mystical interpretations
 */

export interface Rune {
  id: string;
  name: string;
  letter: string;
  meaning: string;
  reversed: string;
  element: string;
  description: string;
}

const ELDER_FUTHARK: Rune[] = [
  {
    id: 'fehu',
    name: 'Fehu',
    letter: 'ᚠ',
    meaning: 'Wealth, Abundance, Prosperity',
    reversed: 'Poverty, Loss, Greed',
    element: 'Fire',
    description: 'The rune of material wealth and cattle. Represents abundance, security, and prosperity in all forms.'
  },
  {
    id: 'uruz',
    name: 'Uruz',
    letter: 'ᚢ',
    meaning: 'Strength, Courage, Wildness',
    reversed: 'Weakness, Sickness, Vulnerability',
    element: 'Earth',
    description: 'The primal strength of the wild ox. Represents untamed power, healing, and vitality.'
  },
  {
    id: 'thurisaz',
    name: 'Thurisaz',
    letter: 'ᚦ',
    meaning: 'Gateway, Protection, Defense',
    reversed: 'Danger, Betrayal, Chaos',
    element: 'Fire',
    description: 'The thorn of the giant. Represents protection, conflict resolution, and doorways to change.'
  },
  {
    id: 'ansuz',
    name: 'Ansuz',
    letter: 'ᚨ',
    meaning: 'Communication, Wisdom, Divine Message',
    reversed: 'Miscommunication, Silence, Confusion',
    element: 'Air',
    description: 'The rune of Odin. Represents communication, wisdom, creativity, and inspiration.'
  },
  {
    id: 'raidho',
    name: 'Raidho',
    letter: 'ᚱ',
    meaning: 'Journey, Movement, Progress',
    reversed: 'Stagnation, Delay, Discord',
    element: 'Air',
    description: 'The rune of the journey and the wagon. Represents travel, movement, and finding your path.'
  },
  {
    id: 'kenaz',
    name: 'Kenaz',
    letter: 'ᚲ',
    meaning: 'Fire, Passion, Transformation',
    reversed: 'Illness, Blockage, Despair',
    element: 'Fire',
    description: 'The torch of knowledge. Represents creativity, passion, and the transformative power of fire.'
  },
  {
    id: 'gebo',
    name: 'Gebo',
    letter: 'ᚷ',
    meaning: 'Gift, Partnership, Balance',
    reversed: 'Imbalance, Debt, Betrayal',
    element: 'Air',
    description: 'The rune of the gift. Represents exchange, partnership, and the balance of give and take.'
  },
  {
    id: 'wunjo',
    name: 'Wunjo',
    letter: 'ᚹ',
    meaning: 'Joy, Harmony, Comfort',
    reversed: 'Sorrow, Dysfunction, Despair',
    element: 'Fire',
    description: 'Joy and harmony. Represents well-being, contentment, and the fulfillment of desires.'
  },
  {
    id: 'hagalaz',
    name: 'Hagalaz',
    letter: 'ᚺ',
    meaning: 'Disruption, Hail, Crisis',
    reversed: 'Stagnation, Controlled Chaos',
    element: 'Water',
    description: 'The hailstone that breaks patterns. Represents disruption, breakthrough, and necessary change.'
  },
  {
    id: 'nauthiz',
    name: 'Nauthiz',
    letter: 'ᚾ',
    meaning: 'Necessity, Constraint, Friction',
    reversed: 'Bondage, Hardship, Constraint',
    element: 'Fire',
    description: 'The force of necessity. Represents survival, motivation, and overcoming obstacles.'
  },
  {
    id: 'isa',
    name: 'Isa',
    letter: 'ᚨ',
    meaning: 'Stillness, Ice, Pause',
    reversed: 'Stagnation, Isolation',
    element: 'Water',
    description: 'The ice crystal. Represents stillness, preservation, and a moment to reflect and gather strength.'
  },
  {
    id: 'jera',
    name: 'Jera',
    letter: 'ᛃ',
    meaning: 'Harvest, Cycle, Reward',
    reversed: 'Delay, Injustice, Setback',
    element: 'Earth',
    description: 'The year and harvest. Represents cycles, growth, and the rewards of your labors.'
  },
  {
    id: 'eihwaz',
    name: 'Eihwaz',
    letter: 'ᛇ',
    meaning: 'Protection, Strength, Yew Tree',
    reversed: 'Vulnerability, Upheaval',
    element: 'Earth',
    description: 'The yew tree, ancient and protecting. Represents endurance, protection, and inner strength.'
  },
  {
    id: 'perthro',
    name: 'Perthro',
    letter: 'ᛈ',
    meaning: 'Mystery, Secrets, Initiation',
    reversed: 'Isolation, Hidden Threats',
    element: 'Water',
    description: 'The cup of fate. Represents mysteries, games of chance, and hidden knowledge.'
  },
  {
    id: 'algiz',
    name: 'Algiz',
    letter: 'ᛉ',
    meaning: 'Protection, Guidance, Elk',
    reversed: 'Danger, Defenselessness',
    element: 'Water',
    description: 'The sacred elk. Represents spiritual protection, higher consciousness, and divine guidance.'
  },
  {
    id: 'sowilo',
    name: 'Sowilo',
    letter: 'ᛊ',
    meaning: 'Sun, Success, Clarity',
    reversed: 'Failure, Despair, Falseness',
    element: 'Fire',
    description: 'The sun itself. Represents success, victory, clarity, and positive energy.'
  },
  {
    id: 'tiwaz',
    name: 'Tiwaz',
    letter: 'ᛏ',
    meaning: 'Victory, Justice, Courage',
    reversed: 'Defeat, Injustice, Cowardice',
    element: 'Fire',
    description: 'The god of war and justice. Represents justice, discipline, and righteous victory.'
  },
  {
    id: 'berkano',
    name: 'Berkano',
    letter: 'ᛒ',
    meaning: 'Birch, Birth, New Beginning',
    reversed: 'Stagnation, Decay, Barrenness',
    element: 'Earth',
    description: 'The birch tree. Represents fertility, birth, new beginnings, and growth.'
  },
  {
    id: 'ehwaz',
    name: 'Ehwaz',
    letter: 'ᛖ',
    meaning: 'Horse, Movement, Trust',
    reversed: 'Betrayal, Separation, Stagnation',
    element: 'Air',
    description: 'The horse. Represents partnership, trust, movement, and loyal companionship.'
  },
  {
    id: 'mannaz',
    name: 'Mannaz',
    letter: 'ᛗ',
    meaning: 'Humanity, Self, Community',
    reversed: 'Weakness, Selfishness, Isolation',
    element: 'Air',
    description: 'The human being. Represents humanity, consciousness, and interconnected community.'
  },
  {
    id: 'laguz',
    name: 'Laguz',
    letter: 'ᛚ',
    meaning: 'Water, Flow, Intuition',
    reversed: 'Blockage, Stagnation, Confusion',
    element: 'Water',
    description: 'The water and life force. Represents intuition, emotion, and the flow of energy.'
  },
  {
    id: 'ingwaz',
    name: 'Ingwaz',
    letter: 'ᛝ',
    meaning: 'Fertility, Seed, Completion',
    reversed: 'Stagnation, Blockage',
    element: 'Earth',
    description: 'The god of fertility. Represents wholeness, completion, and the seed of potential.'
  },
  {
    id: 'othila',
    name: 'Othila',
    letter: 'ᛟ',
    meaning: 'Heritage, Home, Property',
    reversed: 'Loss, Dispossession, Homelessness',
    element: 'Earth',
    description: 'The ancestral home. Represents inheritance, legacy, family, and homeland.'
  },
  {
    id: 'dagaz',
    name: 'Dagaz',
    letter: 'ᛞ',
    meaning: 'Day, Breakthrough, Light',
    reversed: 'Blindness, Darkness, Delay',
    element: 'Fire',
    description: 'The day and light. Represents breakthrough, transformation, and awakening to truth.'
  }
];

export function drawRunes(count: number = 3): Array<{ rune: Rune; reversed: boolean }> {
  const result: Array<{ rune: Rune; reversed: boolean }> = [];
  const shuffled = [...ELDER_FUTHARK].sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < count && i < shuffled.length; i++) {
    const reversed = Math.random() > 0.5;
    result.push({
      rune: shuffled[i],
      reversed
    });
  }
  
  return result;
}

export function getRuneInterpretation(rune: Rune, reversed: boolean): string {
  return reversed ? rune.reversed : rune.meaning;
}
