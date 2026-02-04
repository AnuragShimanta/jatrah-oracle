export interface TarotCard {
  name: string;
  symbol: string;
  fortune: string;
  imageUrl: string;
  suit?: string;
  number?: string;
}

// Card name mappings
const TRUMP_NAMES: Record<number, string> = {
  0: 'THE FOOL',
  1: 'THE MAGICIAN',
  2: 'THE HIGH PRIESTESS',
  3: 'THE EMPRESS',
  4: 'THE EMPEROR',
  5: 'THE HIEROPHANT',
  6: 'THE LOVERS',
  7: 'THE CHARIOT',
  8: 'STRENGTH',
  9: 'THE HERMIT',
  10: 'WHEEL OF FORTUNE',
  11: 'JUSTICE',
  12: 'THE HANGED MAN',
  13: 'DEATH',
  14: 'TEMPERANCE',
  15: 'THE DEVIL',
  16: 'THE TOWER',
  17: 'THE STAR',
  18: 'THE MOON',
  19: 'THE SUN',
  20: 'JUDGEMENT',
  21: 'THE WORLD',
};

const RANK_NAMES: Record<string, string> = {
  '0A': 'ACE',
  '02': 'TWO',
  '03': 'THREE',
  '04': 'FOUR',
  '05': 'FIVE',
  '06': 'SIX',
  '07': 'SEVEN',
  '08': 'EIGHT',
  '09': 'NINE',
  '10': 'TEN',
  'J1': 'PAGE',
  'J2': 'KNIGHT',
  'QU': 'QUEEN',
  'KI': 'KING',
};

const SUIT_NAMES: Record<string, string> = {
  P: 'PENTACLES',
  W: 'WANDS',
  C: 'CUPS',
  S: 'SWORDS',
};

// Trump/Major Arcana Fortunes
const TRUMP_FORTUNES: Record<number, string> = {
  0: 'Leap into the void; the fall is where transformation begins.',
  1: 'You possess all tools required; doubt is the only barrier.',
  2: 'Silence holds more truth than a thousand spoken lies.',
  3: 'Creation demands sacrifice; what will you offer to birth the new?',
  4: 'Structure without flexibility becomes a prison of your own design.',
  5: 'Tradition is a door; you must decide whether to enter or burn it down.',
  6: 'Every choice is a death; choose the future worth dying for.',
  7: 'Victory requires control, but control requires surrender to motion.',
  8: 'True power whispers; force is the language of the desperate.',
  9: 'In solitude, you will meet the self you have been avoiding.',
  10: 'The wheel turns regardless; will you cling or learn to spin?',
  11: 'Balance is not gentle; the scales demand blood or tears.',
  12: 'Inversion reveals truths that upright vision obscures forever.',
  13: 'Endings are doorways; resistance only prolongs the inevitable pain.',
  14: 'Alchemy requires patience; rushing the process poisons the result.',
  15: 'The chains are unlocked; you stay bound by choice, not force.',
  16: 'Destruction clears ground; what you rebuild defines your future.',
  17: 'Hope is a weapon; wield it carefully or be cut by its edge.',
  18: 'Illusion and truth dance together; your task is discernment, not judgment.',
  19: 'Clarity burns away comforting shadows; are you ready for naked truth?',
  20: 'Resurrection demands you face everything you buried alive.',
  21: 'Completion is not an ending; it is permission to begin again, wiser.',
};

// Generate all Major Arcana cards
const MAJOR_ARCANA: TarotCard[] = Array.from({ length: 22 }, (_, i) => ({
  name: TRUMP_NAMES[i],
  symbol: String(i),
  fortune: TRUMP_FORTUNES[i],
  imageUrl: `/cards/sm_RWSa-T-${String(i).padStart(2, '0')}.webp`,
}));

