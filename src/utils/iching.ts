/**
 * I Ching Hexagrams - 64 Sacred Patterns of Change
 * The Book of Changes - ancient Chinese divination system
 */

export interface IChingHexagram {
  number: number;
  name: string;
  description: string;
  interpretation: string;
  judgment: string;
  lines: string[];
}

const I_CHING_HEXAGRAMS: IChingHexagram[] = [
  {
    number: 1,
    name: '乾 - The Creative',
    description: 'Heaven, strength, creative force',
    interpretation: 'This hexagram represents the creative principle, pure activity and creative power. It signifies strength, perseverance, and the celestial forces.',
    judgment: 'Supreme success. Furthering through perseverance.',
    lines: ['strong', 'strong', 'strong', 'strong', 'strong', 'strong']
  },
  {
    number: 2,
    name: '坤 - The Receptive',
    description: 'Earth, receptivity, nurturing',
    interpretation: 'The receptive principle, feminine, passive, yielding. It represents the earth that grounds all things. Devoted to support the creative.',
    judgment: 'Supreme success. Furthering through the perseverance of a mare.',
    lines: ['receptive', 'receptive', 'receptive', 'receptive', 'receptive', 'receptive']
  },
  {
    number: 3,
    name: '屯 - Difficulty at the Beginning',
    description: 'Chaos, sprouting, new beginnings',
    interpretation: 'Difficulty and confusion at the start. Like sprouting seeds, it suggests gradual emergence from primordial chaos.',
    judgment: 'Supreme success. Furthering. It furthers one to appoint helpers.',
    lines: ['danger', 'awake', 'chaos', 'chaos', 'struggle', 'struggle']
  },
  {
    number: 4,
    name: '蒙 - Youthful Folly',
    description: 'Ignorance, instruction, growth',
    interpretation: 'The image of ignorance and darkness. It shows youthful inexperience seeking instruction from a teacher.',
    judgment: 'Youthful folly has success. It is not I who seek the young fool.',
    lines: ['mountain', 'danger', 'chaos', 'chaos', 'strength', 'strength']
  },
  {
    number: 5,
    name: '需 - Waiting',
    description: 'Water, nourishment, patience',
    interpretation: 'Patient waiting for the right moment. Like clouds gathering before rain, it teaches the importance of timing.',
    judgment: 'Waiting. If you are sincere, you have light and success.',
    lines: ['danger', 'strength', 'strength', 'strength', 'strength', 'strength']
  },
  {
    number: 6,
    name: '訟 - Conflict',
    description: 'Opposition, struggle, discord',
    interpretation: 'Two forces in opposition create conflict. This hexagram warns of the dangers of strife and emphasizes the need for fairness.',
    judgment: 'Conflict. Do not further this. Furthering brings misfortune.',
    lines: ['strength', 'strength', 'strength', 'danger', 'danger', 'danger']
  },
  {
    number: 7,
    name: '師 - The Army',
    description: 'Unity, discipline, organization',
    interpretation: 'The army organized and disciplined, moving as one body. It represents collective action and the need for leadership.',
    judgment: 'The army needs perseverance and a strong man.',
    lines: ['danger', 'danger', 'danger', 'strength', 'mountain', 'chaos']
  },
  {
    number: 8,
    name: '比 - Holding Together',
    description: 'Union, solidarity, cooperation',
    interpretation: 'Union and cooperation. It shows the image of water above water - the community gathered together.',
    judgment: 'Holding together brings good fortune. Those without selfish designs will succeed.',
    lines: ['strength', 'water', 'water', 'water', 'danger', 'danger']
  },
  {
    number: 9,
    name: '小畜 - The Taming Power of the Small',
    description: 'Restraint, subtlety, gentleness',
    interpretation: 'Small restraining forces that accumulate. Like the wind in the sky, subtle but persistent influences shape destiny.',
    judgment: 'Dense clouds, but no rain. We come from the west.',
    lines: ['strength', 'wind', 'wind', 'wind', 'strength', 'strength']
  },
  {
    number: 10,
    name: '履 - Treading',
    description: 'Conduct, behavior, progress',
    interpretation: 'Careful treading on a dangerous path. It teaches proper conduct and right behavior in given circumstances.',
    judgment: 'Treading on the tail of the tiger. It does not bite. Success.',
    lines: ['strength', 'danger', 'danger', 'danger', 'strength', 'strength']
  },
  {
    number: 11,
    name: '泰 - Peace',
    description: 'Harmony, prosperity, balance',
    interpretation: 'Heaven moves upward, earth downward - creating harmony. Small things depart, great things approach.',
    judgment: 'The small departs, the great approaches. Good fortune and success.',
    lines: ['earth', 'earth', 'earth', 'strength', 'strength', 'strength']
  },
  {
    number: 12,
    name: '否 - Standstill',
    description: 'Stagnation, blockage, decline',
    interpretation: 'Heaven and earth turn away from each other. The superior man withdraws to preserve his worth.',
    judgment: 'Standstill. The inferior departs, the superior approaches.',
    lines: ['strength', 'strength', 'strength', 'earth', 'earth', 'earth']
  },
  {
    number: 13,
    name: '同人 - Fellowship with Men',
    description: 'Community, connection, brotherhood',
    interpretation: 'Fire in heaven - the warmth of fellowship. It brings kindred spirits together with shared purpose.',
    judgment: 'Fellowship with men. Success. Furthering to cross the great water.',
    lines: ['strength', 'fire', 'fire', 'danger', 'danger', 'danger']
  },
  {
    number: 14,
    name: '大有 - Possession in Great Measure',
    description: 'Abundance, wealth, riches',
    interpretation: 'Fire in the sky - light shining everywhere. Humility and respect accompany great possession.',
    judgment: 'Possession in great measure. Supreme success.',
    lines: ['danger', 'danger', 'danger', 'fire', 'fire', 'fire']
  },
  {
    number: 15,
    name: '謙 - Modesty',
    description: 'Humility, moderation, restraint',
    interpretation: 'Mountain below earth - modest and reserved. Modesty conjoined with strength brings true honor.',
    judgment: 'Modesty brings success. The superior man brings it to completion.',
    lines: ['mountain', 'earth', 'earth', 'earth', 'danger', 'danger']
  },
  {
    number: 16,
    name: '豫 - Enthusiasm',
    description: 'Joy, excitement, inspiration',
    interpretation: 'Thunder in the earth - the movement that stirs enthusiasm. Inspired action brings success.',
    judgment: 'Enthusiasm. Furthering when you appoint helpers.',
    lines: ['danger', 'danger', 'danger', 'earth', 'thunder', 'thunder']
  },
  {
    number: 17,
    name: '隨 - Following',
    description: 'Adaptation, yielding, compliance',
    interpretation: 'Following the signs of the time. Yielding to what is required, adapting to circumstances.',
    judgment: 'Following brings supreme success. Furthering.',
    lines: ['lake', 'lake', 'thunder', 'thunder', 'thunder', 'strength']
  },
  {
    number: 18,
    name: '蠱 - Work on What Has Been Spoiled',
    description: 'Decay, restoration, remedy',
    interpretation: 'The image of spoiling forces that must be corrected. Renewal through dedicated work and reform.',
    judgment: 'Work on what has been spoiled. Supreme success.',
    lines: ['mountain', 'mountain', 'wind', 'wind', 'wind', 'strength']
  },
  {
    number: 19,
    name: '臨 - Approach',
    description: 'Advancement, progress, growth',
    interpretation: 'Earth moving toward heaven - the approach of the superior. Growth and expansion are indicated.',
    judgment: 'Approach brings supreme success. Furthering.',
    lines: ['lake', 'lake', 'lake', 'earth', 'earth', 'earth']
  },
  {
    number: 20,
    name: '觀 - Contemplation',
    description: 'Observation, perspective, clarity',
    interpretation: 'Wind above earth - surveying the whole view. Observation and inner vision illuminate truth.',
    judgment: 'The ablution is completed. Contemplation is sincere.',
    lines: ['earth', 'earth', 'earth', 'wind', 'wind', 'wind']
  }
];

export function drawHexagram(): IChingHexagram {
  return I_CHING_HEXAGRAMS[Math.floor(Math.random() * I_CHING_HEXAGRAMS.length)];
}

export function getHexagramByNumber(number: number): IChingHexagram | undefined {
  return I_CHING_HEXAGRAMS.find(h => h.number === number);
}

export function getAllHexagrams(): IChingHexagram[] {
  return I_CHING_HEXAGRAMS;
}
