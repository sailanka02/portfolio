import { FiArrowUpRight, FiDownload } from "react-icons/fi";

import PageShell from "@/components/PageShell";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/Reveal";
import Timeline from "@/components/work/Timeline";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata = {
  title: "Work",
  description:
    "Work experience and selected projects: AI tools, real-time apps and internal platforms.",
};

export default function WorkPage() {
  return (
    <PageShell>
      {/* experience */}
      <section className="container">
        <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6 xl:mb-24">
          <div>
            <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              (Experience)
            </p>
            <h1 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.04em]">
              Where I've <span className="text-gradient">worked.</span>
            </h1>
          </div>
          <p className="font-mono text-sm text-muted">2023 → Present</p>
        </Reveal>
        <Timeline />
      </section>

      <ProjectGallery
        projects={projects}
        headingLevel="h3"
        className="pt-32 pb-24 xl:pt-48 xl:pb-32"
        intro={
          <>
            <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              (Projects · {String(projects.length).padStart(2, "0")})
            </p>
            <h2 className="font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
              Selected <span className="text-gradient">projects.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              AI tools, real-time apps and internal platforms. Swipe through and
              pick one to read how it was built.
            </p>
          </>
        }
        outro={
          <>
            <p className="font-display text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
              Want the full picture?
            </p>
            <div className="flex flex-col items-start gap-3">
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent"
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
          </>
        }
      />
    </PageShell>
  );
}
