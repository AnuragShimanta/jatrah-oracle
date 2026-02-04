import { useState } from 'react';
import { drawTarotCards, type TarotCard } from '../utils/tarot';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';

interface CardSlotProps {
  card: TarotCard | undefined;
  label: string;
  index: number;
  isDrawing: boolean;
}

/**
 * Red neon line art card visualizations representing past, present, future
 */
function CardVisualization({ label }: { label: string }) {
  const visualizations: Record<string, JSX.Element> = {
    PAST: (
      <svg viewBox="0 0 100 140" className="w-full h-full">
        {/* Hourglass (time passed) */}
        <g stroke="#FF3333" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Top bulb */}
          <path d="M 25 10 L 75 10 L 65 45 L 35 45 Z" />
          {/* Bottom bulb */}
          <path d="M 35 95 L 65 95 L 75 130 L 25 130 Z" />
          {/* Narrow middle */}
          <line x1="50" y1="45" x2="50" y2="95" />
          {/* Sand falling */}
          <circle cx="50" cy="60" r="2" fill="#FF3333" />
          <circle cx="48" cy="70" r="1.5" fill="#FF3333" />
          <circle cx="52" cy="75" r="1" fill="#FF3333" />
        </g>
      </svg>
    ),
    PRESENT: (
      <svg viewBox="0 0 100 140" className="w-full h-full">
        {/* Spiral of life/consciousness */}
        <g stroke="#FF3333" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <circle cx="50" cy="70" r="30" />
          <circle cx="50" cy="70" r="20" />
          <circle cx="50" cy="70" r="10" />
          {/* Central point */}
          <circle cx="50" cy="70" r="2" fill="#FF3333" />
          {/* Energy lines */}
          <line x1="50" y1="40" x2="50" y2="20" strokeDasharray="3,3" />
          <line x1="50" y1="100" x2="50" y2="120" strokeDasharray="3,3" />
          <line x1="20" y1="70" x2="0" y2="70" strokeDasharray="3,3" />
          <line x1="80" y1="70" x2="100" y2="70" strokeDasharray="3,3" />
        </g>
      </svg>
    ),
    FUTURE: (
      <svg viewBox="0 0 100 140" className="w-full h-full">
        {/* Flame/ascension */}
        <g stroke="#FF3333" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Flame base */}
          <path d="M 35 130 L 45 100 L 55 100 L 65 130" />
          {/* Main flame */}
          <path d="M 45 100 Q 30 70 40 40 Q 50 10 50 10 Q 50 10 60 40 Q 70 70 55 100" />
          {/* Inner glow */}
          <path d="M 50 40 Q 45 60 50 85 Q 55 60 50 40" strokeWidth="1" opacity="0.7" />
          {/* Sparks */}
          <circle cx="35" cy="50" r="1.5" fill="#FF3333" />
          <circle cx="65" cy="60" r="1" fill="#FF3333" />
        </g>
      </svg>
    ),
  };

  return visualizations[label] || null;
}

