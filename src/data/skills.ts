import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "Python", sourceNote: "Project-observed", projectCategory: "ai-ml" },
      { name: "TypeScript", sourceNote: "Project-observed", projectCategory: "web" },
      { name: "JavaScript", sourceNote: "Project-observed", projectCategory: "web" },
      { name: "HTML5 / CSS3", sourceNote: "Project-observed", projectCategory: "web" },
      { name: "Shell Scripting", sourceNote: "Resume-listed", projectCategory: "systems" },
    ],
  },
  {
    id: "frameworks-web",
    title: "Web & UI",
    items: [
      { name: "Next.js (App Router)", sourceNote: "Resume-listed", projectCategory: "web" },
      { name: "Responsive Web Design", sourceNote: "Project-observed", projectCategory: "web" },
      { name: "Accessible Semantics", sourceNote: "Coursework / verify", projectCategory: "web" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & ML",
    items: [
      { name: "AI / ML Fundamentals", sourceNote: "Coursework / verify", projectCategory: "ai-ml" },
      { name: "Document & Label Parsing", sourceNote: "Project-observed", projectCategory: "ai-ml" },
      { name: "Structured Matching Workflows", sourceNote: "Project-observed", projectCategory: "ai-ml" },
    ],
  },
  {
    id: "engineering-tools",
    title: "Engineering & Tools",
    items: [
      { name: "Backend Architecture", sourceNote: "Resume-listed", projectCategory: "backend" },
      { name: "Data Parsing Pipelines", sourceNote: "Resume-listed", projectCategory: "backend" },
      { name: "Git & GitHub", sourceNote: "Project-observed", projectCategory: "tools" },
    ],
  },
];
