"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/data/about";

const ease = [0.16, 1, 0.3, 1];

export default function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative">
      {/* track + accent fill */}
      <div className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-line md:left-[207px]">
        <motion.div
          style={{ scaleY: fill }}
          className="h-full w-full origin-top bg-linear-to-b from-accent via-accent-2 to-accent-3"
        />
      </div>

      <ol className="flex flex-col gap-16 xl:gap-20">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            className="relative grid gap-3 pl-10 md:grid-cols-[180px_1fr] md:gap-14 md:pl-0"
          >
            {/* dot */}
            <motion.span
              initial={{ scale: 0.6, backgroundColor: "#1c1d21" }}
              whileInView={{ scale: 1, backgroundColor: "#00ff99" }}
              viewport={{ margin: "0px 0px -35% 0px" }}
              transition={{ duration: 0.4 }}
              className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border-2 border-primary ring-1 ring-line md:left-[201px]"
            />

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.7, ease }}
              className="font-mono text-sm text-muted md:pt-0.5 md:text-right"
            >
              {job.period}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.8, ease }}
              className="md:pl-6"
            >
              <h3 className="font-display text-3xl leading-tight font-bold tracking-tight xl:text-4xl">
                {job.company}
              </h3>
              <p className="mt-1 text-accent">{job.role}</p>
              {job.points.length > 0 && (
                <ul className="mt-5 flex max-w-3xl flex-col gap-3 text-muted">
                  {job.points.map((point, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
