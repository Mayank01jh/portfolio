import type { Project } from "@/types/portfolio";

/**
 * Project inventory confirmed by owner.
 * Private repositories MUST NEVER expose `githubUrl`.
 */
export const featuredProjects: Project[] = [
  {
    slug: "snapcheck",
    name: "SNAPCHECK",
    tagline: "AI-powered Legal Metrology label compliance scanner",
    summary:
      "AI-powered Legal Metrology label compliance scanner extracting and validating mandatory packaging fields.",
    category: "ai-ml",
    categories: ["ai-ml", "tools"],
    status: "prototype",
    visibility: "private",
    featured: true,
    needsVerification: false,
    techStack: ["Python"],
    role: "System Design & Python Implementation",
    problem:
      "Manual auditing of packaged consumer goods for Legal Metrology compliance—verifying net quantity, MRP, manufacturer details, and date declarations—is repetitive and prone to oversight.",
    solution:
      "SNAPCHECK ingests product label imagery, runs structured text extraction, and maps detected fields against a rule-based Legal Metrology checklist for clear human review.",
    features: [
      "Structured field extraction from packaging label images",
      "Rule-backed compliance checklist with pass/flag states",
      "Clear separation between extracted text and verification status",
    ],
    architecture: [
      { label: "INPUT", value: "Label Image" },
      { label: "EXTRACTION", value: "Python Parser" },
      { label: "VALIDATION", value: "Metrology Rules" },
      { label: "OUTPUT", value: "Compliance Report" },
    ],
    challenges: [
      "Curved packaging surfaces and varied typography require normalizing extracted text before running deterministic rule checks.",
    ],
    outcomes: [
      "Private repository — walkthrough available on request.",
    ],
  },
  {
    slug: "stockflow",
    name: "StockFlow",
    tagline: "Inventory automation platform",
    summary:
      "Inventory automation platform designed to streamline stock movement tracking and operational visibility.",
    category: "web",
    categories: ["web", "backend"],
    status: "in-progress",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["JavaScript"],
    role: "Full-Stack Implementation",
    problem:
      "Tracking stock movement and inventory updates manually introduces delays and discrepancies across operational workflows.",
    solution:
      "StockFlow provides an automated inventory tracking workflow built in JavaScript for clear visibility into stock changes.",
    features: [
      "Automated inventory tracking workflow",
      "Structured stock movement visibility",
    ],
    architecture: [
      { label: "CLIENT", value: "JavaScript UI" },
      { label: "LOGIC", value: "Inventory Automation" },
      { label: "DATA", value: "Stock State" },
    ],
    challenges: [
      "Keeping state transitions predictable and responsive during frequent inventory updates.",
    ],
    outcomes: [
      "Public repository available on GitHub.",
    ],
    githubUrl: "https://github.com/Mayank01jh/StockFlow",
  },
  {
    slug: "nivaran",
    name: "NIVARAN",
    tagline: "Emergency-response coordination ecosystem",
    summary:
      "Emergency-response coordination ecosystem structured for rapid incident intake and dispatch clarity.",
    category: "systems",
    categories: ["systems", "web"],
    status: "prototype",
    visibility: "private",
    featured: true,
    needsVerification: false,
    techStack: ["HTML"],
    role: "System Design & Frontend Architecture",
    problem:
      "Coordinating emergency response requires clear, low-friction incident intake and dispatch workflows.",
    solution:
      "NIVARAN structures emergency intake and coordination views for rapid situational clarity.",
    features: [
      "Structured emergency incident intake",
      "Clear dispatch coordination overview",
    ],
    architecture: [
      { label: "INTERFACE", value: "Web / HTML" },
      { label: "SYSTEM", value: "Emergency Dispatch" },
    ],
    challenges: [
      "Designing a calm, high-clarity interface under time-sensitive scenarios.",
    ],
    outcomes: [
      "Private repository — source link intentionally withheld.",
    ],
  },
  {
    slug: "git-visualizer",
    name: "Git_Visualizer",
    tagline: "Interactive Git graph learning tool",
    summary:
      "Interactive Git learning tool visualizing branching, commits, and repository state transitions.",
    category: "tools",
    categories: ["tools", "web"],
    status: "prototype",
    visibility: "private",
    featured: true,
    needsVerification: false,
    techStack: ["JavaScript"],
    role: "Frontend & Graph Visualization",
    problem:
      "Understanding Git branching, commits, and history transitions can be abstract without visual feedback.",
    solution:
      "Interactive Git graph visualization built in JavaScript to make repository state transitions tangible.",
    features: [
      "Interactive Git commit and branch graph",
      "Visual representation of repository state transitions",
    ],
    architecture: [
      { label: "ENGINE", value: "JavaScript Graph State" },
      { label: "RENDER", value: "Interactive Visualization" },
    ],
    challenges: [
      "Mapping branching and merge history cleanly onto a readable visual graph.",
    ],
    outcomes: [
      "Private repository — source link intentionally withheld.",
    ],
  },
  {
    slug: "resume-matching-platform",
    name: "Resume-Matching-Platform",
    tagline: "Structured resume-to-role matching workflow",
    summary:
      "Structured candidate-to-role evaluation workflow parsing resume attributes against job requirements.",
    category: "ai-ml",
    categories: ["ai-ml", "backend"],
    status: "prototype",
    visibility: "private",
    featured: true,
    needsVerification: false,
    techStack: ["TypeScript"],
    role: "TypeScript Architecture & Matching Logic",
    problem:
      "Comparing candidate resumes against structured job requirements manually is time-consuming and inconsistent.",
    solution:
      "TypeScript-based resume-matching platform structuring candidate attributes and role criteria for evaluation.",
    features: [
      "Structured resume attribute parsing",
      "Role-to-candidate matching workflow",
    ],
    architecture: [
      { label: "INPUT", value: "Resume / Role Data" },
      { label: "CORE", value: "TypeScript Matching" },
    ],
    challenges: [
      "Normalizing varied resume structures into comparable evaluation fields.",
    ],
    outcomes: [
      "Private repository — source link intentionally withheld.",
    ],
  },
  {
    slug: "synapse-27",
    name: "SYNAPSE-27",
    tagline: "Web interface & frontend exploration",
    summary:
      "Clean static web interface and foundational front-end architecture deployed on Vercel.",
    category: "web",
    categories: ["web"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["HTML"],
    role: "Frontend Design & Deployment",
    problem:
      "Building a clean, fast-loading static web interface with clear visual hierarchy.",
    solution:
      "Implemented and deployed SYNAPSE-27 using semantic HTML and clean layout structure.",
    features: [
      "Semantic HTML layout",
      "Live Vercel deployment",
    ],
    outcomes: [
      "Public repository with live Vercel deployment.",
    ],
    githubUrl: "https://github.com/Mayank01jh/SYNAPSE-27",
    demoUrl: "https://synapse-27.vercel.app",
  },
  {
    slug: "tech-24",
    name: "tech-24",
    tagline: "TypeScript web application deployed on Vercel",
    summary:
      "Public TypeScript web application with a live production deployment on Vercel.",
    category: "web",
    categories: ["web"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["TypeScript"],
    role: "Full-Stack / Frontend Implementation",
    problem:
      "Delivering a responsive TypeScript web experience with clean component structure.",
    solution:
      "Built in TypeScript and deployed as a live web application on Vercel.",
    features: [
      "TypeScript web architecture",
      "Live Vercel deployment",
    ],
    outcomes: [
      "Public repository with live Vercel deployment.",
    ],
    githubUrl: "https://github.com/Mayank01jh/tech-24",
    demoUrl: "https://tech-24-sigma.vercel.app",
  },
  {
    slug: "i-e",
    name: "I-E",
    tagline: "TypeScript web application deployed on Vercel",
    summary:
      "Public TypeScript project with a live Vercel deployment.",
    category: "web",
    categories: ["web"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["TypeScript"],
    role: "TypeScript Implementation & Deployment",
    problem:
      "Building a structured TypeScript web application for rapid iteration and deployment.",
    solution:
      "Implemented in TypeScript and deployed on Vercel.",
    features: [
      "TypeScript codebase",
      "Live Vercel deployment",
    ],
    outcomes: [
      "Public repository with live Vercel deployment.",
    ],
    githubUrl: "https://github.com/Mayank01jh/I-E",
    demoUrl: "https://i-e-phi.vercel.app",
  },
  {
    slug: "nivaran-0-1",
    name: "NIVARAN-0.1",
    tagline: "Public citizen-facing Nivaran release",
    summary:
      "Public TypeScript iteration of the Nivaran emergency-response platform, live on Vercel.",
    category: "systems",
    categories: ["systems", "web"],
    status: "prototype",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["TypeScript"],
    role: "TypeScript & Frontend Implementation",
    problem:
      "Providing a public-facing citizen entry point for the Nivaran emergency-response workflow.",
    solution:
      "Built the NIVARAN-0.1 TypeScript release and deployed the citizen interface on Vercel.",
    features: [
      "Citizen-facing emergency-response interface",
      "TypeScript web architecture",
      "Live Vercel deployment",
    ],
    outcomes: [
      "Public repository with live Vercel deployment.",
    ],
    githubUrl: "https://github.com/Mayank01jh/NIVARAN-0.1",
    demoUrl: "https://nivaran-citizen.vercel.app",
  },
];

export interface ArchiveRepo {
  name: string;
  visibility: "public" | "private";
  language?: string;
  githubUrl?: string;
  demoUrl?: string;
  note: string;
}

/**
 * Secondary repository archive from user's GitHub inventory.
 * Private repositories MUST NEVER expose `githubUrl`.
 */
export const archiveRepositories: ArchiveRepo[] = [
  { name: "Semester-ledure", visibility: "public", language: "HTML", githubUrl: "https://github.com/Mayank01jh/Semester-ledure", note: "Academic / semester utility" },
  { name: "sevasetu", visibility: "public", language: "JavaScript", githubUrl: "https://github.com/Mayank01jh/sevasetu", demoUrl: "https://sevasetu-henna.vercel.app", note: "Web application · live on Vercel" },
  { name: "directpg-platform", visibility: "public", language: "TypeScript", githubUrl: "https://github.com/Mayank01jh/directpg-platform", demoUrl: "https://directpg.vercel.app", note: "Platform prototype · live on Vercel" },
  { name: "SMS", visibility: "public", language: "JavaScript", githubUrl: "https://github.com/Mayank01jh/SMS", demoUrl: "https://sms-khaki-chi.vercel.app", note: "Management system · live on Vercel" },
  { name: "rmp-1.1", visibility: "public", language: "TypeScript", githubUrl: "https://github.com/Mayank01jh/rmp-1.1", note: "TypeScript iteration" },
  { name: "BLOGpost", visibility: "public", language: "Python", githubUrl: "https://github.com/Mayank01jh/BLOGpost", note: "Python blog project" },
  { name: "Radient-Blog", visibility: "public", language: "JavaScript", githubUrl: "https://github.com/Mayank01jh/Radient-Blog", note: "JavaScript blog project" },
  { name: "KAARYA_OS", visibility: "public", githubUrl: "https://github.com/Mayank01jh/KAARYA_OS", note: "Public repository" },
  { name: "PAWtrack", visibility: "public", language: "HTML", githubUrl: "https://github.com/Mayank01jh/PAWtrack", note: "HTML web project" },
  { name: "vcs-campusnotes-2581199", visibility: "public", language: "JavaScript", githubUrl: "https://github.com/Mayank01jh/vcs-campusnotes-2581199", note: "Coursework / notes utility" },
  { name: "vcs", visibility: "public", githubUrl: "https://github.com/Mayank01jh/vcs", note: "Version-control project" },
  { name: "evaluation", visibility: "public", githubUrl: "https://github.com/Mayank01jh/evaluation", note: "Evaluation repository" },
  { name: "bootcamp", visibility: "public", githubUrl: "https://github.com/Mayank01jh/bootcamp", note: "Bootcamp classes 27–31" },
  { name: "POS", visibility: "private", language: "TypeScript", note: "Private repository — source link withheld" },
];

export const allProjects: Project[] = featuredProjects;

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}
