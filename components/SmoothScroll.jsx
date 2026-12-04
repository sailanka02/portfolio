"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Keeps ScrollTrigger in sync with Lenis and resets scroll on navigation.
function ScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    lenis.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return null;
}

// Lenis smooth scrolling. Lenis runs its own requestAnimationFrame loop
// (autoRaf), so scrolling never depends on another component's timing.
export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={{ autoRaf: true, lerp: 0.12 }}>
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
