"use client";

import { motion } from "motion/react";
import { workDetails } from "@/data/content";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { Reveal } from "./Reveal";

/**
 * Detail cards for the current job, as a timeline. The route stops for every
 * job live on the Journey map; this section sits right below it.
 */
export function Work() {
  return (
    <section data-nav="work" aria-labelledby="work-details-title" className="relative pb-24 pt-16 md:pt-24">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">
            {workDetails.company} · {workDetails.period}
          </p>
          <h3 id="work-details-title" className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {workDetails.heading}
          </h3>
        </Reveal>

        <ol className="relative mx-auto mt-14 max-w-6xl md:mt-20">
          {/* the timeline rail: a dashed ink line, like the route */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-0 border-l-2 border-dashed border-ink/30 md:left-1/2 md:-translate-x-1/2"
          />
          {workDetails.highlights.map((h, i) => {
            const right = i % 2 === 1;
            return (
              <li key={h.title} className="relative mb-10 pl-10 last:mb-0 md:mb-14 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
                {/* dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full bg-paper ring-2 ring-terracotta-deep md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-terracotta-deep" />
                </span>

                {/* the opposite side: a big hand-numbered marker (desktop only) */}
                <motion.div
                  aria-hidden="true"
                  className={`js-reveal hidden self-start pt-2 md:row-start-1 md:flex md:flex-col ${
                    right ? "md:col-start-1 md:items-end md:text-right" : "md:col-start-2 md:items-start"
                  }`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
                >
                  <span className="font-serif text-7xl font-semibold leading-none text-terracotta/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 max-w-[16rem] font-hand text-2xl leading-tight text-ink-soft">
                    ~ {h.note} ~
                  </span>
                </motion.div>

                <motion.article
                  className={`js-reveal relative rounded-2xl bg-[#fffaf0] p-6 shadow-[var(--shadow-paper)] ring-1 ring-ink/10 md:row-start-1 md:p-7 ${
                    right ? "md:col-start-2" : "md:col-start-1"
                  }`}
                  initial={{ opacity: 0, x: right ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.7, ease: EASE_OUT }}
                >
                  <h4 className="font-serif text-xl font-semibold text-ink md:text-2xl">{h.title}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{h.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {h.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink">
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 h-3.5 w-3.5 flex-none text-sage-deep">
                          <path d="M2 8.5 L6 12 L14 3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                  {h.link && (
                    <a
                      href={h.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-sage/25 px-4 py-1.5 text-sm font-semibold text-sage-deep transition-colors hover:bg-sage-deep hover:text-paper"
                    >
                      {h.link.label}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </motion.article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
