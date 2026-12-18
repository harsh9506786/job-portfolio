import { Brain, Bug, Cloud, Code, Database, Layout } from "lucide-react";
import type { SkillGroup } from "@/types";

/** `familiar: true` marks working knowledge (shown with a dashed outline). */
export const skillGroups: SkillGroup[] = [
  {
    id: "testing",
    title: "Testing & Automation",
    icon: Bug,
    items: [
      { name: "Manual Testing", short: "Mt" },
      { name: "Functional Testing", short: "Ft" },
      { name: "Regression Testing", short: "Rt" },
      { name: "UI Testing", short: "Ui" },
      { name: "API Testing", short: "Ap" },
      { name: "Postman", short: "Pm" },
      { name: "SQL Data Checks", short: "Sq" },
      { name: "CI/CD Testing", short: "Ci" },
      { name: "Playwright", short: "Pw", familiar: true },
      { name: "Bug Reporting & Re-testing", short: "Br" },
      { name: "Jira", short: "Ji" },
      { name: "Agile Methodology", short: "Ag" },
      { name: "SDLC & STLC", short: "St" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: Code,
    items: [
      { name: "JavaScript", short: "JS" },
      { name: "TypeScript", short: "TS" },
      { name: "Python", short: "Py" },
      { name: "SQL", short: "Sq" },
      { name: "HTML/CSS", short: "Ht" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    icon: Layout,
    items: [
      { name: "React.js", short: "Re" },
      { name: "Next.js", short: "Nx" },
      { name: "React Native", short: "RN" },
      { name: "Node.js", short: "No" },
      { name: "Express.js", short: "Ex" },
      { name: "Tailwind CSS", short: "Tw" },
      { name: "REST APIs", short: "Rs" },
      { name: "GraphQL", short: "Gq" },
      { name: "Firebase", short: "Fb" },
      { name: "Flutter", short: "Fl" },
    ],
  },
  {
    id: "database",
    title: "Databases",
    icon: Database,
    items: [
      { name: "MongoDB", short: "Mo" },
      { name: "MySQL", short: "My" },
      { name: "Redis", short: "Rd" },
    ],
  },
  {
    id: "ai",
    title: "AI / GenAI",
    icon: Brain,
    items: [
      { name: "Gemini API", short: "Ge" },
      { name: "RAG", short: "Rg" },
      { name: "n8n", short: "N8" },
      { name: "Embeddings", short: "Em" },
      { name: "Vector Search", short: "Vs" },
      { name: "Prompt Engineering", short: "Pe" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      { name: "Git & GitHub", short: "Gt" },
      { name: "AWS (EC2, S3, IAM, CloudFront)", short: "Aw" },
      { name: "Docker", short: "Dk" },
      { name: "GitHub Actions", short: "GA" },
      { name: "Vercel", short: "Ve" },
      { name: "Railway", short: "Ry" },
      { name: "Render", short: "Rn" },
    ],
  },
];
