# Stavya's AI BABA

Cyan-themed Gemini chatbot. This repo is ready to push to **GitHub** and deploy the backend on a hosting service (Render, Railway, etc.). The frontend is served by the Node/Express server.

## Features
- Uses `google/gemini-2.0-flash-exp:free` via OpenRouter (`openrouter.ai`)
- Chat history saved locally in `localStorage`
- Voice input (SpeechRecognition) & voice replies (speechSynthesis)
- API key is kept secret on the server (`OPENROUTER_API_KEY`)

## Setup (local)
1. Clone or download this repo.
2. Create a `.env` file in the project root with:
```
OPENROUTER_API_KEY=sk-or-xxxx-your-key-here
```
3. Install dependencies:
```bash
npm install
```
4. Run:
```bash
npm start
```
5. Open `http://localhost:3000` in your browser.

## Deploying (recommended)
- Push this repository to **GitHub**.
- For automatic deployment, connect the GitHub repo to a service like **Render.com** or **Railway.app**:
  - Create a new web service, link your GitHub repo.
  - Set the environment variable `OPENROUTER_API_KEY` in the Render dashboard.
  - Start the service. The server serves both frontend and backend.

## Notes & Security
- Never commit your real API key. Use the environment variable on the host.
- This repo includes `.env.example` — put your real key only on the host (Render/GH Actions secret if needed).
