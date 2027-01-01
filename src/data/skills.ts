import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages-frameworks",
    title: "Languages & Frameworks",
    items: [
      { name: "Python & FastAPI", sourceNote: "9AI Internship", projectCategory: "ai-ml" },
      { name: "C, Java & SQL (MySQL)", sourceNote: "IILM University", projectCategory: "backend" },
      { name: "TypeScript & Next.js (App Router)", sourceNote: "Resume-listed", projectCategory: "web" },
      { name: "JavaScript, HTML5 & CSS3", sourceNote: "LinkedIn-listed", projectCategory: "web" },
    ],
  },
  {
    id: "databases-distributed",
    title: "Databases & Distributed Systems",
    items: [
      { name: "MongoDB (PyMongo) & Redis", sourceNote: "9AI Internship", projectCategory: "backend" },
      { name: "Microservices & Scalable Web Apps", sourceNote: "9AI Internship", projectCategory: "systems" },
      { name: "Celery & Async (async/await)", sourceNote: "Resume-listed", projectCategory: "systems" },
      { name: "API Gateway, Shared Kernel & PM2", sourceNote: "9AI Internship", projectCategory: "systems" },
    ],
  },
  {
    id: "ai-search",
    title: "AI, Data Science & Search",
    items: [
      { name: "Machine Learning & Data Science", sourceNote: "IILM University", projectCategory: "ai-ml" },
      { name: "OpenAI / GPT-4 & Generative AI", sourceNote: "LinkedIn-listed", projectCategory: "ai-ml" },
      { name: "Semantic Search & Information Retrieval", sourceNote: "LinkedIn-listed", projectCategory: "ai-ml" },
      { name: "Vector Embeddings, Tokenization & Pydantic", sourceNote: "Resume-listed", projectCategory: "ai-ml" },
    ],
  },
  {
    id: "engineering-devops",
    title: "Core Engineering & Deployment",
    items: [
      { name: "Data Structures, Algorithms & OOP", sourceNote: "IILM University", projectCategory: "tools" },
      { name: "REST APIs, Back-End & Git/GitHub", sourceNote: "9AI Internship", projectCategory: "backend" },
      { name: "Linux & Shell Scripting", sourceNote: "IILM University", projectCategory: "systems" },
      { name: "Vercel, Netlify, Server Config & Docs", sourceNote: "LinkedIn-listed", projectCategory: "tools" },
    ],
  },
];
