export type ProjectCategory = 'data' | 'system';

export type ProjectFilter = 'all' | ProjectCategory;

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  title: string;
  subtitle: string;
  tabularNums?: boolean;
}

export interface RichTextSegment {
  text: string;
  bold?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CaseStudyDetails {
  problem: string;
  actions: string[];
  results: string[];
  /** Optional override if the modal lists more detailed tool names than the card */
  tools?: string[];
}

export interface ProjectImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  roleLabel: string;
  period: string;
  title: string;
  /** Project screenshots inside /public/images/projects/<project-folder>/ (2+ images enable carousel) */
  images: ProjectImage[];
  summary: string;
  /** Concise, action-focused bullets shown on the project card */
  highlights: RichTextSegment[][];
  tools: string[];
  links: ProjectLink[];
  caseStudy: CaseStudyDetails;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Certificate {
  id: string;
  title: string;
  subtitle?: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  images: ProjectImage[];
}

export interface EmailContact {
  label: string;
  address: string;
}

export interface ProfileLink {
  label: string;
  href: string;
  icon: 'open_in_new' | 'download';
  external?: boolean;
}
