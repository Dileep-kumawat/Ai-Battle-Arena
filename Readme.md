<div align="center">

<img src="./preview/Home.png" alt="AI Battle Arena" width="100%" style="border-radius: 12px;" />

<br />
<br />

# ⚔ AI Battle Arena

**Two models enter. One wins.**

Ask any coding question — Mistral and Cohere go head-to-head, and Gemini acts as the impartial judge.

[![TypeScript](https://img.shields.io/badge/TypeScript-07070e?style=flat-square&logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-07070e?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev/)
[![LangGraph](https://img.shields.io/badge/LangGraph-07070e?style=flat-square&logo=langchain&logoColor=white)](https://langchain-ai.github.io/langgraphjs/)
[![Express](https://img.shields.io/badge/Express-07070e?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-07070e?style=flat-square&logo=vite&logoColor=646cff)](https://vitejs.dev/)

</div>

---

## What is this?

AI Battle Arena is a **full-stack LLM battleground** powered by LangGraph. You submit any coding question — the app simultaneously queries two AI models, then uses a third model as an objective judge to score and explain both responses.

- 🟠 **Mistral** (`mistral-medium-latest`) — Contestant 1
- 🔵 **Cohere** (`command-a-03-2025`) — Contestant 2  
- 🟣 **Gemini** (`gemini-flash-latest`) — Impartial Judge

---

## Screenshots

### 🏠 Home — Empty State

<img src="./preview/Home.png" alt="Home Screen" width="100%" />

> Clean dark landing with the arena's motto, example prompts, and the model lineup shown in the header.

---

### ⏳ Loading — Models Battling

<img src="./preview/Loading.png" alt="Loading State" width="100%" />

> After you submit a question, skeleton cards appear immediately while Mistral and Cohere race in parallel. The input shows animated dots and disables until responses arrive.

---

### 🏆 Response — Winner Declared

<img src="./preview/Response.png" alt="Response Screen" width="100%" />

> Both solutions render side-by-side with syntax-highlighted code blocks. Gemini's verdict appears below — complete with per-model scores out of 10, animated score bars, and a WINNER ribbon on the winning card.

---

## Demo


[click to Watch the demo on youtube](https://youtu.be/GMnbzwyRFjc)

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                  React Frontend                  │
│          Vite · Tailwind · react-markdown        │
└────────────────────┬────────────────────────────┘
                     │  POST /api/chat { problem }
┌────────────────────▼────────────────────────────┐
│              Express Backend (Node)              │
│                  TypeScript · tsx               │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│              LangGraph State Machine             │
│                                                  │
│   START ──► [ solution_node ] ──► [ judge_node ] ──► END
│                    │                    │
│             Mistral + Cohere        Gemini Flash
│             (parallel invoke)    (structured output)
└─────────────────────────────────────────────────┘
```

The backend runs a **two-node LangGraph**:

| Node | What it does |
|------|-------------|
| `solution_node` | Invokes Mistral and Cohere **in parallel** via `Promise.all` |
| `judge_node` | Sends both solutions to Gemini with a structured output schema — returns scores (0-10) + reasoning for each |

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend framework | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 |
| Markdown rendering | `react-markdown` + `remark-gfm` |
| Syntax highlighting | `highlight.js` |
| Backend | Express 5 + TypeScript |
| AI orchestration | LangGraph (`@langchain/langgraph`) |
| LLM: Mistral | `@langchain/mistralai` |
| LLM: Cohere | `@langchain/cohere` |
| LLM: Gemini | `@langchain/google` |
| Schema validation | Zod |
| Dev runner | `tsx watch` |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- API keys for Mistral, Cohere, and Google (Gemini)

---

### 1. Clone the repo

```bash
git clone https://github.com/your-username/ai-battle-arena.git
cd ai-battle-arena
```

---

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
GOOGLE_API_KEY=your_google_gemini_api_key
MISTRAL_API_KEY=your_mistral_api_key
COHERE_API_KEY=your_cohere_api_key
```

Start the dev server:

```bash
npm run dev
# Server running at http://localhost:3000
```

---

### 3. Set up the Frontend

```bash
cd frontend
npm install
npm run dev
# App running at http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) and start battling.

---

## Project Structure

```
ai-battle-arena/
├── backend/
│   ├── src/
│   │   ├── ai/
│   │   │   ├── graph.ai.ts      # LangGraph state machine
│   │   │   └── model.ai.ts      # Mistral, Cohere, Gemini model setup
│   │   ├── config/
│   │   │   └── config.ts        # Env vars
│   │   └── app.ts               # Express routes + CORS
│   ├── server.ts                # Entry point
│   ├── tsconfig.json
│   └── package.json
│
└── frontend/
    ├── src/
    │   └── app/
    │       ├── components/
    │       │   ├── ChatInterface.jsx   # Main layout + API calls
    │       │   ├── ArenaResponse.jsx   # Side-by-side results + judge
    │       │   └── UserMessage.jsx     # User message bubble
    │       ├── App.jsx
    │       └── App.css                 # Design tokens + animations
    ├── index.html
    └── package.json
```

---

## API Reference

### `POST /api/chat`

Runs the LangGraph and returns both AI solutions plus Gemini's judgment.

**Request**
```json
{
  "problem": "Write a binary search function in TypeScript"
}
```

**Response**
```json
{
  "problem": "Write a binary search function in TypeScript",
  "solution_1": "...",
  "solution_2": "...",
  "judge": {
    "solution_1_score": 9,
    "solution_2_score": 10,
    "solution_1_reasoning": "Clean implementation but lacks edge case handling...",
    "solution_2_reasoning": "Excellent solution with full type safety and comments..."
  }
}
```

---

## UI Features

- **Dark SaaS aesthetic** — Syne + Geist + JetBrains Mono type system, dot-grid background, ambient glow blobs
- **Optimistic UI** — user message appears instantly, animated skeleton cards fill in while the graph runs
- **Winner ribbon** — the top-scoring card gets a colored border glow and a `WINNER` badge
- **Animated score bars** — Gemini's scores sweep in with a CSS fill animation
- **macOS-style code blocks** — traffic light dots, language label, dark background
- **Error handling** — connection failures surface inline with a monospace error panel

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_API_KEY` | ✅ | Gemini API key (Google AI Studio) |
| `MISTRAL_API_KEY` | ✅ | Mistral AI platform API key |
| `COHERE_API_KEY` | ✅ | Cohere platform API key |

---

## License

MIT — do whatever you want with it.

---

<div align="center">

Made with ⚔ and too many API calls.

</div>

---

## 👨‍💻 Developer

**Dileep Kumawat**

- 💻 Full Stack Developer (MERN)
- ⚡ Focused on building real-world scalable apps
- 🧠 Strong in system design + clean architecture

---

## 📬 Contact

- 📧 Email: dileepkumawat525@gmail.com 
- 💼 LinkedIn: https://linkedin.com/in/dileep-kumawat 
- 🐙 GitHub: https://github.com/Dileep-kumawat 
- 🔗 Twitter(X) : https://x.com/dilsecode
- 😎 Instagram : https://www.instagram.com/dileep.52/