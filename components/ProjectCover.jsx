import Image from "next/image";
import { cn } from "@/lib/utils";

const gradients = [
  "from-accent via-accent-2 to-accent-3",
  "from-accent-3 via-accent-2 to-accent",
  "from-accent-2 via-accent-3 to-[#064e3b]",
];

// Screenshot if the project has one, otherwise a generated typographic cover.
export default function ProjectCover({ project, sizes = "100vw", priority, className, imageClassName }) {
  return (
    <div className={cn("@container relative overflow-hidden bg-surface-2", className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between bg-linear-to-br p-[6%] text-primary",
            gradients[(Number(project.num) - 1) % gradients.length],
            imageClassName
          )}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(0_0_0/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.08)_1px,transparent_1px)] bg-size-[40px_40px]" />
          <div className="grain absolute inset-0 opacity-30 mix-blend-overlay" />
          <span className="relative font-mono text-xs tracking-[0.2em] uppercase opacity-70">
            {project.category}
          </span>
          <span className="relative font-display text-[clamp(2rem,7cqw,5rem)] leading-[0.9] font-extrabold tracking-tighter">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}
