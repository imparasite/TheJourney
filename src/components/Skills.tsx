"use client";

import { motion } from "motion/react";
import { skillGroups, skillsIntro, type SkillGroup } from "@/data/content";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { Reveal } from "./Reveal";

const TINT: Record<SkillGroup["icon"], { bg: string; fg: string }> = {
  frontend: { bg: "bg-sky/35", fg: "text-sky-deep" },
  backend: { bg: "bg-sage/35", fg: "text-sage-deep" },
  database: { bg: "bg-ochre/30", fg: "text-[#7a5a1e]" },
  desktop: { bg: "bg-terracotta/25", fg: "text-terracotta-deep" },
  ai: { bg: "bg-plum/20", fg: "text-[#5e4463]" },
  tools: { bg: "bg-paper-shade/70", fg: "text-ink-soft" },
};

export function Skills() {
  return (
    <section id="skills" data-nav="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">{skillsIntro.eyebrow}</p>
          <h2 id="skills-title" className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            {skillsIntro.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <motion.div
              key={g.name}
              className="js-reveal rounded-2xl bg-[#fffaf0]/80 p-6 ring-1 ring-ink/10"
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_ONCE}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EASE_OUT, delay: (gi % 3) * 0.08, staggerChildren: 0.05, delayChildren: 0.2 },
                },
              }}
            >
              <h3 className="flex items-center gap-3 font-serif text-xl font-semibold text-ink">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TINT[g.icon].bg} ${TINT[g.icon].fg}`}>
                  <GroupIcon name={g.icon} />
                </span>
                {g.name}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <motion.li
                    key={s}
                    className={`js-reveal inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${TINT[g.icon].bg} text-ink`}
                    variants={{
                      hidden: { opacity: 0, scale: 0.85 },
                      show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE_OUT } },
                    }}
                  >
                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${TINT[g.icon].fg}`} />
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupIcon({ name }: { name: SkillGroup["icon"] }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "frontend":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 8h18M9 21h6M12 18v3" />
        </svg>
      );
    case "backend":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="7" rx="1.5" />
          <rect x="4" y="14" width="16" height="7" rx="1.5" />
          <path d="M8 6.5h.01M8 17.5h.01M12 10v4" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
          <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
        </svg>
      );
    case "desktop":
      return (
        <svg {...common}>
          <path d="M4 20l4-1 11-11-3-3L5 16z" />
          <path d="M14 6l3 3" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
          <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
        </svg>
      );
    case "tools":
      return (
        <svg {...common}>
          <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z" />
        </svg>
      );
  }
}
