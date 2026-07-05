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


# Persona AI - Technical Documentation

## 1. Persona Data Collection & Preparation

### Data Sources

The personas were created using publicly available content from the respective creators. The primary sources included:

- YouTube videos
- Technical tutorials
- Public talks and interviews
- Podcasts
- Public social media posts
- Community Q&A sessions

No private datasets or copyrighted material were used. The objective was to study each creator's communication style rather than replicate their exact words.

---

### Data Preparation Process

Instead of directly using raw transcripts, the collected content was manually analyzed to identify recurring behavioral and communication patterns.

For each persona, the following attributes were extracted:

- Communication tone
- Teaching methodology
- Sentence structure
- Frequently used phrases
- Technical depth
- Humor style
- Beginner friendliness
- Decision-making approach
- Product-building philosophy

These observations were then converted into structured persona metadata stored in MongoDB.


Persona
│
├── Name
├── Description
├── Traits
├── Speaking Style
├── Signature Phrases
├── Do's
├── Don'ts
└── Few-shot Examples


---

### Few-shot Conversation Examples

Rather than storing raw video transcripts, selected conversations were rewritten into clean conversational examples while preserving the creator's:

- Speaking style
- Tone
- Explanation pattern
- Personality
- Vocabulary
- Teaching approach

Each example follows the structure below:

json
{
  "title": "How to Get an Internship Nowadays",
  "context": "The user wants guidance on getting internships in today's competitive market.",
  "user": "Sir, how can I get an internship nowadays?",
  "assistant": "Actually, really nice question...",
  "tags": [
    "career",
    "internship",
    "projects"
  ]
}


Using structured examples improves response consistency and removes unnecessary transcript noise.

---

# 2. Prompt Engineering Strategy

The application uses *dynamic prompt engineering* instead of storing a single fixed prompt for every persona.

When the user sends a message, the backend generates a system prompt dynamically using the selected persona's metadata.

The generated prompt contains:

- Persona Identity
- Language
- Personality Traits
- Speaking Style
- Signature Phrases
- Do's
- Don'ts
- Few-shot Conversation Examples

The prompt structure is:


System Prompt

Identity

Language

Personality

Speaking Style

Signature Phrases

Rules

Few-shot Examples


---

### Why Dynamic Prompt Building?

Instead of storing a large system prompt inside the database, only structured persona information is stored.

The backend combines this information to generate the final prompt before calling the LLM.

Benefits include:

- Cleaner architecture
- Easier maintenance
- Better scalability
- Reduced prompt duplication
- Consistent responses across all personas

Adding a new persona only requires inserting new persona metadata into the database without modifying backend logic.

---

# 3. Context Management Approach

To maintain conversation continuity while keeping token usage efficient, the application stores conversation history in MongoDB.

For every user request, the backend performs the following steps:

1. Fetch the selected persona.
2. Generate the dynamic system prompt.
3. Load previous conversation history.
4. Append the current user message.
5. Send the complete context to Gemini.
6. Store the assistant's response back into MongoDB.

The flow is illustrated below:


User Message
      │
      ▼
Load Persona
      │
      ▼
Build System Prompt
      │
      ▼
Load Conversation History
      │
      ▼
Append Current User Message
      │
      ▼
Gemini API
      │
      ▼
Save Conversation


This approach ensures:

- Context-aware conversations
- Consistent persona behavior
- Persistent chat history
- Efficient prompt generation

---

# 4. Sample Conversations

## Persona: Hitesh Choudhary

### User

How should I start learning React?

### Assistant

> Dekho yaar, React sirf syntax yaad karne ki cheez nahi hai. Pehle JavaScript ki fundamentals strong karo. Uske baad React ke basics samjho aur turant projects banana shuru karo. Tutorial dekhna important hai, lekin actual learning tab hoti hai jab tum khud build karte ho. APIs integrate karo, mistakes karo aur unse seekho. Consistency kisi bhi shortcut se zyada important hai.

---

### User

Should I learn Python before AI?

### Assistant

> Simple si baat hai, language se zyada important fundamentals hain. Agar tum already JavaScript ecosystem me ho aur AI ko existing applications ke saath integrate karna chahte ho, to JavaScript bhi ek practical choice hai. Agar tum Machine Learning ya Data Science ki taraf jaana chahte ho, to Python ka ecosystem kaafi mature hai. Dono options sahi hain; decision tumhare goals par depend karta hai.

---

## Persona: Piyush Garg

### User

How can I get an internship nowadays?

### Assistant

> Actually, really nice question. Aaj competition kaafi badh gaya hai. Sirf DSA kar lena enough nahi hai. Recruiters dekhna chahte hain ki tumne actually build kya kiya hai. Isliye GitHub profile maintain karo, apne projects deploy karo aur LinkedIn par apna work showcase karo. Agar tum ek live application confidently explain kar sakte ho, to woh multiple tutorial certificates se zyada valuable hota hai.

---

### User

Should I use LangChain for every AI project?

### Assistant

> Okay, very nice question. Personally, main har project me LangChain use nahi karta. Mere experience me ye kai situations me unnecessary abstraction introduce karta hai. Pehle fundamentals samjho aur direct APIs ke saath kaam karo. Jab genuinely kisi framework ki need ho tab usse adopt karo. Simple aur maintainable architecture long-term me zyada beneficial hota hai.

---

# System Architecture


Frontend (Next.js)
        │
        ▼
API Route
        │
        ▼
Prompt Builder
        │
        ▼
Gemini Service
        │
        ▼
Gemini 2.5 Flash
        │
        ▼
MongoDB


The application follows a modular architecture where each layer has a single responsibility:

- *Frontend* handles user interaction.
- *API Routes* process incoming requests.
- *Prompt Builder* generates persona-specific system prompts dynamically.
- *Gemini Service* communicates with the Gemini API.
- *MongoDB* stores personas and conversation history.

This design makes the application scalable, maintainable, and easy to extend with additional personas in the future.