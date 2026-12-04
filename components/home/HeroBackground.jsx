"use client";

import { useEffect, useRef } from "react";

// Animated gradient mesh + grid + grain. Pure CSS transforms (no blur
// filters, no WebGL) so it stays cheap; a spotlight follows the pointer.
export default function HeroBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [--mx:70%] [--my:30%]"
    >
      {/* gradient blobs */}
      <div className="absolute -top-[20%] -left-[10%] h-[80vh] w-[80vh] animate-blob-a rounded-full bg-[radial-gradient(closest-side,rgb(245_158_11/0.55),transparent)] will-change-transform" />
      <div className="absolute top-[10%] -right-[15%] h-[90vh] w-[90vh] animate-blob-b rounded-full bg-[radial-gradient(closest-side,rgb(239_68_68/0.38),transparent)] will-change-transform" />
      <div className="absolute -bottom-[30%] left-[25%] h-[85vh] w-[85vh] animate-blob-c rounded-full bg-[radial-gradient(closest-side,rgb(249_115_22/0.42),transparent)] will-change-transform" />

      {/* pointer spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx)_var(--my),rgb(251_191_36/0.14),transparent_60%)]" />

      {/* grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)] bg-size-[72px_72px]" />

      {/* grain */}
      <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />

      {/* fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-primary" />
    </div>
  );
}
