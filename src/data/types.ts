export interface LinkRecord {
  label: string;
  url: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  repoUrl: string;
  featuredOrder?: number;
  status?: string;
  problem?: string;
  solution?: string;
  contribution?: string;
  technicalNote?: string;
  liveUrl?: string;
  screenshots?: string[];
  /** Deep case-study fields, used for featured projects only. */
  theme?: 'payshield' | 'codesentinel' | 'forensics' | 'reliefdao';
  kicker?: string;
  workflow?: { label: string; note: string }[];
  stackGroups?: { label: string; items: string[] }[];
  implemented?: string[];
  limitations?: string[];
  nextSteps?: string[];
  runMode?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface EducationRecord {
  id: string;
  program: string;
  stage: string;
  focus: string;
  institution?: string;
  startDate?: string;
  endDate?: string;
}

export interface CertificationRecord {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  organization: string;
  summary: string;
  startDate?: string;
  endDate?: string;
  url?: string;
}

export interface ResearchRecord {
  id: string;
  title: string;
  role: string;
  venue: string;
  year: string;
  pages?: string;
  doiUrl?: string;
  directoryUrl?: string;
}

export interface AchievementRecord {
  id: string;
  title: string;
  detail: string;
  date?: string;
  url?: string;
}

export interface ContributionRecord {
  id: string;
  title: string;
  detail: string;
  url?: string;
}
