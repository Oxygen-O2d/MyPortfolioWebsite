import { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: "Pratham Tailor",
  title: "AI / ML Systems Engineer",
  engineeringFocus: "Edge RAG Architectures · Deep Learning Forensics · Computer Vision",
  shortBio: "B.E. Computer Science student at C.K Pithawala College of Engineering & Technology (9.48 CGPA, Institute Rank 3). Tech Head & AI/ML Co-Head at Google Developer Groups (GDG). Specializing in zero-latency client-side AI architectures, multi-stage neural forensics, and production computer vision pipelines.",
  bioDetails: [
    "Ranked 3rd in college and 2nd in the Computer Science department with a 9.48 CGPA at C.K Pithawala College of Engineering & Technology, Surat.",
    "Serving as Tech Head & AI/ML Co-Head at Google Developer Groups (GDG) On Campus, leading workshops on embeddings, neural networks, and modern software architectures.",
    "Amazon ML Hackathon Finalist (Rank 599 out of ~2,000 teams nationwide), engineering multimodal price prediction with image embeddings and SMAPE optimization.",
    "Hands-on open-source builder: created PDF RAG Copilot v2.0 (pure JS BM25 edge engine, Manifest V3 CSP compliant) and AIForensics (Xception + SRM + Bi-LSTM deepfake detector)."
  ],
  location: "Surat, Gujarat, India",
  email: "prathamtailor566@gmail.com",
  phone: "+91-7069377251",
  socialLinks: {
    github: "https://github.com/Oxygen-O2d",
    linkedin: "https://www.linkedin.com/in/pratham-tailor",
    resume: "#resume",
    email: "mailto:prathamtailor566@gmail.com"
  },
  stats: [
    { label: "Academic Standing", value: "9.48", subtext: "CGPA · Institute Rank 3" },
    { label: "Community Leadership", value: "GDG", subtext: "Tech Head & AI/ML Co-Head" },
    { label: "Amazon ML Hackathon", value: "#599", subtext: "Top 30% of ~2,000 Teams" },
    { label: "Edge RAG Latency", value: "<8ms", subtext: "Zero-Cloud In-Browser Search" }
  ]
};
