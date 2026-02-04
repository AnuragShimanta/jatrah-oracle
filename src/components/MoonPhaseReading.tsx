import { useState, useEffect } from 'react';
import { calculateMoonSign } from '../utils/moonPhase';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';

export default function MoonPhaseReading() {
  const { handleMouseEnter } = useHoverSound();
  const { userData } = useUser();
  const [formData, setFormData] = useState({ birthDate: userData?.dateOfBirth || '' });
  const [moonInfo, setMoonInfo] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userData?.dateOfBirth) {
      setFormData({ birthDate: userData.dateOfBirth });
    }
  }, [userData?.dateOfBirth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('MoonPhaseReading - Form submitted with date:', formData.birthDate);
    try {
      if (!formData.birthDate) {
        console.error('MoonPhaseReading - No date provided');
        setError('Please enter a birth date');
        return;
      }
      console.log('MoonPhaseReading - Calculating moon sign for:', formData.birthDate);
      const info = calculateMoonSign(formData.birthDate);
      console.log('MoonPhaseReading - Calculation successful:', info);
      setMoonInfo(info);
      setError('');
    } catch (err) {
      console.error('MoonPhaseReading - Error:', err);
      setError('Invalid date format. Please use YYYY-MM-DD');
      setMoonInfo(null);
    }
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">LUNAR DESTINY</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Birth Moon Sign & Lunar Phase</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <div>
          <label className="block text-[#FF3333] text-xs font-bold uppercase mb-2 tracking-wider">
            Birth Date
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => setFormData({ birthDate: e.target.value })}
            className="w-full bg-[#0a0a0a] border-2 border-[#FF3333]/30 text-white px-4 py-2 focus:border-[#FF3333] outline-none transition-colors"
            onMouseEnter={handleMouseEnter}
          />
        </div>
        <button
          type="submit"
          onMouseEnter={handleMouseEnter}
          className="w-full px-6 py-3 border-2 border-[#FF3333] text-[#FF3333] font-bold hover:bg-[#FF3333]/10 transition-all"
        >
          REVEAL LUNAR DESTINY
        </button>
      </form>

      {error && (
        <div className="text-[#FF3333] text-sm text-center">{error}</div>
      )}

      {/* Results */}
      {moonInfo && (
        <div className="space-y-6 animate-fade-in">
          {/* Moon Sign Card */}
          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-3">
            <div className="text-center">
              <h3 className="text-2xl text-[#FF3333] font-bold">{moonInfo.sign}</h3>
              <p className="text-white/60 text-sm mt-2">Birth Moon Sign</p>
            </div>
          </div>

          {/* Phase Card */}
          <div className="border-2 border-[#FF3333]/30 p-6 space-y-2">
            <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider">Lunar Phase at Birth</h4>
            <p className="text-2xl text-[#FF3333]/80 font-semibold">{moonInfo.phase}</p>
            <p className="text-white/60 text-sm">{moonInfo.description}</p>
          </div>

          {/* Characteristics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Characteristics</h4>
              <ul className="space-y-2">
                {moonInfo.characteristics.map((char: string, i: number) => (
                  <li key={i} className="text-white/80 text-sm flex items-center gap-2">
                    <span className="text-[#FF3333]">◆</span> {char}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Emotional Traits</h4>
              <ul className="space-y-2">
                {moonInfo.emotionalTraits.map((trait: string, i: number) => (
                  <li key={i} className="text-white/80 text-sm flex items-center gap-2">
                    <span className="text-[#FF3333]">♦</span> {trait}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Spiritual Meaning */}
          <div className="border-2 border-[#FF3333]/30 p-6 bg-gradient-to-r from-[#FF3333]/10 to-transparent">
            <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Spiritual Significance</h4>
            <p className="text-white/80 text-sm leading-relaxed">{moonInfo.spiritualMeaning}</p>
          </div>

          {/* Lunar Guidance */}
          <div className="border-2 border-[#FF3333] p-6 text-center space-y-3">
            <p className="text-[#FF3333] font-bold">LUNAR BLESSING</p>
            <p className="text-white/80 text-sm italic">
              Your emotional depths are vast as the void itself. Trust your intuition, for the moon guides those
              who listen to their inner voice. Your sensitivity is your greatest strength.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
