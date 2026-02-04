import { useState, useEffect } from 'react';
import { calculateLifePathNumber } from '../utils/numerology';
import { getAstrologyReading } from '../utils/gemini';
import { DemonicAudio } from '../utils/audio';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';
import { SandglassLoader } from './SandglassLoader';

interface FormDataType {
  name: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
}

interface ValidationError {
  field: keyof FormDataType;
  message: string;
}

export default function CosmicId() {
  const { handleMouseEnter } = useHoverSound();
  const { userData } = useUser();
  const [formData, setFormData] = useState<FormDataType>({
    name: userData?.name || '',
    birthDate: userData?.dateOfBirth || '',
    birthTime: userData?.timeOfBirth || '',
    birthCity: userData?.placeOfBirth || '',
  });
  const [lifePathNumber, setLifePathNumber] = useState<number | null>(null);
  const [reading, setReading] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulationMode, setSimulationMode] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  // Populate form from user context on mount or when userData changes
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name,
        birthDate: userData.dateOfBirth,
        birthTime: userData.timeOfBirth || '',
        birthCity: userData.placeOfBirth || '',
      });
    }
  }, [userData]);

  useEffect(() => {
    if (formData.birthDate) {
      try {
        const number = calculateLifePathNumber(formData.birthDate);
        setLifePathNumber(number);
      } catch {
        setError('Invalid date format');
        setLifePathNumber(null);
      }
    } else {
      setLifePathNumber(null);
    }
  }, [formData.birthDate]);

  const validateForm = (): boolean => {
    const errors: ValidationError[] = [];

    if (!formData.name.trim()) {
      errors.push({ field: 'name', message: 'Name is required' });
    }

    if (!formData.birthDate) {
      errors.push({ field: 'birthDate', message: 'Birth date is required' });
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleAnalyzeSoul = async () => {
    setError('');

    if (!validateForm()) {
      DemonicAudio.playErrorSound();
      return;
    }

    DemonicAudio.playClickSound();
    setLoading(true);
    setReading('');
    setSimulationMode(false);

    try {
      const result = await getAstrologyReading(
        formData,
        lifePathNumber!
      );
      DemonicAudio.playCardDrawSound();
      setReading(result.reading);
      setSimulationMode(result.isSimulation);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Cosmic connection failed';
      console.error('Cosmic analysis error:', error);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const hasErrors = validationErrors.length > 0;

  return (
    <div className="space-y-8">
      {/* Error Alert */}
      {error && (
        <div className="border-l-4 border-[#FF3333] bg-[#FF3333]/10 p-4 animate-pulse-error">
          <p className="text-[#FF3333] text-sm font-semibold">✕ ERROR</p>
          <p className="text-[#FF3333]/80 text-xs mt-1">{error}</p>
        </div>
      )}

      {/* Input Parameters Section */}
      <div className={`border-2 p-6 md:p-8 transition-all duration-300 ${
        hasErrors ? 'border-[#FF3333] bg-[#FF3333]/5' : 'border-[#FF3333]/30 hover:border-[#FF3333]/50'
      }`}>
        <h2 className="text-2xl mb-6 text-[#FF3333] tracking-wider flex items-center">
          <span className="text-[#FF3333] mr-3">⊗</span>
          SEAL THY MORTAL COIL
        </h2>

        <div className="space-y-5">
          {/* Name Input */}
          <div>
            <label className="block text-xs mb-3 text-[#FF3333]/70 uppercase tracking-wider">
              Thy True Name {validationErrors.find(e => e.field === 'name') && <span className="text-[#FF3333]">*</span>}
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setValidationErrors(validationErrors.filter(e => e.field !== 'name'));
              }}
              className={`w-full bg-[#0a0a0a] border px-4 py-3 text-white focus:outline-none transition-all ${
                validationErrors.find(e => e.field === 'name')
                  ? 'border-[#FF3333] focus:border-[#FF3333]'
                  : 'border-[#FF3333]/50 focus:border-[#FF3333]'
              }`}
              placeholder="Speak thy name"
            />
            {validationErrors.find(e => e.field === 'name') && (
              <p className="text-[#FF3333]/60 text-xs mt-2">{validationErrors.find(e => e.field === 'name')?.message}</p>
            )}
          </div>

          {/* Birth Date Input */}
          <div>
            <label className="block text-xs mb-3 text-[#FF3333]/70 uppercase tracking-wider">
              When Flesh First Cursed This Realm {validationErrors.find(e => e.field === 'birthDate') && <span className="text-[#FF3333]">*</span>}
            </label>
            <input
              type="date"
              value={formData.birthDate}
              onChange={(e) => {
                setFormData({ ...formData, birthDate: e.target.value });
                setValidationErrors(validationErrors.filter(e => e.field !== 'birthDate'));
              }}
              className={`w-full bg-[#0a0a0a] border px-4 py-3 text-white focus:outline-none transition-all ${
                validationErrors.find(e => e.field === 'birthDate')
                  ? 'border-[#FF3333] focus:border-[#FF3333]'
                  : 'border-[#FF3333]/50 focus:border-[#FF3333]'
              }`}
            />
            {validationErrors.find(e => e.field === 'birthDate') && (
              <p className="text-[#FF3333]/60 text-xs mt-2">{validationErrors.find(e => e.field === 'birthDate')?.message}</p>
            )}
          </div>

          {/* Birth Time & City Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs mb-3 text-[#FF3333]/70 uppercase tracking-wider">Hour of Damnation (Optional)</label>
              <input
                type="time"
                value={formData.birthTime}
                onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs mb-3 text-[#FF3333]/70 uppercase tracking-wider">Ground of Thy Fallen Essence (Optional)</label>
              <input
                type="text"
                value={formData.birthCity}
                onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all"
                placeholder="Location"
              />
            </div>
          </div>

          {/* Life Path Number Display */}
          {lifePathNumber !== null && (
            <div className="mt-6 p-5 border-2 border-[#FF3333] bg-gradient-to-br from-[#FF3333]/10 to-[#FF3333]/5 animate-fade-in">
              <p className="text-xs text-[#FF3333]/70 uppercase tracking-wider mb-3">Thy Infernal Vibration</p>
              <p className="text-5xl font-bold text-[#FF3333] glow-text">{lifePathNumber}</p>
              <p className="text-[#FF3333]/50 text-xs mt-3 italic">Thy damnation number reveals itself</p>
            </div>
          )}
        </div>
      </div>

      {/* Gateway Status Section */}
      <div className="border-2 border-[#FF3333]/30 p-6 md:p-8 bg-gradient-to-br from-[#FF3333]/5 to-transparent">
        <h2 className="text-2xl mb-4 text-[#FF3333] tracking-wider flex items-center">
          <span className="text-[#FF3333] mr-3">⊗</span>
          THE VEIL THINS
        </h2>
        <div className="space-y-3">
          <p className="text-xs text-[#FF3333]/70 italic flex items-center">
            <span className="text-[#FF3333] mr-2">✦</span>
            The crimson gateway awakens...
          </p>
          <p className="text-xs text-[#FF3333]/50 italic">
            Thy soul shall pass through the infernal fires unbound. What is given cannot be unseen.
          </p>
        </div>
      </div>

      {/* Analyze Button or Loading State */}
      {!loading ? (
        <button
          onClick={handleAnalyzeSoul}
          onMouseEnter={handleMouseEnter}
          className="w-full py-6 bg-[#FF3333] text-black font-bold text-lg tracking-widest hover:bg-[#FF5555] transition-all duration-300 glow-button uppercase hover-sound"
          aria-busy={loading}
        >
          ⊗ PIERCE THE VEIL ⊗
        </button>
      ) : (
        <SandglassLoader />
      )}

      {/* Reading Result */}
      {reading && (
        <div className="border-2 border-[#FF3333] p-6 md:p-8 bg-gradient-to-br from-[#FF3333]/10 to-[#FF3333]/5 relative animate-fade-in flex flex-col">
          {simulationMode && (
            <div className="absolute top-4 right-4 text-xs text-[#FF3333] border border-[#FF3333] px-3 py-1 bg-[#FF3333]/5">
              ◇ SIMULATION MODE
            </div>
          )}
          <h2 className="text-2xl mb-6 text-[#FF3333] tracking-wider flex items-center font-nosifer">
            <span className="text-[#FF3333] mr-3">⊗</span>
            THY DAMNATION SPEAKS
          </h2>
          <div className="max-h-96 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-[#FF3333] scrollbar-track-[#FF3333]/10">
            <div className="text-[#8B0000] leading-relaxed whitespace-pre-wrap text-sm md:text-base font-nosifer">
              {reading}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
