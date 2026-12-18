"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ending, profile } from "@/data/content";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { EASE_OUT } from "@/lib/motion";
import { PaperTexture } from "./illustrations/PaperTexture";

// The last stretch of road: comes in from the top, loops once, and curls into a flag.
const ROAD = "M500 0 C 500 120, 360 150, 380 250 S 620 330, 580 430 S 420 470, 450 400 S 560 380, 540 470 C 530 520, 500 540, 500 560";

export function TheEnd({ year }: { year: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = usePrefersReducedMotion();
  const on = inView || reduce;

  return (
    <section aria-labelledby="the-end-title" className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      {/* Painted paper */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-paper-deep/60" />
        <svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <g filter="url(#wc-wash)" opacity="0.6">
            <ellipse cx="160" cy="720" rx="360" ry="140" fill="#b9cdaa" />
            <ellipse cx="860" cy="740" rx="380" ry="150" fill="#a7c29d" />
            <ellipse cx="500" cy="120" rx="520" ry="160" fill="#f0c08a" opacity="0.6" />
            <circle cx="500" cy="660" r="90" fill="#e7a57e" opacity="0.55" />
          </g>
        </svg>
        <PaperTexture grain={0.4} />
      </div>

      <div ref={ref} className="shell relative flex flex-1 flex-col items-center justify-center pb-10 pt-6">
        {/* The road + flag */}
        <svg viewBox="0 0 1000 600" className="h-[34vh] w-full max-w-3xl md:h-[38vh]" aria-hidden="true" focusable="false">
          <defs>
            <mask id="end-road-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="600">
              <motion.path
                className="js-draw"
                d={ROAD}
                fill="none"
                stroke="#fff"
                strokeWidth="30"
                initial={reduce ? false : { pathLength: 0 }}
                animate={on ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </mask>
          </defs>
          <path d={ROAD} fill="none" stroke="#33281f" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
          <g mask="url(#end-road-mask)">
            <path d={ROAD} fill="none" stroke="#5e4d3f" strokeWidth="5" strokeDasharray="14 12" strokeLinecap="round" />
          </g>
          {/* flag */}
          <motion.g
            className="js-reveal"
            style={{ transformOrigin: "500px 560px", transformBox: "view-box" }}
            initial={reduce ? false : { opacity: 0, scale: 0.3 }}
            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
            transition={{ type: "spring", stiffness: 240, damping: 14, delay: reduce ? 0 : 1.7 }}
          >
            <ellipse cx="500" cy="562" rx="26" ry="6" fill="#33281f" opacity="0.15" />
            <path d="M500 562 V 470" stroke="#5e4d3f" strokeWidth="5" strokeLinecap="round" />
            <path d="M502 472 Q 540 462 566 482 Q 540 500 502 506 Z" fill="#d08060" filter="url(#wc-edge)" />
            <path d="M502 472 Q 540 462 566 482 Q 540 500 502 506" fill="none" stroke="#33281f" strokeWidth="2" strokeLinejoin="round" />
          </motion.g>
        </svg>

        {/* "The End" drawn by hand: stroke first, then ink fills in */}
        <h2 id="the-end-title" className="sr-only">
          {ending.title}
        </h2>
        <svg viewBox="0 0 800 220" className="-mt-4 w-full max-w-2xl overflow-visible" aria-hidden="true" focusable="false">
          <motion.text
            className="js-draw"
            x="400"
            y="160"
            textAnchor="middle"
            fontSize="170"
            style={{ fontFamily: "var(--font-great-vibes), cursive" }}
            stroke="#33281f"
            strokeWidth="1.6"
            strokeDasharray="1400"
            initial={reduce ? false : { strokeDashoffset: 1400, fillOpacity: 0 }}
            animate={on ? { strokeDashoffset: 0, fillOpacity: 1 } : { strokeDashoffset: 1400, fillOpacity: 0 }}
            fill="#33281f"
            transition={{
              strokeDashoffset: { duration: 2.6, ease: "easeInOut", delay: reduce ? 0 : 0.6 },
              fillOpacity: { duration: 1, ease: EASE_OUT, delay: reduce ? 0 : 2.6 },
            }}
          >
            {ending.title}
          </motion.text>
        </svg>

        <motion.p
          className="js-reveal mt-2 font-serif text-2xl italic text-ink-soft md:text-3xl"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: reduce ? 0 : 3.4 }}
        >
          {ending.subtitle}
        </motion.p>
      </div>

      <footer className="shell relative border-t border-ink/10 py-6 text-center text-sm text-ink-soft">
        <p>
          © {year} {profile.name} · {ending.builtWith}
          <span aria-hidden="true" className="font-hand text-base"> · made with paper & ink</span>
        </p>
      </footer>
    </section>
  );
}
