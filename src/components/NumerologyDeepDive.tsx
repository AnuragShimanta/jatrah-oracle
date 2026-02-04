import { useState, useEffect } from 'react';
import { calculateFullNumerologyProfile } from '../utils/numerologyDeep';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

export default function NumerologyDeepDive() {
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
        const calculated = calculateFullNumerologyProfile(formData.name, formData.birthDate);
        setProfile(calculated);
        setError('');
      } catch (err) {
        setError('Invalid input. Please check your data.');
        setProfile(null);
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">NUMEROLOGY DEEP DIVE</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Complete Numerical Analysis</p>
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
          {loading ? 'CALCULATING...' : 'CALCULATE NUMBERS'}
        </button>
      </form>

      {loading && (
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-3">
            <SandglassLoader />
            <p className="text-[#FF3333]/60 text-xs">Numbers align...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="text-[#FF3333] text-sm text-center border-2 border-[#FF3333]/30 p-4">{error}</div>
      )}

      {/* Results */}
      {profile && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Numbers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NumberCard label="Life Path" number={profile.lifePathNumber} />
            <NumberCard label="Destiny" number={profile.destinyNumber} />
            <NumberCard label="Personality" number={profile.personalityNumber} />
            <NumberCard label="Expression" number={profile.expressionNumber} />
            <NumberCard label="Soul Urge" number={profile.soulUrgeNumber} />
          </div>

          {/* Interpretations */}
          <div className="space-y-3">
            {Object.entries(profile.interpretations).map(([key, value]: [string, any]) => (
              <div key={key} className="border-l-2 border-[#FF3333] pl-4 py-2">
                <p className="text-white/80 text-sm">{value}</p>
              </div>
            ))}
          </div>

          {/* Full Reading */}
          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-3">
            <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider">Your Numerological Blueprint</h4>
            <p className="text-white/80 text-sm leading-relaxed">
              Your numbers reveal a unique spiritual signature. The confluence of these digits creates a powerful
              pattern that influences your life's direction, relationships, and spiritual evolution. Embrace the
              wisdom your numbers convey, for they are the mathematical language of your soul.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function NumberCard({ label, number }: { label: string; number: number }) {
  return (
    <div className="border-2 border-[#FF3333]/30 p-6 text-center hover:border-[#FF3333] transition-all hover:bg-[#FF3333]/5">
      <p className="text-[#FF3333]/60 text-xs font-bold uppercase tracking-wider mb-3">{label}</p>
      <p className="text-5xl font-bold text-[#FF3333] mb-2">{number}</p>
      <p className="text-white/60 text-[11px]">Numerological Power</p>
    </div>
  );
}
