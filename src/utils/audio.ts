/**
 * Goth/Demonic Audio Effects
 * Subtle, atmospheric, non-intrusive sound effects
 */

export class DemonicAudio {
  private static audioContext: AudioContext | null = null;

  static async init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  /**
   * Play a subtle hover sound - soft ethereal tone
   * Pitch: 220Hz (A3) - low, mystical
   */
  static playHoverSound() {
    try {
      const ctx = this.audioContext;
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.15);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.02, now + 0.15);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {
      // Audio context not available
    }
  }

  /**
   * Play click sound - short demonic ping
   * Pitch: 333Hz (F#4) - darker tone
   */
  static playClickSound() {
    try {
      const ctx = this.audioContext;
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(333, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.08);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.02, now + 0.08);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      // Audio context not available
    }
  }

  /**
   * Play success/card draw sound - haunting chord
   * Creates a minor third interval (minor key)
   */
  static playCardDrawSound() {
    try {
      const ctx = this.audioContext;
      if (!ctx) return;

      const now = ctx.currentTime;
      const notes = [220, 280]; // Minor third

      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.9, now + 0.3);

        const startGain = 0.18 + index * 0.06;
        gain.gain.setValueAtTime(startGain, now);
        gain.gain.exponentialRampToValueAtTime(0.02, now + 0.3);

        osc.start(now + index * 0.05);
        osc.stop(now + 0.3);
      });
    } catch (e) {
      // Audio context not available
    }
  }

  /**
   * Ambient background tone - very subtle, barely audible
   * Creates a droning, otherworldly presence
   */
  static playAmbientTone() {
    try {
      const ctx = this.audioContext;
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(55, now); // A1 - very low
      osc.frequency.sinusoidalRampToValueAtTime(60, now + 4);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.setTargetAtTime(0.02, now, 0.5);

      osc.start(now);
      osc.stop(now + 4);
    } catch (e) {
      // Audio context not available
    }
  }

  /**
   * Error/warning sound - discordant tone
   * Creates an unsettling feeling
   */
  static playErrorSound() {
    try {
      const ctx = this.audioContext;
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.2);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.02, now + 0.2);

      osc.start(now);
      osc.stop(now + 0.2);
    } catch (e) {
      // Audio context not available
    }
  }
}

/**
 * Initialize audio on first user interaction
 * Browser security requires user gesture to enable audio
 */
export function initAudioOnInteraction() {
  const handleInteraction = async () => {
    await DemonicAudio.init();
    // Remove listener after first interaction
    document.removeEventListener('click', handleInteraction);
    document.removeEventListener('touchstart', handleInteraction);
  };

  document.addEventListener('click', handleInteraction);
  document.addEventListener('touchstart', handleInteraction);
}
