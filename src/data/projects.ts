import type { Project } from "@/types/portfolio";

/**
 * Project inventory confirmed from owner's resume & GitHub repositories.
 * Private repositories MUST NEVER expose `githubUrl`.
 */
export const featuredProjects: Project[] = [
  {
    slug: "hiring-platform",
    name: "hiring.",
    tagline: "AI-Powered Candidate Matching Platform",
    summary:
      "FastAPI, Pydantic, and GPT-4o-mini information retrieval engine with hybrid vector + sparse scoring, MongoDB vector spaces, and Celery worker clusters.",
    category: "ai-ml",
    categories: ["ai-ml", "backend"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["FastAPI", "MongoDB", "Redis", "OpenAI API", "Celery"],
    role: "AI & Backend Systems Engineer",
    problem:
      "Parsing unformatted resume byte-streams and matching candidates accurately against job requirements without blocking gateway response times.",
    solution:
      "Built a FastAPI + Pydantic + GPT-4o-mini extraction pipeline paired with a hybrid scoring matrix (40% dense vector embeddings + 60% sparse token matrices) and Celery background workers.",
    features: [
      "Automated resume byte-stream extraction into strictly validated JSON schemas",
      "Hybrid scoring matrix combining dense embeddings (40%) and sparse token matrices (60%) over MongoDB",
      "Numerical intent segmentation gates enforcing an 80.0% composite match floor and top-18 result cap",
      "Isolated Celery worker clusters keeping gateway endpoints sub-second",
    ],
    architecture: [
      { label: "GATEWAY", value: "FastAPI + Pydantic" },
      { label: "EXTRACTION", value: "GPT-4o-mini" },
      { label: "SCORING", value: "Hybrid Vector Search" },
      { label: "WORKERS", value: "Redis + Celery" },
    ],
    challenges: [
      "Offloading heavy document text-mining workflows to Celery queues while preserving strict schema validation and sub-second API responsiveness.",
    ],
    outcomes: [
      "Enforced an 80.0% composite match floor with an optimized top-18 result cap.",
    ],
    githubUrl: "https://github.com/Mayank01jh/hireblind",
  },
  {
    slug: "url-shortner",
    name: "URL-Shortner",
    tagline: "High-performance backend routing utility",
    summary:
      "Python backend routing utility compressing expansive source URLs into deterministic base strings with collision resolution and sub-second lookups.",
    category: "backend",
    categories: ["backend", "tools"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["Python", "REST API", "Git"],
    role: "Backend Engineer",
    problem:
      "Long, unwieldy URLs require compact, collision-free deterministic short links with fast redirection lookups.",
    solution:
      "Engineered a Python REST API routing utility with custom collision-resolution algorithms and optimized indexing parameters.",
    features: [
      "Deterministic base-string URL compression",
      "Custom data collision-resolution algorithms",
      "Optimized indexing for sub-second redirection lookups",
    ],
    architecture: [
      { label: "INPUT", value: "Source URL" },
      { label: "HASH", value: "Deterministic Base" },
      { label: "INDEX", value: "Collision Guard" },
      { label: "OUTPUT", value: "Fast Redirect" },
    ],
    challenges: [
      "Guaranteeing absolute link uniqueness under concurrent URL generation without degrading lookup speed.",
    ],
    outcomes: [
      "Public repository delivering sub-second redirection lookups.",
    ],
    githubUrl: "https://github.com/Mayank01jh/URL-Shortner",
  },
  {
    slug: "radient-blog",
    name: "Radient-Blog / BLOGpost",
    tagline: "Full-stack content publishing web application",
    summary:
      "Full-stack content publishing platform integrating a decoupled data persistence layout, modular client networking logic, and MIT-licensed API contracts.",
    category: "web",
    categories: ["web", "backend"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["Python", "JavaScript", "Full-Stack"],
    role: "Full-Stack Developer",
    problem:
      "Content publishing workflows require clean separation between data persistence, mutation contracts, and client networking.",
    solution:
      "Developed a decoupled persistence architecture with modular client networking and uniform mutation/query access contracts under an MIT License.",
    features: [
      "Decoupled data persistence layout",
      "Modular client networking logic",
      "Uniform mutation updates, dynamic formatting, and secure query access",
    ],
    outcomes: [
      "Open-source MIT-licensed full-stack publishing platform.",
    ],
    githubUrl: "https://github.com/Mayank01jh/Radient-Blog",
  },
  {
    slug: "student-management-system",
    name: "Student Management System (v0.1)",
    tagline: "Java & MySQL academic records backend engine",
    summary:
      "Administrative desktop core backend engine in Java managing student academic records, profile processing, and MySQL relational integrity.",
    category: "backend",
    categories: ["backend", "systems"],
    status: "completed",
    visibility: "public",
    featured: true,
    needsVerification: false,
    techStack: ["Java", "MySQL", "OOP"],
    role: "Backend & Database Developer",
    problem:
      "Managing student academic records and profiles safely without structural duplicates or transactional inconsistencies.",
    solution:
      "Designed a Java OOP backend engine backed by persistent MySQL relational schemas with foreign key constraints.",
    features: [
      "Administrative desktop core backend engine in Java",
      "Persistent MySQL relational schemas with foreign key constraints",
      "Duplicate prevention and transaction-level integrity",
    ],
    outcomes: [
      "Public repository with normalized relational schema integrity.",
    ],
    githubUrl: "https://github.com/Mayank01jh/student-management-system-0.1",
  },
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
  { name: "BLOGpost", visibility: "public", language: "Python", githubUrl: "https://github.com/Mayank01jh/BLOGpost", note: "Python blog backend" },
  { name: "rmp-1.1", visibility: "public", language: "TypeScript", githubUrl: "https://github.com/Mayank01jh/rmp-1.1", note: "TypeScript iteration" },
  { name: "KAARYA_OS", visibility: "public", githubUrl: "https://github.com/Mayank01jh/KAARYA_OS", note: "Public repository" },
  { name: "PAWtrack", visibility: "public", language: "HTML", githubUrl: "https://github.com/Mayank01jh/PAWtrack", note: "HTML web project" },
  { name: "vcs-campusnotes-2581199", visibility: "public", language: "JavaScript", githubUrl: "https://github.com/Mayank01jh/vcs-campusnotes-2581199", note: "Coursework / notes utility" },
  { name: "vcs", visibility: "public", githubUrl: "https://github.com/Mayank01jh/vcs", note: "Version-control project" },
  { name: "evaluation", visibility: "public", githubUrl: "https://github.com/Mayank01jh/evaluation", note: "Evaluation repository" },
  { name: "bootcamp", visibility: "public", githubUrl: "https://github.com/Mayank01jh/bootcamp", note: "Bootcamp classes 27–31" },
  { name: "Resume-Matching-Platform", visibility: "private", language: "TypeScript", note: "Private repository — source link withheld" },
  { name: "POS", visibility: "private", language: "TypeScript", note: "Private repository — source link withheld" },
];

export const allProjects: Project[] = featuredProjects;

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}
