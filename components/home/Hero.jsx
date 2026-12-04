"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, useScroll, useTransform } from "motion/react";
import { FiArrowDown, FiArrowRight, FiDownload } from "react-icons/fi";

import HeroBackground from "./HeroBackground";
import SplitText from "../SplitText";
import Magnetic from "../Magnetic";
import TransitionLink from "../TransitionLink";
import { site } from "@/data/site";

gsap.registerPlugin(useGSAP);

const lines = [
  { text: "Building", className: "" },
  { text: "secure,", className: "text-accent" },
  { text: "scalable systems.", className: "" },
];

export default function Hero() {
  const root = useRef(null);
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const chars = gsap.utils.toArray(".hero-char");
      if (reduce) {
        gsap.set(chars, { y: 0 });
        gsap.set(".hero-fade", { opacity: 1, y: 0 });
        return;
      }
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(chars, { y: 0, duration: 1.2, stagger: 0.022 }, 0.1)
        .to(".hero-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.5);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-28 pb-10 xl:pb-14"
    >
      <HeroBackground />

      <motion.div style={{ y, opacity }} className="container relative">
        <div className="hero-fade mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 py-1.5 pr-4 pl-2 text-xs text-muted backdrop-blur-md xl:mb-10">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          Open to new opportunities
        </div>

        <h1 className="font-display text-[clamp(3.25rem,11.5vw,11rem)] leading-[0.88] font-extrabold tracking-[-0.045em]">
          {lines.map((line) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <SplitText
                text={line.text}
                className={line.className}
                charClassName="hero-char"
              />
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 xl:mt-14 xl:grid-cols-[1fr_auto] xl:items-end">
          <p className="hero-fade max-w-xl text-lg leading-relaxed text-muted xl:text-xl">
            I'm <span className="text-ink">{site.name}</span>, a software
            engineer working across AI, cloud, security and full-stack.
            Previously at{" "}
            <span className="text-ink">True Frontier</span>,{" "}
            <span className="text-ink">Macy's Tech</span> and{" "}
            <span className="text-ink">UnitedHealth Group</span>.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4">
            <Magnetic>
              <TransitionLink
                href="/work"
                className="group inline-flex items-center gap-3 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 px-7 py-4 font-semibold text-primary shadow-[0_10px_40px_-10px_rgb(249_115_22/0.7)] transition-shadow duration-500 hover:shadow-[0_14px_50px_-8px_rgb(249_115_22/0.9)]"
              >
                See my work
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </TransitionLink>
            </Magnetic>
            <Magnetic>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 px-7 py-4 font-semibold backdrop-blur-md transition-colors duration-300 hover:border-accent/60"
              >
                Résumé
                <FiDownload className="text-muted transition-colors group-hover:text-accent" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero-fade mt-14 flex items-center justify-end border-t sm:justify-between border-line pt-6 font-mono text-xs tracking-[0.18em] text-muted uppercase xl:mt-20">
          <span className="hidden sm:inline">{site.tagline}</span>
          <span className="flex items-center gap-2">
            Scroll
            <FiArrowDown className="animate-bounce text-accent" />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
