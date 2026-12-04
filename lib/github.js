import { site } from "@/data/site";
import { EXCLUDE, summarizeRepos } from "./github-shared";

const API = "https://api.github.com";
function headers() {
  const h = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" };
  // optional: set GITHUB_TOKEN at build time for a higher rate limit
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function get(path) {
  const res = await fetch(`${API}${path}`, { headers: headers(), cache: "force-cache" });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  return res.json();
}

// Fetched once at build time. Returns null if GitHub is unreachable so the
// section can be skipped instead of failing the build.
export async function getGitHubData() {
  try {
    const [user, repos] = await Promise.all([
      get(`/users/${site.githubHandle}`),
      get(`/users/${site.githubHandle}/repos?per_page=100&sort=pushed`),
    ]);
    const summary = summarizeRepos(repos);

    // language breakdown by bytes of code across original repos
    const own = repos.filter((r) => !r.fork && !EXCLUDE.has(r.name.toLowerCase()));
    const perRepo = await Promise.all(
      own.map((r) => get(`/repos/${r.full_name}/languages`).catch(() => ({})))
    );
    const totals = {};
    for (const langs of perRepo) {
      for (const [lang, bytes] of Object.entries(langs)) totals[lang] = (totals[lang] ?? 0) + bytes;
    }
    const sum = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 6).map(([name, bytes]) => ({ name, share: bytes / sum }));
    const rest = sorted.slice(6).reduce((a, [, b]) => a + b, 0);
    if (rest > 0) top.push({ name: "Other", share: rest / sum });

    return {
      ...summary,
      languages: top,
      languageCount: sorted.length,
      memberSince: new Date(user.created_at).getFullYear(),
      profileUrl: user.html_url,
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.warn("[github] skipping live section:", err.message);
    return null;
  }
}
