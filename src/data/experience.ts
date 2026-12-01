export interface Milestone {
  period: string;
  title: string;
  description: string;
  tags: string[];
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
}

/**
 * Journey milestones are derived from the actual commit history of the
 * projects in this portfolio — no invented employment entries.
 */
export const MILESTONES: Milestone[] = [
  {
    period: "2026 · 07",
    title: "First full Next.js build",
    description:
      "Shipped a complete e-commerce storefront — App Router pages, a product catalog and the fundamentals of production React.",
    tags: ["Next.js", "React"],
  },
  {
    period: "2026 · 10",
    title: "Auth patterns & tooling",
    description:
      "Built an authentication playground with better-auth and enabled the React Compiler — learning how sessions, providers and build tooling interact.",
    tags: ["Auth", "Tooling"],
  },
  {
    period: "2026 · 11",
    title: "AI-MarketPlace — first full-stack SaaS",
    description:
      "Designed and built both ends: an Express 5 + MongoDB API with JWT auth and Zod validation, and a Next.js 16 front end with TanStack Query and dashboard charts.",
    tags: ["Express", "MongoDB", "Next.js"],
  },
  {
    period: "2026 · 11",
    title: "AI-NewsPortal — monorepo at the edge",
    description:
      "Split a product into an npm-workspaces monorepo: a Cloudflare Workers API (Hono, Drizzle, D1) that ingests RSS feeds and summarizes with pluggable AI providers, plus a Next.js web app.",
    tags: ["Cloudflare", "Hono", "Drizzle", "AI"],
  },
  {
    period: "2026 · 11 — 12",
    title: "AURELIA — premium storefront",
    description:
      "Crafted a complete fashion e-commerce experience: product discovery, cart, wishlist, checkout and account flows, with a reusable UI system and four focused Zustand stores.",
    tags: ["Next.js", "Tailwind", "Zustand"],
  },
];

export const WORKFLOW: WorkflowStep[] = [
  {
    index: "01",
    title: "Understand",
    description:
      "Define the problem, the audience and the scope before touching code. Every project here started with a written brief.",
  },
  {
    index: "02",
    title: "Design",
    description:
      "Layout, typography and interaction first — wireframes and component structure before implementation.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Typed, component-driven code in small vertical slices — UI, state and data moving together.",
  },
  {
    index: "04",
    title: "Ship & refine",
    description:
      "Deploy, test on real devices, measure, iterate. A project isn't done when it compiles — it's done when it feels right.",
  },
];
