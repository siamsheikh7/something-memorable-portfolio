import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { PUBLISHED_PROJECTS, getProject } from "@/data/projects";
import { techIcon } from "@/lib/icons";
import type { Project } from "@/types/project";
import { Reveal } from "@/components/ui/reveal";
import { SceneInit } from "@/components/ui/scene-init";
import { ProjectPreviewArt } from "@/components/projects/project-preview-art";
import { LivePreview } from "@/components/preview/live-preview";

export function generateStaticParams() {
  return PUBLISHED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) return {};
  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();

  const related = PUBLISHED_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="relative text-ink">
      <SceneInit scene="work" />

      {/* case hero */}
      <header className="mx-auto max-w-7xl px-6 pt-32 lg:px-10 lg:pt-40">
        <Link
          href="/#work"
          className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink"
        >
          <ArrowLeft className="size-4" /> All work
        </Link>
        <p className="kicker mt-10 text-ink/50">
          {project.category} {project.year ? `· ${project.year}` : ""}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-ink lg:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          {project.summary}
        </p>
        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-ink/10 pt-8 sm:grid-cols-4">
          <Meta label="Year" value={project.year || "—"} />
          <Meta label="Role" value="Design & development" />
          <Meta label="Type" value={project.category.split("·")[0].trim()} />
          <Meta
            label="Status"
            value={
              project.status === "live" ? "Live" : "In development"
            }
          />
        </dl>
        <ProjectPreviewArt
          project={project}
          large
          className="mt-12 aspect-16/9 w-full"
        />
      </header>

      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        {project.overview.length > 0 ? (
          <CaseBlock kicker="Overview" title="What this is">
            <div className="max-w-3xl space-y-5">
              {project.overview.map((p) => (
                <p key={p.slice(0, 32)} className="leading-relaxed text-ink/75">
                  {p}
                </p>
              ))}
            </div>
          </CaseBlock>
        ) : null}

        <CaseBlock kicker="The work" title="Problem & solution">
          <div className="grid gap-8 lg:grid-cols-2">
            <Panel title="Problem" text={project.problem} />
            <Panel title="Solution" text={project.solution} />
          </div>
        </CaseBlock>

        {project.architecture.length > 0 ? (
          <CaseBlock kicker="Under the hood" title="Architecture">
            <ol className="max-w-3xl space-y-0">
              {project.architecture.map((line, i) => (
                <li
                  key={line.slice(0, 32)}
                  className="flex gap-6 border-t border-ink/10 py-4"
                >
                  <span className="font-mono text-sm text-ink/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed text-ink/75">{line}</span>
                </li>
              ))}
            </ol>
          </CaseBlock>
        ) : null}

        {project.features.length > 0 ? (
          <CaseBlock kicker="Scope" title="Key features">
            <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {project.features.map((f) => (
                <li
                  key={f.slice(0, 32)}
                  className="flex items-start gap-3 text-ink/75"
                >
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-electric" />
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </CaseBlock>
        ) : null}

        {project.techNotes.length > 0 ? (
          <CaseBlock kicker="Stack" title="Technologies, explained">
            <dl className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
              {project.techNotes.map((t) => {
                const Icon = techIcon(t.name);
                return (
                  <div key={t.name} className="flex gap-4">
                    {Icon ? (
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-ink/10 text-ink/70">
                        <Icon className="size-5" />
                      </span>
                    ) : null}
                    <div>
                      <dt className="font-semibold text-ink">{t.name}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink/65">
                        {t.note}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </CaseBlock>
        ) : null}

        {project.challenges.length > 0 ? (
          <CaseBlock kicker="Engineering notes" title="Challenges & solutions">
            <ol className="space-y-8">
              {project.challenges.map((c, i) => (
                <li key={c.problem.slice(0, 32)} className="grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <span className="font-mono text-lg text-ink/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="space-y-3">
                    <p className="font-semibold leading-relaxed text-ink">
                      {c.problem}
                    </p>
                    <p className="rounded-xl border border-ink/10 bg-ink/[0.03] p-5 text-sm leading-relaxed text-ink/70">
                      <span className="kicker mr-2 text-electric">Fix</span>
                      {c.fix}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </CaseBlock>
        ) : null}

        {/* links & live preview */}
        <CaseBlock kicker="Explore" title="Live & source">
          <div className="space-y-8">
            <div className="flex flex-wrap gap-4">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-electric hover:text-white"
                >
                  <SiGithub className="size-4" /> View on GitHub
                </a>
              ) : null}
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-electric"
                >
                  Open live website <ArrowUpRight className="size-4" />
                </a>
              ) : (
                <span className="inline-flex items-center rounded-full border border-dashed border-ink/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink/50">
                  Not deployed yet
                </span>
              )}
            </div>
            {project.links.live ? (
              <LivePreview url={project.links.live} title={project.title} />
            ) : null}
          </div>
        </CaseBlock>

        {related.length > 0 ? (
          <CaseBlock kicker="Keep reading" title="Related case studies">
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  data-cursor
                  className="group rounded-xl border border-ink/10 p-6 transition-colors hover:border-electric"
                >
                  <p className="font-mono text-xs text-ink/40">{r.index}</p>
                  <p className="mt-2 font-display text-lg font-bold uppercase tracking-tight text-ink">
                    {r.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
                    {r.category}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 transition-colors group-hover:text-electric">
                    Read <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </CaseBlock>
        ) : null}
      </div>
    </article>
  );
}

function CaseBlock({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mt-20 lg:mt-28">
      <p className="kicker text-ink/40">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-ink lg:text-4xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </Reveal>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="kicker text-ink/40">{label}</dt>
      <dd className="mt-2 text-sm font-semibold text-ink">{value}</dd>
    </div>
  );
}

function Panel({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-ink/10 p-7">
      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink">
        {title}
      </h3>
      <p className="mt-4 leading-relaxed text-ink/70">{text}</p>
    </div>
  );
}
