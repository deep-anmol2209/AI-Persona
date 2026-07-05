# Persona AI

An AI-powered web application that simulates conversations with different tech educators by recreating their teaching style, tone, and personality using Large Language Models (LLMs).

The project currently supports AI personas inspired by:

- Hitesh Choudhary
- Piyush Garg

Each persona responds with its own communication style, explanation pattern, signature phrases, and mentoring approach based on publicly available educational content.

---

## Features

- 🤖 AI-powered conversations using Gemini 2.5 Flash
- 🎭 Multiple AI Personas
- 💬 Persistent conversation history
- 🧠 Dynamic prompt generation
- 📝 Persona-specific examples for better responses
- 🌙 Modern SaaS-inspired responsive UI
- 📱 Mobile-friendly interface
- ⚡ Built with Next.js App Router
- 🗄️ MongoDB Atlas database
- 🔄 Real-time chat experience

---

## Tech Stack

### Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Zustand

### Backend

- Next.js Route Handlers
- MongoDB Atlas
- Mongoose
- Google Gemini API (@google/genai)

---

## Folder Structure


src/
│
├── app/
│   ├── api/
│   └── (routes)
│
├── components/
│
├── lib/
│
├── models/
│
├── services/
│   ├── gemini-service.ts
│   └── prompt-builder.ts
│
├── zustand/
│
├── types/
│
└── utils/


---

## Environment Variables

Create a .env.local file.

env
MONGODB_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key


---

## Installation

Clone the repository

bash
git clone <repository-url>


Go inside the project

bash
cd persona-ai


Install dependencies

bash
npm install


Start the development server

bash
npm run dev


Open


http://localhost:3000


---

## How It Works

1. User selects a persona.
2. Conversation history is loaded.
3. Persona data is fetched from MongoDB.
4. Backend dynamically builds a system prompt using:
   - Persona description
   - Traits
   - Speaking style
   - Signature phrases
   - Rules
   - Few-shot conversation examples
5. Prompt is sent to Gemini.
6. AI response is stored in MongoDB.
7. Conversation updates in real time.

---

## Prompt Engineering

Instead of storing a fixed prompt in the database, prompts are generated dynamically on the backend.

The prompt includes:

- Persona Identity
- Communication Style
- Personality Traits
- Rules
- Signature Phrases
- Few-shot Examples

This approach makes the system scalable and allows adding new personas without modifying backend logic.

---