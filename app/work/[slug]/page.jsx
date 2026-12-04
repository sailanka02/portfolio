import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";

import PageShell from "@/components/PageShell";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";
import TransitionLink from "@/components/TransitionLink";
import { getProject, projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.tagline}. ${project.description}`,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageShell>
      <article className="container">
        <Reveal>
          <TransitionLink
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
            All work
          </TransitionLink>
        </Reveal>

        <header className="mt-10 grid gap-10 xl:mt-14 xl:grid-cols-[1fr_auto] xl:items-end">
          <div>
            <Reveal delay={0.05}>
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                {project.num} · {project.category}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
                {project.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl text-xl text-muted xl:text-2xl">
                {project.tagline}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent"
              >
                View live
                <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:border-accent/60"
              >
                <FiGithub /> Code
              </a>
            )}
          </Reveal>
        </header>

        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-3xl border border-line xl:mt-20">
            <ProjectCover project={project} sizes="(min-width: 1200px) 1200px, 100vw" priority className="absolute inset-0" />
          </div>
        </ViewTransition>

        <div className="mt-16 grid gap-14 xl:mt-24 xl:grid-cols-[280px_1fr] xl:gap-24">
          <Reveal as="aside" className="flex flex-col gap-8">
            <div>
              <h2 className="mb-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                Stack
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                Type
              </h2>
              <p>{project.category}</p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-14">
            <Reveal as="section">
              <h2 className="mb-5 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                Overview
              </h2>
              <p className="font-display text-2xl leading-snug font-medium tracking-tight xl:text-4xl">
                {project.description}
              </p>
            </Reveal>

            {project.highlights.length > 0 && (
              <section>
                <h2 className="mb-6 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                  What I built
                </h2>
                <ol className="border-t border-line">
                  {project.highlights.map((point, i) => (
                    <Reveal
                      as="li"
                      key={i}
                      delay={i * 0.05}
                      className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6 text-lg leading-relaxed text-ink/90"
                    >
                      <span className="font-mono text-sm text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {point}
                    </Reveal>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>

        {/* next project */}
        <TransitionLink
          href={`/work/${next.slug}`}
          className="group mt-28 block border-t border-line pt-10 xl:mt-40"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
            Next project
          </p>
          <div className="mt-4 flex items-center justify-between gap-6">
            <span className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none font-extrabold tracking-tighter transition-colors duration-500 group-hover:text-accent">
              {next.title}
            </span>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line text-2xl transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary xl:h-24 xl:w-24 xl:text-3xl">
              <FiArrowUpRight />
            </span>
          </div>
        </TransitionLink>
      </article>
    </PageShell>
  );
}
