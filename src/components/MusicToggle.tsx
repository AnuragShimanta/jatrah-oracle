import { useState, useEffect } from 'react';
import { ArcaneAmbience } from '../utils/backgroundMusic';
import { ExternalAudioPlayer } from '../utils/externalAudio';
import { EXTERNAL_AUDIO_URL, AUDIO_CONFIG } from '../config/audioConfig';

/**
 * Music control button with toggle functionality
 * Plays both YouTube audio + synth together by default
 */
export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(true); // Default: ON

  // Initialize and start music on mount
  useEffect(() => {
    const initializeMusic = async () => {
      // Initialize synth music
      await ArcaneAmbience.init();
      if (AUDIO_CONFIG.autoplay) {
        await ArcaneAmbience.playBackgroundMusic();
      }

      // Initialize external audio player
      ExternalAudioPlayer.init();
      if (EXTERNAL_AUDIO_URL && AUDIO_CONFIG.autoplay) {
        ExternalAudioPlayer.setSource(EXTERNAL_AUDIO_URL);
        ExternalAudioPlayer.setVolume(AUDIO_CONFIG.externalVolume);
        ExternalAudioPlayer.play();
      }
    };

    initializeMusic().catch(err => console.error('Failed to initialize music:', err));
  }, []);

  const handleToggle = async () => {
    if (isPlaying) {
      // Stop both audio sources
      ArcaneAmbience.stopBackgroundMusic();
      ExternalAudioPlayer.stop();
      setIsPlaying(false);
    } else {
      // Start both audio sources
      try {
        await ArcaneAmbience.playBackgroundMusic();
        await ExternalAudioPlayer.play();
        setIsPlaying(true);
      } catch (err) {
        console.error('Failed to start audio:', err);
        // Still set to true - user can try again
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4 items-end">
      {/* Music Toggle Switch */}
      <div className="flex items-center gap-3">
        <span className="text-xs uppercase tracking-wider text-[#FF3333]/60">Ambience</span>
        <button
          onClick={handleToggle}
          className={`relative w-14 h-8 rounded-full transition-all duration-300 border-2 hover-sound ${
            isPlaying
              ? 'bg-[#FF3333] border-[#FF3333]'
              : 'bg-[#0a0a0a] border-[#FF3333]/30'
          }`}
          title={isPlaying ? 'Stop Background Music' : 'Start Background Music'}
          aria-label={isPlaying ? 'Turn off music' : 'Turn on music'}
        >
          {/* Toggle Knob */}
          <div
            className={`absolute top-1 w-6 h-6 bg-[#0a0a0a] rounded-full transition-all duration-300 border border-[#FF3333] ${
              isPlaying ? 'translate-x-7' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Status Indicator */}
      {isPlaying && (
        <div className="flex gap-1 items-center px-3 py-2 text-[10px] text-[#FF3333]/60 uppercase tracking-widest">
          <div className="animate-pulse w-2 h-2 bg-[#FF3333] rounded-full" />
          <span>Arcane Ambience</span>
        </div>
      )}
    </div>
  );
}
