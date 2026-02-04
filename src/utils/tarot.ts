export interface TarotCard {
  name: string;
  symbol: string;
  fortune: string;
}

const MAJOR_ARCANA: TarotCard[] = [
  {
    name: 'THE FOOL',
    symbol: '0',
    fortune: 'Leap into the void; the fall is where transformation begins.',
  },
  {
    name: 'THE MAGICIAN',
    symbol: 'I',
    fortune: 'You possess all tools required; doubt is the only barrier.',
  },
  {
    name: 'THE HIGH PRIESTESS',
    symbol: 'II',
    fortune: 'Silence holds more truth than a thousand spoken lies.',
  },
  {
    name: 'THE EMPRESS',
    symbol: 'III',
    fortune: 'Creation demands sacrifice; what will you offer to birth the new?',
  },
  {
    name: 'THE EMPEROR',
    symbol: 'IV',
    fortune: 'Structure without flexibility becomes a prison of your own design.',
  },
  {
    name: 'THE HIEROPHANT',
    symbol: 'V',
    fortune: 'Tradition is a door; you must decide whether to enter or burn it down.',
  },
  {
    name: 'THE LOVERS',
    symbol: 'VI',
    fortune: 'Every choice is a death; choose the future worth dying for.',
  },
  {
    name: 'THE CHARIOT',
    symbol: 'VII',
    fortune: 'Victory requires control, but control requires surrender to motion.',
  },
  {
    name: 'STRENGTH',
    symbol: 'VIII',
    fortune: 'True power whispers; force is the language of the desperate.',
  },
  {
    name: 'THE HERMIT',
    symbol: 'IX',
    fortune: 'In solitude, you will meet the self you have been avoiding.',
  },
  {
    name: 'WHEEL OF FORTUNE',
    symbol: 'X',
    fortune: 'The wheel turns regardless; will you cling or learn to spin?',
  },
  {
    name: 'JUSTICE',
    symbol: 'XI',
    fortune: 'Balance is not gentle; the scales demand blood or tears.',
  },
  {
    name: 'THE HANGED MAN',
    symbol: 'XII',
    fortune: 'Inversion reveals truths that upright vision obscures forever.',
  },
  {
    name: 'DEATH',
    symbol: 'XIII',
    fortune: 'Endings are doorways; resistance only prolongs the inevitable pain.',
  },
  {
    name: 'TEMPERANCE',
    symbol: 'XIV',
    fortune: 'Alchemy requires patience; rushing the process poisons the result.',
  },
  {
    name: 'THE DEVIL',
    symbol: 'XV',
    fortune: 'The chains are unlocked; you stay bound by choice, not force.',
  },
  {
    name: 'THE TOWER',
    symbol: 'XVI',
    fortune: 'Destruction clears ground; what you rebuild defines your future.',
  },
  {
    name: 'THE STAR',
    symbol: 'XVII',
    fortune: 'Hope is a weapon; wield it carefully or be cut by its edge.',
  },
  {
    name: 'THE MOON',
    symbol: 'XVIII',
    fortune: 'Illusion and truth dance together; your task is discernment, not judgment.',
  },
  {
    name: 'THE SUN',
    symbol: 'XIX',
    fortune: 'Clarity burns away comforting shadows; are you ready for naked truth?',
  },
  {
    name: 'JUDGEMENT',
    symbol: 'XX',
    fortune: 'Resurrection demands you face everything you buried alive.',
  },
  {
    name: 'THE WORLD',
    symbol: 'XXI',
    fortune: 'Completion is not an ending; it is permission to begin again, wiser.',
  },
];

export function drawTarotCards(): TarotCard[] {
  const shuffled = [...MAJOR_ARCANA].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}
