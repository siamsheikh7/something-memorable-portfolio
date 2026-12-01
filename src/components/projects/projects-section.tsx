import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { PROJECTS } from "@/data/projects";
import type { Project } from "@/types/project";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectPreviewArt } from "./project-preview-art";

const FEATURED = PROJECTS.filter((p) => p.caseStudy);
const DRAFTS = PROJECTS.filter((p) => !p.caseStudy);

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  "in-development": "In development",
  archived: "Archived",
};

/** Editorial case-study gallery: alternating large covers, not a card grid. */
export function ProjectsSection() {
  return (
    <section
      id="work"
      className="relative text-ink"
      aria-label="Selected work"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <Reveal>
          <SectionHeading
            index="02"
            label="Selected work"
            title="Projects that shipped"
            sub="Editorial case studies from real repositories — no mockups, no borrowed work."
            tone="light"
          />
        </Reveal>

        <div className="space-y-24 lg:space-y-32">
          {FEATURED.map((project, i) => (
            <Reveal key={project.slug}>
              <ProjectRow project={project} flip={i % 2 === 1} />
            </Reveal>
          ))}
          {DRAFTS.map((project) => (
            <Reveal key={project.slug}>
              <DraftRow project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="text-sm text-ink/60">
            More experiments live on GitHub —{" "}
            <a
              href={SITE.github.url}
              target="_blank"
              rel="noreferrer"
              className="link-line font-semibold text-ink"
            >
              github.com/{SITE.github.user}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const chips = project.stack.slice(0, 5);
  const extra = project.stack.length - chips.length;

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={flip ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
        <Link
          href={`/projects/${project.slug}`}
          data-cursor
          data-cursor-label="View case"
          aria-label={`${project.title} — read the case study`}
          className="group block"
        >
          <ProjectPreviewArt
            project={project}
            className="aspect-16/10 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
          />
        </Link>
      </div>

      <div className={flip ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
        <p className="kicker text-ink/40">{project.index}</p>
        <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-ink lg:text-4xl">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
          {project.category}
        </p>
        <p className="mt-5 leading-relaxed text-ink/70">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {chips.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] text-ink/60"
            >
              {tech}
            </li>
          ))}
          {extra > 0 ? (
            <li className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] text-ink/50">
              +{extra} more
            </li>
          ) : null}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-electric hover:text-white"
          >
            Read the case study
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              data-cursor
              className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:text-ink"
            >
              <SiGithub className="size-4" />
            </a>
          ) : null}
          <span className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
            {STATUS_LABEL[project.status]}
          </span>
        </div>
      </div>
    </article>
  );
}

function DraftRow({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-dashed border-ink/25 p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink/80">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            {project.category}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
            {project.summary}
          </p>
        </div>
        <span className="rounded-full border border-ink/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
          Case study in preparation
        </span>
      </div>
    </article>
  );
}
