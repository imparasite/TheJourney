"use client";

import { useEffect, useRef, type RefObject } from "react";
import { goalRace } from "@/data/content";
import { AnimatedRunner, CHALK, GOLD } from "./Runner";
import { LEG } from "./pose";
import { raceSound } from "./sound";

const GROUND = 470;
const HIP = GROUND - LEG;
const DIM = "#8a857c";
const GOOD = "#c9a852"; // signposts that bring me closer
const BAD = "#b9705c"; // signposts that push me back
const WORLD_SPEED = 300; // px per second the world scrolls past
const POST_GAP = 700;
const POSTS = 3;
/** 10 px on screen = 1 metre on the gap counter. */
const PX_PER_M = 10;
const MIN_GAP = 80; // never quite caught… yet
const MAX_GAP = 480;
const START_GAP = 300;

const SIGNS = goalRace.milestones;
const signAt = (idx: number) => SIGNS[((idx % SIGNS.length) + SIGNS.length) % SIGNS.length];

interface Props {
  compact: boolean;
  still: boolean;
  /** true while the visitor holds "Run faster" */
  sprintRef: RefObject<boolean>;
  dayRef: RefObject<HTMLSpanElement | null>;
  gapRef: RefObject<HTMLSpanElement | null>;
  onSpurt: () => void;
}

