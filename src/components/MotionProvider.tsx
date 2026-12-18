"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

/** Framer Motion skips transform animations when the OS asks for reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  // Mark the page as hydrated so the CSS no-JS fallback in globals.css switches off.
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
