import { useState, useEffect } from 'react';
import { analyzeAlchemicalProfile } from '../utils/alchemicalElements';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

export default function AlchemicalElements() {
  const { handleMouseEnter } = useHoverSound();
  const { userData } = useUser();
  const [formData, setFormData] = useState({ name: userData?.name || '', birthDate: userData?.dateOfBirth || '' });
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userData?.name && userData?.dateOfBirth) {
      setFormData({ name: userData.name, birthDate: userData.dateOfBirth });
    }
  }, [userData?.name, userData?.dateOfBirth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.birthDate) {
      setError('Please enter both name and birth date');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const calculated = analyzeAlchemicalProfile(formData.name, formData.birthDate);
        setProfile(calculated);
        setError('');
      } catch (err) {
        setError('Invalid input. Please check your data.');
        setProfile(null);
      }
      setLoading(false);
    }, 1000);
  };

  const elementSymbols: Record<string, string> = {
    fire: 'F',
    water: 'W',
    air: 'A',
    earth: 'E',
    ether: 'X'
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">ALCHEMICAL ELEMENTS</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Discover Your Elemental Nature</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <div>
          <label className="block text-[#FF3333] text-xs font-bold uppercase mb-2 tracking-wider">
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full bg-[#0a0a0a] border-2 border-[#FF3333]/30 text-white px-4 py-2 focus:border-[#FF3333] outline-none transition-colors placeholder:text-white/30"
            onMouseEnter={handleMouseEnter}
          />
        </div>

        <div>
          <label className="block text-[#FF3333] text-xs font-bold uppercase mb-2 tracking-wider">
            Birth Date
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
            className="w-full bg-[#0a0a0a] border-2 border-[#FF3333]/30 text-white px-4 py-2 focus:border-[#FF3333] outline-none transition-colors"
            onMouseEnter={handleMouseEnter}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          onMouseEnter={handleMouseEnter}
          className="w-full px-6 py-3 border-2 border-[#FF3333] text-[#FF3333] font-bold hover:bg-[#FF3333]/10 transition-all disabled:opacity-50"
        >
          {loading ? 'TRANSMUTING...' : 'REVEAL ELEMENTS'}
        </button>
      </form>

      {loading && (
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-3">
            <SandglassLoader />
            <p className="text-[#FF3333]/60 text-xs">The elements align...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="text-[#FF3333] text-sm text-center border-2 border-[#FF3333]/30 p-4">{error}</div>
      )}

      {/* Results */}
      {profile && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Primary & Secondary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 text-center space-y-3">
              <div className="text-5xl">{elementSymbols[profile.primaryElement]}</div>
              <div>
                <p className="text-[#FF3333]/60 text-xs uppercase tracking-wider mb-1">Primary Element</p>
                <p className="text-2xl text-[#FF3333] font-bold capitalize">{profile.primaryElement}</p>
              </div>
            </div>

            <div className="border-2 border-[#FF3333]/30 p-6 text-center space-y-3">
              <div className="text-5xl">{elementSymbols[profile.secondaryElement]}</div>
              <div>
                <p className="text-[#FF3333]/60 text-xs uppercase tracking-wider mb-1">Secondary Element</p>
                <p className="text-2xl text-[#FF3333] font-bold capitalize">{profile.secondaryElement}</p>
              </div>
            </div>
          </div>

          {/* Elemental Balance Chart */}
          <div className="border-2 border-[#FF3333]/30 p-6 space-y-4">
            <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider">Elemental Composition</h4>
            {Object.entries(profile.elementalBalance).map(([element, percentage]: [string, any]) => (
              <div key={element} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm capitalize font-semibold">{element}</span>
                  <span className="text-[#FF3333] font-bold">{percentage}%</span>
                </div>
                <div className="h-2 bg-[#FF3333]/20 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#FF3333] transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Characteristics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Characteristics</h4>
              <ul className="space-y-2">
                {profile.characteristics.map((char: string, i: number) => (
                  <li key={i} className="text-white/80 text-xs flex items-center gap-2">
                    <span className="text-[#FF3333]">◆</span> {char}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Strengths</h4>
              <ul className="space-y-2">
                {profile.strengths.map((strength: string, i: number) => (
                  <li key={i} className="text-white/80 text-xs flex items-center gap-2">
                    <span className="text-[#FFD700]">⚡</span> {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#FF3333] pl-4 py-2">
              <h4 className="text-[#FF3333] text-xs font-bold uppercase tracking-wider mb-3">Challenges</h4>
              <ul className="space-y-2">
                {profile.challenges.map((challenge: string, i: number) => (
                  <li key={i} className="text-white/80 text-xs flex items-center gap-2">
                    <span className="text-[#FF1744]">▼</span> {challenge}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Advice */}
          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-3">
            <h4 className="text-[#FF3333] font-bold uppercase tracking-wider">Alchemical Advice</h4>
            <p className="text-white/80 text-sm leading-relaxed">{profile.advice}</p>
          </div>

          {/* Elemental Path */}
          <div className="border-2 border-[#FF3333]/30 p-6 bg-gradient-to-r from-[#FF3333]/10 to-transparent">
            <p className="text-white/80 text-sm leading-relaxed italic">
              {profile.elementalPath}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
