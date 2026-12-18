"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { projects, projectsIntro, type Project } from "@/data/content";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { fadeUp } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" data-nav="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{projectsIntro.eyebrow}</p>
          <h2 id="projects-title" className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            {projectsIntro.title}
          </h2>
          <p className="mt-4 text-lg text-ink-soft">{projectsIntro.text}</p>
        </Reveal>

        <RevealGroup as="ul" className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {projects.map((p) => (
            <motion.li key={p.title} variants={fadeUp} className="js-reveal" style={{ perspective: 1000 }}>
              <TiltCard project={p} />
            </motion.li>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function TiltCard({ project: p }: { project: Project }) {
  const reduce = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#fffaf0] shadow-[var(--shadow-paper)] ring-1 ring-ink/10 transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]"
    >
      <Cover kind={p.cover} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-ink">{p.title}</h3>
          {p.status === "coming-soon" && (
            <span className="flex-none rounded-full bg-ochre/30 px-2.5 py-1 font-hand text-base leading-none text-ink">coming soon</span>
          )}
        </div>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{p.description}</p>
        <ul className="mt-3 space-y-1 text-sm text-ink">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span aria-hidden="true" className="text-terracotta-deep">
                ~
              </span>
              {pt}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                {t}
              </li>
            ))}
          </ul>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-deep"
            >
              View<span className="sr-only"> {p.title}</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/** Simple illustrated gradient covers instead of screenshots. */
function Cover({ kind }: { kind: Project["cover"] }) {
  const bg: Record<Project["cover"], string> = {
    pdf: "linear-gradient(135deg,#f3d6c4,#d08060)",
    map: "linear-gradient(135deg,#d9e7d0,#7fa278)",
    rag: "linear-gradient(135deg,#dbe8ef,#6f97ad)",
    designer: "linear-gradient(135deg,#efe3cc,#b8a07a)",
    learning: "linear-gradient(135deg,#f6e6b8,#ddae52)",
  };
  return (
    <div className="relative aspect-[16/9] overflow-hidden" style={{ background: bg[kind] }} aria-hidden="true">
      <div className="paper-grain absolute inset-0 opacity-40 mix-blend-multiply" />
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
        {kind === "pdf" && (
          <g filter="url(#wc-edge)">
            <rect x="96" y="30" width="96" height="124" rx="4" fill="#fffaf0" transform="rotate(-8 144 92)" />
            <rect x="122" y="24" width="96" height="124" rx="4" fill="#fffaf0" />
            <rect x="136" y="44" width="56" height="6" rx="3" fill="#d08060" />
            {[60, 72, 84, 96, 108].map((y) => (
              <rect key={y} x="136" y={y} width={y === 96 ? 40 : 66} height="4" rx="2" fill="#33281f" opacity="0.3" />
            ))}
            <path d="M136 124 q20 -14 40 0 t40 0" stroke="#4f7a91" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="232" cy="120" r="16" fill="#ddae52" opacity="0.85" />
            <path d="M226 120 h12 M232 114 v12" stroke="#33281f" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {kind === "map" && (
          <g>
            <path
              filter="url(#wc-edge)"
              d="M140 22 L170 30 L178 50 L200 58 L214 80 L236 88 L226 104 L204 110 L196 132 L176 160 L160 150 L150 126 L132 112 L112 104 L102 82 L118 66 L124 44 Z"
              fill="#fffaf0"
              opacity="0.9"
            />
            {[
              [150, 60],
              [176, 84],
              [160, 108],
              [196, 96],
              [134, 88],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 1 ? 6 : 4} fill={i === 1 ? "#9c4a2f" : "#4d6b4a"} />
            ))}
            <path d="M150 60 L176 84 L160 108" stroke="#33281f" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          </g>
        )}
        {kind === "rag" && (
          <g>
            <rect x="60" y="40" width="120" height="76" rx="10" fill="#33281f" opacity="0.85" filter="url(#wc-edge)" />
            <path d="M110 64 L134 78 L110 92 Z" fill="#fffaf0" />
            {[0, 1, 2].map((i) => (
              <g key={i} filter="url(#wc-edge)">
                <rect x="196" y={36 + i * 30} width="72" height="22" rx="6" fill="#fffaf0" />
                <rect x="204" y={44 + i * 30} width={i === 1 ? 34 : 50} height="5" rx="2.5" fill="#4f7a91" />
              </g>
            ))}
            <path d="M180 78 C 188 78, 188 47, 196 47 M180 78 H196 M180 78 C 188 78, 188 107, 196 107" stroke="#fffaf0" strokeWidth="2" fill="none" />
            <rect x="60" y="126" width="120" height="5" rx="2.5" fill="#fffaf0" opacity="0.6" />
            <rect x="60" y="126" width="46" height="5" rx="2.5" fill="#d08060" />
          </g>
        )}
        {kind === "designer" && (
          <g>
            <g stroke="#33281f" strokeOpacity="0.18">
              {Array.from({ length: 15 }, (_, i) => (
                <path key={`v${i}`} d={`M${20 + i * 20} 0 V180`} />
              ))}
              {Array.from({ length: 9 }, (_, i) => (
                <path key={`h${i}`} d={`M0 ${10 + i * 20} H320`} />
              ))}
            </g>
            <g filter="url(#wc-edge)">
              <rect x="80" y="40" width="160" height="100" fill="#fffaf0" opacity="0.85" />
              <rect x="80" y="40" width="160" height="100" fill="none" stroke="#5e4d3f" strokeWidth="5" />
              <path d="M133 40 V140 M186 40 V140" stroke="#5e4d3f" strokeWidth="4" />
              <rect x="88" y="48" width="38" height="84" fill="#aecbd9" opacity="0.7" />
              <rect x="194" y="48" width="38" height="84" fill="#aecbd9" opacity="0.7" />
            </g>
            <path d="M80 154 H240 M80 150 v8 M240 150 v8" stroke="#9c4a2f" strokeWidth="1.5" />
            <text x="160" y="170" textAnchor="middle" fontSize="11" fill="#33281f" fontFamily="var(--font-caveat), cursive">
              2400 mm
            </text>
          </g>
        )}
        {kind === "learning" && (
          <g filter="url(#wc-edge)">
            <path d="M160 60 C 130 46, 96 46, 76 54 L76 140 C 96 132, 130 132, 160 146 Z" fill="#fffaf0" />
            <path d="M160 60 C 190 46, 224 46, 244 54 L244 140 C 224 132, 190 132, 160 146 Z" fill="#f3e9d6" />
            <path d="M160 60 V146" stroke="#5e4d3f" strokeWidth="2" />
            {[72, 84, 96, 108].map((y) => (
              <g key={y}>
                <rect x="92" y={y} width="52" height="4" rx="2" fill="#33281f" opacity="0.25" />
                <rect x="176" y={y} width="52" height="4" rx="2" fill="#33281f" opacity="0.25" />
              </g>
            ))}
            <path d="M228 28 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 Z" fill="#9c4a2f" opacity="0.8" />
          </g>
        )}
      </svg>
    </div>
  );
}
