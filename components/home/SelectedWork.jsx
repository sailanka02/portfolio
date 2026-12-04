import { FiArrowRight } from "react-icons/fi";

import ProjectGallery from "../ProjectGallery";
import TransitionLink from "../TransitionLink";
import { projects } from "@/data/projects";

const featured = projects.slice(0, 5);

// Home-page version of the horizontal project gallery.
export default function SelectedWork() {
  return (
    <ProjectGallery
      projects={featured}
      headingLevel="h3"
      intro={
        <>
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
            (Selected work)
          </p>
          <h2 className="font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Things I've <span className="text-gradient">built.</span>
          </h2>
        </>
      }
      outro={
        <>
          <p className="font-display text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
            {projects.length - featured.length} more projects
          </p>
          <TransitionLink
            href="/work"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-ink px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent"
          >
            View all work
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </TransitionLink>
        </>
      }
    />
  );
}
