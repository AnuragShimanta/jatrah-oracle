# Audio Configuration Guide

## 🎵 Dual Audio System

Your Jatrah Oracle now features a **dual audio system** that plays:

1. **Synth Tarot Music** - Procedurally generated eerie high/low notes (always enabled)
2. **External Audio** - YouTube or streaming music (when you provide a URL)

Both play **simultaneously** for a rich atmospheric experience.

---

## 🎧 Default Behavior

✅ **Sound is ON by default** when you load the page
✅ **Synth music plays immediately** (no user action required)
✅ **External audio ready** (when you add a URL)

---

## 🔧 How to Add Your YouTube Music

### Step 1: Get Your Music URL

You need a **direct audio file URL** (not a YouTube page URL):

**Options:**
- YouTube Copyright-Free Music with download available (convert to accessible URL)
- Direct audio hosting: Bandcamp, SoundCloud, Archive.org
- Your own hosted MP3/OGG/WAV file
- Any URL that returns audio with CORS enabled

**Example:** `https://example.com/music.mp3`

### Step 2: Update the Configuration

Edit `src/config/audioConfig.ts`:

```typescript
// Replace empty string with your audio URL
export const EXTERNAL_AUDIO_URL = 'https://example.com/your-music.mp3';
```

### Step 3: Verify CORS

The audio URL must allow CORS (Cross-Origin Resource Sharing). Test by:

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Test the URL works with:

```javascript
const audio = new Audio('YOUR_URL_HERE');
audio.crossOrigin = 'anonymous';
audio.play();
```

If it plays without errors, it's ready!

### Step 4: Customize Volume

In `src/config/audioConfig.ts`, adjust volumes:

```typescript
export const AUDIO_CONFIG = {
  synthVolume: 0.18,      // 0.0 = silent, 1.0 = max
  externalVolume: 0.3,    // Adjust external music volume
  masterVolume: 0.5,      // Overall volume multiplier
  autoplay: true,         // Start music on page load
  loopExternal: true,     // Loop the external audio
};
```

---

## 🎯 Current Setup

### What's Playing:
- ✅ **Synth Music**: Eerie tarot-themed high/low notes (procedural)
- ⏳ **External Music**: Ready for your URL

### Toggle Button:
- Located in **bottom-right corner**
- Shows **🔊 Arcane Ambience** when ON (default)
- Shows **🔇 Ambience Off** when OFF
- Click to toggle both audio sources on/off

### Status Indicator:
- Red pulsing dot shows when music is playing
- Text displays "Arcane Ambience"

---

## 📝 Example: Using a Free YouTube Copyright-Free Music

1. Visit https://www.youtube.com/results?search_query=copyright+free+music
2. Find a video with a download link
3. Download as MP3
4. Upload to free hosting like:
   - Vercel `/public` folder
   - Google Drive (with sharing enabled)
   - Archive.org
   - Any CDN that allows CORS

5. Update `audioConfig.ts` with the URL

---

## 🔊 Volume Control

The system uses three volume levels:

| Setting | Purpose | Range |
|---------|---------|-------|
| `synthVolume` | Tarot synth music loudness | 0.0-1.0 |
| `externalVolume` | YouTube/streaming music loudness | 0.0-1.0 |
| `masterVolume` | Overall system volume multiplier | 0.0-1.0 |

Default: 0.18 synth + 0.3 external = balanced blend

---

## 🎮 How It Works

### On Page Load:
1. Synth music initializes
2. External audio player initializes
3. Both start playing (if `autoplay: true`)
4. Button shows 🔊 Arcane Ambience

### When User Clicks Toggle:
1. Both audio sources pause/resume together
2. Button updates instantly
3. Status indicator pulses (when on)

### When External URL Added:
1. Music plays underneath synth
2. Creates layered, immersive atmosphere
3. User can toggle both on/off together

---

## 🚀 Deployment (Vercel)

### Option A: Host Audio on Vercel
1. Create `public/audio/` folder
2. Add your MP3 file
3. Reference as: `/audio/your-music.mp3`
4. Update config to: `EXTERNAL_AUDIO_URL = '/audio/your-music.mp3'`

### Option B: Use External CDN
1. Host audio on external server
2. Ensure CORS enabled
3. Add full URL to config
4. Works immediately on Vercel

### Option C: Use Archive.org/YouTube
1. Get direct download link
2. Add to config
3. Deploy to Vercel

---

## ✅ Troubleshooting

### "Audio doesn't play"
- Check if `EXTERNAL_AUDIO_URL` is empty → ✅ (just synth will play)
- Check browser console for CORS errors
- Verify URL returns audio file (not HTML page)
- Ensure server allows CORS headers

### "Synth is too loud/quiet"
- Adjust `synthVolume` in `audioConfig.ts` (0.18 default)
- Range: 0.0 (silent) to 1.0 (max)

### "External audio is too loud/quiet"
- Adjust `externalVolume` in `audioConfig.ts` (0.3 default)
- Range: 0.0 (silent) to 1.0 (max)

### "Both audio sources not synced"
- Normal behavior - they start at same time but may drift
- Add small delay if needed: adjust start times in code

---

## 📞 Support

To add your YouTube music:
1. Edit `src/config/audioConfig.ts`
2. Set `EXTERNAL_AUDIO_URL = 'YOUR_AUDIO_URL_HERE'`
3. Test locally: `npm run dev`
4. Deploy to Vercel: `git push`

That's it! Both synth and your external audio will play together. 🎵
