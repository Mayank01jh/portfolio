export type ProjectStatus =
  | "prototype"
  | "in-progress"
  | "completed"
  | "archived"
  | "needs-verification";

export type ProjectCategory =
  | "ai-ml"
  | "web"
  | "backend"
  | "systems"
  | "tools"
  | "other";

export type RepoVisibility = "public" | "private";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  status: ProjectStatus;
  visibility: RepoVisibility;
  featured: boolean;
  needsVerification: boolean;
  verificationNote?: string;
  /** Only confirmed languages/technologies from source material */
  techStack: string[];
  role?: string;
  features?: string[];
  problem?: string;
  solution?: string;
  architecture?: { label: string; value: string }[];
  challenges?: string[];
  outcomes?: string[];
  coverImage?: string;
  coverAlt?: string;
  /** Public repositories only — private repos must never expose a URL */
  githubUrl?: string;
  demoUrl?: string;
}

export type CertificateType =
  | "course"
  | "internship"
  | "participation"
  | "achievement";

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: CertificateType;
  /** Path to local scan image in /public/certificates/... once added, or undefined if scan pending */
  image?: string;
  pdfUrl?: string;
  description?: string;
  needsVerification: boolean;
  verificationNote?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  start: string;
  end?: string;
  location: string;
  description: string[];
  verifiedSkills?: string[];
  needsVerification?: boolean;
  verificationNote?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  statusNote?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: {
    name: string;
    sourceNote:
      | "Resume-listed"
      | "LinkedIn-listed"
      | "IILM University"
      | "9AI Internship"
      | "Project-observed"
      | "Coursework";
    projectCategory?: ProjectCategory;
  }[];
}

export interface SiteConfig {
  name: string;
  shortTitle: string;
  headline: string;
  subheadline: string;
  positioning: string;
  location: string;
  email: string;
  emailVerified: boolean;
  githubUrl: string;
  githubVerified: boolean;
  linkedinUrl: string;
  linkedinVerified: boolean;
  resumePdfPath?: string;
  resumeVerified: boolean;
  availabilityNote: string;
  aboutParagraph: string;
  focusAreas: string[];
  currentlyExploring: string;
}
