import { useState } from 'react';
import { drawRunes, type Rune } from '../utils/runes';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

export default function RuneReading() {
  const { handleMouseEnter } = useHoverSound();
  useUser(); // Initialize context
  const [runes, setRunes] = useState<Array<{ rune: Rune; reversed: boolean }> | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDraw = async () => {
    setLoading(true);
    DemonicAudio.playClickSound();
    
    setTimeout(() => {
      const drawnRunes = drawRunes(3);
      setRunes(drawnRunes);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">⚡ RUNE READING</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Elder Futhark - 24 Sacred Runes of Fate</p>
      </div>

      {/* Draw Button or Loading */}
      <div className="flex justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <SandglassLoader />
            <p className="text-[#FF3333]/60 text-xs">The runes take shape...</p>
          </div>
        ) : (
          <button
            onClick={handleDraw}
            onMouseEnter={handleMouseEnter}
            className="px-8 py-3 border-2 border-[#FF3333] text-[#FF3333] font-bold hover:bg-[#FF3333]/10 transition-all duration-300"
          >
            CAST THE RUNES
          </button>
        )}
      </div>

      {/* Rune Display */}
      {runes && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {runes.map((item, index) => (
              <div
                key={index}
                className="border-2 border-[#FF3333]/30 p-6 space-y-3 hover:border-[#FF3333] transition-all hover:bg-[#FF3333]/5"
              >
                <div className="text-5xl text-center mb-3">{item.rune.letter}</div>
                <h3 className="text-[#FF3333] font-bold text-sm uppercase tracking-wider">
                  {item.rune.name} {item.reversed && '(Reversed)'}
                </h3>
                <p className="text-white text-xs leading-relaxed">
                  {item.reversed ? item.rune.reversed : item.rune.meaning}
                </p>
                <div className="pt-2 border-t border-[#FF3333]/20">
                  <p className="text-[#FF3333]/60 text-[10px]">
                    <strong>Element:</strong> {item.rune.element}
                  </p>
                  <p className="text-white/60 text-[10px] mt-2 leading-relaxed">
                    {item.rune.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interpretation */}
          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-3">
            <h3 className="text-[#FF3333] font-bold uppercase tracking-wider">Reading Interpretation</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              The runes reveal a path of <strong>{runes[0].rune.meaning.toLowerCase()}</strong> in your past,
              currently influenced by <strong>{runes[1].rune.meaning.toLowerCase()}</strong>,
              moving toward <strong>{runes[2].rune.meaning.toLowerCase()}</strong>.
              These sacred staves speak of transformation and hidden truths.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
