import { useEffect, useState } from 'react';
import { ArcaneAmbience } from '../utils/backgroundMusic';
import { ExternalAudioPlayer } from '../utils/externalAudio';
import { EXTERNAL_AUDIO_URL, AUDIO_CONFIG } from '../config/audioConfig';

interface LoadingScreenProps {
  onComplete: () => void;
}

/**
 * Loading screen that ensures audio loads before showing the app
 * Displays mystical loading state with progress
 * CRITICAL: Waits for MP3 file to actually load/buffer
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [loadingStage, setLoadingStage] = useState<'ambient' | 'synth' | 'complete' | 'ready'>('ready');
  const [error, setError] = useState<string>('');

  const startLoading = async () => {
    setLoadingStage('ambient');

    const initializeAudio = async () => {
      try {
        // Stage 1: Load external audio (ambient music) - WAIT FOR FILE TO ACTUALLY LOAD
        setLoadingStage('ambient');
        ExternalAudioPlayer.init();

        if (EXTERNAL_AUDIO_URL) {
          ExternalAudioPlayer.setSource(EXTERNAL_AUDIO_URL);
          ExternalAudioPlayer.setVolume(AUDIO_CONFIG.externalVolume);

          // CRITICAL: Wait for the MP3 file to actually buffer/load
          await new Promise<void>((resolve, reject) => {
            // Get the audio element using public method
            const audioElement = ExternalAudioPlayer.getAudioElement();

            if (!audioElement) {
              reject(new Error('Audio element not initialized'));
              return;
            }

            const timeout = setTimeout(() => {
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              console.warn('⏱ Audio loading timeout (10s) - continuing anyway');
              resolve(); // Continue anyway after timeout
            }, 10000); // 10 second max timeout

            const handleCanPlay = () => {
              clearTimeout(timeout);
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              console.log('✓ Audio file buffered and ready to play');
              resolve();
            };

            const handleError = (e: Event) => {
              clearTimeout(timeout);
              audioElement.removeEventListener('canplay', handleCanPlay);
              audioElement.removeEventListener('error', handleError);
              const errorMsg = audioElement.error?.message || 'Unknown error';
              console.warn(`⚠ Audio load error: ${errorMsg}`);
              reject(new Error(`Audio load failed: ${errorMsg}`));
            };

            // Check if already buffered enough to play
            if (ExternalAudioPlayer.isReady()) {
              clearTimeout(timeout);
              console.log('✓ Audio already buffered');
              resolve();
              return;
            }

            console.log('⟳ Waiting for audio to buffer...');

            // Wait for canplay event
            audioElement.addEventListener('canplay', handleCanPlay, { once: true });
            audioElement.addEventListener('error', handleError, { once: true });
          });
        }

        // Stage 2: Initialize synth music (procedural)
        setLoadingStage('synth');
        await ArcaneAmbience.init();

        // Wait for synth to initialize
        await new Promise<void>((resolve) => {
          setTimeout(resolve, 300);
        });

        // Stage 3: Start playback if autoplay enabled
        console.log('🎵 Stage 3: Starting audio playback...');
        if (AUDIO_CONFIG.autoplay) {
          // Start synth first
          console.log('🎹 Starting synth music...');
          await ArcaneAmbience.playBackgroundMusic().catch(err => {
            console.warn('Synth playback error:', err);
          });
          console.log('✓ Synth music started');

          // Then start external audio - WAIT for it to actually start
          if (EXTERNAL_AUDIO_URL) {
            console.log('🎵 Starting external MP3 audio...');
            console.log('📊 MP3 Status BEFORE play:', (ExternalAudioPlayer as any).getStatus());
            // Small delay between starting different audio sources
            await new Promise<void>((resolve) => {
              setTimeout(async () => {
                try {
                  await ExternalAudioPlayer.play();
                  console.log('✓ External MP3 audio started playing');
                  console.log('📊 MP3 Status AFTER play:', (ExternalAudioPlayer as any).getStatus());

                  // Double check after a short delay
                  setTimeout(() => {
                    console.log('📊 MP3 Status after 500ms:', (ExternalAudioPlayer as any).getStatus());
                  }, 500);

                  resolve();
                } catch (err) {
                  console.error('❌ External audio play error:', err);
                  console.log('📊 MP3 Status on ERROR:', (ExternalAudioPlayer as any).getStatus());
                  resolve(); // Continue anyway
                }
              }, 100);
            });
          }
        }
        console.log('✓ All audio playback initiated');
        console.log('📊 FINAL MP3 Status:', (ExternalAudioPlayer as any).getStatus());

        // Complete
        setLoadingStage('complete');

        // Brief delay for smooth transition
        await new Promise<void>((resolve) => {
          setTimeout(resolve, 1000);
        });

        onComplete();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load audio';
        console.error('Audio initialization error:', err);
        setError(message);

        // Try fallback: still play synth at least
        try {
          if (AUDIO_CONFIG.autoplay) {
            console.log('Attempting fallback: synth only');
            await ArcaneAmbience.init();
            await ArcaneAmbience.playBackgroundMusic();
          }
        } catch (e) {
          console.error('Fallback playback also failed:', e);
        }

        // Continue to app after 3 seconds
        setTimeout(onComplete, 3000);
      }
    };

    await initializeAudio();
  };

  const stages = [
    { id: 'ambient', label: 'Summoning Ambient Voices', symbol: '∿' },
    { id: 'synth', label: 'Awakening Synth Resonance', symbol: '◈' },
    { id: 'complete', label: 'The Veil Opens', symbol: '⊗' },
  ];

  const currentStageIndex = stages.findIndex(s => s.id === loadingStage);
  const progress = loadingStage === 'ready' ? 0 : ((currentStageIndex + 1) / stages.length) * 100;

  // Show "Click to Enter" screen if in ready state
  if (loadingStage === 'ready') {
    return (
      <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-[9999] overflow-hidden">
        {/* Background effects */}
        <div className="fixed inset-0 bg-gradient-to-b from-[#1a0000]/40 to-transparent pointer-events-none" />

        {/* Animated dust particles */}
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

        {/* Enter button */}
        <div className="relative z-10 text-center space-y-8 px-4 max-w-md">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#FF3333] glow-text">
              JATRAH ORACLE
            </h1>
            <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/50 to-transparent mx-auto max-w-xs" />
          </div>

          <p className="text-[#FF3333]/70 text-sm tracking-wider uppercase">
            The Abyss Awaits
          </p>

          <button
            onClick={startLoading}
            className="w-full py-6 bg-gradient-to-r from-[#FF3333] to-[#FF5555] text-black font-bold text-lg tracking-widest hover:from-[#FF5555] hover:to-[#FF7777] transition-all duration-300 glow-button uppercase relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              ⊗ ENTER THE ORACLE ⊗
            </span>
          </button>

          <p className="text-[#FF3333]/40 text-xs tracking-[0.2em] italic">
            Click to unveil thy fate with sound
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-[9999] overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#1a0000]/40 to-transparent pointer-events-none" />

      {/* Animated dust particles */}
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

      {/* Loading container */}
      <div className="relative z-10 text-center space-y-8 px-4 max-w-md">
        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-[#FF3333] glow-text">
            JATRAH ORACLE
          </h1>
          <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/50 to-transparent mx-auto max-w-xs" />
        </div>

        {/* Loading stages */}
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
                  <span className="text-[#FF3333]/60 ml-2">✓</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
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

        {/* Error message if any */}
        {error && (
          <div className="border border-[#FF3333]/50 bg-[#FF3333]/5 p-4 rounded max-w-xs mx-auto">
            <p className="text-[#FF3333] text-xs italic mb-1">
              ⚠ Warning
            </p>
            <p className="text-[#FF3333]/70 text-[11px] mb-2">
              {error}
            </p>
            <p className="text-[#FF3333]/50 text-[10px]">
              Continuing to app...
            </p>
          </div>
        )}

        {/* Loading message */}
        <p className="text-[#FF3333]/40 text-xs tracking-[0.2em] italic">
          Traversing the veil between worlds...
        </p>
      </div>
    </div>
  );
}
