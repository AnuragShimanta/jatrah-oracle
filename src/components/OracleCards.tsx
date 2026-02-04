import { useState } from 'react';
import { drawOracleCard, drawOracleSpread } from '../utils/oracleCards';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

export default function OracleCards() {
  const { handleMouseEnter } = useHoverSound();
  useUser(); // Initialize context
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [spreadType, setSpreadType] = useState<'single' | 'trinity' | 'five'>('trinity');

  const handleDraw = async () => {
    setLoading(true);
    DemonicAudio.playClickSound();
    
    setTimeout(() => {
      const count = spreadType === 'single' ? 1 : spreadType === 'trinity' ? 3 : 5;
      if (count === 1) {
        setCards([drawOracleCard()]);
      } else {
        setCards(drawOracleSpread(count));
      }
      setLoading(false);
    }, 800);
  };

  const getElementColor = (element: string) => {
    const colors: Record<string, string> = {
      'light': '#FFD700',
      'water': '#0066FF',
      'fire': '#FF3333',
      'earth': '#228B22',
      'ether': '#9D00FF'
    };
    return colors[element] || '#FF3333';
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">ANGEL ORACLE CARDS</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Messages from the Divine Realm</p>
      </div>

      {/* Spread Type Selector */}
      <div className="flex justify-center gap-3 flex-wrap">
        {(['single', 'trinity', 'five'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setSpreadType(type)}
            onMouseEnter={handleMouseEnter}
            className={`px-4 py-2 border-2 transition-all text-sm font-bold uppercase tracking-wider ${
              spreadType === type
                ? 'border-[#FF3333] bg-[#FF3333]/10 text-[#FF3333]'
                : 'border-[#FF3333]/30 text-white/60 hover:border-[#FF3333]/60'
            }`}
          >
            {type === 'single' ? '[*] Single' : type === 'trinity' ? '[**] Trinity' : '[***] Five'}
          </button>
        ))}
      </div>

      {/* Draw Button or Loading */}
      <div className="flex justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <SandglassLoader />
            <p className="text-[#FF3333]/60 text-xs">Angels whisper their wisdom...</p>
          </div>
        ) : (
          <button
            onClick={handleDraw}
            onMouseEnter={handleMouseEnter}
            className="px-8 py-3 border-2 border-[#FF3333] text-[#FF3333] font-bold hover:bg-[#FF3333]/10 transition-all duration-300"
          >
            DRAW ORACLE CARDS
          </button>
        )}
      </div>

      {/* Cards Display */}
      {cards.length > 0 && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div className={`grid gap-4 ${cards.length === 1 ? 'md:w-64 mx-auto' : cards.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-5'}`}>
            {cards.map((card, index) => (
              <div
                key={index}
                className="border-2 border-[#FF3333]/30 p-4 space-y-3 hover:border-[#FF3333] transition-all hover:bg-[#FF3333]/5"
              >
                <div className="text-4xl text-center">{card.emoji}</div>
                <div>
                  <h4 className="text-[#FF3333] font-bold text-sm uppercase tracking-wider">{card.name}</h4>
                  <p className="text-white/60 text-xs mt-1">Card {card.number}</p>
                </div>
                <div className="border-t border-[#FF3333]/20 pt-3">
                  <p className="text-white/80 text-xs italic">{card.message}</p>
                </div>
                <div className="text-[10px]">
                  <span 
                    className="px-2 py-1 rounded"
                    style={{ backgroundColor: getElementColor(card.element) + '20', color: getElementColor(card.element) }}
                  >
                    {card.element}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Guidance */}
          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-4">
            <h3 className="text-[#FF3333] font-bold uppercase tracking-wider">Divine Guidance</h3>
            {cards.map((card, index) => (
              <div key={index} className="border-l-2 border-[#FF3333]/30 pl-4 py-2">
                <p className="text-[#FF3333] text-sm font-semibold mb-1">{card.name}</p>
                <p className="text-white/80 text-sm">{card.guidance}</p>
                <p className="text-[#FF3333]/60 text-xs italic mt-2">✦ {card.affirmation}</p>
              </div>
            ))}
          </div>

          {/* Oracle Wisdom */}
          <div className="border-2 border-[#FF3333]/30 p-6 bg-gradient-to-r from-[#FF3333]/10 to-transparent text-center">
            <p className="text-white/80 text-sm leading-relaxed">
              These cards carry celestial messages meant for your spiritual awakening.
              Meditate upon their wisdom and allow the divine to guide your next steps.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
