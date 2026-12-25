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
      "Building and maintaining end-to-end AI pipelines tailored for structured enterprise workflows and automation.",
      "Designing reliable data manipulation and transformation steps to clean, normalize, reshape, and validate multi-source datasets before downstream consumption.",
      "Collaborating with engineers to integrate model outputs cleanly into transformation stages with consistent schemas and reproducible execution."
    ],
    technologies: ["AI Pipelines", "Data Manipulation", "Data Transformation", "Python", "SQL", "ETL Workflows"]
  },
  {
    id: "gdg-tech-head-aiml",
    role: "Tech Head & AI/ML Co-Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2025 — 2026",
    location: "Surat, India",
    description: [
      "Managed dual leadership responsibilities coordinating technical seminars, mentoring team leads, and driving AI/ML learning roadmaps across campus.",
      "Oversaw AI/ML seminars focused on embeddings, model architectures, and practical applied workflows with clear technical explanations.",
      "Resolved student technical queries and guided heads underneath to deliver high-quality hands-on sessions."
    ],
    technologies: ["AI/ML Leadership", "Embeddings", "Model Architectures", "Technical Mentorship", "Seminars"]
  },
  {
    id: "gdg-web-dev-head",
    role: "Web Development Tech Head",
    organization: "Google Developer Groups (GDG) On Campus",
    type: "Leadership",
    period: "2024 — 2025",
    location: "Surat, India",
    description: [
      "Conducted multiple campus seminars to broaden student exposure to modern web technologies and software engineering practices.",
      "Organized regular hands-on sessions teaching HTML, CSS, and JavaScript fundamentals to incoming engineering cohorts.",
      "Guided students in exploring diverse career paths and building foundational web applications."
    ],
    technologies: ["JavaScript", "HTML5 & CSS3", "Web Engineering", "Git & GitHub", "Workshop Facilitation"]
  },
  {
    id: "amazon-ml-competitor",
    role: "ML Competitor & Researcher",
    organization: "Amazon ML Hackathon · Code Unnati",
    type: "Research",
    period: "2024 — 2025",
    location: "India",
    description: [
      "Secured 599th rank out of ~2,000 teams nationwide in the Amazon ML Hackathon by building a price prediction model using extracted image embeddings.",
      "Evaluated and tuned model accuracy using Symmetric Mean Absolute Percentage Error (SMAPE) under competitive deadline constraints.",
      "Built an LSTM-based Air Quality Index (AQI) forecasting model and a student performance analytics & factor mining pipeline under the Code Unnati Specialization."
    ],
    technologies: ["Image Embeddings", "LSTM", "SMAPE", "Data Cleaning", "Visualization", "Scikit-Learn"]
  }
];
