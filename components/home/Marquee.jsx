import { techStack } from "@/data/site";

// Infinite tech-stack ticker on a tilted amber band. Pure CSS animation.
export default function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Technologies I work with" className="relative z-10 -my-4 overflow-hidden py-10">
      <div className="-rotate-2 bg-linear-to-r from-accent via-accent-2 to-accent-3 py-4 shadow-[0_20px_60px_-20px_rgb(249_115_22/0.6)]">
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= techStack.length}
              className="flex items-center gap-8 pr-8 font-display text-2xl font-bold tracking-tight whitespace-nowrap text-primary uppercase xl:text-3xl"
            >
              {item}
              <span className="text-lg">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
