import { useState } from 'react';
import { ArcaneAmbience } from '../utils/backgroundMusic';
import { ExternalAudioPlayer } from '../utils/externalAudio';
import { EXTERNAL_AUDIO_URL, AUDIO_CONFIG } from '../config/audioConfig';
import { useUser } from '../context/UserContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [loadingStage, setLoadingStage] = useState<'ambient' | 'synth' | 'complete' | 'ready' | 'form'>('form');
  const [error, setError] = useState<string>('');
  const { setUserData } = useUser();

  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.dateOfBirth) {
      setError('Name and date of birth are required');
      return;
    }

    setUserData({
      name: formData.name,
      dateOfBirth: formData.dateOfBirth,
      timeOfBirth: formData.timeOfBirth || undefined,
      placeOfBirth: formData.placeOfBirth || undefined,
    });

    setError('');
    setLoadingStage('ambient');
    await startLoading();
  };

  const startLoading = async () => {
    const initializeAudio = async () => {
      try {
        setLoadingStage('ambient');
        ExternalAudioPlayer.init();

        if (EXTERNAL_AUDIO_URL) {
          ExternalAudioPlayer.setSource(EXTERNAL_AUDIO_URL);
          ExternalAudioPlayer.setVolume(AUDIO_CONFIG.externalVolume);

          await new Promise<void>((resolve, reject) => {
            const audioElement = ExternalAudioPlayer.getAudioElement();

            if (!audioElement) {
              reject(new Error('Audio element not initialized'));
              return;
            }

            const timeout = setTimeout(() => {
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              console.warn('Audio loading timeout (10s) - continuing anyway');
              resolve();
            }, 10000);

            const handleCanPlay = () => {
              clearTimeout(timeout);
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              console.log('Audio file buffered and ready to play');
              resolve();
            };

            const handleError = (e: Event) => {
              clearTimeout(timeout);
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              const errorMsg = audioElement.error?.message || 'Unknown error';
              console.warn(`Audio load error: ${errorMsg}`);
              reject(new Error(`Audio load failed: ${errorMsg}`));
            };

            if (ExternalAudioPlayer.isReady()) {
              clearTimeout(timeout);
              console.log('Audio already buffered');
              resolve();
              return;
            }

            console.log('Waiting for audio to buffer...');

            audioElement.addEventListener('canplay', handleCanPlay, { once: true });
            audioElement.addEventListener('error', handleError, { once: true });
          });
        }

        setLoadingStage('synth');
        await ArcaneAmbience.init();

        await new Promise<void>((resolve) => {
          setTimeout(resolve, 300);
        });

        console.log('Starting audio playback...');
        if (AUDIO_CONFIG.autoplay) {
          console.log('Starting synth music...');
          await ArcaneAmbience.playBackgroundMusic().catch(err => {
            console.warn('Synth playback error:', err);
          });
          console.log('Synth music started');

          if (EXTERNAL_AUDIO_URL) {
            console.log('Starting external MP3 audio...');
            await new Promise<void>((resolve) => {
              setTimeout(async () => {
                try {
                  await ExternalAudioPlayer.play();
                  console.log('MP3 playback started successfully');
                  resolve();
                } catch (err) {
                  console.error('External audio play error:', err);
                  resolve();
                }
              }, 100);
            });
          }
        }
        console.log('All audio playback initiated');

        setLoadingStage('complete');

        await new Promise<void>((resolve) => {
          setTimeout(resolve, 1000);
        });

        onComplete();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load audio';
        console.error('Audio initialization error:', err);
        setError(message);

        try {
          if (AUDIO_CONFIG.autoplay) {
            console.log('Attempting fallback: synth only');
            await ArcaneAmbience.init();
            await ArcaneAmbience.playBackgroundMusic();
          }
        } catch (e) {
          console.error('Fallback playback also failed:', e);
        }

        setTimeout(onComplete, 3000);
      }
    };

    await initializeAudio();
  };

  const stages = [
    { id: 'ambient', label: 'Summoning Ambient Voices', symbol: '~' },
    { id: 'synth', label: 'Awakening Synth Resonance', symbol: '+' },
    { id: 'complete', label: 'The Veil Opens', symbol: '*' },
  ];

  const currentStageIndex = stages.findIndex(s => s.id === loadingStage);
  const progress = (loadingStage === 'ready' || loadingStage === 'form') ? 0 : ((currentStageIndex + 1) / stages.length) * 100;

  // Show form if in form state
  if (loadingStage === 'form') {
    return (
      <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-[9999] overflow-hidden">
        <div className="fixed inset-0 bg-gradient-to-b from-[#1a0000]/40 to-transparent pointer-events-none" />

        <div className="fixed inset-0 pointer-events-none">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="upside-down-dust"
              style={{
                left: `${(i + 1) * 20}%`,
                top: `${(i + 1) * 15}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full max-w-md px-4">
          <div className="space-y-6">
            <div className="text-center space-y-3">
              <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#FF3333] glow-text">
                JATRAH ORACLE
              </h1>
              <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/50 to-transparent mx-auto max-w-xs" />
              <p className="text-[#FF3333]/70 text-sm tracking-wider uppercase">
                Reveal Thyself to the Abyss
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-[#FF3333]/70 uppercase tracking-widest mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter thy name"
                  className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-[#FF3333]/70 uppercase tracking-widest mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-[#FF3333]/70 uppercase tracking-widest mb-2">
                  Time of Birth (Optional)
                </label>
                <input
                  type="time"
                  name="timeOfBirth"
                  value={formData.timeOfBirth}
                  onChange={handleInputChange}
                  className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-[#FF3333]/70 uppercase tracking-widest mb-2">
                  Place of Birth (Optional)
                </label>
                <input
                  type="text"
                  name="placeOfBirth"
                  value={formData.placeOfBirth}
                  onChange={handleInputChange}
                  placeholder="City or location"
                  className="w-full bg-[#0a0a0a] border border-[#FF3333]/50 px-4 py-3 text-white focus:outline-none focus:border-[#FF3333] transition-all text-sm"
                />
              </div>

              {error && (
                <div className="border border-[#FF3333]/50 bg-[#FF3333]/5 p-3 rounded">
                  <p className="text-[#FF3333] text-xs">{error}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#FF3333] to-[#FF5555] text-black font-bold text-base tracking-widest hover:from-[#FF5555] hover:to-[#FF7777] transition-all duration-300 glow-button uppercase"
              >
                ENTER THE ORACLE
              </button>
            </form>

            <p className="text-center text-[#FF3333]/40 text-xs tracking-[0.2em] italic">
              Your fate is sealed within these depths
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-[9999] overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-b from-[#1a0000]/40 to-transparent pointer-events-none" />

      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="upside-down-dust"
            style={{
              left: `${(i + 1) * 20}%`,
              top: `${(i + 1) * 15}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center space-y-8 px-4 max-w-md">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#FF3333] glow-text">
            JATRAH ORACLE
          </h1>
          <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/50 to-transparent mx-auto max-w-xs" />
        </div>

        <div className="space-y-6">
          {stages.map((stage, index) => {
            const isActive = index === currentStageIndex;
            const isComplete = index < currentStageIndex;

            return (
              <div
                key={stage.id}
                className={`flex items-center gap-3 transition-all duration-500 ${
                  isActive ? 'opacity-100' : isComplete ? 'opacity-60' : 'opacity-20'
                }`}
              >
                <span
                  className={`text-2xl transition-all duration-300 ${
                    isActive ? 'text-[#FF3333] animate-pulse' : isComplete ? 'text-[#FF3333]/60' : 'text-[#FF3333]/20'
                  }`}
                >
                  {stage.symbol}
                </span>
                <span
                  className={`text-sm tracking-wider uppercase ${
                    isActive
                      ? 'text-[#FF3333] font-bold'
                      : isComplete
                        ? 'text-[#FF3333]/60'
                        : 'text-[#FF3333]/20'
                  }`}
                >
                  {stage.label}
                </span>
                {isComplete && (
                  <span className="text-[#FF3333]/60 ml-2">X</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-2">
          <div className="h-1 bg-[#FF3333]/20 border border-[#FF3333]/30 overflow-hidden max-w-xs mx-auto">
            <div
              className="h-full bg-gradient-to-r from-[#FF3333] to-[#FF6666] transition-all duration-700 shadow-lg"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[10px] text-[#FF3333]/50 tracking-widest uppercase">
            {Math.round(progress)}%
          </p>
        </div>

        {error && (
          <div className="border border-[#FF3333]/50 bg-[#FF3333]/5 p-4 rounded max-w-xs mx-auto">
            <p className="text-[#FF3333] text-xs italic mb-1">
              Warning
            </p>
            <p className="text-[#FF3333]/70 text-[11px] mb-2">
              {error}
            </p>
            <p className="text-[#FF3333]/50 text-[10px]">
              Continuing to app...
            </p>
          </div>
        )}

        <p className="text-[#FF3333]/40 text-xs tracking-[0.2em] italic">
          Traversing the veil between worlds...
        </p>
      </div>
    </div>
  );
}
