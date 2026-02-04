import { useState } from 'react';
import { getMajorArcana, getMinorArcana, getCardsBySuit, TarotCard } from '../utils/tarot';

/**
 * Complete Tarot Card Gallery
 * View all 78 cards organized by suit
 */
export function TarotGallery() {
  const [activeTab, setActiveTab] = useState<'major' | 'pentacles' | 'wands' | 'cups' | 'swords'>('major');

  const majorArcana = getMajorArcana();
  const pentaclesCards = getCardsBySuit('P');
  const wandsCards = getCardsBySuit('W');
  const cupsCards = getCardsBySuit('C');
  const swordsCards = getCardsBySuit('S');

  const tabs = [
    { id: 'major', label: '⊗ MAJOR ARCANA', cards: majorArcana },
    { id: 'pentacles', label: '◇ PENTACLES', cards: pentaclesCards },
    { id: 'wands', label: '↗ WANDS', cards: wandsCards },
    { id: 'cups', label: '∿ CUPS', cards: cupsCards },
    { id: 'swords', label: '⟡ SWORDS', cards: swordsCards },
  ] as const;

  const activeCards = tabs.find(t => t.id === activeTab)?.cards || majorArcana;

  return (
    <div className="space-y-6">
      {/* Gallery Header */}
      <div className="border-2 border-[#FF3333] p-6 bg-gradient-to-br from-[#FF3333]/10 to-transparent">
        <h2 className="text-3xl mb-2 text-[#FF3333] tracking-wider flex items-center">
          <span className="text-[#FF3333] mr-3">⊗</span>
          THE SACRED DECK
        </h2>
        <p className="text-[#FF3333]/60 text-sm italic">All 78 Cards of Fate - Rider-Waite-Smith Tarot</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#FF3333]/30 pb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 border border-[#FF3333] transition-all duration-300 uppercase text-xs font-bold tracking-wider ${
              activeTab === tab.id
                ? 'bg-[#FF3333] text-black glow-border'
                : 'bg-transparent text-[#FF3333] hover:bg-[#FF3333]/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Card Count */}
      <div className="text-center text-[#FF3333]/60 text-xs tracking-widest">
        SHOWING {activeCards.length} CARDS
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {activeCards.map(card => (
          <div
            key={card.name}
            className="group relative border border-[#FF3333]/30 hover:border-[#FF3333] bg-[#0a0a0a] p-2 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF3333]"
          >
            {/* Card Image */}
            <div className="mb-2 overflow-hidden">
              <img
                src={card.imageUrl}
                alt={card.name}
                className="w-full aspect-[3/4] object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            {/* Card Name */}
            <h3 className="text-[10px] font-bold text-[#FF3333] tracking-wider uppercase text-center mb-2 line-clamp-2">
              {card.name}
            </h3>

            {/* Hover Fortune - Shows on hover */}
            <div className="absolute inset-0 bg-black/95 p-3 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-[#FF3333]">
              <p className="text-[9px] text-[#FF3333] italic text-center">
                {card.fortune}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="border-t border-[#FF3333]/30 pt-6 text-center">
        <p className="text-[#FF3333]/50 text-xs italic mb-2">
          Hover over cards to reveal their fortunes
        </p>
        <p className="text-[#FF3333]/40 text-[10px] tracking-wider uppercase">
          Total Deck: 22 Major Arcana + 56 Minor Arcana = 78 Cards
        </p>
      </div>
    </div>
  );
}
