"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statement =
  "I like the hard parts of software: where AI, cloud and security meet. I built a RAG-powered scam-detection bot at True Frontier, raised test coverage to 90% at Macy's Tech, shipped an internal platform used daily at UnitedHealth Group, and I'm always building something on the side.";

const facts = [
  ["Focus", "AI · Cloud · Full-stack"],
  ["Certified", "AWS Cloud Practitioner"],
  ["Education", "B.S. EE, Texas A&M '25"],
  ["Recognition", "Aggies Invent AI · 1st"],
];

export default function About() {
  const root = useRef(null);

  // words brighten one by one as the paragraph scrolls through the viewport
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".about-word",
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".about-text",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="container py-28 xl:py-40">
      <p className="mb-10 font-mono text-xs tracking-[0.2em] text-accent uppercase">
        (About)
      </p>
      <div className="grid gap-14 xl:grid-cols-[1fr_340px] xl:gap-20">
        <p className="about-text font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.15] font-semibold tracking-tight">
          {statement.split(" ").map((word, i) => (
            <span key={i} className="about-word">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="flex flex-col gap-8">
          <div className="group relative aspect-square w-full max-w-[340px] overflow-hidden rounded-3xl border border-line bg-linear-to-br from-accent via-accent-2 to-accent-3">
            <Image
              src="/assets/photo.png"
              alt="Illustrated portrait of Sai Prashanth Lanka"
              fill
              sizes="340px"
              className="object-cover mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{term}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
