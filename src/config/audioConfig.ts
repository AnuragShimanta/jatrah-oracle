/**
 * Audio Configuration
 * Add your YouTube or copyright-free music URL here
 */

// Local copyright-free ambient music: "CURSE" by Mehul Sharma
// Plays alongside the synth tarot music for a rich atmospheric blend
export const EXTERNAL_AUDIO_URL = '/audio/arcane-curse.mp3';

// Optional: Add multiple music URLs for rotation
export const EXTERNAL_AUDIO_URLS = [
  // 'https://example.com/music1.mp3',
  // 'https://example.com/music2.mp3',
];

/**
 * Volume settings
 */
export const AUDIO_CONFIG = {
  // Synth music volume (0.0 to 1.0)
  synthVolume: 0.18,

  // External audio volume (0.0 to 1.0)
  externalVolume: 0.3,

  // Master volume (0.0 to 1.0)
  masterVolume: 0.5,

  // Whether to autoplay music on page load
  autoplay: true,

  // Whether to loop the external audio
  loopExternal: true,
};

export default AUDIO_CONFIG;
