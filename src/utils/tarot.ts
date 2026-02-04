export interface TarotCard {
  name: string;
  symbol: string;
  fortune: string;
  imageUrl?: string;
  suit?: string;
}

// Use placeholder gradient cards instead of external images (more reliable)
const generateCardImage = (cardName: string): string => {
  // Create SVG placeholder cards with mystical styling
  const encoded = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#FF3333;stop-opacity:0.8" /><stop offset="100%" style="stop-color:#1a0000;stop-opacity:0.9" /></linearGradient></defs><rect width="200" height="280" fill="url(#g)"/><rect x="5" y="5" width="190" height="270" fill="none" stroke="#FF3333" stroke-width="2"/><text x="100" y="140" font-size="16" fill="#FF3333" text-anchor="middle" dominant-baseline="middle" font-family="serif" font-weight="bold">${cardName}</text></svg>`);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
};

const MAJOR_ARCANA: TarotCard[] = [
  { name: 'THE FOOL', symbol: '0', fortune: 'Leap into the void; the fall is where transformation begins.', imageUrl: generateCardImage('THE FOOL') },
  { name: 'THE MAGICIAN', symbol: 'I', fortune: 'You possess all tools required; doubt is the only barrier.', imageUrl: generateCardImage('THE MAGICIAN') },
  { name: 'THE HIGH PRIESTESS', symbol: 'II', fortune: 'Silence holds more truth than a thousand spoken lies.', imageUrl: generateCardImage('HIGH PRIESTESS') },
  { name: 'THE EMPRESS', symbol: 'III', fortune: 'Creation demands sacrifice; what will you offer to birth the new?', imageUrl: generateCardImage('THE EMPRESS') },
  { name: 'THE EMPEROR', symbol: 'IV', fortune: 'Structure without flexibility becomes a prison of your own design.', imageUrl: generateCardImage('THE EMPEROR') },
  { name: 'THE HIEROPHANT', symbol: 'V', fortune: 'Tradition is a door; you must decide whether to enter or burn it down.', imageUrl: generateCardImage('HIEROPHANT') },
  { name: 'THE LOVERS', symbol: 'VI', fortune: 'Every choice is a death; choose the future worth dying for.', imageUrl: generateCardImage('THE LOVERS') },
  { name: 'THE CHARIOT', symbol: 'VII', fortune: 'Victory requires control, but control requires surrender to motion.', imageUrl: generateCardImage('CHARIOT') },
  { name: 'STRENGTH', symbol: 'VIII', fortune: 'True power whispers; force is the language of the desperate.', imageUrl: generateCardImage('STRENGTH') },
  { name: 'THE HERMIT', symbol: 'IX', fortune: 'In solitude, you will meet the self you have been avoiding.', imageUrl: generateCardImage('THE HERMIT') },
  { name: 'WHEEL OF FORTUNE', symbol: 'X', fortune: 'The wheel turns regardless; will you cling or learn to spin?', imageUrl: generateCardImage('WHEEL') },
  { name: 'JUSTICE', symbol: 'XI', fortune: 'Balance is not gentle; the scales demand blood or tears.', imageUrl: generateCardImage('JUSTICE') },
  { name: 'THE HANGED MAN', symbol: 'XII', fortune: 'Inversion reveals truths that upright vision obscures forever.', imageUrl: generateCardImage('HANGED MAN') },
  { name: 'DEATH', symbol: 'XIII', fortune: 'Endings are doorways; resistance only prolongs the inevitable pain.', imageUrl: generateCardImage('DEATH') },
  { name: 'TEMPERANCE', symbol: 'XIV', fortune: 'Alchemy requires patience; rushing the process poisons the result.', imageUrl: generateCardImage('TEMPERANCE') },
  { name: 'THE DEVIL', symbol: 'XV', fortune: 'The chains are unlocked; you stay bound by choice, not force.', imageUrl: generateCardImage('THE DEVIL') },
  { name: 'THE TOWER', symbol: 'XVI', fortune: 'Destruction clears ground; what you rebuild defines your future.', imageUrl: generateCardImage('TOWER') },
  { name: 'THE STAR', symbol: 'XVII', fortune: 'Hope is a weapon; wield it carefully or be cut by its edge.', imageUrl: generateCardImage('THE STAR') },
  { name: 'THE MOON', symbol: 'XVIII', fortune: 'Illusion and truth dance together; your task is discernment, not judgment.', imageUrl: generateCardImage('THE MOON') },
  { name: 'THE SUN', symbol: 'XIX', fortune: 'Clarity burns away comforting shadows; are you ready for naked truth?', imageUrl: generateCardImage('THE SUN') },
  { name: 'JUDGEMENT', symbol: 'XX', fortune: 'Resurrection demands you face everything you buried alive.', imageUrl: generateCardImage('JUDGEMENT') },
  { name: 'THE WORLD', symbol: 'XXI', fortune: 'Completion is not an ending; it is permission to begin again, wiser.', imageUrl: generateCardImage('THE WORLD') },
];

const ALL_CARDS: TarotCard[] = MAJOR_ARCANA;

export function drawTarotCards(): TarotCard[] {
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}
