"use client";

import { useRef } from "react";
import Image from "next/image";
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
  { text: "Sai Prashanth", className: "" },
  { text: "Lanka.", className: "text-accent" },
];

const facts = [
  ["Focus", "AI/ML · Data · Backend"],
  ["Certified", "Google Cloud ACE · AWS CCP"],
  ["Education", "B.S. Electronics Eng., Texas A&M '25"],
  ["Recognition", "Aggies Invent AI · 1st"],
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

      <motion.div
        style={{ y, opacity }}
        className="relative container grid gap-12 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-end xl:gap-20"
      >
        <div>
          <div className="hero-fade mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 py-1.5 pr-4 pl-2 text-xs text-muted backdrop-blur-md xl:mb-10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            Software Engineer at Macy's Tech
          </div>

          <h1 className="font-display text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.9] xl:text-[min(6.75vw,7.5rem)] font-extrabold tracking-[-0.045em]">
            {lines.map((line) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em] whitespace-nowrap">
                <SplitText text={line.text} className={line.className} charClassName="hero-char" />
              </span>
            ))}
          </h1>

          <div className="hero-fade mt-8 flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-muted xl:mt-10">
            <p>
              I'm a software engineer at <span className="text-ink">Macy's Tech</span>, where
              I'm the primary engineer on two enterprise ML models used by the Marketing, Paid
              Media, Direct Mail and Merchandising teams. I run their training and scoring
              pipelines on Vertex AI, PySpark and BigQuery, and automate the data work around
              them.
            </p>
            <p>
              Before that I built a RAG-based scam-detection system at{" "}
              <span className="text-ink">True Frontier</span> and an internal file-sharing
              platform at <span className="text-ink">UnitedHealth Group</span>. I studied
              Electronics Engineering at <span className="text-ink">Texas A&M</span>.
            </p>
          </div>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <TransitionLink
                href="/work"
                className="group inline-flex items-center gap-3 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 px-7 py-4 font-semibold text-primary shadow-[0_10px_40px_-10px_color-mix(in_oklab,var(--color-accent-2)_70%,transparent)] transition-shadow duration-500 hover:shadow-[0_14px_50px_-8px_color-mix(in_oklab,var(--color-accent-2)_90%,transparent)]"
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

        {/* photo + quick facts */}
        <div className="hero-fade flex flex-col gap-6 sm:flex-row sm:items-end xl:flex-col xl:items-stretch">
          <div className="group relative aspect-square w-full max-w-[340px] shrink-0 overflow-hidden rounded-3xl border border-line bg-surface sm:w-60 xl:w-full">
            <Image
              src="/assets/sai-lanka-headshot.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 75rem) 340px, (min-width: 40rem) 240px, 100vw"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          </div>
          <dl className="w-full divide-y divide-line border-y border-line">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-2.5 text-sm">
                <dt className="text-muted">{term}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-fade flex items-center justify-end border-t border-line pt-6 font-mono text-xs tracking-[0.18em] text-muted uppercase sm:justify-between xl:col-span-2">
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
