"use client";

import { useEffect, useRef, type RefObject } from "react";
import { pose, type Pose } from "./pose";

export type HeadShape = "circle" | "diamond";

export const CHALK = "#ece6da";
export const GOLD = "#f2c14e";
export const NIGHT = "#141414";

function Head({ shape, glowId }: { shape: HeadShape; glowId?: string }) {
  if (shape === "circle") {
    return <circle r="13" fill={NIGHT} stroke={CHALK} strokeWidth="3" />;
  }
  return (
    <>
      {glowId && <circle r="40" fill={`url(#${glowId})`} stroke="none" />}
      <path d="M0 -16 L14 0 L0 16 L-14 0 Z" fill={GOLD} stroke="#fff3c4" strokeWidth="2" strokeLinejoin="round" />
    </>
  );
}

const limb = {
  fill: "none",
  strokeWidth: 3.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** A figure in a fixed pose (used for sleeping / standing moments). */
export function Figure({
  p,
  head,
  color = CHALK,
  glowId,
}: {
  p: Pose;
  head: HeadShape;
  color?: string;
  glowId?: string;
}) {
  return (
    <g stroke={color}>
      <path d={p.legB} {...limb} opacity="0.75" />
      <path d={p.armB} {...limb} opacity="0.75" />
      <path d={p.torso} {...limb} />
      <path d={p.legA} {...limb} />
      <path d={p.armA} {...limb} />
      <g transform={`translate(${p.headX.toFixed(1)} ${p.headY.toFixed(1)})`}>
        <Head shape={head} glowId={glowId} />
      </g>
    </g>
  );
}

/**
 * A figure whose limbs animate on their own requestAnimationFrame loop.
 * Strides per second come from `cadenceRef` (so a parent can speed it up without re-rendering).
 */
export function AnimatedRunner({
  head,
  color = CHALK,
  glowId,
  cadenceRef,
  cadence = 10,
  stride = 1,
  still = false,
}: {
  head: HeadShape;
  color?: string;
  glowId?: string;
  cadenceRef?: RefObject<number>;
  cadence?: number;
  stride?: number;
  /** Reduced motion: draw one frozen mid-stride pose. */
  still?: boolean;
}) {
  const legA = useRef<SVGPathElement>(null);
  const legB = useRef<SVGPathElement>(null);
  const armA = useRef<SVGPathElement>(null);
  const armB = useRef<SVGPathElement>(null);
  const torso = useRef<SVGPathElement>(null);
  const headG = useRef<SVGGElement>(null);

  const first = pose(0.9, stride);

  useEffect(() => {
    if (still) return;
    let phase = 0.9;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      phase += dt * (cadenceRef?.current ?? cadence);
      const p = pose(phase, stride);
      legA.current?.setAttribute("d", p.legA);
      legB.current?.setAttribute("d", p.legB);
      armA.current?.setAttribute("d", p.armA);
      armB.current?.setAttribute("d", p.armB);
      torso.current?.setAttribute("d", p.torso);
      headG.current?.setAttribute("transform", `translate(${p.headX.toFixed(1)} ${p.headY.toFixed(1)})`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, stride, cadence, cadenceRef]);

  return (
    <g stroke={color}>
      <path ref={legB} d={first.legB} {...limb} opacity="0.75" />
      <path ref={armB} d={first.armB} {...limb} opacity="0.75" />
      <path ref={torso} d={first.torso} {...limb} />
      <path ref={legA} d={first.legA} {...limb} />
      <path ref={armA} d={first.armA} {...limb} />
      <g ref={headG} transform={`translate(${first.headX.toFixed(1)} ${first.headY.toFixed(1)})`}>
        <Head shape={head} glowId={glowId} />
      </g>
    </g>
  );
}
