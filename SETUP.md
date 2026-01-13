# Google Places Search App - Setup Guide

## Quick Start (Mock Data)

The app works out of the box with mock data. No API key needed!

```bash
npm install
npm run dev
```

---

## Using Real Google Places API

### Step 1: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable these APIs:
   - **Maps JavaScript API**
   - **Places API**
4. Go to "Credentials" → "Create Credentials" → "API Key"
5. Copy your API key

### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your API key:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=AIzaSyXxXxXxXxXxXxXxXxXxXxXxXxXxXxX
   VITE_USE_MOCK_DATA=false
   ```

3. **Important:** Set `VITE_USE_MOCK_DATA=false` to use real API

### Step 3: Restart Dev Server

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

### Step 4: Verify It's Working

Open browser console (F12) and look for:
```
✅ Google Maps API loaded successfully
✅ Google Maps services initialized successfully
🌍 Real API search for "..."
```

---

## Switching Between Mock and Real API

### Use Mock Data (Default)
```env
VITE_USE_MOCK_DATA=true
VITE_GOOGLE_MAPS_API_KEY=  # Can be empty
```

### Use Real Google API
```env
VITE_USE_MOCK_DATA=false
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

**Always restart the dev server after changing `.env` files!**

---

## Quick Reference

```bash
# Install dependencies
npm install

# Run with mock data (default)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```