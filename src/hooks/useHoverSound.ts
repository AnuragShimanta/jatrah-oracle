import { useRef } from 'react';
import { DemonicAudio } from '../utils/audio';

/**
 * Hook to add hover sound effects to interactive elements
 */
export function useHoverSound() {
  const isPlayingRef = useRef(false);

  const handleMouseEnter = () => {
    if (!isPlayingRef.current) {
      isPlayingRef.current = true;
      DemonicAudio.playHoverSound();
      setTimeout(() => {
        isPlayingRef.current = false;
      }, 150);
    }
  };

  return { handleMouseEnter };
}
