/**
 * Pure geometry for the painted route: where each stop sits, the smooth path
 * through them, and where notes, the chapter banner and scenery go.
 * All numbers are in SVG viewBox units; the map container keeps the same
 * aspect ratio, so HTML overlays can be placed with plain percentages.
 */

export type Pt = { x: number; y: number };
export type Side = "left" | "right";
export type Mode = "desktop" | "mobile";

export interface MapLayout {
  mode: Mode;
  W: number;
  H: number;
  /** Illustration size (square). */
  size: number;
  /** Card width and gap between illustration and card. */
  cardW: number;
  cardGap: number;
  stroke: number;
  dash: string;
  stops: (Pt & { side: Side })[];
  tail: Pt;
  /** Path control points: stops followed by the tail. */
  points: Pt[];
  d: string;
  /** Handwritten notes, keyed by the stop index they follow. */
  notes: { after: number; at: Pt; angle: number }[];
  /** Where the "Chapter two · Work" banner sits. */
  chapter: Pt;
  /** Sample position for the "to be continued" note. */
  tailNote: Pt;
}

interface Params {
  W: number;
  left: number;
  right: number;
  spacing: number;
  top: number;
  chapterExtra: number;
  size: number;
  cardW: number;
  cardGap: number;
  stroke: number;
  dash: string;
  noteOffset: number;
}

const PARAMS: Record<Mode, Params> = {
  desktop: {
    W: 1000,
    left: 210,
    right: 790,
    spacing: 360,
    top: 170,
    chapterExtra: 300,
    size: 190,
    cardW: 330,
    cardGap: 14,
    stroke: 4,
    dash: "14 12",
    noteOffset: 46,
  },
  mobile: {
    W: 400,
    left: 92,
    right: 308,
    spacing: 430,
    top: 130,
    chapterExtra: 320,
    size: 120,
    cardW: 0, // computed from the free space beside the illustration
    cardGap: 8,
    stroke: 3.2,
    dash: "10 9",
    noteOffset: 30,
  },
};

type Seg = [Pt, Pt, Pt, Pt];

/** Catmull-Rom → cubic Bézier segments (uniform, tension 0.5). */
function toBeziers(pts: Pt[], startPhantom: Pt, endPhantom: Pt): Seg[] {
  const all = [startPhantom, ...pts, endPhantom];
  const segs: Seg[] = [];
  for (let i = 1; i < all.length - 2; i++) {
    const p0 = all[i - 1];
    const p1 = all[i];
    const p2 = all[i + 1];
    const p3 = all[i + 2];
    segs.push([
      p1,
      { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
      p2,
    ]);
  }
  return segs;
}

export function bezierAt([a, b, c, d]: Seg, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
}

function bezierTangent([a, b, c, d]: Seg, t: number): Pt {
  const u = 1 - t;
  return {
    x: 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x),
    y: 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y),
  };
}

const r = (n: number) => Math.round(n * 10) / 10;

/**
 * @param count       number of stops
 * @param workStart   index of the first work stop (gets the chapter banner before it)
 * @param noteAfter   indices of stops that have a note on the road after them
 * @param width       desktop only: viewBox width matching the real container (≥ 1000).
 *                    Wider screens get more painted scenery at the sides while stops,
 *                    cards and spacing keep the same on-screen size.
 */
export function buildLayout(mode: Mode, count: number, workStart: number, noteAfter: number[], width?: number): MapLayout {
  const base = PARAMS[mode];
  let p = base;
  if (mode === "desktop" && width && width > base.W) {
    const W = Math.round(width);
    // Let the zig-zag open up a little on wide screens, but keep it clear of the cards.
    const half = Math.min(350, (base.right - base.left) / 2 + (W - base.W) * 0.1);
    p = { ...base, W, left: W / 2 - half, right: W / 2 + half };
  }

  const stops: MapLayout["stops"] = [];
  let y = p.top;
  for (let i = 0; i < count; i++) {
    if (i > 0) y += p.spacing + (i === workStart ? p.chapterExtra : 0);
    const side: Side = i % 2 === 0 ? "left" : "right";
    stops.push({ x: side === "left" ? p.left : p.right, y, side });
  }

  const last = stops[stops.length - 1];
  const tail: Pt = { x: p.W / 2, y: last.y + p.spacing * 0.75 };
  const H = Math.round(tail.y + p.spacing * 0.35);

  const points: Pt[] = [...stops.map(({ x, y }) => ({ x, y })), tail];
  const segs = toBeziers(
    points,
    { x: points[0].x, y: points[0].y - p.spacing },
    { x: tail.x, y: tail.y + p.spacing },
  );

  const d =
    `M${r(points[0].x)} ${r(points[0].y)} ` +
    segs.map(([, c1, c2, e]) => `C${r(c1.x)} ${r(c1.y)} ${r(c2.x)} ${r(c2.y)} ${r(e.x)} ${r(e.y)}`).join(" ");

  // Notes sit beside the road, offset along the normal that points "up".
  const notes = noteAfter
    .filter((i) => i < segs.length)
    .map((i) => {
      const t = i + 1 === workStart ? 0.24 : 0.5;
      const at = bezierAt(segs[i], t);
      const tan = bezierTangent(segs[i], t);
      const len = Math.hypot(tan.x, tan.y) || 1;
      let nx = -tan.y / len;
      let ny = tan.x / len;
      if (ny > 0) {
        nx = -nx;
        ny = -ny;
      }
      const angle = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
      // Keep text roughly horizontal (it's handwriting, not a road sign).
      const tilt = Math.max(-12, Math.min(12, angle > 90 ? angle - 180 : angle < -90 ? angle + 180 : angle)) * 0.5;
      return { after: i, at: { x: at.x + nx * p.noteOffset, y: at.y + ny * p.noteOffset }, angle: tilt };
    });

  const chapter = workStart > 0 && workStart < count ? bezierAt(segs[workStart - 1], 0.6) : { x: p.W / 2, y: H / 2 };
  const tailNote = bezierAt(segs[segs.length - 1], 0.85);

  return {
    mode,
    W: p.W,
    H,
    size: p.size,
    cardW: p.cardW,
    cardGap: p.cardGap,
    stroke: p.stroke,
    dash: p.dash,
    stops,
    tail,
    points,
    d,
    notes,
    chapter,
    tailNote,
  };
}

/** Small deterministic PRNG so scenery is identical on every render. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Percent helpers for placing HTML over the SVG. */
export const pctX = (L: MapLayout, x: number) => `${(x / L.W) * 100}%`;
export const pctY = (L: MapLayout, y: number) => `${(y / L.H) * 100}%`;
