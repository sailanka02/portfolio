"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { stats } from "@/data/site";

function Counter({ value, prefix = "", suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="container pt-20 xl:pt-28">
      <dl className="grid grid-cols-2 border-y border-line xl:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-3 py-10 xl:py-14 ${
              i % 2 === 1 ? "pl-6 xl:pl-10" : "pr-6 xl:pr-10"
            } ${i > 0 ? "xl:border-l xl:border-line xl:pl-10" : ""} ${
              i % 2 === 1 ? "border-l border-line" : ""
            } ${i < 2 ? "border-b border-line xl:border-b-0" : ""}`}
          >
            <dd className="order-1 font-display text-6xl font-extrabold tracking-tighter xl:text-8xl">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </dd>
            <dt className="order-2 text-sm text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
