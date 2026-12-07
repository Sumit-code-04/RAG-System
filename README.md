# Offline Multimodal RAG AI Assistant

A full-stack, privacy-first **Retrieval-Augmented Generation (RAG)** and multimodal AI web application that runs 100% locally. Built with **FastAPI**, **React (Vite)**, **LangChain**, **ChromaDB**, **Ollama**, and **Stable Diffusion**, it enables intelligent document Q&A, OCR text extraction, audio transcription, and local image generation without relying on external cloud APIs.

---

## Key Features

* **Multi-Document & Large PDF Q&A:** Upload PDFs, Word documents (`.docx`), and text files to query across large documents with context-aware, source-grounded answers powered by ChromaDB and LangChain.
* **Built-in OCR for Scanned PDFs & Images:** Automatically extracts text from images and scanned documents using **Tesseract OCR** and **Poppler (`pdf2image`)**.
* **Local AI Image Generation:** Integrated **Stable Diffusion v1.5** (`diffusers` + PyTorch) pipeline with automatic CUDA/CPU detection and VRAM cache management.
* **Speech-to-Text Transcription:** Supports fast, offline audio transcription using **Faster-Whisper**.
* **Persistent Session & Chat History:** Uses **SQLite** to manage multiple chat sessions, message histories, and uploaded document metadata.
* **Modern Responsive UI:** Fast, interactive frontend built with **React** and **Vite**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript / CSS |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic, SQLite |
| **RAG & LLM** | LangChain, ChromaDB, Ollama (`llama3.2:1b`, `nomic-embed-text`) |
| **Vision & Audio** | PyTorch, Hugging Face Diffusers (`stable-diffusion-v1-5`), Faster-Whisper, Tesseract OCR, `pdf2image` |

---

## Project Structure

```text
RAG-Front1/
├── backend/                 # FastAPI server, RAG pipeline, and AI models
│   ├── data/                # Local storage for uploaded documents (gitignored)
│   ├── main.py              # API routes, SQLite setup, and model pipelines
│   └── requirements.txt     # Python dependencies
├── Frontend/                # React + Vite web interface
│   ├── src/                 # UI components and API integration
│   └── package.json         # Node dependencies and Vite scripts
├── .gitignore               # Excludes venv, node_modules, local DBs, and user uploads
├── start.bat                # One-click Windows launcher for backend & frontend
└── README.md                # Project documentation
```

---

## Prerequisites

Before running the project, ensure the following are installed on your machine:

1. **Python 3.10+**
2. **Node.js (LTS) & npm**
3. **Ollama** — Download from [ollama.com](https://ollama.com) and pull the required models:
   ```bash
   ollama pull nomic-embed-text
   ollama pull llama3.2:1b
   ```
4. **Tesseract OCR & Poppler** (Required for scanning images and scanned PDFs):
   * **Windows (via winget):**
     ```powershell
     winget install UB-Mannheim.TesseractOCR
     winget install oschwartz10612.Poppler
     ```
   * Ensure both installation paths are added to your system `PATH`.

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com<your-username>/<your-repo-name>.git
cd RAG-Front1
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # On macOS/Linux: source venv/bin/activate
python -m pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd ../Frontend
npm install
```

---

## Running the Application

### Option A: One-Click Launch (Windows)
Double-click **`start.bat`** in the root directory (or run `.\start.bat` in your terminal) to launch both the FastAPI backend and React frontend simultaneously.

### Option B: Run Manually in Two Terminals

**Terminal 1 — Start FastAPI Backend:**
```bash
cd backend
venv\Scripts\activate
python -m fastapi dev main.py
```
*API & Swagger Docs will be available at `http://127.0.0`.* *(Note: On the first run, Stable Diffusion v1.5 will download automatically.)*

**Terminal 2 — Start React Frontend:**
```bash
cd Frontend
npm run dev
```
*The web app will be available at `http://localhost:5173`.*

---

## Future Improvements

* Add streaming token responses for real-time LLM output in the chat UI.
* Containerize the backend and frontend with Docker Compose for single-command deployment.
* Add document chunk citation highlights directly in the frontend viewer.
