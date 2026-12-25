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

export interface FeatureGroup {
  group: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface StackLayer {
  layer: string;
  technologies: string;
}

export interface CaseStudy {
  problemStatement: string;
  systemArchitecture: {
    overview: string;
    flow: SystemDesignFlow[];
  };
  featureGroups?: FeatureGroup[];
  stackLayers?: StackLayer[];
  technicalTradeoffs: TechnicalTradeoff[];
  bottlenecksSolved: string[];
  measurableOutcomes: Metric[];
  liveProof: {
    githubUrl?: string;
    liveUrl?: string;
    demoUrl?: string;
    statusNote?: string;
  };
}

export type ProjectCategory =
  | 'LLM & Edge RAG'
  | 'Computer Vision'
  | 'Deep Learning & Forensics'
  | 'Security & Systems';

export interface Project {
  id: string;
  index: string;
  title: string;
  shortTagline: string;
  category: ProjectCategory;
  year: string;
  platform: string;
  summary: string;
  keyMetrics: Metric[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  isFlagship?: boolean;
  caseStudy: CaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Internship' | 'Leadership' | 'Engineering' | 'Open Source' | 'Research';
  period: string;
  location: string;
  current?: boolean;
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
  id: string;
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
  firstName: string;
  lastName: string;
  title: string;
  currentRole: {
    title: string;
    company: string;
    focus: string;
  };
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
  ledger: { label: string; value: string; accent?: boolean }[];
}
