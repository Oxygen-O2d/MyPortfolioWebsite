import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: "ai-engineer-contributor",
    role: "Open Source AI & Systems Engineer",
    organization: "Independent & Open Source Ecosystem",
    type: "Open Source",
    period: "2024 — Present",
    location: "Remote / India",
    description: [
      "Architected PDF RAG Copilot v2.0, designing a browser-native retrieval engine eliminating server infrastructure and heavy WebAssembly to satisfy strict Chrome Manifest V3 CSP.",
      "Engineered multi-stage deep learning pipelines for deepfake forensic authentication (PyTorch, Xception, Steganalysis Rich Models, Bi-LSTM) benchmarked against FaceForensics++.",
      "Developed edge computer vision models with YOLOv8 and morphological preprocessing for autonomous license plate detection under challenging visual conditions."
    ],
    technologies: ["Python", "PyTorch", "JavaScript (MV3)", "OpenCV", "YOLOv8", "Cryptography", "FastAPI", "IndexedDB"]
  },
  {
    id: "research-developer",
    role: "Computer Vision & ML Systems Researcher",
    organization: "Academic Projects & Engineering Laboratory",
    type: "Research",
    period: "2023 — 2024",
    location: "India",
    description: [
      "Conducted extensive empirical research on deep learning architectures for high-recall object detection, achieving 96.4% mAP50 on custom localized datasets.",
      "Analyzed the trade-offs between Vision Transformers (ViT) and CNNs in resisting lossy video compression degradation in neural forensics pipelines.",
      "Built rigorous benchmarking pipelines with automated unit testing suites to simulate adversarial bit-flipping and tamper attacks on encrypted data."
    ],
    technologies: ["PyTorch", "Computer Vision", "TensorFlow", "Scikit-Learn", "NumPy", "Matplotlib", "Bash"]
  },
  {
    id: "technical-community-lead",
    role: "Technical Lead & Community Contributor",
    organization: "Developer Student Community",
    type: "Leadership",
    period: "2023 — 2024",
    location: "Campus / Community",
    description: [
      "Mentored 60+ junior engineering students in applied machine learning, computer vision architectures, and Git-based collaborative development.",
      "Organized hands-on technical workshops on fine-tuning object detection models (YOLO), building zero-backend AI tools, and mastering software system design.",
      "Collaborated across multidisciplinary engineering teams to architect scalable solutions for hackathons and software competitions."
    ],
    technologies: ["Technical Mentorship", "System Design", "Workshop Facilitation", "Code Reviews"]
  }
];
