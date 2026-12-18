"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerParent, VIEWPORT_ONCE } from "@/lib/motion";

type Tag = "div" | "ul" | "ol" | "section" | "article";

/** Fade/slide content in once when it scrolls into view. */
export function Reveal({
  children,
  className = "",
  variants = fadeUp,
  as = "div",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: Tag;
  delay?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={`js-reveal ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Comp>
  );
}

/** A parent that staggers its <RevealItem> children when it scrolls into view. */
export function RevealGroup({
  children,
  className = "",
  as = "div",
  stagger = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
  delay?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEWPORT_ONCE} variants={staggerParent(stagger, delay)}>
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className = "",
  variants = fadeUp,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp className={`js-reveal ${className}`} variants={variants}>
      {children}
    </Comp>
  );
}
