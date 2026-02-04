/**
 * Eerie Synth Tarot Background Music Generator
 * Creates haunting synth music with eerie high and low notes
 * Perfect for tarot divination atmosphere
 */

export class ArcaneAmbience {
  private static audioContext: AudioContext | null = null;
  private static isPlaying = false;
  private static oscillators: OscillatorNode[] = [];
  private static masterGain: GainNode | null = null;
  private static timeoutIds: NodeJS.Timeout[] = [];

  /**
   * Initialize audio context
   */
  static async init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  /**
   * Start eerie synth tarot music
   * Alternates between high and low haunting notes
   */
  static async playBackgroundMusic() {
    try {
      console.log('🎹 ArcaneAmbience.playBackgroundMusic() called');
      const ctx = await this.init();
      console.log('  - AudioContext state:', ctx.state);
      console.log('  - Already playing:', this.isPlaying);

      if (this.isPlaying) {
        console.log('  - Synth already playing, skipping');
        return;
      }

      this.isPlaying = true;
      console.log('  - Set isPlaying = true');

      // Master volume control
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.18, ctx.currentTime);
      this.masterGain.connect(ctx.destination);
      console.log('  - Master gain connected');

      // Start the eerie synth pattern
      this.playEeriySynthPattern(ctx);
      console.log('✓ Synth pattern started');
    } catch (e) {
      console.error('❌ Background music error:', e);
    }
  }

  /**
   * Play eerie synth pattern with high and low notes
   */
  private static playEeriySynthPattern(ctx: AudioContext) {
    // Tarot-inspired note sequence: eerie, haunting, mysterious
    const sequence = [
      // Low eerie foundation
      { freq: 55, duration: 2000, type: 'triangle' as OscillatorType, gain: 0.15 },  // A1
      { freq: 82.4, duration: 1500, type: 'triangle' as OscillatorType, gain: 0.12 }, // E2

      // Jump to high ethereal note
      { freq: 523.25, duration: 1800, type: 'sine' as OscillatorType, gain: 0.18 },  // C5 - eerie high
      { freq: 659.25, duration: 1600, type: 'sine' as OscillatorType, gain: 0.15 },  // E5 - ghostly

      // Back to low menacing
      { freq: 110, duration: 2200, type: 'triangle' as OscillatorType, gain: 0.15 }, // A2
      { freq: 73.4, duration: 1700, type: 'triangle' as OscillatorType, gain: 0.12 }, // D2

      // High eerie whispers
      { freq: 784, duration: 1900, type: 'sine' as OscillatorType, gain: 0.15 },     // G5 - piercing
      { freq: 587.33, duration: 2000, type: 'sine' as OscillatorType, gain: 0.18 },  // D5 - haunting

      // Low resonant mystery
      { freq: 146.8, duration: 2100, type: 'triangle' as OscillatorType, gain: 0.15 }, // D3
      { freq: 98, duration: 1800, type: 'triangle' as OscillatorType, gain: 0.12 },   // G2
    ];

    const playSequence = () => {
      let delayMs = 0;

      for (const note of sequence) {
        if (!this.isPlaying) break;

        const timeoutId = setTimeout(() => {
          if (this.isPlaying) {
            this.playNote(ctx, note.freq, note.duration, note.type, note.gain);
          }
        }, delayMs);

        this.timeoutIds.push(timeoutId);
        delayMs += note.duration + 100; // Small gap between notes
      }

      // Loop after sequence completes
      const totalDuration = sequence.reduce((sum, n) => sum + n.duration + 100, 0);
      if (this.isPlaying) {
        const loopTimeoutId = setTimeout(() => {
          playSequence();
        }, totalDuration);

        this.timeoutIds.push(loopTimeoutId);
      }
    };

    playSequence();
  }

  /**
   * Play a single synth note with envelope
   */
  private static playNote(
    ctx: AudioContext,
    frequency: number,
    duration: number,
    waveform: OscillatorType,
    volume: number
  ) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain!);

    osc.type = waveform;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Slight pitch variation for organic feel
    osc.frequency.exponentialRampToValueAtTime(
      frequency * 0.98,
      ctx.currentTime + duration / 1000 * 0.8
    );

    // Filter sweep for synth effect
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(frequency * 2, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      frequency * 0.5,
      ctx.currentTime + duration / 1000 * 0.9
    );

    // ADSR-like envelope
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.15); // Attack
    gainNode.gain.exponentialRampToValueAtTime(
      volume * 0.7,
      ctx.currentTime + duration / 1000 * 0.5 // Decay/Sustain
    );
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      ctx.currentTime + duration / 1000 * 0.95 // Release
    );

    const startTime = ctx.currentTime;
    const endTime = startTime + duration / 1000;

    osc.start(startTime);
    osc.stop(endTime);

    this.oscillators.push(osc);
  }

  /**
   * Stop the background music
   */
  static stopBackgroundMusic() {
    try {
      this.isPlaying = false;

      // Clear all timeouts
      this.timeoutIds.forEach(id => clearTimeout(id));
      this.timeoutIds = [];

      // Stop all oscillators
      this.oscillators.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {
          // Already stopped
        }
      });

      this.oscillators = [];

      // Fade out master gain
      if (this.masterGain && this.audioContext) {
        this.masterGain.gain.setTargetAtTime(0, this.audioContext.currentTime, 0.5);
      }
    } catch (e) {
      console.error('Error stopping background music:', e);
    }
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  static setVolume(volume: number) {
    if (this.masterGain && this.audioContext) {
      const clampedVolume = Math.max(0, Math.min(1, volume));
      this.masterGain.gain.setTargetAtTime(
        clampedVolume * 0.18,
        this.audioContext.currentTime,
        0.3
      );
    }
  }

  /**
   * Toggle music on/off
   */
  static toggle() {
    if (this.isPlaying) {
      this.stopBackgroundMusic();
    } else {
      this.playBackgroundMusic();
    }
  }
}

/**
 * Initialize background music on first user interaction
 */
export function initBackgroundMusicOnInteraction() {
  let initialized = false;

  const handleInteraction = async () => {
    if (!initialized) {
      initialized = true;
      await ArcaneAmbience.init();
      ArcaneAmbience.playBackgroundMusic();
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    }
  };

  document.addEventListener('click', handleInteraction);
  document.addEventListener('touchstart', handleInteraction);
}
