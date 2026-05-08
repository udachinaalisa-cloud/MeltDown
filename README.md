
# Meltdown Starter (Backend + Frontend)

A minimal starter to connect an HTML frontend to a Node.js API that calls OpenAI.

## Prereqs
- Node.js 18+ (LTS recommended)
- An OpenAI API key

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env and paste your OpenAI API key
npm run dev     # for development (auto-restart)
# or
npm start       # single run
```
You should see: `API listening on http://localhost:3000`

### 2) Frontend
Open `frontend/index.html` in your browser.
(Recommended: use VS Code extension "Live Server" for auto reload.)

### 3) Test
- Click **"GET /api/hello"** → should return a JSON message.
- Enter a prompt and press **"Generate Meme"** → should render generated text.

## Files
- `backend/server.js` — Express API with `/api/hello` and `/api/generate`
- `backend/.env.example` — template for secrets (`OPENAI_API_KEY`)
- `frontend/index.html` — simple HTML/JS calling the API

## Notes
- The frontend calls `http://localhost:3000` by default. If you change the backend port, update `API_BASE` in `frontend/index.html`.
- Never expose your OpenAI key in frontend code. Keep it in `.env` on the server side.
