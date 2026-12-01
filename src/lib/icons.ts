import type { ComponentType } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVercel,
  SiFigma,
  SiThreedotjs,
  SiGreensock,
} from "react-icons/si";
import {
  Braces,
  Database,
  Globe,
  RefreshCw,
  Sparkles,
  SquareCode,
} from "lucide-react";

/**
 * Tech-name -> icon. Brand glyphs come from Simple Icons; when a brand
 * icon isn't available (or was removed from the set), a neutral lucide
 * glyph stands in. Unknown names render nothing.
 */
export const TECH_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  HTML5: SiHtml5,
  CSS3: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  Firebase: SiFirebase,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
  Figma: SiFigma,
  "Three.js": SiThreedotjs,
  GSAP: SiGreensock,
  "REST APIs": Braces,
  Zod: Braces,
  "VS Code": SquareCode,
  "Framer Motion": Sparkles,
  Motion: Sparkles,
  "TanStack Query": RefreshCw,
  "Drizzle ORM": Database,
  Hono: Globe,
  "Cloudflare Workers": Globe,
};

export function techIcon(name: string) {
  return TECH_ICONS[name] ?? null;
}
