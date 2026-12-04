"use client";

import { useRef } from "react";

// Card with a border glow that follows the pointer.
export default function ServiceCard({ index, service }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 xl:p-10"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--x)_var(--y),color-mix(in_oklab,var(--color-accent)_14%,transparent),transparent_60%)]" />
      <div className="relative flex h-full flex-col">
        <span className="font-mono text-sm text-accent">0{index + 1}</span>
        <h3 className="mt-10 font-display text-3xl leading-tight font-bold tracking-tight xl:text-4xl">
          {service.title}
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{service.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-8">
          {service.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
