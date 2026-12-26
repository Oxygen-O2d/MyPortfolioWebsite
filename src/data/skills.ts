import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: "data-pipelines",
    title: "Data & AI Pipelines",
    description: "Cleaning, reshaping, validating, and orchestrating data for AI systems.",
    skills: [
      { name: "Data Manipulation & Transformation", focus: "Schema normalization, reshaping, and batch transformations." },
      { name: "AI Pipeline Engineering", focus: "Ingestion, parsing, chunking, indexing, and inference routing." },
      { name: "Document Parsing & ETL", focus: "PyMuPDF, table extraction, RapidOCR fallback, SHA-256 hashing." },
      { name: "Pandas, NumPy & SQL", focus: "Tabular wrangling, MySQL design, and SQLite FTS5 indexing." },
      { name: "Validation & Evaluation", focus: "Pydantic v2 schemas and SMAPE / AUC / mAP metrics." }
    ]
  },
  {
    id: "ai-rag",
    title: "AI, RAG & Machine Learning",
    description: "Hybrid retrieval, local LLM inference, and deep learning.",
    skills: [
      { name: "Hybrid RAG & Retrieval", focus: "LanceDB, FastEmbed, SQLite FTS5, RRF, and cross-encoder reranking." },
      { name: "Local & Cloud LLMs", focus: "Ollama (6 GB VRAM), SSE streaming, OpenAI / Anthropic / Gemini routing." },
      { name: "PyTorch & Deep Learning", focus: "XceptionNet, Bi-LSTM sequences, and LSTM AQI forecasting." },
      { name: "On-Device Audio & OCR", focus: "CPU faster-whisper (tiny.en, int8) and RapidOCR (ONNX)." },
      { name: "Classical ML & Embeddings", focus: "Scikit-Learn, BM25 ranking, and image embeddings." }
    ]
  },
  {
    id: "vision-security",
    title: "Computer Vision & Cryptography",
    description: "Detection, OCR, forensics, and secure document exchange.",
    skills: [
      { name: "YOLOv8 Detection", focus: "Indian license plate detection and cattle/buffalo classification." },
      { name: "OpenCV & EasyOCR", focus: "Grayscale preprocessing and character reading." },
      { name: "Steganalysis (SRM)", focus: "High-pass residual filtering for deepfake detection." },
      { name: "Applied Cryptography", focus: "AES-256-GCM, RSA / ECC, HMAC-SHA256, and digital signatures." }
    ]
  },
  {
    id: "languages-desktop",
    title: "Languages, Web & Desktop",
    description: "Core programming, APIs, frontends, and desktop packaging.",
    skills: [
      { name: "Python & FastAPI", focus: "Uvicorn, Pydantic v2, async httpx, and pytest." },
      { name: "TypeScript & React 18", focus: "Strict TS, Vite, Tailwind CSS, PDF.js, and Chrome MV3." },
      { name: "C, C++ & Java", focus: "Data structures, algorithms (Dijkstra, knapsack), and OOP." },
      { name: "Desktop & Tooling", focus: "pywebview (WebView2), pystray, PyInstaller, Git, and GitHub Actions." }
    ]
  }
];
