import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: "gdg-tech-head-aiml",
    role: "Tech Head & AI/ML Co-Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2025 — 2026",
    location: "Surat, India",
    description: [
      "Steered dual technical leadership responsibilities across the developer student organization, coordinating events, hackathons, and technical roadmaps.",
      "Mentored and guided technical leads to architect and deliver high-impact workshops on embeddings, large language models, and practical AI applications.",
      "Conducted interactive technical Q&A sessions, resolving algorithmic bottlenecks and guiding students through applied machine learning implementations."
    ],
    technologies: ["AI/ML Leadership", "Neural Embeddings", "System Design", "Technical Mentorship", "Community Building"]
  },
  {
    id: "gdg-web-dev-head",
    role: "Web Development Tech Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2024 — 2025",
    location: "Surat, India",
    description: [
      "Organized and led hands-on technical seminars on modern frontend engineering, component architectures, and responsive web design.",
      "Structured interactive coding bootcamps for engineering freshers teaching core JavaScript, HTML5/CSS3 semantics, and modern tooling.",
      "Empowered 100+ junior developers to ship their first web applications and navigate career pathways in software engineering."
    ],
    technologies: ["JavaScript (ES6+)", "Web Architectures", "HTML5/CSS3", "Git & GitHub", "Workshop Facilitation"]
  },
  {
    id: "open-source-engineer",
    role: "AI & Systems Open-Source Engineer",
    organization: "Independent Open Source Projects",
    type: "Open Source",
    period: "2024 — Present",
    location: "Remote",
    description: [
      "Engineered PDF RAG Copilot v2.0, designing a browser-native retrieval engine eliminating server infrastructure and heavy WebAssembly to satisfy strict Chrome Manifest V3 CSP (<8ms latency).",
      "Architected AIForensics, a 3-stage deepfake detection pipeline (PyTorch, Xception, Steganalysis Rich Models, Bi-LSTM) benchmarked against FaceForensics++ (94.7% AUC).",
      "Built Autonomous Indian ALPR utilizing fine-tuned YOLOv8, OpenCV CLAHE morphology, and EasyOCR achieving 91.2% character accuracy under harsh lighting."
    ],
    technologies: ["PyTorch", "Python", "JavaScript (MV3)", "OpenCV", "YOLOv8", "AES/RSA Cryptography", "IndexedDB"]
  },
  {
    id: "amazon-ml-competitor",
    role: "Machine Learning Researcher & Hackathon Finalist",
    organization: "Amazon ML Hackathon & Code Unnati Specialization",
    type: "Research",
    period: "2024 — 2025",
    location: "India",
    description: [
      "Secured 599th rank out of ~2,000 competing engineering teams across India in the Amazon ML Hackathon, engineering multimodal price prediction using catalog image embeddings.",
      "Optimized model convergence using Symmetric Mean Absolute Percentage Error (SMAPE) loss functions under tight deadline constraints.",
      "Developed LSTM-based Air Quality Index (AQI) forecasting models and student performance analytical clustering systems."
    ],
    technologies: ["Multimodal Image Embeddings", "LSTM Time-Series", "SMAPE Optimization", "Feature Mining", "Pandas", "Scikit-Learn"]
  }
];
