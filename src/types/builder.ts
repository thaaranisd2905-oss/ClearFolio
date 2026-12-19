export type AppPage = 'landing' | 'builder';
export type WorkspaceView = 'resume' | 'portfolio' | 'audit';
export type EditorTab =
  | 'basics'
  | 'experience'
  | 'projects'
  | 'education'
  | 'layout'
  | 'jobmatch';
export type AccentId = 'cobalt' | 'graphite' | 'forest' | 'cinnabar';
export type PortfolioLayoutId = 'editorial' | 'minimal' | 'grid';
export type ResumeDensityId = 'compact' | 'standard' | 'comfortable';
export type ResumeSectionId =
  | 'summary'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'certifications';

export interface BuilderBasics {
  fullName: string;
  targetTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  github: string;
  summary: string;
  /** Optional portrait shown on the portfolio site only — never placed in the ATS resume PDF */
  photoUrl?: string;
}

export interface BuilderExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface BuilderProject {
  id: string;
  title: string;
  role: string;
  year: string;
  tools: string;
  url: string;
  summary: string;
  bullets: string[];
  /** Optional cover visual shown on the portfolio site only — excluded from ATS resume PDF */
  imageUrl?: string;
}

export interface BuilderEducation {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  details: string;
}

export interface BuilderCertification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface BuilderData {
  basics: BuilderBasics;
  skills: string[];
  experience: BuilderExperience[];
  projects: BuilderProject[];
  education: BuilderEducation[];
  certifications: BuilderCertification[];
  jobDescription: string;
  portfolioAccent: AccentId;
  portfolioLayout: PortfolioLayoutId;
  resumeFont: 'sans' | 'serif';
  resumeDensity: ResumeDensityId;
  sectionOrder: ResumeSectionId[];
}

export type RoleTemplateId =
  | 'software-engineer'
  | 'fresh-graduate'
  | 'data-analyst'
  | 'product-designer'
  | 'business-ops';

export interface RoleTemplateMeta {
  id: RoleTemplateId;
  label: string;
  audience: string;
  description: string;
  data: BuilderData;
}

export type AuditStatus = 'pass' | 'warn' | 'fail';

export interface AuditCheck {
  id: string;
  title: string;
  status: AuditStatus;
  detail: string;
  suggestion: string;
  targetTab: EditorTab;
}

export interface KeywordMatchResult {
  totalKeywords: number;
  matched: string[];
  missing: string[];
  matchPercent: number;
}

export interface AtsAuditReport {
  score: number;
  passedCount: number;
  totalCount: number;
  wordCount: number;
  checks: AuditCheck[];
  keywordMatch: KeywordMatchResult | null;
}
