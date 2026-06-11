# ClientBase CRM

An AI-powered CRM with automatic client data import.

## Deploy to Railway (free, 5 minutes)

1. Go to https://railway.app and sign up (free)
2. Click **"New Project"** → **"Deploy from GitHub"**
3. Upload or push this folder to a GitHub repo first, then connect it
   - OR click **"New Project"** → **"Empty Project"** → drag and drop this folder
4. In Railway, go to your project → **Variables** tab
5. Add this environment variable:
   ```
   ANTHROPIC_API_KEY = your_api_key_here
   ```
6. Railway auto-detects Node.js and runs `npm start`
7. Click **"Generate Domain"** under Settings → you get a live URL!

## Deploy to Render (also free)

1. Go to https://render.com and sign up
2. Click **"New"** → **"Web Service"**
3. Connect your GitHub repo
4. Set:
   - Build command: `npm install`
   - Start command: `node server.js`
5. Add environment variable: `ANTHROPIC_API_KEY = your_key`
6. Click **Deploy** → get your live URL

## Get an Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up → click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`)
4. Paste it as the `ANTHROPIC_API_KEY` environment variable

## Run locally

```bash
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
node server.js
# Open http://localhost:3000
```
