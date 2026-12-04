"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

import Reveal from "../Reveal";
import { summarizeRepos } from "@/lib/github-shared";
import { site } from "@/data/site";

const ease = [0.16, 1, 0.3, 1];
const CACHE_KEY = "gh-repos";
const CACHE_MS = 10 * 60 * 1000;

const languageColors = {
  Python: "#00ff99",
  HTML: "#00c2c7",
  JavaScript: "#00e5b0",
  TypeScript: "#5eead4",
  CSS: "#a7f3d0",
  "C#": "#34d399",
  PowerShell: "#0e7490",
  Other: "#52525b",
};
const colorFor = (lang) => languageColors[lang] ?? "#a1a1aa";

function timeAgo(iso, now) {
  const diff = (new Date(iso).getTime() - now) / 1000;
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
}

const shortDate = (iso) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(new Date(iso));

// "now" is null during prerender/hydration and the page-load time in the
// browser, so relative times never show stale build-time text.
let clientNow = null;
const noopSubscribe = () => () => {};
const getNow = () => (clientNow ??= Date.now());
const useNow = () => useSyncExternalStore(noopSubscribe, getNow, () => null);

// Relative time is only computed in the browser to avoid stale build-time text.
function When({ iso, now }) {
  return <span suppressHydrationWarning>{now ? timeAgo(iso, now) : shortDate(iso)}</span>;
}

export default function GitHubLive({ initial }) {
  const [data, setData] = useState(initial);
  const now = useNow();

  // refresh the repo list in the browser so "latest" stays current between deploys
  useEffect(() => {
    let cancelled = false;

    const apply = (repos) => {
      if (!cancelled) setData((d) => ({ ...d, ...summarizeRepos(repos) }));
    };

    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
      if (cached && Date.now() - cached.at < CACHE_MS) {
        apply(cached.repos);
        return () => {
          cancelled = true;
        };
      }
    } catch {}

    fetch(`https://api.github.com/users/${site.githubHandle}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((repos) => {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }));
        } catch {}
        apply(repos);
      })
      .catch(() => {}); // keep the build-time data

    return () => {
      cancelled = true;
    };
  }, []);

  const [current, ...recent] = data.latest;
  const counts = [
    { value: data.repoCount, label: "Original repos" },
    { value: data.languageCount, label: "Languages in use" },
    { value: data.memberSince, label: "On GitHub since" },
  ];

  return (
    <section className="container pt-28 pb-12 xl:pt-40 xl:pb-16">
      <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6 xl:mb-20">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Live from GitHub
          </p>
          <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-bold tracking-tighter">
            Recently <span className="text-gradient">shipping.</span>
          </h2>
        </div>
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-accent/60"
        >
          <FiGithub /> @{site.githubHandle}
          <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_1fr]">
        {/* currently building */}
        {current && (
          <Reveal className="h-full">
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-accent/50 xl:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-1/3 -right-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)] transition-transform duration-700 ease-out-expo group-hover:scale-125"
              />
              <div className="relative flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
                  Latest push
                </span>
                <span className="font-mono text-xs text-accent">
                  <When iso={current.pushedAt} now={now} />
                </span>
              </div>
              <div className="relative">
                <h3 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-extrabold tracking-tighter break-all">
                  {current.name}
                </h3>
                {current.description && (
                  <p className="mt-4 max-w-md text-muted">{current.description}</p>
                )}
                <div className="mt-6 flex items-center justify-between">
                  {current.language && (
                    <span className="flex items-center gap-2 text-sm">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorFor(current.language) }} />
                      {current.language}
                    </span>
                  )}
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary">
                    <FiArrowUpRight className="text-xl" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        )}

        {/* recent repos */}
        <Reveal delay={0.08} className="rounded-3xl border border-line bg-surface p-4 xl:p-6">
          <p className="px-4 pt-4 pb-2 font-mono text-xs tracking-[0.2em] text-muted uppercase">
            Recently updated
          </p>
          <ul>
            {recent.map((repo) => (
              <li key={repo.name} className="border-t border-line first:border-t-0">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl px-4 py-4 transition-colors hover:bg-surface-2"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold transition-colors group-hover:text-accent">
                      {repo.name}
                    </span>
                    <span className="mt-1 flex items-center gap-3 text-xs text-muted">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ background: colorFor(repo.language) }} />
                          {repo.language}
                        </span>
                      )}
                      <When iso={repo.pushedAt} now={now} />
                    </span>
                  </span>
                  <FiArrowUpRight className="shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* languages + counts */}
        <Reveal className="rounded-3xl border border-line bg-surface p-8 xl:col-span-2 xl:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
              Code by language
            </p>
            <p className="text-xs text-muted">Bytes of code across my original public repos</p>
          </div>
          <div className="mt-6 flex h-4 w-full overflow-hidden rounded-full bg-surface-2">
            {data.languages.map((lang, i) => (
              <motion.span
                key={lang.name}
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.share * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease, delay: 0.1 + i * 0.08 }}
                className="h-full border-r border-surface last:border-r-0"
                style={{ background: colorFor(lang.name) }}
                title={`${lang.name} ${(lang.share * 100).toFixed(1)}%`}
              />
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {data.languages.map((lang) => (
              <li key={lang.name} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorFor(lang.name) }} />
                {lang.name}
                <span className="font-mono text-muted">{(lang.share * 100).toFixed(1)}%</span>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {counts.map((c) => (
              <div key={c.label}>
                <dd className="font-display text-4xl font-extrabold tracking-tighter xl:text-6xl">
                  {c.value}
                </dd>
                <dt className="mt-2 text-sm text-muted">{c.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
