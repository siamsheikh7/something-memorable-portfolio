import type {
  ContributionsResponse,
  GitHubRepo,
  GitHubUser,
} from "@/types/github";
import { SITE } from "@/lib/site";

const GH_API = "https://api.github.com";
// Public mirror of github.com's contribution graph (the official REST API
// does not expose it). Failure is handled as an error state, never faked.
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}

export function fetchGitHubUser() {
  return getJSON<GitHubUser>(`${GH_API}/users/${SITE.github.user}`);
}

export function fetchGitHubRepos() {
  return getJSON<GitHubRepo[]>(
    `${GH_API}/users/${SITE.github.user}/repos?per_page=100&sort=pushed`
  );
}

export function fetchContributions() {
  return getJSON<ContributionsResponse>(
    `${CONTRIBUTIONS_API}/${SITE.github.user}`
  );
}

/** GitHub Linguist colors for the languages that actually show up in my repos. */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#663399",
  HTML: "#e34c26",
  Python: "#3572A5",
  Java: "#b07219",
  Shell: "#89e051",
  SCSS: "#c6538c",
  EJS: "#a91e50",
  PHP: "#4F5D95",
};
