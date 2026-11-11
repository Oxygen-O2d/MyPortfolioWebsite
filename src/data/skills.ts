import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: "AI, Deep Learning & LLMs",
    description: "Core algorithms, neural architectures, and edge retrieval pipelines",
    skills: [
      { name: "PyTorch & Torchvision", level: "Production", focus: "Custom model training & multi-stage neural architectures" },
      { name: "Retrieval-Augmented Generation (RAG)", level: "Production", focus: "In-browser BM25 ranking, chunking & LLM orchestration" },
      { name: "YOLOv8 & Object Localization", level: "Production", focus: "Transfer learning, mAP optimization & edge inference" },
      { name: "Xception & Bi-LSTM Sequences", level: "Advanced", focus: "Spatial-temporal deepfake media forensics" },
      { name: "Steganalysis & Noise Filters (SRM)", level: "Advanced", focus: "Microscopic pixel residue & PRNU analysis" },
      { name: "Scikit-Learn & ML Foundations", level: "Production", focus: "Classification, regression, cross-validation & metrics" }
    ]
  },
  {
    title: "Computer Vision & Graphics",
    description: "High-throughput image processing, feature extraction, and OCR",
    skills: [
      { name: "OpenCV", level: "Production", focus: "Homography, adaptive thresholding, morphological ops, CLAHE" },
      { name: "EasyOCR & Tesseract", level: "Production", focus: "Domain regex post-processing & character segmentation" },
      { name: "Video Frame Streaming", level: "Advanced", focus: "Batched frame extraction, optical flow & jitter detection" },
      { name: "Grad-CAM Explainability", level: "Advanced", focus: "Visual heatmap interpretability for neural models" }
    ]
  },
  {
    title: "Software Engineering & Systems",
    description: "Full-stack development, client sandboxing, and security",
    skills: [
      { name: "Python (AsyncIO, NumPy, Pandas)", level: "Production", focus: "High-performance data pipelines & microservices" },
      { name: "JavaScript / TypeScript (ESNext)", level: "Production", focus: "Modern frontend, DOM manipulation, Offscreen Workers" },
      { name: "Chrome Manifest V3 Architecture", level: "Production", focus: "Strict CSP compliance, IndexedDB, background workers" },
      { name: "Applied Cryptography", level: "Advanced", focus: "AES-256-GCM, RSA-4096, ECC, HMAC, X.509 PKI" },
      { name: "React & Modern UI", level: "Production", focus: "Apple HIG aesthetic, Tailwind CSS, modular components" }
    ]
  },
  {
    title: "DevOps, Tooling & Workflow",
    description: "Version control, automated pipelines, and cloud sandboxes",
    skills: [
      { name: "Git & GitHub Workflows", level: "Production", focus: "Trunk-based development, semantic commits, CI/CD actions" },
      { name: "Docker & Containerization", level: "Advanced", focus: "Lightweight multi-stage container optimization" },
      { name: "Linux / Shell & Windows Batch", level: "Production", focus: "Cross-platform test scripting and deployment automation" },
      { name: "Streamlit Cloud & Serverless", level: "Production", focus: "Rapid interactive deployment of AI prototypes" }
    ]
  }
];
