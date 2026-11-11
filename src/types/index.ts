export interface Metric {
  label: string;
  value: string;
  subtext?: string;
}

export interface TechnicalTradeoff {
  decision: string;
  rationale: string;
  impact: string;
}

export interface SystemDesignFlow {
  step: number;
  phase: string;
  description: string;
  tech: string;
}

export interface CaseStudy {
  problemStatement: string;
  systemArchitecture: {
    overview: string;
    flow: SystemDesignFlow[];
  };
  technicalTradeoffs: TechnicalTradeoff[];
  bottlenecksSolved: string[];
  measurableOutcomes: Metric[];
  liveProof: {
    githubUrl: string;
    liveUrl?: string;
    demoUrl?: string;
  };
}

export interface Project {
  id: string;
  title: string;
  shortTagline: string;
  category: 'LLM & Edge RAG' | 'Computer Vision' | 'Deep Learning & Forensics' | 'Security & Systems' | 'Machine Learning & Optimization';
  summary: string;
  keyMetrics: Metric[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  demoUrl?: string;
  isFlagship?: boolean;
  caseStudy: CaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Leadership' | 'Engineering' | 'Open Source' | 'Research';
  period: string;
  location: string;
  description: string[];
  technologies: string[];
  link?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institute: string;
  location: string;
  period: string;
  score: string;
  rank?: string;
  highlights: string[];
}

export interface AwardItem {
  title: string;
  organization: string;
  achievement: string;
  metric?: string;
  details: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    focus: string;
  }[];
}

export interface ProfileData {
  name: string;
  title: string;
  engineeringFocus: string;
  shortBio: string;
  bioDetails: string[];
  location: string;
  email: string;
  phone?: string;
  socialLinks: {
    github: string;
    linkedin: string;
    resume: string;
    email: string;
  };
  stats: Metric[];
}
