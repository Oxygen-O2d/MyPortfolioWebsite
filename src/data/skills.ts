import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: "AI, Machine Learning & Deep Learning",
    description: "Neural architectures, embeddings, model optimization, and time-series",
    skills: [
      { name: "PyTorch & Torchvision", level: "Production", focus: "Custom model training, transfer learning & neural architectures" },
      { name: "Retrieval-Augmented Generation (RAG)", level: "Production", focus: "In-browser BM25 ranking, chunking & LLM streaming orchestration" },
      { name: "YOLOv8 & Object Localization", level: "Production", focus: "Transfer learning, mAP optimization & edge inference" },
      { name: "LSTM & Time-Series Modeling", level: "Production", focus: "Bidirectional LSTM temporal sequences & AQI forecasting" },
      { name: "Multimodal Image Embeddings", level: "Advanced", focus: "Feature extraction for price prediction (Amazon ML Hackathon)" },
      { name: "Scikit-Learn & Classical ML", level: "Production", focus: "Supervised classification, regression, clustering, SMAPE metrics" }
    ]
  },
  {
    title: "Computer Vision & Forensics",
    description: "Spatial feature extraction, morphology, OCR, and steganalysis",
    skills: [
      { name: "OpenCV", level: "Production", focus: "Homography, adaptive thresholding, bilateral filtering, CLAHE" },
      { name: "EasyOCR & Alphanumeric Extraction", level: "Production", focus: "Domain regex post-processing & Indian ALPR recognition" },
      { name: "Steganalysis Rich Models (SRM)", level: "Advanced", focus: "High-pass filtering for PRNU & deepfake pixel residual analysis" },
      { name: "XceptionNet & Spatial Detection", level: "Advanced", focus: "Fine-tuned deepfake feature representation" }
    ]
  },
  {
    title: "Programming Languages & Algorithms",
    description: "Core algorithmic problem-solving and software engineering foundations",
    skills: [
      { name: "Python", level: "Production", focus: "Data science, PyTorch, AsyncIO, NumPy, Pandas, scripting" },
      { name: "C & C++", level: "Production", focus: "Data Structures & Algorithms (Dijkstra, Knapsack, Trees, Graphs)" },
      { name: "Java", level: "Production", focus: "Object-Oriented Programming (OOP), design patterns, multi-threading" },
      { name: "JavaScript / TypeScript (ES6+)", level: "Production", focus: "Modern frontend, Chrome MV3 Offscreen Workers, React" },
      { name: "MySQL & Relational Databases", level: "Production", focus: "Schema design, normalization, indexing, complex joins" }
    ]
  },
  {
    title: "Engineering Tools & Systems",
    description: "Development environments, version control, and client sandboxing",
    skills: [
      { name: "Git & GitHub", level: "Production", focus: "Collaborative trunk development, code review, CI/CD Actions" },
      { name: "VS Code & Development Tooling", level: "Production", focus: "Advanced debugging, profiling, extensions" },
      { name: "Chrome Extension MV3 Architecture", level: "Production", focus: "Strict CSP compliance, IndexedDB, background workers" },
      { name: "Applied Cryptography", level: "Advanced", focus: "AES-256-GCM, RSA-4096 / ECC, SHA-256 HMAC, X.509 PKI" }
    ]
  }
];
