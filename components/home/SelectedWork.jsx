"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

import ProjectCover from "../ProjectCover";
import TransitionLink from "../TransitionLink";
import { projects as allProjects } from "@/data/projects";

const projects = allProjects.slice(0, 5);

const ease = [0.16, 1, 0.3, 1];

export default function SelectedWork() {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.4 });

  const onMove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };
  // snap to the cursor on entry instead of flying in from the corner
  const onEnter = (e) => {
    x.jump(e.clientX);
    y.jump(e.clientY);
    sx.jump(e.clientX);
    sy.jump(e.clientY);
  };

  return (
    <section className="container pt-28 pb-12 xl:pt-40 xl:pb-16">
      <div className="mb-14 flex items-end justify-between gap-6 xl:mb-20">
        <div>
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
            (Selected work)
          </p>
          <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-bold tracking-tighter">
            Things I've <span className="text-gradient">built</span>
          </h2>
        </div>
        <span className="hidden font-mono text-sm text-muted md:block">
          ({String(allProjects.length).padStart(2, "0")})
        </span>
      </div>

      <ul
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
        className="border-t border-line"
      >
        {projects.map((project, i) => (
          <motion.li
            key={project.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.06 }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="border-b border-line"
          >
            <TransitionLink
              href={`/work/${project.slug}`}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-4 py-8 xl:grid-cols-[80px_1fr_280px_auto] xl:py-10"
            >
              <span className="font-mono text-sm text-muted transition-colors duration-300 group-hover:text-accent">
                {project.num}
              </span>
              <span className="font-display text-[clamp(1.75rem,4.5vw,4rem)] leading-none font-bold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                {project.title}
              </span>
              <span className="col-span-3 hidden text-sm text-muted xl:col-span-1 xl:block">
                {project.tagline}
                <span className="mt-1 block font-mono text-xs text-muted/70">
                  {project.stack.join(" · ")}
                </span>
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary">
                <FiArrowUpRight className="text-xl" />
              </span>

              {/* inline image on touch / small screens */}
              <ProjectCover
                project={project}
                sizes="100vw"
                className="col-span-3 aspect-video rounded-2xl border border-line pointer-fine:hidden"
              />
            </TransitionLink>
          </motion.li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <TransitionLink
          href="/work"
          className="group inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 font-semibold transition-colors hover:border-accent/60"
        >
          View all projects
          <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </TransitionLink>
      </div>

      {/* floating preview that follows the cursor (mouse only) */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden pointer-fine:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ duration: 0.45, ease }}
              className="relative -mt-[130px] -ml-[190px] h-[260px] w-[380px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60"
            >
              <motion.div
                animate={{ y: `-${active * 100}%` }}
                transition={{ duration: 0.6, ease }}
                className="h-full"
              >
                {projects.map((project) => (
                  <ProjectCover
                    key={project.slug}
                    project={project}
                    sizes="380px"
                    className="h-full w-full"
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
