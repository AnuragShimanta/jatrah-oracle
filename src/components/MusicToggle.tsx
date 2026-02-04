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
      await ArcaneAmbience.playBackgroundMusic();
      ExternalAudioPlayer.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 items-end">
      {/* Music Toggle Button */}
      <button
        onClick={handleToggle}
        className={`flex items-center gap-2 px-4 py-3 border-2 transition-all duration-300 hover-sound ${
          isPlaying
            ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
            : 'border-[#FF3333]/30 hover:border-[#FF3333]/60 hover:bg-[#FF3333]/5'
        }`}
        title={isPlaying ? 'Stop Background Music' : 'Start Background Music'}
      >
        {/* Speaker Icon */}
        <span className="text-[#FF3333] text-lg">
          {isPlaying ? '🔊' : '🔇'}
        </span>
        <span className="text-xs uppercase tracking-wider whitespace-nowrap">
          {isPlaying ? 'Arcane Ambience' : 'Ambience Off'}
        </span>
      </button>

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
