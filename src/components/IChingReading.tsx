import { useState } from 'react';
import { drawHexagram } from '../utils/iching';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

export default function IChingReading() {
  const { handleMouseEnter } = useHoverSound();
  useUser(); // Initialize context
  const [hexagram, setHexagram] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleDraw = async () => {
    setLoading(true);
    DemonicAudio.playClickSound();
    
    setTimeout(() => {
      const drawn = drawHexagram();
      setHexagram(drawn);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">I CHING - Book of Changes</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">64 Hexagrams of Ancient Wisdom</p>
      </div>

      {/* Draw Button or Loading */}
      <div className="flex justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <SandglassLoader />
            <p className="text-[#FF3333]/60 text-xs">The patterns emerge from chaos...</p>
          </div>
        ) : (
          <button
            onClick={handleDraw}
            onMouseEnter={handleMouseEnter}
            className="px-8 py-3 border-2 border-[#FF3333] text-[#FF3333] font-bold hover:bg-[#FF3333]/10 transition-all duration-300"
          >
            CAST THE HEXAGRAM
          </button>
        )}
      </div>

      {/* Hexagram Display */}
      {hexagram && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Main Card */}
          <div className="border-2 border-[#FF3333] p-8 bg-[#FF3333]/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl text-[#FF3333] font-bold">{hexagram.name}</h3>
                <p className="text-white/60 text-sm">Hexagram {hexagram.number}</p>
              </div>
              <div className="text-5xl opacity-30 text-[#FF3333]">+</div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-sm font-bold uppercase tracking-wider mb-2">Description</h4>
              <p className="text-white/80 text-sm">{hexagram.description}</p>
            </div>

            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-sm font-bold uppercase tracking-wider mb-2">Judgment</h4>
              <p className="text-white/80 text-sm italic">{hexagram.judgment}</p>
            </div>

            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-sm font-bold uppercase tracking-wider mb-2">Interpretation</h4>
              <p className="text-white/80 text-sm leading-relaxed">{hexagram.interpretation}</p>
            </div>
          </div>

          {/* Hexagram Lines Visualization */}
          <div className="space-y-2 py-4 border-2 border-[#FF3333]/30 p-6">
            <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-4">The Six Lines</h4>
            {hexagram.lines.map((line: string, index: number) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-[#FF3333] text-xs font-bold w-12">{index + 1}.</span>
                <div className={`h-1 flex-1 ${getLineColor(line)}`} />
                <span className="text-white/60 text-xs capitalize w-20">{line}</span>
              </div>
            ))}
          </div>

          {/* Wisdom */}
          <div className="border-2 border-[#FF3333]/30 p-6 bg-gradient-to-r from-[#FF3333]/10 to-transparent">
            <p className="text-white/80 text-sm leading-relaxed">
              This hexagram speaks to the eternal flow of change. Contemplate its wisdom in your current circumstances,
              for the I Ching reveals truth hidden beneath surface appearances. <span className="text-[#FF3333]">Seek harmony with the Way.</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function getLineColor(lineType: string): string {
  const colors: Record<string, string> = {
    'strong': 'bg-[#FF3333]',
    'receptive': 'bg-[#FF3333]/50',
    'danger': 'bg-[#FF0000]',
    'awake': 'bg-[#FFD700]',
    'chaos': 'bg-[#FF3333]/30',
    'struggle': 'bg-[#FF1744]',
    'mountain': 'bg-[#8B4513]',
    'water': 'bg-[#0066FF]',
    'wind': 'bg-[#90EE90]',
    'thunder': 'bg-[#FFD700]',
    'fire': 'bg-[#FF6600]',
    'earth': 'bg-[#CD853F]',
    'lake': 'bg-[#87CEEB]'
  };
  return colors[lineType] || 'bg-[#FF3333]/20';
}
