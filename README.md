# MediGuide AI

An AI-powered medical assistant that analyzes doctor reports and provides medicine guidance using RAG (Retrieval Augmented Generation).

## Tech Stack

- **Backend:** FastAPI, LangChain, PostgreSQL (pgvector)
- **Frontend:** React, Tailwind CSS, Lucide Icons
- **AI:** OpenRouter (LLM), OpenAI/HuggingFace (Embeddings)

## Setup Instructions

### Prerequisites
- Node.js & npm
- Python 3.10+
- PostgreSQL with `pgvector` extension installed.
- Tesseract OCR (optional, for image support).

### Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Create virtual environment and install dependencies:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```
3. Set up environment variables:
   - Edit `.env` and add your `OPENROUTER_API_KEY` and database credentials.

4. Run Database (using Docker is easiest):
   ```bash
   docker-compose up -d
   ```

5. Run API:
   ```bash
   uvicorn app.main:app --reload
   ```
   API will be at `http://localhost:8000`.

### Frontend Setup

1. Navigate to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Run Development Server:
   ```bash
   npm run dev
   ```
   App will be at `http://localhost:5173`.

## Features

- **Upload Report:** PDF or Image text extraction (OCR).
- **RAG Analysis:** Embeds report content into Vector DB.
- **Chat Interface:** Ask questions about your medicines.
- **Strict Guardrails:** Answers ONLY from the report.
