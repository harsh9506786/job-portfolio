import { Bot, Bug, Globe } from "lucide-react";
import type { Service } from "@/types";

export const servicesIntro =
  "I test web, mobile and API products end to end, and because I build them too, I can trace a bug from the screen down to the database.";

export const services: Service[] = [
  {
    id: "testing",
    index: "01",
    title: "Testing & QA Automation",
    tagline: "Finding bugs before your users do.",
    description:
      "Manual QA, API testing with Postman, database checks with SQL and Playwright automation in GitHub Actions. A developer's view of the code makes it faster to trace a bug to its root cause.",
    capabilities: [
      "QA: manual, functional, regression & UI testing",
      "API testing with Postman",
      "Database testing with SQL, MySQL & MongoDB",
      "QA automation with Playwright in GitHub Actions",
      "Test cases, Jira bug reporting, Agile, SDLC & STLC",
    ],
    tone: "cream",
    icon: Bug,
  },
  {
    id: "websites",
    index: "02",
    title: "Web & Mobile App Development",
    tagline: "From the UI to the API to the database.",
    description:
      "Fast, responsive web apps built with React and Next.js, and cross-platform mobile apps built with React Native and Flutter, backed by Node.js and Express APIs.",
    capabilities: [
      "React.js & Next.js",
      "React Native (Expo) & Flutter",
      "Node.js & Express.js REST APIs",
      "JWT authentication & role-based access",
      "MongoDB, MySQL & Redis",
    ],
    tone: "dark",
    icon: Globe,
  },
  {
    id: "ai",
    index: "03",
    title: "AI Integration & Deployment",
    tagline: "LLM features grounded in real data, shipped properly.",
    description:
      "RAG pipelines and Gemini API integrations that answer from a document instead of guessing, plus the Docker, AWS and CI/CD setup to get them live.",
    capabilities: [
      "RAG: chunking, embeddings and cosine-similarity retrieval",
      "Gemini API integration",
      "Prompt engineering to reduce hallucination",
      "Docker & AWS EC2 deployment",
      "CI/CD with GitHub Actions",
    ],
    tone: "orange",
    icon: Bot,
  },
];
