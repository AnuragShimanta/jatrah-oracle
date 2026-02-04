import { useState } from 'react';
import { drawTarotCards, type TarotCard } from '../utils/tarot';

export default function TarotVault() {
  const [drawnCards, setDrawnCards] = useState<TarotCard[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDrawTrinity = () => {
    setIsDrawing(true);
    setDrawnCards([]);

    setTimeout(() => {
      const cards = drawTarotCards();
      setDrawnCards(cards);
      setIsDrawing(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl mb-4 text-[#FF3333] tracking-wider">
          THE TRINITY SPREAD
        </h2>
        <p className="text-sm text-white/60">
          PAST // PRESENT // FUTURE
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((index) => {
          const card = drawnCards[index];
          const labels = ['PAST', 'PRESENT', 'FUTURE'];

          return (
            <div
              key={index}
              className={`${
                card ? 'border-[#FF3333]' : 'card-slot'
              } border-2 p-6 min-h-[300px] flex flex-col justify-between transition-all duration-500`}
            >
              <div className="text-center mb-4">
                <p className="text-xs text-[#FF3333]/70 tracking-widest">
                  {labels[index]}
                </p>
              </div>

              {isDrawing ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-[#FF3333] animate-pulse">
                    CHANNELING...
                  </div>
                </div>
              ) : card ? (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div className="text-center">
                    <div className="text-4xl mb-4">{card.symbol}</div>
                    <h3 className="text-xl font-bold text-[#FF3333] mb-2">
                      {card.name}
                    </h3>
                    <p className="text-sm text-white/80 italic">
                      "{card.fortune}"
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-[#FF3333]/30 text-6xl">?</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={handleDrawTrinity}
        disabled={isDrawing}
        className="w-full py-6 bg-[#FF3333] text-black font-bold text-xl tracking-widest hover:bg-[#FF5555] transition-all disabled:opacity-50 disabled:cursor-not-allowed glow-button"
      >
        {isDrawing ? 'DRAWING...' : 'DRAW TRINITY'}
      </button>

      {drawnCards.length > 0 && (
        <div className="border-2 border-[#FF3333]/30 p-6 md:p-8">
          <h3 className="text-xl mb-4 text-[#FF3333] tracking-wider">
            INTERPRETATION
          </h3>
          <p className="text-white/80 leading-relaxed">
            The cards have spoken. Your past has shaped you through {drawnCards[0].name.toLowerCase()},
            your present resonates with {drawnCards[1].name.toLowerCase()},
            and your future beckons with {drawnCards[2].name.toLowerCase()}.
            The trinity reveals the thread connecting your existence across time's illusion.
          </p>
        </div>
      )}
    </div>
  );
}