/** A periodic hill line, two periods long, so it can scroll forever. */
const HILLS = (() => {
  let d = "M0 300";
  for (let x = 0; x <= 2400; x += 40) {
    const y = 300 - 26 * Math.sin((x / 1200) * Math.PI * 2) - 14 * Math.sin((x / 400) * Math.PI * 2) - 10;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d;
})();

export function RaceScene({ compact, still, sprintRef, dayRef, gapRef, onSpurt }: Props) {
  const meG = useRef<SVGGElement>(null);
  const successG = useRef<SVGGElement>(null);
  const meTrail = useRef<SVGPathElement>(null);
  const successTrail = useRef<SVGPathElement>(null);
  const hills = useRef<SVGGElement>(null);
  const ticks = useRef<SVGPathElement>(null);
  const ticks2 = useRef<SVGPathElement>(null);
  const posts = useRef<(SVGGElement | null)[]>([]);
  const postBoard = useRef<(SVGRectElement | null)[]>([]);
  const postText = useRef<(SVGTextElement | null)[]>([]);
  const toast = useRef<SVGTextElement>(null);
  const meCad = useRef(11);
  const successCad = useRef(11);
  const onSpurtRef = useRef(onSpurt);

  useEffect(() => {
    onSpurtRef.current = onSpurt;
  }, [onSpurt]);

  useEffect(() => {
    const leadX = compact ? 690 : 820;
    const gapScale = compact ? 0.62 : 1;
    let dist = 0;
    let base = START_GAP; // where the gap settles: moved by achievements and bad habits
    let gap = START_GAP; // the gap right now (sprinting pulls it below base for a while)
    let spurt = 0;
    let t = 0;
    let toastLife = 0;
    let meSteps = 0;
    let successSteps = 0;
    const lastLabel: number[] = [];
    const lastPostX: number[] = [];

    const trail = (headX: number, headY: number, len: number, amp: number, k: number, offset: number) => {
      let d = "";
      for (let i = 0; i <= 40; i++) {
        const x = headX - (i / 40) * len;
        const y = headY + amp * Math.sin((x + dist) * k + offset) * Math.min(1, i / 6);
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    };

    const showToast = (text: string, color: string) => {
      const el = toast.current;
      if (!el) return;
      el.textContent = text;
      el.setAttribute("fill", color);
      toastLife = 1.6;
    };

    /** Running past a signpost changes the gap: achievements pull me closer, habits push me back. */
    const passSign = (idx: number) => {
      const sign = signAt(idx);
      if (!sign.gap) return;
      base = Math.min(MAX_GAP, Math.max(MIN_GAP + 40, base + sign.gap * PX_PER_M));
      const closer = sign.gap < 0;
      showToast(`${closer ? "−" : "+"}${Math.abs(sign.gap)} m · ${sign.text}`, closer ? GOLD : BAD);
      if (closer) raceSound.good();
      else raceSound.bad();
    };

    const draw = (dt: number) => {
      const sx = leadX + Math.sin(t * 0.7) * 14;
      const mx = sx - gap * gapScale;
      successG.current?.setAttribute("transform", `translate(${sx.toFixed(1)} ${HIP})`);
      meG.current?.setAttribute("transform", `translate(${mx.toFixed(1)} ${HIP})`);
      successTrail.current?.setAttribute("d", trail(sx - 4, HIP - 62, compact ? 420 : 620, 26, 0.006, 1.3));
      meTrail.current?.setAttribute("d", trail(mx - 4, HIP - 62, compact ? 260 : 380, 34, 0.0045, 0));
      hills.current?.setAttribute("transform", `translate(${(-(dist * 0.15) % 1200).toFixed(1)} 0)`);
      ticks.current?.style.setProperty("stroke-dashoffset", String(dist));
      ticks2.current?.style.setProperty("stroke-dashoffset", String(dist * 0.8));

      const span = POST_GAP * POSTS;
      for (let k = 0; k < POSTS; k++) {
        const rel = (((k * POST_GAP - dist) % span) + span) % span;
        const px = rel - 150;
        posts.current[k]?.setAttribute("transform", `translate(${px.toFixed(1)} 0)`);
        const idx = Math.floor((dist - k * POST_GAP + 150) / span) * POSTS + k;
        if (lastLabel[k] !== idx) {
          lastLabel[k] = idx;
          const sign = signAt(idx);
          const color = sign.gap < 0 ? GOOD : sign.gap > 0 ? BAD : DIM;
          const text = postText.current[k];
          if (text) {
            text.textContent = sign.text;
            text.setAttribute("fill", color);
          }
          postBoard.current[k]?.setAttribute("stroke", color);
        }
        // Did I just run past this sign?
        const prev = lastPostX[k];
        if (prev !== undefined && prev > mx && px <= mx && prev - px < 100) passSign(idx);
        lastPostX[k] = px;
      }

      // Floating "−6 m · hard work" note above me, fading out.
      if (toast.current) {
        toastLife = Math.max(0, toastLife - dt);
        const a = Math.min(1, toastLife / 0.6);
        toast.current.setAttribute("opacity", a.toFixed(2));
        toast.current.setAttribute("transform", `translate(${mx.toFixed(1)} ${(HIP - 150 - (1.6 - toastLife) * 18).toFixed(1)})`);
      }

      // Footsteps: two per stride cycle; panned to where each runner is.
      if (dt > 0) {
        meSteps += (dt * meCad.current) / Math.PI;
        successSteps += (dt * successCad.current) / Math.PI;
        if (meSteps >= 1) {
          meSteps -= 1;
          raceSound.step((mx / 1200) * 1.2 - 0.6);
        }
        if (successSteps >= 1) {
          successSteps -= 1;
          raceSound.step((sx / 1200) * 1.2 - 0.6, true);
        }
      }

      if (dayRef.current) dayRef.current.textContent = String(Math.floor(t * 2.5) + 1);
      if (gapRef.current) gapRef.current.textContent = (gap / PX_PER_M).toFixed(1);
    };

    if (still) {
      draw(0);
      return;
    }

    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const sprinting = sprintRef.current === true;
      // A little natural drift: some days are better than others.
      base = Math.min(MAX_GAP, Math.max(MIN_GAP + 40, base + Math.sin(t * 0.37) * 6 * dt));

      let target = sprinting ? MIN_GAP - 20 : base;
      if (spurt > 0) {
        spurt -= dt;
        target = base + 60;
      } else if (sprinting && gap < MIN_GAP + 30) {
        // So close… not yet. When, how and where I catch Success is still unknown.
        spurt = 1.8;
        base = Math.min(MAX_GAP, base + 30);
        onSpurtRef.current();
        raceSound.whoosh();
      }
      gap += (target - gap) * Math.min(1, dt * (spurt > 0 ? 1.4 : sprinting ? 0.8 : 0.5));
      gap = Math.max(MIN_GAP - 20, gap);

      dist += WORLD_SPEED * dt * (sprinting ? 1.25 : 1);
      meCad.current = sprinting ? 15 : 11;
      successCad.current = spurt > 0 ? 16 : 11;

      draw(dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [compact, still, sprintRef, dayRef, gapRef]);

  return (
    <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="race-glow">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.6" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="trail-me" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={CHALK} stopOpacity="0" />
          <stop offset="100%" stopColor={CHALK} stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="trail-success" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {/* stars */}
      <g fill={CHALK} opacity="0.45">
        {[
          [80, 120],
          [210, 80],
          [340, 160],
          [470, 100],
          [620, 140],
          [760, 70],
          [880, 170],
          [1010, 110],
          [1130, 150],
          [560, 210],
          [300, 230],
          [960, 240],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
        ))}
      </g>

      {/* distant hills (slow parallax) */}
      <g ref={hills}>
        <path d={HILLS} fill="none" stroke={DIM} strokeWidth="1.6" opacity="0.5" />
      </g>

      {/* the flat endless ground, like the sketch */}
      <path d={`M-20 ${GROUND} L1220 ${GROUND + 2}`} stroke={CHALK} strokeWidth="2" />
      <path ref={ticks} d={`M-20 ${GROUND + 16} H1220`} stroke={DIM} strokeWidth="2" strokeDasharray="3 34" strokeLinecap="round" />
      <path ref={ticks2} d={`M-20 ${GROUND + 44} H1220`} stroke={DIM} strokeWidth="1.5" strokeDasharray="60 120" strokeLinecap="round" opacity="0.5" />

      {/* milestone signposts */}
      {Array.from({ length: POSTS }, (_, k) => (
        <g key={k} ref={(el) => void (posts.current[k] = el)} transform="translate(-400 0)" opacity="0.8">
          <path d={`M0 ${GROUND} V${GROUND - 74}`} stroke={DIM} strokeWidth="2.4" strokeLinecap="round" />
          <rect
            ref={(el) => void (postBoard.current[k] = el)}
            x="-66"
            y={GROUND - 104}
            width="132"
            height="32"
            rx="4"
            fill="#1b1b1b"
            stroke={DIM}
            strokeWidth="1.6"
          />
          <text
            ref={(el) => void (postText.current[k] = el)}
            x="0"
            y={GROUND - 82}
            textAnchor="middle"
            fontSize="19"
            fill={DIM}
            fontFamily="var(--font-caveat), cursive"
          >
            {SIGNS[k].text}
          </text>
        </g>
      ))}

      {/* trails: two lines that keep crossing, like the sketch */}
      <path ref={successTrail} fill="none" stroke="url(#trail-success)" strokeWidth="2" strokeLinecap="round" />
      <path ref={meTrail} fill="none" stroke="url(#trail-me)" strokeWidth="2" strokeLinecap="round" />

      {/* runners */}
      <g ref={successG} transform={`translate(820 ${HIP})`}>
        <AnimatedRunner head="diamond" glowId="race-glow" cadenceRef={successCad} still={still} />
        <text x="6" y="-104" textAnchor="middle" fontSize="26" fill={GOLD} fontFamily="var(--font-fraunces), serif" fontWeight="700">
          {goalRace.labels.success}
        </text>
      </g>
      <g ref={meG} transform={`translate(520 ${HIP})`}>
        <AnimatedRunner head="circle" cadenceRef={meCad} still={still} />
        <text x="6" y="-104" textAnchor="middle" fontSize="26" fill={CHALK} fontFamily="var(--font-fraunces), serif" fontWeight="700">
          {goalRace.labels.me}
        </text>
      </g>

      {/* "−6 m · hard work" */}
      <text
        ref={toast}
        opacity="0"
        textAnchor="middle"
        fontSize="24"
        fill={GOLD}
        fontFamily="var(--font-caveat), cursive"
        fontWeight="700"
      />
    </svg>
  );
}
