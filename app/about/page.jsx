import Image from "next/image";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";

import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/about/ServiceCard";
import { awards, certifications, education, services, skills } from "@/data/about";
import { site } from "@/data/site";

export const metadata = {
  title: "About",
  description:
    "Services, skills and education of Sai Prashanth Lanka, a software engineer working on AI/ML, data platforms and backend systems.",
};

function SectionLabel({ children }) {
  return (
    <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent uppercase">
      ({children})
    </p>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      {/* intro */}
      <section className="container grid gap-14 xl:grid-cols-[1fr_380px] xl:items-end xl:gap-20">
        <div>
          <Reveal>
            <SectionLabel>About</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-[clamp(2.75rem,7vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
              <span className="whitespace-nowrap">Sai Prashanth</span>
              <br />
              <span className="text-gradient">Lanka.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted xl:text-xl">
              I studied Electronics Engineering at Texas A&M and now work as a
              software engineer at Macy's Tech, where I own production ML models
              and the pipelines that train and score them. Before that I built an
              AI scam-detection pipeline at True Frontier and an internal
              platform at UnitedHealth Group. I like problems where AI, data and
              backend systems overlap.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 px-7 py-4 font-semibold text-primary"
            >
              Download résumé <FiDownload />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 font-semibold transition-colors hover:border-accent/60"
            >
              LinkedIn <FiArrowUpRight />
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} y={40}>
          <div className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-3xl border border-line bg-surface">
            <Image
              src="/assets/sai-lanka-headshot.jpg"
              alt="Portrait of Sai Prashanth Lanka"
              fill
              priority
              sizes="380px"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          </div>
        </Reveal>
      </section>

      {/* education, certifications, awards */}
      <section className="container mt-32 grid gap-5 xl:mt-48 xl:grid-cols-3">
        <Reveal className="rounded-3xl border border-line bg-surface p-8 xl:col-span-1 xl:p-10">
          <SectionLabel>Education</SectionLabel>
          <h3 className="font-display text-3xl font-bold tracking-tight">{education.school}</h3>
          <p className="mt-2 text-accent">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">{education.focus}</p>
          <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted">
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="rounded-3xl border border-line bg-surface p-8 xl:p-10">
          <SectionLabel>Certifications</SectionLabel>
          <ul className="flex flex-col divide-y divide-line">
            {certifications.map((cert) => (
              <li key={cert} className="py-4 text-lg first:pt-0">
                {cert}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          delay={0.16}
          className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-accent/15 via-surface to-surface p-8 xl:p-10"
        >
          <SectionLabel>Recognition</SectionLabel>
          <ul className="flex flex-col divide-y divide-line">
            {awards.map((award) => (
              <li key={award.title} className="flex items-baseline justify-between gap-4 py-4 first:pt-0">
                <span className="text-lg">{award.title}</span>
                <span className="shrink-0 font-mono text-sm text-accent">{award.place}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* what I do */}
      <section className="container mt-32 xl:mt-48">
        <Reveal>
          <SectionLabel>What I do</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] font-bold tracking-tighter">
            Four areas I keep coming back to.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 2) * 0.08}>
              <ServiceCard index={i} service={service} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* skills */}
      <section className="container mt-32 xl:mt-48">
        <Reveal>
          <SectionLabel>Skills</SectionLabel>
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] font-bold tracking-tighter">
            Tools of the trade.
          </h2>
        </Reveal>
        <dl className="mt-14 border-t border-line">
          {skills.map((group, i) => (
            <Reveal
              key={group.group}
              delay={i * 0.04}
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <dt className="font-display text-xl font-semibold">{group.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
