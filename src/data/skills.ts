import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages-frameworks",
    title: "Languages & Frameworks",
    items: [
      { name: "Python & FastAPI", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
      { name: "TypeScript & Next.js (App Router)", sourceNote: "Resume-listed", projectCategory: "web" },
      { name: "JavaScript, HTML5 & CSS3", sourceNote: "Resume-listed", projectCategory: "web" },
      { name: "Java & SQL (MySQL)", sourceNote: "Resume-listed", projectCategory: "backend" },
    ],
  },
  {
    id: "databases-distributed",
    title: "Databases & Distributed Systems",
    items: [
      { name: "MongoDB (PyMongo) & Redis", sourceNote: "Resume-listed", projectCategory: "backend" },
      { name: "Celery & Async (async/await)", sourceNote: "Resume-listed", projectCategory: "systems" },
      { name: "API Gateway & Shared Kernel", sourceNote: "Resume-listed", projectCategory: "systems" },
      { name: "PM2 Process Management", sourceNote: "Resume-listed", projectCategory: "systems" },
    ],
  },
  {
    id: "ai-search",
    title: "AI & Search Engineering",
    items: [
      { name: "OpenAI API & GitHub Models", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
      { name: "Vector Embeddings & Cosine Similarity", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
      { name: "Hybrid Search & NLP Normalization", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
      { name: "Pydantic & Structured JSON", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
    ],
  },
  {
    id: "engineering-devops",
    title: "Core Engineering & Deployment",
    items: [
      { name: "Data Structures & Algorithms (DSA)", sourceNote: "Resume-listed", projectCategory: "tools" },
      { name: "REST APIs & Git/GitHub", sourceNote: "Resume-listed", projectCategory: "backend" },
      { name: "Linux Shell Scripting", sourceNote: "Resume-listed", projectCategory: "systems" },
      { name: "Vercel, Netlify, CORS & .env", sourceNote: "Resume-listed", projectCategory: "tools" },
    ],
  },
];
