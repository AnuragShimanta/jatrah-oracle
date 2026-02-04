import { useState, useEffect } from 'react';
import { spinWheel, WHEEL_SEGMENTS } from '../utils/wheelOfFortune';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';

export default function WheelOfFortune() {
  const { handleMouseEnter } = useHoverSound();
  const { userData } = useUser();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSpin = () => {
    if (spinning) return;
    
    setSpinning(true);
    DemonicAudio.playClickSound();
    
    const spins = 5 + Math.random() * 5;
    const finalRotation = rotation + spins * 360 + Math.random() * 360;
    
    // Animate spin
    const start = rotation;
    const duration = 4000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for realistic spin
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + (finalRotation - start) * easeOut;
      
      setRotation(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setRotation(finalRotation % 360);
        const index = Math.floor((finalRotation % 360) / (360 / WHEEL_SEGMENTS.length)) % WHEEL_SEGMENTS.length;
        setResult(WHEEL_SEGMENTS[index]);
        setSpinning(false);
      }
    };
    
    animate();
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">WHEEL OF FORTUNE</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Spin the Wheel of Destiny</p>
      </div>

      {/* Wheel Container */}
      <div className="flex flex-col items-center gap-8">
        {/* Pointer */}
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-[#FF3333]" />

        {/* Wheel */}
        <div
          className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-[#FF3333] shadow-lg relative"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'none' : 'transform 0.3s ease-out',
            background: `conic-gradient(${WHEEL_SEGMENTS.map((_, i) => {
              const hue = (i / WHEEL_SEGMENTS.length) * 360;
              return `hsl(${hue}, 100%, 10%)`;
            }).join(', ')})`
          }}
        >
          {/* Center circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#050505] border-3 border-[#FF3333] rounded-full flex items-center justify-center">
              <span className="text-2xl text-[#FF3333]">*</span>
            </div>
          </div>

          {/* Segments */}
          {WHEEL_SEGMENTS.map((segment, index) => {
            const angle = (index / WHEEL_SEGMENTS.length) * 360;
            const nextAngle = ((index + 1) / WHEEL_SEGMENTS.length) * 360;
            const midAngle = (angle + nextAngle) / 2;
            
            return (
              <div
                key={segment.id}
                className="absolute w-full h-full flex items-center justify-center"
                style={{
                  transform: `rotate(${midAngle}deg) translateY(-100px)`
                }}
              >
                <div
                  style={{
                    transform: `rotate(${-midAngle}deg)`
                  }}
                  className="text-center"
                >
                  <div className="text-xl">{segment.emoji}</div>
                  <div className="text-[10px] text-white font-bold whitespace-nowrap leading-tight">
                    {segment.label.split(' ')[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spin Button */}
        <button
          onClick={handleSpin}
          disabled={spinning}
          onMouseEnter={handleMouseEnter}
          className="px-8 py-4 border-3 border-[#FF3333] text-[#FF3333] font-bold text-lg hover:bg-[#FF3333]/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {spinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
        </button>
      </div>

      {/* Result */}
      {result && !spinning && (
        <div className="animate-fade-in space-y-6">
          <div className="border-2 border-[#FF3333] p-8 bg-[#FF3333]/5 text-center space-y-4">
            <div className="text-6xl mb-2">{result.emoji}</div>
            <h3 className="text-3xl text-[#FF3333] font-bold">{result.label}</h3>
            <p className="text-white/80 text-lg italic">"{result.message}"</p>
            <div className="border-t border-[#FF3333]/30 pt-4 mt-4">
              <p className="text-white/60 text-sm mb-3">Your Affirmation</p>
              <p className="text-[#FF3333] font-bold">{result.affirmation}</p>
            </div>
          </div>

          {/* Guidance */}
          <div className="border-l-2 border-[#FF3333] pl-4 py-2 space-y-2">
            <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider">Guidance</h4>
            <p className="text-white/80 text-sm leading-relaxed">
              The wheel has spoken. This segment carries the energy you need in this moment.
              Meditate on its message and let its wisdom guide your decisions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
