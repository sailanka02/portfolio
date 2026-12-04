"use client";

import { useEffect, useRef, ViewTransition } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

import ProjectCover from "./ProjectCover";
import TransitionLink from "./TransitionLink";

const MIN_SCALE = 0.84;
const MIN_OPACITY = 0.45;

const arrowBtn =
  "flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30";

// Horizontal project strip (Home and /work).
//
// A native horizontal scroller: it moves with a sideways trackpad swipe,
// Shift+wheel, touch swipe, mouse drag, the arrow buttons or the keyboard.
// Vertical scrolling passes straight through to the page. Cards snap to the
// centre; the centred card is full size and the others shrink and fade with
// their distance from it.
export default function ProjectGallery({ projects, intro, outro, headingLevel = "h2", className = "py-24 xl:py-32" }) {
  const Title = headingLevel;
  const scroller = useRef(null);
  const progressBar = useRef(null);
  const counter = useRef(null);
  const prevBtn = useRef(null);
  const nextBtn = useRef(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0, from: 0, dx: 0 });

  // Index of the card nearest the scroller's centre. Takes the element
  // explicitly: during a route change React clears the ref before effects
  // are cleaned up, so a queued frame can't rely on scroller.current.
  const centred = (el = scroller.current) => {
    if (!el) return { index: 0, list: [], mid: 0, width: 0 };
    const box = el.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    let index = 0;
    let best = Infinity;
    const list = [...el.querySelectorAll(".work-card")];
    list.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < best) {
        best = d;
        index = i;
      }
    });
    return { index, list, mid, width: box.width };
  };

  // centre card `index` (smoothly)
  const goTo = (index) => {
    const el = scroller.current;
    if (!el) return;
    const { list, mid } = centred(el);
    const target = list[Math.max(0, Math.min(list.length - 1, index))];
    if (!target) return;
    const r = target.getBoundingClientRect();
    el.scrollTo({ left: el.scrollLeft + r.left + r.width / 2 - mid, behavior: "smooth" });
  };
  const step = (dir) => goTo(centred().index + dir);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    let active = -1;

    const update = () => {
      frame = 0;
      if (!el.isConnected) return;
      const { index, list, mid, width } = centred(el);
      list.forEach((card) => {
        const r = card.getBoundingClientRect();
        // use the unscaled width so the scale doesn't feed back into itself
        const d = Math.abs(r.left + r.width / 2 - mid);
        const t = Math.min(d / (width * 0.6), 1);
        card.style.transform = `scale(${1 - (1 - MIN_SCALE) * t})`;
        card.style.opacity = String(1 - (1 - MIN_OPACITY) * t);
      });

      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${p})`;
      if (prevBtn.current) prevBtn.current.disabled = el.scrollLeft <= 2;
      if (nextBtn.current) nextBtn.current.disabled = el.scrollLeft >= max - 2;

      if (index !== active) {
        active = index;
        list.forEach((card, i) => card.toggleAttribute("data-active", i === index));
        if (counter.current) {
          counter.current.textContent = projects[Math.min(index, projects.length - 1)].num;
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Shift+wheel: one card per notch (Lenis would otherwise scroll the page)
    let lastStep = 0;
    const onWheel = (e) => {
      if (!e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      e.stopPropagation();
      const now = performance.now();
      if (now - lastStep < 350) return;
      lastStep = now;
      step(Math.sign(e.deltaY));
    };

    update();
    el.addEventListener("scroll", schedule, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      el.removeEventListener("wheel", onWheel);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  // click-and-drag with a mouse (touch and trackpads scroll natively)
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      left: scroller.current.scrollLeft,
      from: centred().index,
      dx: 0,
    };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = (d.dx = e.clientX - d.x);
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      scroller.current.setPointerCapture(e.pointerId);
      scroller.current.dataset.dragging = "";
    }
    if (d.moved) scroller.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const el = scroller.current;
    if (!el || !("dragging" in el.dataset)) return;
    // a short flick moves one card in the drag direction; a long drag lands
    // on whichever card is nearest. Snapping stays off until it settles.
    const { dx, from } = drag.current;
    const nearest = centred(el).index;
    const dir = dx < -40 ? 1 : dx > 40 ? -1 : 0;
    goTo(nearest === from ? from + dir : nearest);
    let done = false;
    const settle = () => {
      if (done) return;
      done = true;
      delete el.dataset.dragging;
    };
    el.addEventListener("scrollend", settle, { once: true });
    setTimeout(settle, 700);
  };
  // a drag shouldn't also count as a click on the card underneath
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section className={className}>
      {/* heading + controls */}
      <div className="container flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl">{intro}</div>
        <div className="flex items-center gap-3">
          <button ref={prevBtn} type="button" onClick={() => step(-1)} aria-label="Previous project" className={arrowBtn}>
            <FiArrowLeft />
          </button>
          <button ref={nextBtn} type="button" onClick={() => step(1)} aria-label="Next project" className={arrowBtn}>
            <FiArrowRight />
          </button>
        </div>
      </div>

      {/* the strip */}
      <div
        ref={scroller}
        data-lenis-prevent-horizontal
        tabIndex={0}
        role="region"
        aria-label="Projects. Use the arrow keys or swipe sideways to browse."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="mt-2 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-[9vw] py-16 [scrollbar-width:none] select-none focus-visible:outline-none md:mt-6 md:gap-8 md:px-[calc(50vw-min(28vw,380px))] pointer-fine:cursor-grab data-dragging:cursor-grabbing data-dragging:snap-none [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <TransitionLink
            key={project.slug}
            href={`/work/${project.slug}`}
            draggable={false}
            className="work-card group flex h-[min(64svh,620px)] w-[82vw] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow] duration-500 hover:border-accent/60 data-active:border-accent/40 data-active:shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--color-accent)_35%,transparent)] md:w-[min(56vw,760px)]"
          >
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div className="pointer-events-none relative flex-1 overflow-hidden">
                <ProjectCover
                  project={project}
                  sizes="(min-width: 768px) 56vw, 82vw"
                  className="absolute inset-0"
                  imageClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
              </div>
            </ViewTransition>
            <div className="flex items-end justify-between gap-4 p-5 md:p-6 xl:p-8">
              <div className="flex min-w-0 flex-col gap-2">
                <span className="truncate font-mono text-xs text-muted">
                  {project.num} · {project.category}
                </span>
                <Title className="font-display text-2xl leading-none font-bold tracking-tight md:text-3xl xl:text-5xl">
                  {project.title}
                </Title>
                <p className="text-sm text-muted xl:text-base">{project.tagline}</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary xl:h-14 xl:w-14">
                <FiArrowUpRight className="text-xl" />
              </span>
            </div>
          </TransitionLink>
        ))}

        {outro && (
          <div className="work-card flex h-[min(46svh,460px)] w-[82vw] shrink-0 snap-center flex-col justify-center gap-8 rounded-3xl border border-dashed border-line p-8 md:w-[min(34vw,460px)]">
            {outro}
          </div>
        )}
      </div>

      {/* progress + counter */}
      <div className="container flex items-center gap-6">
        <span className="font-mono text-xs text-muted tabular-nums">
          <span ref={counter} className="text-accent">
            {projects[0].num}
          </span>{" "}
          / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="h-px flex-1 bg-line">
          <div
            ref={progressBar}
            style={{ transform: "scaleX(0)" }}
            className="h-full origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
          />
        </div>
        <span className="hidden font-mono text-xs tracking-[0.2em] text-muted uppercase md:inline">
          Swipe or drag
        </span>
      </div>
    </section>
  );
}
