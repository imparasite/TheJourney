"use client";

import { motion } from "motion/react";
import type { JourneyStop } from "@/data/content";
import { EASE_OUT } from "@/lib/motion";
import { CollegeIllustration } from "../illustrations/College";
import { HomeIllustration } from "../illustrations/Home";
import { OfficeIllustration } from "../illustrations/Office";
import { SchoolIllustration } from "../illustrations/School";
import { pctX, pctY, type MapLayout, type Pt, type Side } from "./geometry";

interface Props {
  stop: JourneyStop;
  index: number;
  at: Pt & { side: Side };
  layout: MapLayout;
  revealed: boolean;
  reduce: boolean;
}

function Illustration({ stop }: { stop: JourneyStop }) {
  const cls = "h-full w-full overflow-visible";
  const where = stop.place ? `${stop.title}, ${stop.place}` : stop.title;
  switch (stop.kind) {
    case "home":
      return <HomeIllustration className={cls} title={`Illustration: ${where}`} />;
    case "school":
      return <SchoolIllustration className={cls} variant={stop.schoolVariant} title={`Illustration: ${where}`} />;
    case "college":
      return <CollegeIllustration className={cls} title={`Illustration: ${where}`} />;
    case "office":
      return <OfficeIllustration className={cls} variant={stop.officeVariant} glow={stop.current} title={`Illustration: ${where}`} />;
  }
}

export function Stop({ stop, index, at, layout: L, revealed, reduce }: Props) {
  const isLeft = at.side === "left";
  const mobile = L.mode === "mobile";
  // On mobile (cardW = 0) the card fills the free space beside the illustration.
  // Left and right stops are mirror images, so the left stop's x works for both.
  const leftX = L.stops[0].x;
  const cardW = L.cardW || L.W - (leftX + L.size / 2 + L.cardGap) - 8;
  const cardEdge = isLeft ? at.x + L.size / 2 + L.cardGap : at.x - L.size / 2 - L.cardGap;
  const show = reduce || revealed;

  return (
    <li className="contents">
      {/* Illustration, centred a little above the route point so the road meets the ground */}
      <div
        className="absolute"
        style={{
          left: pctX(L, at.x),
          top: pctY(L, at.y),
          width: pctX(L, L.size),
          aspectRatio: "1",
          transform: "translate(-50%, -68%)",
        }}
      >
        {stop.current && (
          <span aria-hidden="true" className="absolute inset-[18%] rounded-full bg-ochre/40 motion-loop animate-pulse-ring" />
        )}
        <motion.div
          className="js-reveal relative h-full w-full"
          initial={reduce ? false : { opacity: 0, scale: 0.55, y: 18 }}
          animate={show ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.55, y: 18 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.8 }}
          style={{ transformOrigin: "50% 85%" }}
        >
          <Illustration stop={stop} />
        </motion.div>
      </div>

      {/* Handwritten label card */}
      <motion.div
        className="js-reveal absolute"
        style={{
          top: pctY(L, at.y),
          width: pctX(L, cardW),
          ...(isLeft ? { left: pctX(L, cardEdge) } : { right: pctX(L, L.W - cardEdge) }),
        }}
        initial={reduce ? false : { opacity: 0, x: isLeft ? -16 : 16 }}
        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -16 : 16 }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: show && !reduce ? 0.15 : 0 }}
      >
        <article
          className={`relative -translate-y-1/2 rounded-md bg-[#fffaf0]/95 shadow-[var(--shadow-paper)] ring-1 ring-ink/10 ${
            mobile ? "px-3 py-2.5" : "px-5 py-4"
          } ${index % 2 === 0 ? "rotate-[-1.2deg]" : "rotate-[1deg]"} ${stop.current ? "ring-2 ring-ochre/70" : ""}`}
        >
          {/* tape */}
          <span
            aria-hidden="true"
            className={`absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 bg-ochre/35 ${index % 2 ? "rotate-3" : "-rotate-2"}`}
          />
          <p className={`font-hand leading-none text-terracotta-deep ${mobile ? "text-lg" : "text-[1.4rem]"}`}>{stop.label}</p>
          <h3 className={`mt-1 font-serif font-semibold leading-tight text-ink ${mobile ? "text-base" : "text-xl"}`}>
            {stop.title}
            {stop.current && (
              <span className="relative ml-2 inline-flex translate-y-[-2px] items-center gap-1.5 rounded-full bg-terracotta-deep px-2 py-0.5 align-middle font-sans text-[0.65rem] font-bold uppercase tracking-wider text-paper">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="motion-loop absolute inline-flex h-full w-full animate-ping rounded-full bg-paper opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-paper" />
                </span>
                Now
              </span>
            )}
          </h3>
          {stop.place && <p className={`font-medium text-ink-soft ${mobile ? "text-[0.8rem]" : "text-[0.95rem]"}`}>{stop.place}</p>}
          {stop.period && (
            <p className={`mt-0.5 font-semibold uppercase tracking-wider text-sage-deep ${mobile ? "text-[0.65rem]" : "text-xs"}`}>
              {stop.period}
            </p>
          )}
          {stop.detail && (
            <p className={`mt-1.5 leading-snug text-ink-soft ${mobile ? "text-[0.78rem]" : "text-sm"}`}>{stop.detail}</p>
          )}
        </article>
      </motion.div>
    </li>
  );
}
