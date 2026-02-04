/**
 * External Audio Player for YouTube/streaming audio
 * Manages copyright-free background music from external sources
 *
 * CRITICAL: Exposed methods for loading screen to wait for audio buffering
 */

export class ExternalAudioPlayer {
  private static audioElement: HTMLAudioElement | null = null;
  private static isPlaying = false;

  /**
   * Initialize the external audio player
   * Uses the YouTube copyright-free music URL provided
   */
  static init() {
    if (!this.audioElement) {
      this.audioElement = new Audio();
      this.audioElement.crossOrigin = 'anonymous';
      this.audioElement.loop = true;
      this.audioElement.volume = 0.3; // 30% volume by default
      this.audioElement.preload = 'auto'; // Force preload

      // Replace with actual YouTube/music URL when available
      // For now, we'll keep it ready to accept a URL
      this.audioElement.src = '';
    }
  }

  /**
   * Get the audio element directly (for loading screen)
   * USED BY: LoadingScreen to wait for canplay event
   */
  static getAudioElement() {
    return this.audioElement;
  }

  /**
   * Check if audio is ready to play
   * USED BY: LoadingScreen to verify readyState
   */
  static isReady(): boolean {
    if (!this.audioElement) return false;
    return this.audioElement.readyState >= 2; // HAVE_CURRENT_DATA
  }

  /**
   * Set the audio source URL
   */
  static setSource(url: string) {
    if (!this.audioElement) {
      this.init();
    }
    if (this.audioElement) {
      this.audioElement.src = url;
    }
  }

  /**
   * Play the external audio
   * Returns a promise that resolves when playback starts
   */
  static async play(): Promise<void> {
    console.log('🎵 ExternalAudioPlayer.play() called');
    console.log('  - audioElement exists:', !!this.audioElement);
    console.log('  - audioElement.src:', this.audioElement?.src);
    console.log('  - audioElement.readyState:', this.audioElement?.readyState);
    console.log('  - audioElement.paused:', this.audioElement?.paused);

    if (!this.audioElement) {
      console.log('  - Initializing audio element...');
      this.init();
    }
    if (this.audioElement && this.audioElement.src) {
      try {
        console.log('  - Calling audioElement.play()...');
        await this.audioElement.play();
        this.isPlaying = true;
        console.log('✓ MP3 playback started successfully');
        console.log('  - audioElement.paused after play:', this.audioElement.paused);
        console.log('  - audioElement.currentTime:', this.audioElement.currentTime);
      } catch (e) {
        console.error('❌ Error playing external audio:', e);
        throw e; // Re-throw so caller knows it failed
      }
    } else {
      const error = 'Audio element or source not initialized';
      console.error('❌', error);
      console.log('  - audioElement:', this.audioElement);
      console.log('  - src:', this.audioElement?.src);
      throw new Error(error);
    }
  }

  /**
   * Stop the external audio
   */
  static stop() {
    if (this.audioElement) {
      try {
        this.audioElement.pause();
        this.audioElement.currentTime = 0;
        this.isPlaying = false;
      } catch (e) {
        console.error('Error stopping external audio:', e);
      }
    }
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  static setVolume(volume: number) {
    if (this.audioElement) {
      this.audioElement.volume = Math.max(0, Math.min(1, volume));
    }
  }

  /**
   * Get current playing state
   */
  static getIsPlaying() {
    return this.isPlaying;
  }

  /**
   * Debug: Check current audio status
   */
  static getStatus() {
    if (!this.audioElement) {
      return 'Audio element not initialized';
    }
    return {
      src: this.audioElement.src,
      readyState: this.audioElement.readyState,
      paused: this.audioElement.paused,
      currentTime: this.audioElement.currentTime,
      duration: this.audioElement.duration,
      volume: this.audioElement.volume,
      isPlaying: this.isPlaying,
    };
  }
}