function CardSlot({ card, label, index, isDrawing }: CardSlotProps) {
  const animationDelay = `${index * 200}ms`;

  return (
    <div
      className={`relative border-2 p-6 min-h-[320px] flex flex-col justify-between transition-all duration-700 ${
        card
          ? 'border-[#FF3333] bg-gradient-to-br from-[#FF3333]/10 to-transparent'
          : 'card-slot'
      }`}
      style={{ animationDelay }}
    >
      {/* Label */}
      <div className="text-center">
        <p className="text-xs text-[#FF3333]/70 tracking-[0.2em] uppercase font-semibold">
          {label}
        </p>
        <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/30 to-transparent mx-auto mt-3 max-w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center">
        {isDrawing ? (
          <div className="text-center space-y-4 animate-pulse-slow">
            <div className="text-[#FF3333] text-3xl">⊗</div>
            <p className="text-[#FF3333] text-xs tracking-widest uppercase">Tearing the veil...</p>
          </div>
        ) : card ? (
          <div className="text-center space-y-5 animate-fade-in w-full">
            {card.imageUrl ? (
              <img
                src={card.imageUrl}
                alt={card.name}
                className="w-full max-w-[120px] sm:max-w-[150px] h-auto mx-auto filter drop-shadow-lg hover:drop-shadow-xl transition-all"
                loading="lazy"
                onError={(e) => {
                  console.error('Card image failed to load:', card.imageUrl);
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <div className="text-4xl sm:text-6xl filter drop-shadow-lg">{card.symbol}</div>
            )}
            <div>
              <h3 className="text-lg font-bold text-[#FF3333] mb-3 uppercase tracking-wider">
                {card.name}
              </h3>
              <p className="text-xs text-white/80 italic leading-relaxed px-2">
                "{card.fortune}"
              </p>
            </div>
          </div>
        ) : (
          <div className="w-24 h-32 text-[#FF3333]/60 animate-pulse-slow">
            <CardVisualization label={label} />
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      {card && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-3 left-3 text-[#FF3333]/20 text-xs">✦</div>
          <div className="absolute bottom-3 right-3 text-[#FF3333]/20 text-xs">✦</div>
        </div>
      )}
    </div>
  );
}

export default function TarotVault() {
  const { handleMouseEnter } = useHoverSound();
  const { userData } = useUser();
  const [drawnCards, setDrawnCards] = useState<TarotCard[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDrawTrinity = () => {
    DemonicAudio.playClickSound();
    setIsDrawing(true);
    setDrawnCards([]);

    setTimeout(() => {
      const cards = drawTarotCards();
      DemonicAudio.playCardDrawSound();
      setDrawnCards(cards);
      setIsDrawing(false);
    }, 1200);
  };

  const labels = ['PAST', 'PRESENT', 'FUTURE'];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333] tracking-wider uppercase">
          The Infernal Trinity
        </h2>
        <p className="text-xs text-white/60 tracking-[0.3em] uppercase">
          ⊗ What Was Damned ⊗ What Burns Now ⊗ What Shall Consume ⊗
        </p>
        <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/30 to-transparent mx-auto max-w-32" />
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {[0, 1, 2].map((index) => (
          <CardSlot
            key={index}
            card={drawnCards[index]}
            label={labels[index]}
            index={index}
            isDrawing={isDrawing}
          />
        ))}
      </div>

      {/* Action Button */}
      <button
        onClick={handleDrawTrinity}
        onMouseEnter={handleMouseEnter}
        disabled={isDrawing}
        className="w-full py-7 bg-gradient-to-r from-[#FF3333] to-[#FF5555] text-black font-bold text-lg tracking-widest hover:from-[#FF5555] hover:to-[#FF7777] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-button uppercase relative overflow-hidden group hover-sound"
        aria-busy={isDrawing}
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          {isDrawing ? (
            <>
              <span className="animate-spin">⊗</span>
              CARDS MATERIALIZE FROM BLOOD
            </>
          ) : (
            <>
              ⊗ UNVEIL THY DAMNATION ⊗
            </>
          )}
        </span>
      </button>

      {/* Interpretation Section */}
      {drawnCards.length > 0 && (
        <div className="border-2 border-[#FF3333]/30 p-7 md:p-8 bg-gradient-to-br from-[#FF3333]/5 to-transparent hover:border-[#FF3333]/50 transition-all duration-300 animate-fade-in">
          <h3 className="text-xl font-bold mb-6 text-[#FF3333] tracking-wider flex items-center uppercase font-nosifer">
            <span className="text-[#FF3333] mr-3">⊗</span>
            The Abyss Speaks
          </h3>
          <div className="space-y-4 text-[#8B0000] leading-relaxed text-sm md:text-base font-nosifer">
            <p>
              Hark, <span className="text-[#FF3333] font-semibold">{userData?.name}</span>, from crimson depths comes the truth. <span className="text-[#FF3333] font-semibold italic">{drawnCards[0].name.toLowerCase()}</span> marked thy soul with eternal curse, chains of flesh binding thee to this accursed realm.
            </p>
            <p>
              Now, in this blood-soaked moment, <span className="text-[#FF3333] font-semibold italic">{drawnCards[1].name.toLowerCase()}</span> consumes thy very essence—the fires burn, the void hungers, and thy damnation unfolds.
            </p>
            <p>
              Yet upon the burning horizon, <span className="text-[#FF3333] font-semibold italic">{drawnCards[2].name.toLowerCase()}</span> stirs in shadow—thy reckoning awaits, neither mercy nor redemption, only the inevitable unraveling.
            </p>
            <p className="pt-2 text-[#8B0000]/70 italic border-t border-[#FF3333]/20 mt-4">
              Thus the trinity weaves thy fate through eternity's darkest thread, <span className="text-[#FF3333]">{userData?.name}</span>. What is revealed cannot be unseen. Thy path is sealed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
