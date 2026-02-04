import { useState, useEffect } from 'react';
import { calculateLifePathNumber } from '../utils/numerology';
import { getAstrologyReading } from '../utils/gemini';

export default function CosmicId() {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    birthCity: '',
  });
  const [apiKey, setApiKey] = useState('');
  const [lifePathNumber, setLifePathNumber] = useState<number | null>(null);
  const [reading, setReading] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulationMode, setSimulationMode] = useState(false);

  useEffect(() => {
    if (formData.birthDate) {
      const number = calculateLifePathNumber(formData.birthDate);
      setLifePathNumber(number);
    } else {
      setLifePathNumber(null);
    }
  }, [formData.birthDate]);

  const handleAnalyzeSoul = async () => {
    if (!formData.name || !formData.birthDate) {
      alert('INSUFFICIENT DATA: NAME AND BIRTH DATE REQUIRED');
      return;
    }

    setLoading(true);
    setReading('');
    setSimulationMode(false);

    try {
      const result = await getAstrologyReading(
        formData,
        lifePathNumber!,
        apiKey
      );
      setReading(result.reading);
      setSimulationMode(result.isSimulation);
    } catch (error) {
      console.error(error);
      alert('ERROR: COSMIC CONNECTION FAILED');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-2 border-[#FF3333]/30 p-6 md:p-8">
        <h2 className="text-2xl mb-6 text-[#FF3333] tracking-wider">
          INPUT PARAMETERS
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2 text-[#FF3333]/70">NAME</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-colors"
              placeholder="ENTER DESIGNATION"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#FF3333]/70">DATE OF BIRTH</label>
            <input
              type="date"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-[#FF3333]/70">BIRTH TIME</label>
              <input
                type="time"
                value={formData.birthTime}
                onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#FF3333]/70">BIRTH CITY</label>
              <input
                type="text"
                value={formData.birthCity}
                onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-colors"
                placeholder="LOCATION"
              />
            </div>
          </div>

          {lifePathNumber !== null && (
            <div className="mt-6 p-4 border border-[#FF3333] bg-[#FF3333]/5">
              <p className="text-sm text-[#FF3333]/70">LIFE PATH NUMBER</p>
              <p className="text-4xl font-bold text-[#FF3333] mt-2">{lifePathNumber}</p>
            </div>
          )}
        </div>
      </div>

      <div className="border-2 border-[#FF3333]/30 p-6 md:p-8">
        <h2 className="text-2xl mb-6 text-[#FF3333] tracking-wider">
          GEMINI API KEY
        </h2>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-colors"
          placeholder="OPTIONAL: FOR REAL ORACLE READINGS"
        />
        <p className="text-xs text-[#FF3333]/50 mt-2">
          WITHOUT KEY: SIMULATION MODE ACTIVATED
        </p>
      </div>

      <button
        onClick={handleAnalyzeSoul}
        disabled={loading}
        className="w-full py-6 bg-[#FF3333] text-black font-bold text-xl tracking-widest hover:bg-[#FF5555] transition-all disabled:opacity-50 disabled:cursor-not-allowed glow-button"
      >
        {loading ? 'ANALYZING...' : 'ANALYZE SOUL'}
      </button>

      {reading && (
        <div className="border-2 border-[#FF3333] p-6 md:p-8 bg-[#FF3333]/5 relative">
          {simulationMode && (
            <div className="absolute top-2 right-2 text-xs text-[#FF3333] border border-[#FF3333] px-2 py-1">
              SIMULATION MODE
            </div>
          )}
          <h2 className="text-2xl mb-4 text-[#FF3333] tracking-wider">
            SOUL ANALYSIS
          </h2>
          <div className="text-white/90 leading-relaxed whitespace-pre-wrap">
            {reading}
          </div>
        </div>
      )}
    </div>
  );
}
