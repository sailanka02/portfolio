"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useLenis } from "lenis/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import TransitionLink from "./TransitionLink";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1];

export default function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  // hide on scroll down, reveal on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 160 && !open);
  });

  // close the mobile menu after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const section = "/" + (pathname.split("/")[1] ?? "");
  const active = hovered ?? section;

  return (
    <>
      <motion.header
        style={{ viewTransitionName: "site-header" }}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled && !open
              ? "border-b border-line bg-primary/70 backdrop-blur-xl"
              : "border-b border-transparent"
          )}
        >
          <div className="container flex h-18 items-center justify-between xl:h-20">
            <TransitionLink
              href="/"
              className="font-display text-xl font-bold tracking-tight xl:text-2xl"
            >
              {site.shortName}
              <span className="text-accent">.</span>
            </TransitionLink>

            {/* desktop nav */}
            <nav
              className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 backdrop-blur-md xl:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {navLinks.map((link) => {
                const isActive = link.path === section;
                return (
                  <TransitionLink
                    key={link.path}
                    href={link.path}
                    onMouseEnter={() => setHovered(link.path)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors duration-300",
                      link.path === active ? "text-primary" : "text-muted hover:text-ink"
                    )}
                  >
                    {link.path === active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.name}
                  </TransitionLink>
                );
              })}
            </nav>

            <TransitionLink
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-accent xl:inline-flex"
            >
              Let's talk
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </TransitionLink>

            {/* mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/70 backdrop-blur-md xl:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-5 rounded bg-ink transition-all duration-300",
                    open ? "top-1.25 rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-5 rounded bg-ink transition-all duration-300",
                    open ? "top-1.25 -rotate-45" : "top-2.5"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 36px)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 flex flex-col bg-surface px-6 pt-28 pb-10 xl:hidden"
            data-lenis-prevent
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-1/4 -right-1/4 h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent)_25%,transparent),transparent_65%)]"
            />
            <nav className="relative flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((link, i) => (
                <div key={link.path} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                  >
                    <TransitionLink
                      href={link.path}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-baseline gap-4 font-display text-5xl font-bold capitalize tracking-tight sm:text-6xl",
                        link.path === section ? "text-gradient" : "text-ink"
                      )}
                    >
                      <span className="font-mono text-sm font-normal text-muted">
                        0{i + 1}
                      </span>
                      {link.name}
                    </TransitionLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="relative flex items-center justify-between border-t border-line pt-6"
            >
              <a href={`mailto:${site.email}`} className="text-sm text-muted">
                {site.email}
              </a>
              <div className="flex gap-3">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
                >
                  <FaGithub />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
