"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  GitFork,
  LoaderCircle,
  Star,
  Users,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { formatDistanceToNow } from "date-fns";
import {
  fetchContributions,
  fetchGitHubRepos,
  fetchGitHubUser,
  LANGUAGE_COLORS,
} from "@/lib/github/queries";
import type { GitHubRepo } from "@/types/github";
import { compactNumber } from "@/lib/utils/format";
import { useSceneRef } from "@/hooks/use-scene";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils/cn";

type RepoTab = "top" | "recent";

/** Steel-toned zone fed by live GitHub data — loading, error and empty states included, never fabricated. */
export function GitHubSection() {
  const root = useSceneRef<HTMLElement>("github");
  const [tab, setTab] = useState<RepoTab>("top");

  const userQuery = useQuery({
    queryKey: ["github-user"],
    queryFn: fetchGitHubUser,
  });
  const reposQuery = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchGitHubRepos,
  });
  const contribQuery = useQuery({
    queryKey: ["github-contributions"],
    queryFn: fetchContributions,
    staleTime: 30 * 60 * 1000,
  });

  const repos = reposQuery.data;

  const shown = useMemo(() => {
    if (!repos) return [];
    const own = repos.filter((r) => !r.fork);
    const sorted =
      tab === "top"
        ? [...own].sort((a, b) => b.stargazers_count - a.stargazers_count)
        : [...own].sort(
            (a, b) =>
              new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
          );
    return sorted.slice(0, 6);
  }, [repos, tab]);

  const languages = useMemo(() => {
    if (!repos) return [];
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.fork || !r.language) continue;
      counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const list = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = list[0]?.[1] ?? 1;
    return list.map(([name, count]) => ({ name, count, share: count / max }));
  }, [repos]);

  const totalStars = useMemo(
    () => (repos ? repos.reduce((n, r) => n + r.stargazers_count, 0) : 0),
    [repos]
  );

  const contribTotal = useMemo(() => {
    if (!contribQuery.data) return null;
    return contribQuery.data.contributions.reduce((n, d) => n + d.count, 0);
  }, [contribQuery.data]);

  const loading = userQuery.isLoading || reposQuery.isLoading;
  const failed = userQuery.isError && reposQuery.isError;

  return (
    <section
      id="github"
      ref={root}
      className="relative text-zinc-100"
      aria-label="GitHub public work"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          index="05"
          label="GitHub"
          title="Public work, live data"
          sub="Straight from the GitHub API — if it can't be fetched, it says so instead of guessing."
          tone="dark"
        />

        {failed ? (
          <div className="rounded-2xl border border-white/10 bg-graphite-2/70 p-10 text-center">
            <p className="font-serif text-2xl italic text-zinc-300">
              GitHub data is unreachable right now.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fog">
              This is usually the unauthenticated API rate limit (60
              requests/hour) or a network hiccup. Nothing here is faked, so
              the section steps aside until real data returns.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  userQuery.refetch();
                  reposQuery.refetch();
                }}
                data-cursor
                className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet"
              >
                <LoaderCircle className="size-4" />
                Retry
              </button>
              <a
                href={SITE.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 hover:border-electric"
              >
                <SiGithub className="size-4" /> Open the profile instead
              </a>
            </div>
          </div>
        ) : loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-hidden>
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl border border-white/5 bg-graphite-2/50"
              />
            ))}
            <div className="h-72 animate-pulse rounded-xl border border-white/5 bg-graphite-2/50 sm:col-span-2 lg:col-span-4" />
          </div>
        ) : (
          <div className="space-y-12">
            {/* stat tiles */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile
                label="Public repositories"
                value={compactNumber(userQuery.data?.public_repos ?? 0)}
              />
              <StatTile
                label="Followers"
                value={compactNumber(userQuery.data?.followers ?? 0)}
                icon={<Users className="size-4 text-electric" />}
              />
              <StatTile
                label="Following"
                value={compactNumber(userQuery.data?.following ?? 0)}
              />
              <StatTile
                label="Stars earned"
                value={compactNumber(totalStars)}
                icon={<Star className="size-4 text-electric" />}
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* repositories */}
              <div className="lg:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-1 rounded-full border border-white/10 p-1">
                    {(
                      [
                        ["top", "Most starred"],
                        ["recent", "Recently pushed"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() => setTab(id)}
                        aria-pressed={tab === id}
                        className={cn(
                          "rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                          tab === id
                            ? "bg-electric text-white"
                            : "text-zinc-400 hover:text-white"
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <a
                    href={SITE.github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line hidden items-center gap-1.5 text-sm text-zinc-300 sm:inline-flex"
                  >
                    All repositories <ArrowUpRight className="size-4" />
                  </a>
                </div>

                <ul className="divide-y divide-white/5 rounded-xl border border-white/8 bg-graphite-2/60">
                  {shown.map((repo) => (
                    <RepoRow key={repo.id} repo={repo} />
                  ))}
                  {shown.length === 0 ? (
                    <li className="px-5 py-8 text-center text-sm text-fog">
                      No public repositories to list yet.
                    </li>
                  ) : null}
                </ul>
              </div>

              {/* languages + contributions */}
              <div className="space-y-8">
                <div className="rounded-xl border border-white/8 bg-graphite-2/60 p-6">
                  <h3 className="kicker mb-5 text-zinc-500">
                    Languages across public repos
                  </h3>
                  {languages.length === 0 ? (
                    <p className="text-sm text-fog">
                      Language data unavailable right now.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {languages.map((l) => (
                        <li key={l.name}>
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 text-zinc-300">
                              <span
                                className="size-2.5 rounded-full"
                                style={{
                                  background:
                                    LANGUAGE_COLORS[l.name] ?? "#8a8f9c",
                                }}
                              />
                              {l.name}
                            </span>
                            <span className="font-mono text-zinc-500">
                              {l.count} {l.count === 1 ? "repo" : "repos"}
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-electric"
                              style={{ width: `${Math.max(8, l.share * 100)}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-white/8 bg-graphite-2/60 p-6">
                  <h3 className="kicker mb-4 text-zinc-500">Contributions</h3>
                  {contribQuery.isError ? (
                    <p className="text-sm leading-relaxed text-fog">
                      Contribution data unavailable right now.
                    </p>
                  ) : contribQuery.isLoading ? (
                    <div className="h-24 animate-pulse rounded-md bg-white/5" />
                  ) : (
                    <>
                      <p className="mb-4 text-sm text-zinc-300">
                        <span className="font-semibold text-white">
                          {compactNumber(contribTotal ?? 0)}
                        </span>{" "}
                        contributions in the last year
                      </p>
                      <ContributionsGrid
                        days={contribQuery.data?.contributions ?? []}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function StatTile({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-graphite-2/60 p-6">
      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
        {icon}
        {label}
      </p>
      <p className="mt-2 font-display text-4xl font-extrabold text-zinc-50">
        {value}
      </p>
    </div>
  );
}

function RepoRow({ repo }: { repo: GitHubRepo }) {
  return (
    <li>
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        data-cursor
        className="block px-5 py-4 transition-colors hover:bg-white/[0.03]"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="truncate font-semibold text-zinc-100">
            {repo.name}
            {repo.archived ? (
              <span className="ml-2 rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                archived
              </span>
            ) : null}
          </span>
          <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <Star className="size-3.5" /> {compactNumber(repo.stargazers_count)}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="size-3.5" /> {compactNumber(repo.forks_count)}
            </span>
          </span>
        </div>
        {repo.description ? (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {repo.description}
          </p>
        ) : null}
        <p className="mt-2 flex items-center gap-3 font-mono text-[11px] text-zinc-500">
          {repo.language ? (
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ background: LANGUAGE_COLORS[repo.language] ?? "#8a8f9c" }}
              />
              {repo.language}
            </span>
          ) : null}
          <span>
            pushed {formatDistanceToNow(new Date(repo.pushed_at))} ago
          </span>
        </p>
      </a>
    </li>
  );
}

const LEVEL_COLORS = [
  "rgba(255,255,255,0.05)",
  "#1c3a6e",
  "#2b5cc0",
  "#4d7dff",
  "#8fb0ff",
];

function ContributionsGrid({ days }: { days: { date: string; count: number; level: number }[] }) {
  const weeks: (typeof days)[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return (
    <div
      className="flex gap-[3px] overflow-hidden"
      role="img"
      aria-label="Contribution activity over the last year"
    >
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((day) => (
            <span
              key={day.date}
              className="size-[9px] rounded-[2px]"
              style={{ background: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
