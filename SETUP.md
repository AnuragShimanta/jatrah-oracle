# Jatrah Oracle - Setup Guide

## 🔐 Security Architecture

This project uses a **secure backend architecture** to protect your Gemini API key:

```
Client (Frontend)          Backend (Serverless)        Google Gemini API
   ↓                              ↓                            ↓
Form Data              →    API Handler (secure)    →    Real AI Readings
Tarot Draw                (API key protected)             (Never exposed)
```

**Key Benefits:**
- ✅ API key NEVER exposed to the frontend
- ✅ No secrets in client-side code
- ✅ Safe to deploy publicly
- ✅ Complies with best practices
- ✅ Ready for Vercel deployment

---

## 📝 Setup Instructions

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://ai.google.dev/)
2. Click "Create API Key"
3. Copy your free tier API key
4. The key grants you:
   - **Gemini 2.5 Flash**: 10 requests/minute, 250,000 tokens/minute
   - **Completely Free**: No charges for development

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env and add your API key
GEMINI_API_KEY=your_actual_api_key_here
```

**Example `.env`:**
```
GEMINI_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
GEMINI_MODEL=gemini-2.5-flash
VITE_ENV=development
VITE_API_ENDPOINT=/api
VITE_DEBUG=true
VITE_PRIMARY_COLOR=#FF3333
VITE_BG_COLOR=#050505
```

### 3. Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

**For local backend testing with Vercel Functions:**
```bash
# Install Vercel CLI
npm install -g vercel

# Run with local API handler
vercel dev
```

---

## 🚀 Deploy to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 2. Deploy to Vercel

```bash
# Via CLI
vercel

# Or via web: https://vercel.com/new
```

### 3. Add Environment Variable in Vercel Dashboard

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your API key
   - **Environments:** Production, Preview, Development

⚠️ **IMPORTANT:** The `.env` file is in `.gitignore`, so environment variables won't sync to Vercel automatically. You MUST add them manually in the Vercel dashboard.

---

## 🏗️ Project Structure

```
d:\dev\jatrah-oracle\
├── api/
│   └── gemini.ts                 ← 🔐 Secure backend handler (Vercel Serverless)
├── src/
│   ├── components/
│   │   ├── CosmicId.tsx          ← Form for astrology readings
│   │   └── TarotVault.tsx        ← Tarot divination interface
│   ├── utils/
│   │   ├── gemini.ts            ← Calls /api/gemini (no API key here!)
│   │   ├── numerology.ts        ← Life Path Number calculation
│   │   └── tarot.ts             ← Tarot card deck
│   ├── App.tsx                   ← Main app shell
│   ├── main.tsx                  ← React entry point
│   └── index.css                 ← Styled glow effects
├── .env                          ← 🔐 LOCAL ONLY (in .gitignore)
├── .env.example                  ← Template (safe to commit)
├── SETUP.md                      ← This file
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json                   ← Vercel configuration (auto-generated)
```

---

## 🔒 Security Best Practices

### ✅ What This Project Does Right

1. **Backend API Handler**
   - Gemini API key stored server-side (`api/gemini.ts`)
   - Frontend makes secure requests to `/api/gemini`
   - API key never exposed to client

2. **Environment Variables**
   - `.env` is in `.gitignore` (never committed)
   - Only `.env.example` is in git (no real secrets)
   - Vercel stores secrets in dashboard (not in code)

3. **Frontend Code**
   - No API keys in React components
   - No hardcoded credentials
   - All `VITE_*` vars are public (safe to expose)

### ⚠️ What NOT to Do

❌ **Don't add your API key to `.env` in git**
```bash
# This would expose your secret!
git add .env
git commit -m "Add API key"  # NEVER DO THIS!
```

❌ **Don't put API keys in frontend code**
```jsx
// NEVER do this:
const API_KEY = "AIzaSy...";  // Exposed to all clients!
```

❌ **Don't share your `.env` file**
```bash
# Keep this private:
.env  # Only locally, never share
```

---

## 🐛 Troubleshooting

### "API request failed" or "Cosmic connection failed"

**Possible causes:**
1. API key not in `.env` or Vercel dashboard
2. API key is invalid or expired
3. Rate limit exceeded (10 requests/minute)

**Solution:**
```bash
# Check local .env file exists
cat .env | grep GEMINI_API_KEY

# Verify API key on https://ai.google.dev/

# Check Vercel dashboard environment variables:
# Project Settings → Environment Variables → GEMINI_API_KEY
```

### Simulation Mode is Activating

This happens when:
1. API key is missing
2. API call fails
3. Gemini service is down

**It's normal and expected** - the app gracefully falls back to pre-written readings.

### Local Development with Vercel Functions

```bash
# Start Vercel dev server (includes API handler)
vercel dev

# Then visit http://localhost:3000 in your browser
```

---

## 📊 API Response Format

**Success Response:**
```json
{
  "reading": "You are forged in the fires...",
  "isSimulation": false
}
```

**Fallback (Simulation):**
```json
{
  "reading": "Pre-written reading for Life Path Number...",
  "isSimulation": true
}
```

---

## 🎯 Next Steps

1. ✅ Get API key from [ai.google.dev](https://ai.google.dev/)
2. ✅ Add `GEMINI_API_KEY` to `.env`
3. ✅ Run `npm install && npm run dev`
4. ✅ Test the app locally
5. ✅ Deploy to Vercel
6. ✅ Add environment variable in Vercel dashboard
7. ✅ Enjoy your mystical oracle!

---

## 📚 Resources

- [Google Gemini API Docs](https://ai.google.dev/gemini-api/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/concepts/functions/serverless-functions)
- [Environment Variables in Vercel](https://vercel.com/docs/concepts/projects/environment-variables)

---

## 💡 Tips

- **Free Tier:** 10 requests/minute (plenty for individual users)
- **Rate Limit:** Don't worry - app automatically falls back to simulation
- **Costs:** Free forever on the free tier (no charges unless you upgrade)
- **Model:** Using Gemini 2.5 Flash (newest, fastest, free)

Happy divining! ✨
