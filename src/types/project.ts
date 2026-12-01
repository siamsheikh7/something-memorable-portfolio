export type ProjectStatus = "live" | "in-development" | "archived";

export interface TechNote {
  name: string;
  note: string;
}

export interface Challenge {
  problem: string;
  fix: string;
}

export interface ProjectLinks {
  github?: string;
  live?: string;
}

export interface ProjectPalette {
  from: string;
  to: string;
  accent: string;
  ink: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  index: string;
  /** Short blurb used on cards and as the case-study meta description. */
  summary: string;
  overview: string[];
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  techNotes: TechNote[];
  challenges: Challenge[];
  /** Display names, matched against the tech icon map. */
  stack: string[];
  links: ProjectLinks;
  status: ProjectStatus;
  /** false -> no dedicated detail page is generated. */
  caseStudy: boolean;
  palette: ProjectPalette;
  monogram: string;
}
