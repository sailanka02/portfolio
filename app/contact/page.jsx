import { FiArrowUpRight } from "react-icons/fi";

import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import LocalTime from "@/components/contact/LocalTime";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Sai Prashanth Lanka about roles, projects or collaborations.",
};

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "GitHub", value: `@${site.githubHandle}`, href: site.github, external: true },
  { label: "LinkedIn", value: "Sai Lanka", href: site.linkedin, external: true },
];

export default function ContactPage() {
  return (
    <PageShell showFooterCta={false}>
      <section className="container grid gap-20 xl:grid-cols-[1fr_1.1fr] xl:gap-24">
        <div className="flex flex-col">
          <Reveal>
            <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">(Contact)</p>
            <h1 className="font-display text-[clamp(4rem,12vw,10.5rem)] leading-[0.85] font-extrabold tracking-[-0.05em]">
              Let's
              <br />
              <span className="text-gradient">talk.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-md text-lg text-muted">
              Hiring, building something, or just want to swap ideas? Send a
              message and I'll reply within a couple of days.
            </p>
          </Reveal>

          <Reveal delay={0.14} as="ul" className="mt-12 border-t border-line">
            {links.map((link) => (
              <li key={link.label} className="border-b border-line">
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="w-24 shrink-0 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                    {link.label}
                  </span>
                  <span className="flex-1 truncate text-lg transition-colors group-hover:text-accent">
                    {link.value}
                  </span>
                  <FiArrowUpRight className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex items-center gap-3 font-mono text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            My local time: <LocalTime />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="xl:pt-24">
          <ContactForm />
        </Reveal>
      </section>
    </PageShell>
  );
}
