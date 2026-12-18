"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { educationStops, workIntro, workStops } from "@/data/content";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import { EASE_OUT } from "@/lib/motion";
import { PaperTexture } from "../illustrations/PaperTexture";
import { buildLayout, pctX, pctY } from "./geometry";
import { Landscape } from "./Landscape";
import { Marker } from "./Marker";
import { RoutePath } from "./RoutePath";
import { Stop } from "./Stop";

const STOPS = [...educationStops, ...workStops];
const WORK_START = educationStops.length;
const NOTE_AFTER = STOPS.flatMap((s, i) => (s.noteAfter ? [i] : []));

/** Where on screen the "pen" sits: the route is drawn down to this line. */
const HEAD_LINE = 0.62;
const SAMPLES = 900;
/** Desktop: on-screen pixels per viewBox unit we aim for. Wider screens get a wider viewBox. */
const DESKTOP_SCALE = 1.12;
const MAX_VIEW_W = 1750;

export function JourneyMap() {
  const desktop = useMediaQuery("(min-width: 768px)", true);
  const reduce = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the container width so the painting fills it without stretching the drawings.
  const [viewW, setViewW] = useState(1000);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const px = entry.contentRect.width;
      // Round to 25 units so small resizes don't rebuild the map.
      const w = Math.min(MAX_VIEW_W, Math.max(1000, Math.round(px / DESKTOP_SCALE / 25) * 25));
      setViewW(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(
    () => buildLayout(desktop ? "desktop" : "mobile", STOPS.length, WORK_START, NOTE_AFTER, viewW),
    [desktop, viewW],
  );

  const measureRef = useRef<SVGPathElement>(null);
  const maskRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const maskId = `route-mask-${useId().replace(/:/g, "")}`;

  // Paint the heavy landscape only when the map is close to the viewport.
  const nearView = useInView(containerRef, { once: true, margin: "800px 0px 800px 0px" });

  // How many stops the route has reached (only ever grows, so stops don't flicker).
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const path = measureRef.current;
    const mask = maskRef.current;
    const marker = markerRef.current;
    const box = containerRef.current;
    if (!path || !mask || !marker || !box) return;

    const total = path.getTotalLength();
    const stopYs = layout.stops.map((s) => s.y);

    const place = (len: number) => {
      const l = Math.max(0, Math.min(total, len));
      const p = path.getPointAtLength(l);
      // Direction from a point slightly behind; at the very start, look ahead instead.
      const q = l > 1 ? path.getPointAtLength(l - 1) : path.getPointAtLength(Math.min(total, l + 1));
      const angle = l > 1 ? Math.atan2(p.y - q.y, p.x - q.x) : Math.atan2(q.y - p.y, q.x - p.x);
      marker.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${((angle * 180) / Math.PI).toFixed(1)})`);
      mask.style.strokeDashoffset = String(1 - l / total);
    };

    if (reduce) {
      // Final state, no movement: full route, traveller at the end, all stops shown.
      place(total);
      return;
    }

    // Lookup table: route length for a given vertical position.
    const lens = new Float32Array(SAMPLES + 1);
    const ys = new Float32Array(SAMPLES + 1);
    let maxY = -Infinity;
    for (let i = 0; i <= SAMPLES; i++) {
      const l = (i / SAMPLES) * total;
      const y = path.getPointAtLength(l).y;
      maxY = Math.max(maxY, y); // keep it monotonic
      lens[i] = l;
      ys[i] = maxY;
    }
    const lengthAtY = (y: number) => {
      if (y <= ys[0]) return 0;
      if (y >= ys[SAMPLES]) return total;
      let lo = 0;
      let hi = SAMPLES;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] < y) lo = mid;
        else hi = mid;
      }
      const span = ys[hi] - ys[lo] || 1;
      return lens[lo] + ((y - ys[lo]) / span) * (lens[hi] - lens[lo]);
    };

    let frame = 0;
    let lastReached = 0;
    const update = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const headPx = window.innerHeight * HEAD_LINE - rect.top;
      const headY = (headPx / rect.height) * layout.H;
      place(lengthAtY(headY));

      let n = 0;
      while (n < stopYs.length && stopYs[n] <= headY + 24) n++;
      if (n > lastReached) {
        lastReached = n;
        setReached((prev) => Math.max(prev, n));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layout, reduce]);

  const show = (i: number) => reduce || reached > i;
  const chapterTop = layout.chapter.y - (layout.mode === "desktop" ? 90 : 110);

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ aspectRatio: `${layout.W} / ${layout.H}` }}
    >
      {/* Painted canvas */}
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] md:rounded-[3rem]" aria-hidden="true">
        <div className="absolute inset-0 bg-paper-deep/50" />
        {nearView && <Landscape layout={layout} workStart={WORK_START} />}
        <PaperTexture grain={0.45} wash={false} />
        {/* soft vignette like the edge of a canvas */}
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_80px_30px_rgb(247_240_227/0.9)]" />
      </div>

      {/* The route + traveller */}
      <RoutePath ref={measureRef} layout={layout} maskId={maskId} maskRef={maskRef}>
        <Marker
          ref={markerRef}
          scale={layout.mode === "desktop" ? 1.1 : 0.85}
          initial={`translate(${layout.stops[0].x} ${layout.stops[0].y}) rotate(90)`}
        />
        {/* little flag at the start */}
        <g transform={`translate(${layout.stops[0].x - (layout.mode === "desktop" ? 70 : 34)} ${layout.stops[0].y + (layout.mode === "desktop" ? 30 : 52)})`}>
          <text
            fontFamily="var(--font-caveat), cursive"
            fontSize={layout.mode === "desktop" ? 26 : 20}
            fill="#9c4a2f"
            textAnchor="middle"
          >
            start ✕
          </text>
        </g>
      </RoutePath>

      {/* Stops */}
      <ol aria-label="Stops along my journey" className="absolute inset-0">
        {STOPS.map((stop, i) => (
          <Stop key={stop.id} stop={stop} index={i} at={layout.stops[i]} layout={layout} revealed={show(i)} reduce={reduce} />
        ))}
      </ol>

      {/* Time-passing notes on the road */}
      {layout.notes.map((n) => (
        <p
          key={n.after}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-hand text-ink-soft"
          style={{
            left: pctX(layout, n.at.x),
            top: pctY(layout, n.at.y),
            fontSize: layout.mode === "desktop" ? "1.5rem" : "1.15rem",
            rotate: `${n.angle}deg`,
          }}
        >
          <motion.span
            className="js-reveal inline-block"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: show(n.after) ? 1 : 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            {STOPS[n.after].noteAfter}
          </motion.span>
        </p>
      ))}

      {/* Chapter two: Work. This element is the #work scroll target. */}
      <div
        id="work"
        data-nav="work"
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{ top: pctY(layout, chapterTop) }}
      >
        <motion.div
          className="js-reveal absolute left-1/2 top-0 w-[86%] max-w-3xl -translate-x-1/2 md:w-[56%]"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          <div className="relative rotate-[-1deg] rounded-lg bg-[#fffaf0] px-6 py-5 text-center shadow-[var(--shadow-lift)] ring-1 ring-ink/10 md:px-10 md:py-7">
            <span aria-hidden="true" className="absolute -left-3 top-1/2 h-8 w-6 -translate-y-1/2 bg-terracotta/70 [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,40%_50%)]" />
            <span aria-hidden="true" className="absolute -right-3 top-1/2 h-8 w-6 -translate-y-1/2 bg-terracotta/70 [clip-path:polygon(0_0,100%_0,60%_50%,100%_100%,0_100%)]" />
            <p className="eyebrow">{workIntro.eyebrow}</p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink md:text-5xl">{workIntro.title}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft md:text-base">{workIntro.text}</p>
          </div>
        </motion.div>
      </div>

      {/* The road goes on */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap font-hand text-xl text-ink-soft md:text-2xl"
        style={{ left: pctX(layout, layout.tailNote.x + (layout.mode === "desktop" ? 110 : 70)), top: pctY(layout, layout.tailNote.y) }}
      >
        to be continued…
      </p>
    </div>
  );
}
