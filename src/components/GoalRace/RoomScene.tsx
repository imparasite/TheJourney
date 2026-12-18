"use client";

import { AnimatePresence, motion } from "motion/react";
import type { RaceStage } from "@/data/content";
import { goalRace } from "@/data/content";
import { AnimatedRunner, CHALK, Figure, GOLD, NIGHT } from "./Runner";
import { LEG, pose } from "./pose";

const FLOOR = 520;
const DIM = "#8a857c";
const chalk = { fill: "none", stroke: CHALK, strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Where the camera looks on small screens (the scene is cropped to a portrait frame there). */
const FOCUS: Record<Exclude<RaceStage, "race">, number> = { sleep: 380, knock: 740, snooze: 520, open: 820 };

const standing = pose(0, 0, 178);

export function RoomScene({ stage, compact }: { stage: Exclude<RaceStage, "race">; compact: boolean }) {
  const knocking = stage === "knock" || stage === "snooze";
  const doorOpen = stage === "open";
  const asleep = !doorOpen;

  return (
    <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="room-glow">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.g
        initial={false}
        animate={{ x: compact ? 600 - FOCUS[stage] : 0 }}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      >
        <g filter="url(#wc-ink)">
          {/* floor / ground: one long line, like the sketch */}
          <path d={`M40 ${FLOOR} L1160 ${FLOOR + 2}`} {...chalk} strokeWidth="2" />

          {/* room outline */}
          <path d="M110 520 L110 150 L700 150 L700 290" {...chalk} />
          <path d="M700 150 L700 140" {...chalk} />

          {/* window with a late-morning sun */}
          <rect x="190" y="205" width="130" height="95" rx="3" {...chalk} />
          <path d="M255 205 V300 M190 252 H320" {...chalk} strokeWidth="1.6" />
          <circle cx="292" cy="232" r="14" fill={GOLD} opacity="0.85" />
          <path d="M292 210 v-6 M314 232 h6 M307 216 l4 -4" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />

          {/* wall clock: way past wake-up time */}
          <circle cx="520" cy="232" r="27" {...chalk} />
          <path d="M520 232 L520 214 M520 232 L533 240" {...chalk} strokeWidth="2.2" />
          <text x="520" y="285" textAnchor="middle" fontSize="16" fill={DIM} fontFamily="var(--font-caveat), cursive">
            11:40 am
          </text>

          {/* bed */}
          <path d="M215 520 L215 395 M215 455 L565 455 L565 520 M215 478 L565 478" {...chalk} />
          <ellipse cx="262" cy="446" rx="34" ry="11" {...chalk} strokeWidth="2.2" />
        </g>

        {/* sleeping me + blanket */}
        <AnimatePresence>
          {asleep && (
            <motion.g key="sleeper" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <path d="M282 455 C 300 420, 360 418, 420 426 C 470 432, 520 430, 560 455" {...chalk} filter="url(#wc-ink)" />
              <circle cx="262" cy="430" r="15" fill={NIGHT} stroke={CHALK} strokeWidth="3" />
              {/* Zzz */}
              {[0, 1, 2].map((i) => (
                <motion.text
                  key={i}
                  x={288 + i * 16}
                  y={400 - i * 18}
                  fontSize={18 + i * 6}
                  fill={CHALK}
                  fontFamily="var(--font-caveat), cursive"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 1, 0], y: [0, -24] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
                >
                  z
                </motion.text>
              ))}
            </motion.g>
          )}
        </AnimatePresence>
        {!asleep && <path d="M282 455 C 330 446, 480 446, 560 455" {...chalk} opacity="0.6" />}

        {/* "5 more minutes…" */}
        <AnimatePresence>
          {stage === "snooze" && (
            <motion.g
              key="snooze"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ originX: 0, originY: 1 }}
            >
              <path d="M300 330 h190 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-150 l-26 22 l4 -22 h-18 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12 z" {...chalk} fill={NIGHT} strokeWidth="2" />
              <text x="398" y="368" textAnchor="middle" fontSize="24" fill={CHALK} fontFamily="var(--font-caveat), cursive">
                {goalRace.sounds.snooze}
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* the door */}
        <g filter="url(#wc-ink)">
          <rect x="640" y="290" width="120" height="230" rx="2" {...chalk} />
        </g>
        <motion.rect
          x="646"
          y="296"
          width="108"
          height="224"
          fill="#1d1c1a"
          stroke={CHALK}
          strokeWidth="2"
          style={{ originX: 0 }}
          initial={false}
          animate={{ scaleX: doorOpen ? 0.14 : 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {!doorOpen && <circle cx="740" cy="410" r="4" fill={CHALK} />}

        {/* outside: a few stars */}
        <g fill={CHALK} opacity="0.5">
          {[
            [820, 180],
            [930, 150],
            [1050, 200],
            [1120, 140],
            [980, 250],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
          ))}
        </g>

        {/* Success at the door, knocking */}
        <AnimatePresence>
          {!doorOpen && (
            <motion.g key="success-door" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <g transform={`translate(812 ${FLOOR - LEG}) scale(-1 1)`}>
                <Figure p={standing} head="diamond" color={CHALK} glowId="room-glow" />
                <motion.path
                  d="M1 -40 L20 -50 L36 -62"
                  {...chalk}
                  strokeWidth="3.4"
                  animate={knocking ? { x: [0, 6, 0, 6, 0] } : { x: 0 }}
                  transition={knocking ? { duration: 0.7, repeat: Infinity, repeatDelay: 0.5 } : undefined}
                />
              </g>
              <text x="812" y="338" textAnchor="middle" fontSize="20" fill={GOLD} fontFamily="var(--font-fraunces), serif" fontWeight="600">
                {goalRace.labels.success}
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* khat! khat! */}
        {knocking &&
          [0, 1].map((i) => (
            <motion.text
              key={`k${i}`}
              x={668 + i * 36}
              y={372 + i * 44}
              fontSize={stage === "snooze" ? 24 : 30}
              fill={GOLD}
              fontFamily="var(--font-caveat), cursive"
              fontWeight="700"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.15, 1] }}
              transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 0.5, delay: i * 0.25 }}
              style={{ originX: 0.5, originY: 0.5 }}
            >
              {goalRace.sounds.knock}
            </motion.text>
          ))}

        {/* Door open: me at the door, Success walking away */}
        <AnimatePresence>
          {doorOpen && (
            <motion.g key="me-door" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <g transform={`translate(700 ${FLOOR - LEG})`}>
                <Figure p={standing} head="circle" />
                <path d="M1 -40 L24 -44 L46 -46" {...chalk} strokeWidth="3.4" />
              </g>
              <text x="700" y="335" textAnchor="middle" fontSize="20" fill={CHALK} fontFamily="var(--font-fraunces), serif" fontWeight="600">
                {goalRace.labels.me}
              </text>
              <motion.text
                x="740"
                y="372"
                fontSize="28"
                fill={CHALK}
                fontFamily="var(--font-caveat), cursive"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.4 }}
              >
                {goalRace.sounds.wait}
              </motion.text>
            </motion.g>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {doorOpen && (
            <motion.g
              key="success-leaving"
              initial={{ x: 812 }}
              animate={{ x: 1340 }}
              transition={{ duration: 3.8, ease: [0.4, 0, 0.8, 0.6] }}
            >
              <g transform={`translate(0 ${FLOOR - LEG})`}>
                <AnimatedRunner head="diamond" glowId="room-glow" cadence={7} stride={0.55} />
              </g>
              <text x="0" y="335" textAnchor="middle" fontSize="20" fill={GOLD} fontFamily="var(--font-fraunces), serif" fontWeight="600">
                {goalRace.labels.success}
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.g>
    </svg>
  );
}
