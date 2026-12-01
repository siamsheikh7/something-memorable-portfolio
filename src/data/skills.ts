import type { Skill, SkillCategory } from "@/types/skill";

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: "frontend", label: "Frontend", blurb: "Interfaces, typography and motion." },
  { id: "backend", label: "Backend", blurb: "APIs, auth and validation." },
  { id: "database", label: "Database", blurb: "Where project data lives." },
  { id: "tools", label: "Tools & Workflow", blurb: "How the work ships." },
];

export const SKILLS: Skill[] = [
  { name: "HTML5", icon: "HTML5", category: "frontend", note: "Semantic, accessible markup on every project." },
  { name: "CSS3", icon: "CSS3", category: "frontend", note: "Layout, responsive design and motion — utility-first with Tailwind." },
  { name: "JavaScript", icon: "JavaScript", category: "frontend", note: "The language every project in this portfolio runs on." },
  { name: "TypeScript", icon: "TypeScript", category: "frontend", note: "Strict typing across my current Next.js and Node codebases." },
  { name: "React", icon: "React", category: "frontend", note: "Component architecture for all of my web projects." },
  { name: "Next.js", icon: "Next.js", category: "frontend", note: "App Router, routing, data and rendering for production apps." },
  { name: "Tailwind CSS", icon: "Tailwind CSS", category: "frontend", note: "Design systems in utility classes, from v3 through v4." },
  { name: "Bootstrap", icon: "Bootstrap", category: "frontend", note: "Where I started with grid systems and component libraries." },
  { name: "Node.js", icon: "Node.js", category: "backend", note: "Server runtimes for APIs and tooling." },
  { name: "Express.js", icon: "Express", category: "backend", note: "The REST backend behind AI-MarketPlace." },
  { name: "REST APIs", icon: "REST APIs", category: "backend", note: "Resource design, validation and auth flows." },
  { name: "MongoDB", icon: "MongoDB", category: "database", note: "Document storage with Mongoose in AI-MarketPlace." },
  { name: "Firebase", icon: "Firebase", category: "database", note: "Auth and managed-service experiments." },
  { name: "Git", icon: "Git", category: "tools", note: "Commit history discipline across every repository." },
  { name: "GitHub", icon: "GitHub", category: "tools", note: "Remote workflow, issues and open-source presence." },
  { name: "VS Code", icon: "VS Code", category: "tools", note: "Daily editor, tuned with extensions and tasks." },
  { name: "Vercel", icon: "Vercel", category: "tools", note: "Preview and production deploys for Next.js apps." },
  { name: "Figma", icon: "Figma", category: "tools", note: "Layout and interaction design before code." },
];
