import { site } from "@/data/site";

// repos that aren't projects (e.g. the profile README repo)
export const EXCLUDE = new Set([site.githubHandle.toLowerCase()]);

// Shape shared by the build-time fetch and the in-browser refresh.
export function summarizeRepos(repos) {
  const own = repos
    .filter((r) => !r.fork && !r.archived && !EXCLUDE.has(r.name.toLowerCase()))
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    }));
  return { repoCount: own.length, latest: own.slice(0, 5) };
}
