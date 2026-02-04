import { TarotCard } from '../utils/tarot';

interface TarotCardDisplayProps {
  cards: TarotCard[];
  position?: 'past' | 'present' | 'future';
}

export function TarotCardDisplay({ cards, position }: TarotCardDisplayProps) {
  const positionLabel = {
    past: 'PAST',
    present: 'PRESENT',
    future: 'FUTURE',
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={`${card.name}-${index}`}
            className="flex flex-col items-center animate-card-manifest"
          >
            {/* Card Image */}
            <div className="mb-4 border-2 border-[#FF3333] p-2 bg-[#1a0000] hover:shadow-lg hover:shadow-[#FF3333] transition-all duration-300">
              <img
                src={card.imageUrl}
                alt={card.name}
                className="w-40 h-56 object-cover"
                loading="lazy"
              />
            </div>

            {/* Card Name */}
            <h3 className="text-center text-sm font-bold text-[#FF3333] tracking-wider mb-2 uppercase">
              {card.name}
            </h3>

            {/* Card Fortune */}
            <p className="text-center text-xs text-white/70 italic px-2 leading-relaxed">
              "{card.fortune}"
            </p>

            {/* Position Label (if provided) */}
            {position && (
              <div className="mt-4 px-3 py-1 border border-[#FF3333] bg-[#FF3333]/10 text-[10px] text-[#FF3333] uppercase tracking-widest">
                ◇ {positionLabel[position]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
