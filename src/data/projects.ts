import type { Project } from "@/types/project";

/**
 * Case-study content is built from verified sources only: the actual
 * repositories, their package manifests and their READMEs. Nothing
 * claimed here is invented. NephroAI is a declared draft until real
 * details are supplied.
 */
export const PROJECTS: Project[] = [
  {
    slug: "aurelia",
    title: "AURELIA",
    category: "Premium Fashion E-commerce",
    year: "2026",
    index: "01",
    summary:
      "A premium fashion storefront with full product discovery, cart, wishlist, checkout and account flows — a complete front-end e-commerce experience.",
    overview: [
      "AURELIA is a complete premium shopping experience built with Next.js, React and TypeScript. It covers the whole journey a fashion customer expects: an editorial home page, product discovery with rich filtering, product detail pages with galleries and reviews, cart, wishlist, checkout, authentication, and customer account pages.",
      "The build is deliberately component-based — roughly twenty routes across shopping, auth and account flows are all assembled from a shared set of UI primitives, and every piece of content is served from typed data modules rather than hardcoded page markup.",
    ],
    problem:
      "Most e-commerce templates stop at a product grid. I wanted a storefront that feels like a fashion label's own site — an editorial home page, a complete purchase journey and real account flows — while keeping every piece of client state predictable instead of scattered through components.",
    solution:
      "A modular App Router build: dedicated routes for products, categories, cart, wishlist, checkout, auth, search and account pages; a reusable UI kit (modals, toasts, skeletons, pagination, tabs, rating stars); four focused Zustand stores for cart, wishlist, quick view and recently viewed products; and route handlers serving the catalog from typed data modules.",
    architecture: [
      "Next.js 14 App Router with ~20 routes across shopping, auth and account flows",
      "Route handlers at /api/products and /api/reviews serving the catalog",
      "Zustand stores: cart, wishlist, quick-view and recently-viewed, colocated in src/lib/store",
      "Typed product, category, collection, banner and review modules in src/lib/data",
      "Shared UI kit — buttons, inputs, modals, toasts, skeletons, empty states, pagination, tabs and ratings",
      "Forms validated with React Hook Form + Zod resolvers",
    ],
    features: [
      "Product listing with sorting, filtering, price ranges and active-filter display",
      "Dynamic product detail routes with gallery, ratings and reviews interface",
      "Product quick-view modal",
      "Category system with subcategory navigation",
      "Cart page with quantity management and price calculation",
      "Wishlist management",
      "Checkout flow with order summary",
      "Login and registration with reusable auth form components",
      "Customer profile and order history pages",
      "Dedicated search page",
      "Custom 404 page",
    ],
    techNotes: [
      { name: "Next.js", note: "App Router structure, dynamic product routes and API route handlers." },
      { name: "TypeScript", note: "Strict types for products, categories, cart items and store slices." },
      { name: "Tailwind CSS", note: "The premium visual identity — spacing, typography and responsive layouts." },
      { name: "Framer Motion", note: "UI transitions and hover interactions across the storefront." },
      { name: "Zustand", note: "Four focused stores keep cart, wishlist, quick view and recently-viewed state isolated." },
      { name: "React Hook Form", note: "Login, registration and checkout forms with resolver-based validation." },
      { name: "Zod", note: "One validation source shared by every form." },
    ],
    challenges: [
      {
        problem:
          "Five parallel state concerns — cart, wishlist, quick view, recently viewed and UI state — threatened prop-drilling chaos across ~20 routes.",
        fix: "Isolated Zustand slices in src/lib/store with typed selectors, so each component subscribes only to the slice it renders.",
      },
      {
        problem:
          "Keeping a consistent premium look across twenty routes built by one person.",
        fix: "Data-driven sections and a shared UI kit: every list, card and detail view is assembled from the same primitives, so visual language stays coherent for free.",
      },
      {
        problem:
          "Form validation logic risked being duplicated across login, register and checkout.",
        fix: "React Hook Form with Zod resolvers — schemas live in one place and every form reuses them.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "React Hook Form",
      "Zod",
    ],
    links: {
      github: "https://github.com/siamsheikh7/Aurelia-premium-shopping-store",
    },
    status: "in-development",
    caseStudy: true,
    palette: {
      from: "#141019",
      to: "#4a2b6b",
      accent: "#d9b36c",
      ink: "#f4efe6",
    },
    monogram: "A",
  },
  {
    slug: "ai-marketplace",
    title: "AI-MarketPlace",
    category: "AI Tools Marketplace · Full-Stack SaaS",
    year: "2026",
    index: "02",
    summary:
      "A full-stack marketplace shaped like a product, not a list — a Next.js 16 front end on an Express 5 + MongoDB API with JWT auth and schema-validated routes.",
    overview: [
      "AI-MarketPlace is a two-part codebase: a Next.js front end (Next 16, React 19, TypeScript, Tailwind 4) and a Node.js back end built with Express 5, Mongoose and MongoDB. The backend is structured as a SaaS-style service — authentication, validated request boundaries, security middleware and centralized error handling.",
      "On the client, TanStack Query owns server state (fetching, retries, cache invalidation), Zustand owns UI state, and Recharts powers the dashboard metrics. Base UI primitives and Tailwind handle the interface layer.",
    ],
    problem:
      "AI tool directories are usually just lists of links. I wanted to build the marketplace as a real product: accounts, dashboards with live metrics, and a backend that enforces its own rules instead of trusting the client.",
    solution:
      "A typed Express 5 API in TypeScript with Mongoose models on MongoDB, JWT access/refresh sessions backed by bcrypt-hashed credentials, helmet/CORS hardening, and Zod validation on every request body. The Next.js front end consumes it through TanStack Query with a shared Zod contract on both sides.",
    architecture: [
      "Split codebase: frontend/ (Next.js 16.4.6, React 19.3) + backend/ (Express 5, TypeScript)",
      "Express REST API compiled with tsc, run with tsx watch in development",
      "Mongoose 9 models on MongoDB; JWT access + refresh tokens; bcryptjs credential hashing",
      "Zod schemas validating every request body at the boundary",
      "Security middleware: helmet, CORS, morgan request logging, cookie sessions",
      "React 19 front end: TanStack Query for server state, Zustand for UI state, Recharts dashboards",
    ],
    features: [
      "Email + password authentication with hashed credentials and JWT sessions",
      "REST API with schema-validated request bodies and centralized error handling",
      "Marketplace UI for discovering AI tools, built on Base UI primitives",
      "Dashboard views with Recharts metrics",
      "Form validation mirrored on both sides of the API boundary with Zod",
      "Hardened backend: helmet headers, CORS policy and request logging",
    ],
    techNotes: [
      { name: "Next.js", note: "App Router front end running Cache Components on React 19." },
      { name: "Express", note: "Express 5 REST API — routing, middleware chain and error handling." },
      { name: "MongoDB", note: "Mongoose 9 models and schemas for users and marketplace entities." },
      { name: "REST APIs", note: "Resource-oriented endpoints with a consistent response envelope." },
      { name: "Zod", note: "Validation shared as a contract: API bodies and client forms use the same shapes." },
      { name: "TanStack Query", note: "Server-state fetching, retries and cache invalidation without global stores." },
      { name: "Zustand", note: "Lightweight UI state — the client never duplicates server data." },
    ],
    challenges: [
      {
        problem:
          "Front end and back end evolved on different major runtimes (React 19 / Next 16 against Express 5) with a risk of drifting contracts.",
        fix: "The contract lives at the HTTP boundary: Zod schemas on the API mirror the front-end form schemas, so either side can move independently without silent breakage.",
      },
      {
        problem:
          "Dashboard data needed caching and retries without turning every widget into a server component.",
        fix: "TanStack Query handles fetching, retries and invalidation client-side; Zustand stores strictly UI state, so server data has one owner.",
      },
      {
        problem:
          "Authentication had to survive page refreshes and API restarts without leaking credentials.",
        fix: "JWT access + refresh tokens issued by the API, cookie-based session handling, and bcrypt-hashed credentials that never leave the server.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Zod",
      "TanStack Query",
      "Zustand",
    ],
    links: {
      github: "https://github.com/siamsheikh7/AI-MarketPlace",
    },
    status: "in-development",
    caseStudy: true,
    palette: {
      from: "#0a0f14",
      to: "#0f3a56",
      accent: "#38d9ff",
      ink: "#eaf7ff",
    },
    monogram: "AI",
  },
  {
    slug: "ai-newsportal",
    title: "AI-NewsPortal",
    category: "AI-Powered News Platform · Monorepo",
    year: "2026",
    index: "03",
    summary:
      "An AI-assisted news platform as an npm-workspaces monorepo — a Next.js web app on a Cloudflare Workers API with D1/Drizzle persistence, multi-provider AI and RSS ingestion.",
    overview: [
      "AI-NewsPortal is structured as an npm-workspaces monorepo with two applications. apps/web is a Next.js front end with a Radix-based component system, internationalization via next-intl, TanStack Query for data and Vitest for tests. apps/api is a Cloudflare Workers service built with Hono, persisted to Cloudflare D1 through Drizzle ORM, with versioned migrations.",
      "The API ingests real news sources — RSS feeds via rss-parser, plus GDELT and News API endpoints — and summarizes them through a pluggable AI layer configured by environment: OpenAI, Anthropic, Google AI, DeepSeek and NVIDIA providers, each with its own key and model settings.",
    ],
    problem:
      "News products drown readers in volume. I wanted an AI layer that genuinely summarizes and organizes live feeds — and an API cheap enough to run at the edge, not in a always-on server.",
    solution:
      "A monorepo split along runtime lines: a Cloudflare Workers API (Hono + Drizzle on D1) that ingests and normalizes feeds, summarizes with pluggable providers, and exposes JWT-authenticated endpoints; and a Next.js web app with a Radix UI system and i18n that consumes it.",
    architecture: [
      "npm workspaces: apps/web (Next.js) + apps/api (Cloudflare Workers)",
      "Hono REST framework on Workers; Drizzle ORM on Cloudflare D1 with versioned migrations",
      "JWT auth with jose; bcrypt hashing; nanoid identifiers",
      "Ingestion pipeline: rss-parser for feeds, cheerio for extraction, GDELT + News API sources",
      "AI provider abstraction driven by env config — OpenAI / Anthropic / Google AI / DeepSeek / NVIDIA",
      "SMTP email delivery; GA4 + Plausible analytics hooks",
      "Vitest test suites on both apps",
    ],
    features: [
      "Multi-source news ingestion (RSS, GDELT, News API)",
      "AI summaries through a pluggable multi-provider layer",
      "Edge-deployed API on Cloudflare Workers with D1 persistence",
      "JWT authentication on API endpoints",
      "Internationalized UI (next-intl) with a Radix UI component system",
      "Email delivery and analytics integrations via environment config",
      "Configurable auto-publish flag (ENABLE_AUTO_PUBLISH) for AI-reviewed pipelines",
    ],
    techNotes: [
      { name: "Next.js", note: "The web app — i18n routing, Radix-based UI and client data fetching." },
      { name: "Hono", note: "Lightweight REST framework purpose-built for the Workers runtime." },
      { name: "Drizzle ORM", note: "Typed schema and migrations against Cloudflare D1 (SQLite at the edge)." },
      { name: "Cloudflare Workers", note: "The API's runtime — no always-on server, deploy-and-forget scaling." },
      { name: "REST APIs", note: "Feed ingestion, AI summarization and auth endpoints behind one router." },
      { name: "Zod", note: "Shared validation on both apps, enforcing one contract across runtimes." },
      { name: "TanStack Query", note: "Client-side data orchestration against the Workers API." },
    ],
    challenges: [
      {
        problem:
          "Two runtimes with different constraints — local Node dev servers against Workers edge limits.",
        fix: "The API targets the Workers runtime exclusively, with shared Zod contracts and workspace scripts, so no Node-only API can creep into edge code.",
      },
      {
        problem:
          "Five AI providers with different SDKs and response shapes.",
        fix: "Provider config is environment-driven — a key and model per vendor behind a single abstraction, so switching providers is configuration, not code.",
      },
      {
        problem:
          "Feeds arrive dirty: duplicates, broken HTML, inconsistent dates.",
        fix: "rss-parser and cheerio normalize entries before storage; Drizzle migrations keep the D1 schema versioned as the pipeline evolves.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Hono",
      "Drizzle ORM",
      "REST APIs",
      "Zod",
      "TanStack Query",
      "Tailwind CSS",
    ],
    links: {},
    status: "in-development",
    caseStudy: true,
    palette: {
      from: "#101418",
      to: "#1d4b46",
      accent: "#5eead4",
      ink: "#ecf8f4",
    },
    monogram: "N",
  },
  {
    slug: "nephroai",
    title: "NephroAI",
    category: "Healthcare AI · Case study coming soon",
    year: "",
    index: "04",
    summary:
      "A CKD-focused AI agent and decision-support system. The full case study is being prepared — details will land here once verified.",
    overview: [],
    problem: "",
    solution: "",
    architecture: [],
    features: [],
    techNotes: [],
    challenges: [],
    stack: [],
    links: {},
    status: "in-development",
    caseStudy: false,
    palette: {
      from: "#0d1220",
      to: "#23306b",
      accent: "#8ea2ff",
      ink: "#e8ecff",
    },
    monogram: "Nx",
  },
];

export const PUBLISHED_PROJECTS = PROJECTS.filter((p) => p.caseStudy);

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
