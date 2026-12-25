import { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: "Pratham Tailor",
  firstName: "Pratham",
  lastName: "Tailor",
  title: "AI / ML & Data Systems Engineer",
  currentRole: {
    title: "Intern",
    company: "Forestallers",
    focus: "AI Pipelines & Data Transformation"
  },
  engineeringFocus: "AI Pipelines · Data Transformation · Local-First RAG · Computer Vision",
  shortBio: "Currently interning at Forestallers building AI pipelines and data transformation workflows. B.E. Computer Science student at C.K. Pithawala College of Engineering & Technology (9.48 CGPA, Institute Rank 3) and Tech Head & AI/ML Co-Head at GDG On Campus.",
  bioDetails: [
    "Working as an Intern at Forestallers on production AI pipelines, data manipulation, and structured data transformation workflows.",
    "Ranked 3rd in college and 2nd in the Computer Science department with a 9.48 CGPA at C.K. Pithawala College of Engineering & Technology, Surat.",
    "Tech Head & AI/ML Co-Head at Google Developer Groups (GDG) On Campus, leading hands-on sessions on embeddings, neural networks, and modern web engineering.",
    "Amazon ML Hackathon Finalist (Rank 599 out of ~2,000 teams nationwide), building multimodal price prediction with image embeddings and SMAPE optimization."
  ],
  location: "Surat, Gujarat, India",
  email: "prathamtailor566@gmail.com",
  phone: "+91-7069377251",
  socialLinks: {
    github: "https://github.com/Oxygen-O2d",
    linkedin: "https://www.linkedin.com/in/pratham-tailor",
    resume: "#contact",
    email: "mailto:prathamtailor566@gmail.com"
  },
  ledger: [
    { label: "Status", value: "Intern @ Forestallers", accent: true },
    { label: "Current Focus", value: "AI Pipelines & Data Transform" },
    { label: "Academics", value: "9.48 CGPA · Rank 3" },
    { label: "Leadership", value: "GDG Tech & AI/ML Co-Head" },
    { label: "Competition", value: "Amazon ML · #599 / ~2,000" },
    { label: "Location", value: "Surat, India (IST)" }
  ]
};
