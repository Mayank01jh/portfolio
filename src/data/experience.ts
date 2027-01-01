import type { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "9ai-intern-2026",
    organization: "9ai",
    role: "Artificial Intelligence Intern",
    start: "June 2026 – Present",
    end: "Present",
    location: "Udaipur, India",
    description: [
      "Collaborated directly with core engineering squads to design, deploy, and orchestrate high-performance distributed systems and responsive microservices architectures across enterprise applications.",
      "Infrastructure Architecture: Designed and integrated a decoupled microservices infrastructure featuring an isolated API Gateway layer to handle traffic routing efficiently across internal domains.",
      "Service Orchestration & Shared Logic: Implemented a Shared Kernel architectural pattern to centralize global database connections, cross-domain authentication handlers, and uniform data-validation models.",
      "Process Clustering & Management: Supervised active server and process lifecycles using PM2 configuration matrices to implement clustering, ensuring zero-downtime service availability.",
      "Asynchronous Systems Learning: Developed deep familiarity with asynchronous workflows by designing Redis-backed Celery worker queues to isolate heavy resource operations from client-facing application layers.",
    ],
    verifiedSkills: [
      "Microservices",
      "API Gateway",
      "Shared Kernel",
      "PM2",
      "Redis",
      "Celery",
    ],
    needsVerification: false,
  },
];
