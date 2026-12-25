import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: "data-pipelines",
    title: "Data Manipulation, Transformation & AI Pipelines",
    description: "Cleaning, reshaping, validating, and orchestrating structured and unstructured data for production AI systems",
    skills: [
      { name: "Data Manipulation & Transformation", level: "Internship", focus: "Schema normalization, feature engineering, reshaping, deduplication, and batch transformations" },
      { name: "AI Pipeline Engineering", level: "Internship", focus: "End-to-end ingestion, parsing, chunking, indexing, inference routing, and structured output stages" },
      { name: "ETL & Document Parsing Pipelines", level: "Production", focus: "PyMuPDF, pymupdf4llm, table extraction, multi-column sorting, OCR fallback, incremental SHA-256 hashing" },
      { name: "Pandas, NumPy & SQL", level: "Production", focus: "Tabular data wrangling, aggregation, joins, MySQL schema design, SQLite FTS5 indexing" },
      { name: "Data Validation & Evaluation", level: "Production", focus: "Pydantic v2 schemas, data cleaning, visualization, SMAPE / AUC / mAP evaluation metrics" }
    ]
  },
  {
    id: "ai-rag",
    title: "AI, RAG & Machine Learning",
    description: "Hybrid retrieval architectures, local LLM inference, deep learning, and time-series forecasting",
    skills: [
      { name: "Hybrid RAG & Retrieval", level: "Production", focus: "LanceDB + FastEmbed dense search, SQLite FTS5 sparse search, RRF, cross-encoder reranking, GraphRAG" },
      { name: "Local & Multi-Provider LLMs", level: "Production", focus: "Ollama (6 GB VRAM tuning), SSE streaming, OpenAI / Anthropic / Gemini fallback routing" },
      { name: "PyTorch & Deep Learning", level: "Production", focus: "XceptionNet, Bidirectional LSTM, custom training, temporal sequence & AQI forecasting" },
      { name: "Audio & On-Device Inference", level: "Applied", focus: "CPU faster-whisper (tiny.en, int8), 16 kHz PCM WAV encoding, RapidOCR (ONNX)" },
      { name: "Classical ML & Embeddings", level: "Production", focus: "Scikit-Learn, supervised learning, BM25 ranking, multimodal image embeddings" }
    ]
  },
  {
    id: "vision-security",
    title: "Computer Vision & Applied Cryptography",
    description: "Object detection, morphological OCR pipelines, media forensics, and secure document exchange",
    skills: [
      { name: "YOLOv8 & Object Detection", level: "Production", focus: "Custom fine-tuning for Indian license plate localization and cattle/buffalo classification" },
      { name: "OpenCV & EasyOCR", level: "Production", focus: "Perspective homography, bilateral smoothing, CLAHE, domain regex validation" },
      { name: "Steganalysis & Forensics (SRM)", level: "Applied", focus: "High-pass residual noise filters for spatial-temporal deepfake detection" },
      { name: "Applied Cryptography", level: "Applied", focus: "AES-256-GCM envelope encryption, RSA-4096 / ECC, HMAC-SHA256, X.509 PKI" }
    ]
  },
  {
    id: "languages-desktop",
    title: "Languages, Full-Stack & Desktop Systems",
    description: "Core programming languages, backend APIs, accessible frontends, and native packaging",
    skills: [
      { name: "Python (FastAPI, Uvicorn, Pydantic v2)", level: "Production", focus: "Async httpx streaming APIs, desktop bridges, ML/data pipelines, pytest" },
      { name: "TypeScript & React 18", level: "Production", focus: "Strict TS, Vite, Tailwind CSS, PDF.js readers, Chrome MV3 extensions, accessible UI" },
      { name: "C, C++ & Java", level: "Core CS", focus: "Data Structures & Algorithms (Dijkstra, Knapsack, graphs, trees) and OOP principles" },
      { name: "Desktop & Packaging Tooling", level: "Production", focus: "pywebview (Edge WebView2), pystray, Win32 ctypes/winreg, PyInstaller, Git & GitHub Actions" }
    ]
  }
];