// Generate all Minor Arcana cards
const generateMinorArcana = (): TarotCard[] => {
  const cards: TarotCard[] = [];
  const suits = [
    { code: 'P', name: 'Pentacles' },
    { code: 'W', name: 'Wands' },
    { code: 'C', name: 'Cups' },
    { code: 'S', name: 'Swords' },
  ];

  const suitFortunes = {
    P: {
      '0A': 'A new beginning in material prosperity awaits.',
      '02': 'Balance and harmony flow through your hands.',
      '03': 'Collaboration brings reward; build with others.',
      '04': 'Holding too tightly suffocates what you love.',
      '05': 'Want whispers louder than abundance ever will.',
      '06': 'Give and receive; the cycle sustains all.',
      '07': 'Your labor bears fruit; patience has been rewarded.',
      '08': 'Skill sharpened becomes power wielded.',
      '09': 'Comfort earned can become a cage.',
      '10': 'Wealth flows through generations and bonds.',
      'J1': 'A young seeker of material mastery appears.',
      'J2': 'An adventurer of wealth and new lands rises.',
      'QU': 'The earth mother blesses your endeavors.',
      'KI': 'Authority and abundance speak with one voice.',
    },
    W: {
      '0A': 'Fire ignites your purpose; passion awakens.',
      '02': 'Harmony balances opposing forces within.',
      '03': 'Collaboration builds strength beyond measure.',
      '04': 'Rest before the next battle begins.',
      '05': 'Conflict teaches what peace cannot.',
      '06': 'Victory comes to those who persist.',
      '07': 'Stand firm; your conviction is your shield.',
      '08': 'Swift movement carries you toward destiny.',
      '09': 'Defend your ground; you have earned it.',
      '10': 'The burden is heavy; seek help or release it.',
      'J1': 'A young explorer of passion and vision emerges.',
      'J2': 'An adventurer rides forth with bold intent.',
      'QU': 'The flame of creativity burns bright within.',
      'KI': 'Leadership and passion unite in one soul.',
    },
    C: {
      '0A': 'Love begins; emotions overflow with possibility.',
      '02': 'Two hearts find harmony in understanding.',
      '03': 'Joy multiplies when shared with others.',
      '04': 'Stagnation hides beneath complacency.',
      '05': 'Loss teaches the value of what remains.',
      '06': 'Nostalgia calls; past sweetness returns.',
      '07': 'Dreams outnumber deeds; choose wisely.',
      '08': 'The heart knows when to walk away.',
      '09': 'Satisfaction blooms from emotional fulfillment.',
      '10': 'Family bonds anchor you in love.',
      'J1': 'A young student of the heart awakens.',
      'J2': 'An adventurer seeks emotional truth.',
      'QU': 'The waters of compassion run deep.',
      'KI': 'Emotional wisdom rules with a gentle hand.',
    },
    S: {
      '0A': 'Truth cuts; clarity demands attention.',
      '02': 'Stillness masks tension beneath.',
      '03': 'Heartbreak sharpens what was dull.',
      '04': 'Rest from conflict; recover your strength.',
      '05': 'Defeat feeds wisdom in the soil of pain.',
      '06': 'Hard choices lead to calmer shores.',
      '07': 'Deception clouds judgment; trust your instinct.',
      '08': 'Trapped by circumstance or choice; examine both.',
      '09': 'Suffering teaches what ease cannot.',
      '10': 'The blade falls; ruin precedes renewal.',
      'J1': 'A young voice of truth and clarity speaks.',
      'J2': 'An adventurer challenges with sharp wisdom.',
      'QU': 'The blade of clarity cuts away illusion.',
      'KI': 'Truth reigns with uncompromising power.',
    },
  };

  suits.forEach(suit => {
    const ranks = ['0A', '02', '03', '04', '05', '06', '07', '08', '09', '10', 'J1', 'J2', 'QU', 'KI'];
    ranks.forEach(rank => {
      cards.push({
        name: `${RANK_NAMES[rank]} OF ${SUIT_NAMES[suit.code]}`,
        symbol: rank,
        fortune: suitFortunes[suit.code as keyof typeof suitFortunes][rank as keyof typeof suitFortunes['P']] || 'The card speaks in mysteries.',
        imageUrl: `/cards/sm_RWSa-${suit.code}-${rank}.webp`,
        suit: suit.code,
        number: rank,
      });
    });
  });

  return cards;
};

const MINOR_ARCANA = generateMinorArcana();

const ALL_CARDS: TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

/**
 * Draw three random tarot cards (Past, Present, Future)
 */
export function drawTarotCards(): TarotCard[] {
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

/**
 * Get a specific card by name
 */
export function getCardByName(name: string): TarotCard | undefined {
  return ALL_CARDS.find(card => card.name.toLowerCase() === name.toLowerCase());
}

/**
 * Get all cards from a specific suit
 */
export function getCardsBySuit(suit: string): TarotCard[] {
  return ALL_CARDS.filter(card => card.suit === suit.toUpperCase().charAt(0));
}

/**
 * Get all Major Arcana cards
 */
export function getMajorArcana(): TarotCard[] {
  return MAJOR_ARCANA;
}

/**
 * Get all Minor Arcana cards
 */
export function getMinorArcana(): TarotCard[] {
  return MINOR_ARCANA;
}

export default ALL_CARDS;
