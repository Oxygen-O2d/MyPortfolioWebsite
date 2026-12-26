import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: "forestallers-intern",
    role: "AI & Data Transformation Intern",
    organization: "Forestallers",
    type: "Internship",
    period: "Present",
    location: "India",
    current: true,
    description: [
      "Build AI pipelines for structured enterprise workflows.",
      "Design data manipulation and transformation steps to clean, reshape, and validate multi-source datasets."
    ],
    technologies: ["AI Pipelines", "Data Manipulation", "Data Transformation", "Python", "SQL"]
  },
  {
    id: "gdg-tech-head-aiml",
    role: "Tech Head & AI/ML Co-Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2025 — 2026",
    location: "Surat, India",
    description: [
      "Coordinated dual technical roles and mentored sub-team leads.",
      "Oversaw AI/ML seminars covering embeddings, models, and practical workflows."
    ],
    technologies: ["Mentorship", "Embeddings", "Applied AI/ML"]
  },
  {
    id: "gdg-web-dev-head",
    role: "Web Development Tech Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2024 — 2025",
    location: "Surat, India",
    description: [
      "Ran campus seminars and hands-on HTML, CSS, and JavaScript sessions for freshers."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Git"]
  },
  {
    id: "amazon-ml-competitor",
    role: "ML Competitor & Researcher",
    organization: "Amazon ML Hackathon · Code Unnati",
    type: "Research",
    period: "2024 — 2025",
    location: "India",
    description: [
      "Ranked #599 of ~2,000 teams using image embeddings and SMAPE for price prediction.",
      "Built an LSTM air quality (AQI) forecaster and student performance analytics."
    ],
    technologies: ["Image Embeddings", "LSTM", "SMAPE", "Scikit-Learn"]
  }
];
