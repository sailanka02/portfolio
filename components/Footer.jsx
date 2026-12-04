"use client";

import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";

import TransitionLink from "./TransitionLink";
import { navLinks, site } from "@/data/site";

export default function Footer({ showCta = true }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent-2)_18%,transparent),transparent)]"
      />
      <div className="container relative py-20 xl:py-28">
        {showCta && (
          <>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Have a project or a role in mind?
            </p>
            <TransitionLink
              href="/contact"
              className="group mt-6 inline-flex items-end gap-4 font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-bold tracking-tighter"
            >
              <span>
                Let's build
                <br />
                <span className="text-gradient">something.</span>
              </span>
              <FiArrowUpRight className="mb-[0.1em] shrink-0 text-[0.6em] text-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:-translate-y-2" />
            </TransitionLink>

            <div className="mt-14 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 text-sm transition-colors hover:border-accent/60"
              >
                {site.email}
                <span className="text-muted transition-colors group-hover:text-accent">
                  {copied ? (
                    <FiCheck aria-label="Copied" />
                  ) : (
                    <FiCopy aria-label="Copy email" />
                  )}
                </span>
              </button>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
              >
                <FaGithub />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
              >
                <FaLinkedinIn />
              </a>
              <span aria-live="polite" className="text-sm text-accent">
                {copied ? "Email copied" : ""}
              </span>
            </div>
          </>
        )}

        <div
          className={
            showCta
              ? "mt-20 flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between"
              : "flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between"
          }
        >
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <TransitionLink
                key={link.path}
                href={link.path}
                className="capitalize transition-colors hover:text-ink"
              >
                {link.name}
              </TransitionLink>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
