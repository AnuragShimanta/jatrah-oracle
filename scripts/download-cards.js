/**
 * Download Rider-Waite-Smith Tarot Cards from steve-p.org
 * This script fetches all 78 tarot card images and organizes them
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BASE_URL = 'https://steve-p.org/cards';
const CARD_DIR = path.join(__dirname, '..', 'public', 'cards');

// Ensure directory exists
if (!fs.existsSync(CARD_DIR)) {
  fs.mkdirSync(CARD_DIR, { recursive: true });
}

// Card definitions with their image filenames
const TRUMP_CARDS = Array.from({ length: 22 }, (_, i) => ({
  filename: `sm_RWSa-T-${String(i).padStart(2, '0')}.webp`,
  type: 'trump',
}));

const SUIT_CARDS = [];
const suits = [
  { code: 'P', name: 'Pentacles' },
  { code: 'W', name: 'Wands' },
  { code: 'C', name: 'Cups' },
  { code: 'S', name: 'Swords' },
];

suits.forEach(suit => {
  // Ace
  SUIT_CARDS.push({
    filename: `sm_RWSa-${suit.code}-0A.webp`,
    type: 'suit',
    suit: suit.code,
  });
  // 2-10
  for (let i = 2; i <= 10; i++) {
    SUIT_CARDS.push({
      filename: `sm_RWSa-${suit.code}-${String(i).padStart(2, '0')}.webp`,
      type: 'suit',
      suit: suit.code,
    });
  }
  // Page (J1), Knight (J2), Queen, King
  SUIT_CARDS.push(
    { filename: `sm_RWSa-${suit.code}-J1.webp`, type: 'suit', suit: suit.code },
    { filename: `sm_RWSa-${suit.code}-J2.webp`, type: 'suit', suit: suit.code },
    { filename: `sm_RWSa-${suit.code}-QU.webp`, type: 'suit', suit: suit.code },
    { filename: `sm_RWSa-${suit.code}-KI.webp`, type: 'suit', suit: suit.code }
  );
});

const ALL_CARDS = [...TRUMP_CARDS, ...SUIT_CARDS];

console.log(`📥 Downloading ${ALL_CARDS.length} tarot cards...`);

let downloaded = 0;
let failed = 0;

ALL_CARDS.forEach((card, index) => {
  const url = `${BASE_URL}/small/${card.filename}`;
  const filepath = path.join(CARD_DIR, card.filename);

  // Skip if already exists
  if (fs.existsSync(filepath)) {
    console.log(`✓ ${card.filename} (already exists)`);
    downloaded++;
    return;
  }

  const file = fs.createWriteStream(filepath);

  https
    .get(url, response => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        downloaded++;
        console.log(`✓ [${downloaded}/${ALL_CARDS.length}] Downloaded: ${card.filename}`);
      });
    })
    .on('error', err => {
      fs.unlink(filepath, () => {}); // Delete partial file
      failed++;
      console.error(`✗ Failed: ${card.filename}`);
    });
});

// Summary after all downloads
setTimeout(() => {
  console.log(`\n✅ Download complete!`);
  console.log(`   Downloaded: ${downloaded}`);
  console.log(`   Failed: ${failed}`);
  console.log(`   Total: ${ALL_CARDS.length}`);
  console.log(`   Location: ${CARD_DIR}`);
}, 5000);
