"use client";

import { useRef, ViewTransition } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";

import ProjectCover from "../ProjectCover";
import TransitionLink from "../TransitionLink";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function WorkGallery() {
  const section = useRef(null);
  const track = useRef(null);
  const progress = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // desktop: pin the section and translate the track sideways
      mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;

        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });

        // subtle parallax on each cover while it crosses the screen
        gsap.utils.toArray(".work-cover").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      ref={section}
      className="relative overflow-hidden lg:flex lg:h-svh lg:flex-col lg:justify-center"
    >
      <div
        ref={track}
        className="flex flex-col gap-8 px-5 pt-28 pb-8 will-change-transform lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:px-[6vw] lg:pt-20 lg:pb-0"
      >
        {/* intro panel */}
        <div className="flex shrink-0 flex-col justify-between gap-10 lg:h-[68vh] lg:w-[38vw]">
          <div>
            <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              (Work · {String(projects.length).padStart(2, "0")})
            </p>
            <h1 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.04em]">
              Selected
              <br />
              <span className="text-gradient">projects.</span>
            </h1>
          </div>
          <div className="flex flex-col gap-6">
            <p className="max-w-sm text-lg text-muted">
              AI tools, real-time apps and internal platforms. Pick one to read
              how it was built.
            </p>
            <span className="hidden items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase lg:flex">
              Scroll
              <FiArrowRight className="text-accent" />
            </span>
          </div>
        </div>

        {projects.map((project) => (
          <TransitionLink
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group flex shrink-0 flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-accent/50 lg:h-[68vh] lg:w-[min(46vw,620px)]"
          >
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:flex-1">
                <ProjectCover
                  project={project}
                  sizes="(min-width: 960px) 46vw, 100vw"
                  className={
                    project.image
                      ? "work-cover absolute -inset-x-[8%] inset-y-0"
                      : "absolute inset-0"
                  }
                  imageClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
              </div>
            </ViewTransition>
            <div className="flex items-end justify-between gap-6 p-6 xl:p-8">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-muted">
                  {project.num} · {project.category}
                </span>
                <h2 className="font-display text-3xl leading-none font-bold tracking-tight xl:text-4xl">
                  {project.title}
                </h2>
                <p className="text-sm text-muted">{project.tagline}</p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary">
                <FiArrowUpRight className="text-xl" />
              </span>
            </div>
          </TransitionLink>
        ))}

        {/* closing panel */}
        <div className="flex shrink-0 flex-col justify-center gap-8 rounded-3xl border border-dashed border-line p-8 lg:h-[68vh] lg:w-[30vw]">
          <p className="font-display text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
            Want the full picture?
          </p>
          <div className="flex flex-col items-start gap-3">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent"
            >
              Résumé <FiDownload />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
            >
              More on GitHub <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      {/* progress bar (desktop) */}
      <div className="absolute inset-x-[6vw] bottom-8 hidden h-px bg-line lg:block">
        <div
          ref={progress}
          className="h-full origin-left scale-x-0 bg-linear-to-r from-accent via-accent-2 to-accent-3"
        />
      </div>
    </section>
  );
}
