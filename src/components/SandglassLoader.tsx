/**
 * Demonic Sandglass Loading Animation
 * Shows while waiting for Gemini API response
 */

export function SandglassLoader() {
  return (
    <div className="loading-sandglass">
      <div className="relative">
        <div className="sandglass-container">
          {/* Top chamber */}
          <div className="sandglass-top" />

          {/* Narrow neck */}
          <div className="sandglass-middle" />

          {/* Sand stream */}
          <div className="sand-stream" />

          {/* Bottom chamber with falling sand */}
          <div className="sandglass-bottom" />
          <div className="sand-falling" />

          {/* Label */}
          <div className="sandglass-label">
            <p className="sandglass-label-text">Fate Deciphers...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
