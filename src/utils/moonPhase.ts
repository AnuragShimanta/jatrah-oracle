/**
 * Moon Phase Calculator
 * Determines birth moon sign and lunar phase effects
 */

export interface MoonInfo {
  phase: string;
  sign: string;
  description: string;
  characteristics: string[];
  emotionalTraits: string[];
  spiritualMeaning: string;
}

const ZODIAC_SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
                       'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];

const MOON_PHASES = [
  { name: 'New Moon', description: 'New beginnings, fresh starts, hidden potential' },
  { name: 'Waxing Crescent', description: 'Growth, intention-setting, pursuing goals' },
  { name: 'First Quarter', description: 'Challenges, decisions, taking action' },
  { name: 'Waxing Gibbous', description: 'Refinement, persistence, building momentum' },
  { name: 'Full Moon', description: 'Culmination, revelation, peak energy' },
  { name: 'Waning Gibbous', description: 'Gratitude, lessons learned, integration' },
  { name: 'Last Quarter', description: 'Letting go, releasing, inner wisdom' },
  { name: 'Waning Crescent', description: 'Rest, reflection, preparing for renewal' }
];

const MOON_SIGN_TRAITS: Record<string, { characteristics: string[]; emotionalTraits: string[] }> = {
  'Aries': {
    characteristics: ['Courageous', 'Impulsive', 'Passionate', 'Direct'],
    emotionalTraits: ['Fiery', 'Quick-tempered', 'Energetic', 'Bold']
  },
  'Taurus': {
    characteristics: ['Stable', 'Sensual', 'Practical', 'Reliable'],
    emotionalTraits: ['Grounded', 'Patient', 'Stubborn', 'Peaceful']
  },
  'Gemini': {
    characteristics: ['Curious', 'Communicative', 'Witty', 'Adaptable'],
    emotionalTraits: ['Anxious', 'Intellectual', 'Restless', 'Social']
  },
  'Cancer': {
    characteristics: ['Protective', 'Intuitive', 'Nurturing', 'Sensitive'],
    emotionalTraits: ['Moody', 'Empathetic', 'Sentimental', 'Withdrawn']
  },
  'Leo': {
    characteristics: ['Creative', 'Generous', 'Proud', 'Confident'],
    emotionalTraits: ['Dramatic', 'Warm', 'Self-centered', 'Joyful']
  },
  'Virgo': {
    characteristics: ['Analytical', 'Practical', 'Perfectionist', 'Helpful'],
    emotionalTraits: ['Worried', 'Critical', 'Reserved', 'Thoughtful']
  },
  'Libra': {
    characteristics: ['Balanced', 'Diplomatic', 'Social', 'Artistic'],
    emotionalTraits: ['Indecisive', 'Harmonious', 'Charming', 'Analytical']
  },
  'Scorpio': {
    characteristics: ['Intense', 'Secretive', 'Powerful', 'Magnetic'],
    emotionalTraits: ['Jealous', 'Passionate', 'Transformative', 'Mysterious']
  },
  'Sagittarius': {
    characteristics: ['Optimistic', 'Philosophical', 'Adventurous', 'Free-spirited'],
    emotionalTraits: ['Reckless', 'Enthusiastic', 'Expansive', 'Honest']
  },
  'Capricorn': {
    characteristics: ['Ambitious', 'Responsible', 'Disciplined', 'Serious'],
    emotionalTraits: ['Cold', 'Determined', 'Fearful', 'Reserved']
  },
  'Aquarius': {
    characteristics: ['Independent', 'Intellectual', 'Humanitarian', 'Quirky'],
    emotionalTraits: ['Detached', 'Innovative', 'Aloof', 'Progressive']
  },
  'Pisces': {
    characteristics: ['Spiritual', 'Intuitive', 'Compassionate', 'Artistic'],
    emotionalTraits: ['Escapist', 'Dreamy', 'Sensitive', 'Empathetic']
  }
};

function getZodiacSign(day: number, month: number): string {
  // Simplified zodiac assignment
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return ZODIAC_SIGNS[0];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return ZODIAC_SIGNS[1];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return ZODIAC_SIGNS[2];
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return ZODIAC_SIGNS[3];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return ZODIAC_SIGNS[4];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return ZODIAC_SIGNS[5];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return ZODIAC_SIGNS[6];
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return ZODIAC_SIGNS[7];
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return ZODIAC_SIGNS[8];
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return ZODIAC_SIGNS[9];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return ZODIAC_SIGNS[10];
  return ZODIAC_SIGNS[11]; // Pisces
}

function getMoonPhase(day: number, month: number, year: number): string {
  // Simplified lunar cycle calculation
  const lunarCycle = 29.53;
  const knownNewMoon = new Date(2000, 0, 6);
  const birthDate = new Date(year, month - 1, day);
  const daysSinceNewMoon = Math.floor((birthDate.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24));
  const cyclePosition = ((daysSinceNewMoon % lunarCycle) + lunarCycle) % lunarCycle; // Handle negative values
  const phaseIndex = Math.floor(cyclePosition / (lunarCycle / 8)) % MOON_PHASES.length;
  return MOON_PHASES[phaseIndex].name;
}

export function calculateMoonSign(birthDate: string): MoonInfo {
  try {
    console.log('calculateMoonSign - Input date:', birthDate);
    const parts = birthDate.split('-');
    console.log('calculateMoonSign - Split parts:', parts);
    const [year, month, day] = parts.map(Number);
    console.log('calculateMoonSign - Parsed:', { year, month, day });

    const sign = getZodiacSign(day, month);
    console.log('calculateMoonSign - Zodiac sign:', sign);

    const phase = getMoonPhase(day, month, year);
    console.log('calculateMoonSign - Moon phase:', phase);

    const traits = MOON_SIGN_TRAITS[sign] || { characteristics: [], emotionalTraits: [] };
    console.log('calculateMoonSign - Traits found:', !!traits.characteristics?.length);

    const phaseData = MOON_PHASES.find(p => p.name === phase);
    console.log('calculateMoonSign - Phase data found:', !!phaseData);

    const result = {
      phase,
      sign,
      description: phaseData?.description || 'Mysterious lunar influence',
      characteristics: traits.characteristics,
      emotionalTraits: traits.emotionalTraits,
      spiritualMeaning: `Your moon sign ${sign} in the ${phase} phase amplifies your inner emotional world and intuitive nature.`
    };

    console.log('calculateMoonSign - Final result:', result);
    return result;
  } catch (err) {
    console.error('calculateMoonSign - Exception:', err);
    throw new Error('Invalid date format');
  }
}

export function getCurrentMoonPhase(): string {
  const today = new Date();
  return getMoonPhase(today.getDate(), today.getMonth() + 1, today.getFullYear());
}
