"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profile } from "@/data/content";
import { asset } from "@/lib/asset";
import { EASE_OUT, fadeUp, staggerParent } from "@/lib/motion";
import { PaperTexture } from "./illustrations/PaperTexture";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-dvh items-center overflow-hidden pb-24 pt-28 md:pt-24"
    >
      <PaperTexture grain={0.3} />

      <div className="shell relative grid items-center gap-14 md:grid-cols-[1.15fr_1fr] md:gap-12 xl:gap-20">
        {/* Text column */}
        <motion.div initial="hidden" animate="show" variants={staggerParent(0.12, 0.15)} className="order-2 md:order-1">
          <motion.p variants={fadeUp} className="js-reveal font-hand text-2xl text-terracotta-deep md:text-3xl">
            {profile.greeting}
            <span aria-hidden="true" className="ml-1 inline-block">
              ✿
            </span>
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="js-reveal mt-3 font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {profile.headline}
          </motion.h1>

          <motion.figure variants={fadeUp} className="js-reveal mt-8 max-w-xl">
            <blockquote className="relative font-serif text-[1.35rem] italic leading-snug text-ink sm:text-2xl md:text-[1.9rem]">
              <span aria-hidden="true" className="absolute -left-5 -top-3 font-serif text-5xl text-terracotta/60">
                “
              </span>
              <p className="relative inline-block">
                {/* The formula is read aloud as a sentence for screen readers. */}
                <span aria-hidden="true" className="whitespace-nowrap tracking-wide">
                  {profile.quote}
                </span>
                <span className="sr-only">
                  For every x: if x is an investment and x has no future, then do not continue x.
                </span>
                {/* Hand-drawn underline, drawn in after the text appears */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="mt-1 block h-4 w-full overflow-visible text-terracotta"
                >
                  <motion.path
                    className="js-draw"
                    d="M3 13 C 40 5, 80 16, 120 10 S 200 4, 240 11 S 285 13, 297 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter="url(#wc-ink)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 1.0, ease: EASE_OUT }}
                  />
                </svg>
              </p>
            </blockquote>
            <figcaption className="mt-3">
              <dl className="flex flex-wrap gap-2" aria-label="Legend">
                {profile.quoteLegend.map((l) => (
                  <div
                    key={l.symbol}
                    className="flex items-baseline gap-1.5 rounded-full bg-[#fffaf0]/80 px-3 py-1 text-sm ring-1 ring-ink/10"
                  >
                    <dt className="font-serif font-semibold italic text-terracotta-deep">{l.symbol}</dt>
                    <dd className="text-ink-soft">{l.meaning}</dd>
                  </div>
                ))}
              </dl>
              {profile.quoteMeaning && (
                <p className="mt-2 font-hand text-xl leading-snug text-ink-soft">~ {profile.quoteMeaning} ~</p>
              )}
              {profile.quoteAuthor && <p className="mt-1 font-hand text-xl text-ink-soft">{profile.quoteAuthor}</p>}
            </figcaption>
          </motion.figure>

          <motion.p variants={fadeUp} className="js-reveal mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-sage-deep">
            {profile.role}
          </motion.p>

          <motion.div variants={fadeUp} className="js-reveal mt-8 flex flex-wrap gap-3">
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta-deep px-6 py-3 font-semibold text-paper shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              View my journey
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-ink/70 px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Photo column */}
        <motion.div
          className="js-reveal relative order-1 mx-auto w-[min(78vw,24rem)] md:order-2 md:w-full md:max-w-[28rem]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
        >
          <div className="motion-loop animate-float">
            <PaintedFrame />
            <div
              className="relative aspect-[4/5] overflow-hidden shadow-[var(--shadow-lift)]"
              style={{ borderRadius: "46% 54% 42% 58% / 52% 38% 62% 48%" }}
            >
              <Image
                src={asset(profile.photo)}
                alt={profile.photoAlt}
                fill
                priority
                sizes="(min-width: 768px) 28rem, 78vw"
                className="object-cover"
              />
              <div className="paper-grain pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply" aria-hidden="true" />
            </div>
          </div>
          <p
            aria-hidden="true"
            className="absolute -bottom-4 left-2 -rotate-6 font-hand text-2xl text-ink-soft md:-left-6"
          >
            that&apos;s me ↗
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#journey"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-ink-soft"
        aria-label="Scroll to the journey"
      >
        <span className="font-hand text-xl">scroll</span>
        <svg aria-hidden="true" width="18" height="34" viewBox="0 0 18 34" className="motion-loop animate-cue">
          <path d="M9 2 V 28 M3 22 L9 30 L15 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" />
        </svg>
      </a>
    </section>
  );
}

/** Watercolour blobs behind the portrait. */
function PaintedFrame() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 480"
      className="pointer-events-none absolute -inset-[14%] h-[128%] w-[128%] overflow-visible"
    >
      <g filter="url(#wc-wash)">
        <path d="M70 120 C 120 30, 300 20, 350 120 S 390 380, 280 440 S 40 450, 40 320 S 20 200, 70 120 Z" fill="#aecbd9" opacity="0.55" />
        <path d="M110 80 C 200 40, 330 90, 340 200 S 300 400, 200 410 S 60 330, 80 220 S 60 110, 110 80 Z" fill="#9db596" opacity="0.45" />
        <circle cx="320" cy="90" r="50" fill="#ddae52" opacity="0.55" />
        <ellipse cx="90" cy="410" rx="80" ry="40" fill="#d08060" opacity="0.35" />
      </g>
      <g fill="none" stroke="#33281f" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" filter="url(#wc-ink)">
        <path d="M30 150 C 30 80, 100 30, 180 28" />
        <path d="M372 300 C 380 380, 320 450, 240 456" />
        <path d="M338 58 l 8 -14 M 352 72 l 14 -6 M 300 46 l -2 -16" />
      </g>
    </svg>
  );
}
