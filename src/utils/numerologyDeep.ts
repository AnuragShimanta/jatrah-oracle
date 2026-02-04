/**
 * Extended Numerology System
 * Life Path, Destiny, Personality, Expression, and Soul Urge numbers
 */

export interface NumerologyProfile {
  lifePathNumber: number;
  destinyNumber: number;
  personalityNumber: number;
  expressionNumber: number;
  soulUrgeNumber: number;
  interpretations: Record<string, string>;
}

function reduceToSingleDigit(num: number): number {
  while (num >= 10) {
    num = Math.floor(num / 10) + (num % 10);
  }
  return num;
}

function getLetterValue(letter: string): number {
  const upper = letter.toUpperCase();
  return upper.charCodeAt(0) - 64;
}

function sumLetterValues(text: string, includeVowels: boolean = true): number {
  return text
    .split('')
    .filter(char => {
      if (!char.match(/[a-z]/i)) return false;
      if (!includeVowels && 'aeiouAEIOU'.includes(char)) return false;
      return true;
    })
    .reduce((sum, char) => sum + getLetterValue(char), 0);
}

const NUMBER_MEANINGS: Record<number, string> = {
  1: 'Leader, Pioneer, Independent, Initiator',
  2: 'Diplomat, Partner, Peacemaker, Intuitive',
  3: 'Creator, Communicator, Optimistic, Expressive',
  4: 'Builder, Practical, Stable, Organized',
  5: 'Adventurer, Freedom-seeker, Dynamic, Adaptable',
  6: 'Caregiver, Nurturer, Responsible, Harmonious',
  7: 'Seeker, Spiritual, Analytical, Mysterious',
  8: 'Achiever, Ambitious, Powerful, Material',
  9: 'Humanitarian, Compassionate, Universal, Transformative',
  11: 'Visionary, Intuitive Master, Spiritual Insight',
  22: 'Master Builder, Grand Vision, Manifestation'
};

export function calculateLifePathNumber(birthDate: string): number {
  const [year, month, day] = birthDate.split('-').map(Number);
  const sum = year + month + day;
  return reduceToSingleDigit(sum);
}

export function calculateDestinyNumber(name: string): number {
  const sum = sumLetterValues(name, true);
  return reduceToSingleDigit(sum);
}

export function calculatePersonalityNumber(name: string): number {
  const sum = sumLetterValues(name, false);
  return reduceToSingleDigit(sum);
}

export function calculateExpressionNumber(name: string): number {
  return calculateDestinyNumber(name);
}

export function calculateSoulUrgeNumber(name: string): number {
  return calculatePersonalityNumber(name);
}

export function getNumberMeaning(num: number): string {
  return NUMBER_MEANINGS[num] || `Number ${num} holds deep spiritual significance`;
}

export function calculateFullNumerologyProfile(name: string, birthDate: string): NumerologyProfile {
  const lifePathNumber = calculateLifePathNumber(birthDate);
  const destinyNumber = calculateDestinyNumber(name);
  const personalityNumber = calculatePersonalityNumber(name);
  const expressionNumber = calculateExpressionNumber(name);
  const soulUrgeNumber = calculateSoulUrgeNumber(name);

  return {
    lifePathNumber,
    destinyNumber,
    personalityNumber,
    expressionNumber,
    soulUrgeNumber,
    interpretations: {
      lifePathNumber: `Life Path: ${getNumberMeaning(lifePathNumber)}`,
      destinyNumber: `Destiny: ${getNumberMeaning(destinyNumber)}`,
      personalityNumber: `Personality: ${getNumberMeaning(personalityNumber)}`,
      expressionNumber: `Expression: ${getNumberMeaning(expressionNumber)}`,
      soulUrgeNumber: `Soul Urge: ${getNumberMeaning(soulUrgeNumber)}`
    }
  };
}
