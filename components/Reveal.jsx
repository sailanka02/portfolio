"use client";

import { motion } from "motion/react";

// Fades and lifts its content into place when it scrolls into view.
export default function Reveal({ as = "div", children, delay = 0, y = 28, className, ...props }) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
