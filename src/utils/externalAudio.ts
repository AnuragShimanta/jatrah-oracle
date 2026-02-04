/**
 * External Audio Player for YouTube/streaming audio
 * Manages copyright-free background music from external sources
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

      // Replace with actual YouTube/music URL when available
      // For now, we'll keep it ready to accept a URL
      this.audioElement.src = '';
    }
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
   */
  static play() {
    if (!this.audioElement) {
      this.init();
    }
    if (this.audioElement && this.audioElement.src) {
      try {
        this.audioElement.play().catch(err => {
          console.warn('Could not play external audio:', err);
        });
        this.isPlaying = true;
      } catch (e) {
        console.error('Error playing external audio:', e);
      }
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
}
