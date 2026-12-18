import { memo } from "react";
import { seeded, type MapLayout } from "./geometry";

/**
 * The painted canvas behind the route: sky, soft hills, washes, trees, clouds,
 * a pond, distant rooftops for the work chapter and a dusk glow at the end.
 * Everything is plain SVG shapes run through the shared watercolour filters.
 * Static: it never re-renders while scrolling.
 */
export const Landscape = memo(function Landscape({ layout: L, workStart }: { layout: MapLayout; workStart: number }) {
  const rand = seeded(L.mode === "desktop" ? 42 : 7);
  const desktop = L.mode === "desktop";
  const { W, H, stops } = L;
  const workY = workStart < stops.length ? stops[workStart].y : H;
  const chapterY = L.chapter.y;

  // Hills on the side opposite each stop (desktop), alternating greens; warmer in the work chapter.
  const hills = stops.map((s, i) => {
    const opp = s.side === "left" ? W * 0.86 : W * 0.14;
    const warm = s.y >= workY - 10;
    const fills = warm ? ["#e8c49a", "#d9a77d", "#c9b48a"] : ["#b9cdaa", "#a7c29d", "#c4d4b0"];
    return {
      cx: desktop ? opp : W / 2 + (s.side === "left" ? 1 : -1) * W * 0.32,
      cy: s.y + (desktop ? 40 : 160),
      rx: desktop ? 260 + rand() * 80 : 170,
      ry: desktop ? 110 + rand() * 40 : 70,
      fill: fills[i % 3],
    };
  });

  // Trees at the edges of each road segment, plus clusters on the far side of each stop (desktop).
  type Tree = { x: number; y: number; s: number; pine: boolean; tint: number };
  const trees: Tree[] = [];
  for (let i = 0; i < stops.length; i++) {
    const s = stops[i];
    const next = stops[i + 1] ?? L.tail;
    const midY = (s.y + next.y) / 2;
    const edge = desktop ? 70 : 34;
    trees.push({ x: edge + rand() * 20, y: midY + (rand() - 0.5) * 60, s: desktop ? 1 : 0.7, pine: rand() > 0.5, tint: rand() });
    trees.push({ x: W - edge - rand() * 20, y: midY + (rand() - 0.5) * 60, s: desktop ? 0.9 : 0.65, pine: rand() > 0.6, tint: rand() });
    if (desktop) {
      const ox = s.side === "left" ? s.x + 620 : s.x - 620;
      const n = 2 + Math.floor(rand() * 2);
      for (let k = 0; k < n; k++) {
        trees.push({
          x: ox + (rand() - 0.5) * 150,
          y: s.y - 40 + (rand() - 0.2) * 160,
          s: 0.8 + rand() * 0.5,
          pine: rand() > 0.55,
          tint: rand(),
        });
      }
      // Wide screens: fill the outer margin beside the stop with a small grove.
      const outer = s.side === "left" ? s.x - L.size / 2 - 40 : W - (s.x + L.size / 2 + 40);
      if (i > 0 && outer > 140) {
        const grove = outer > 320 ? 3 : 2;
        for (let k = 0; k < grove; k++) {
          const t = 60 + rand() * (outer - 100);
          trees.push({
            x: s.side === "left" ? t : W - t,
            y: s.y - 110 + rand() * 220,
            s: 0.8 + rand() * 0.45,
            pine: rand() > 0.5,
            tint: rand(),
          });
        }
      }
    }
  }
  // Paint far-away trees first.
  trees.sort((a, b) => a.y - b.y);

  const clouds = Array.from({ length: desktop ? 4 : 3 }, (_, i) => ({
    x: (W / (desktop ? 4 : 3)) * (i + 0.5) + (rand() - 0.5) * 80,
    y: 40 + rand() * 90 + (i % 2) * 40,
    s: desktop ? 1 + rand() * 0.6 : 0.6 + rand() * 0.3,
  }));

  const bandH = desktop ? 520 : 420;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`sky-${L.mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aecbd9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#aecbd9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`dusk-${L.mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0c08a" stopOpacity="0" />
          <stop offset="45%" stopColor="#f0b98a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#e8a07a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`sunset-${L.mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3c98f" stopOpacity="0" />
          <stop offset="100%" stopColor="#e7a57e" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Sky at the top of the painting */}
      <g filter="url(#wc-wash)">
        <rect x={-40} y={-40} width={W + 80} height={bandH} fill={`url(#sky-${L.mode})`} />
        <circle cx={W * (desktop ? 0.86 : 0.82)} cy={desktop ? 90 : 70} r={desktop ? 46 : 30} fill="#ddae52" opacity="0.75" />
      </g>
      <g fill="#fffaf0" opacity="0.9" filter="url(#wc-edge)">
        {clouds.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
            <ellipse cx="0" cy="0" rx="46" ry="16" />
            <ellipse cx="-18" cy="-10" rx="22" ry="16" />
            <ellipse cx="14" cy="-14" rx="26" ry="19" />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#5e4d3f" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <path d={`M${W * 0.36} 70 q6 -6 12 0 q6 -6 12 0`} />
        <path d={`M${W * 0.44} 52 q5 -5 10 0 q5 -5 10 0`} />
        <path d={`M${W * 0.6} 96 q4 -4 8 0 q4 -4 8 0`} />
      </g>

      {/* Rolling hills */}
      <g filter="url(#wc-wash)">
        {hills.map((h, i) => (
          <ellipse key={i} cx={h.cx} cy={h.cy} rx={h.rx} ry={h.ry} fill={h.fill} opacity="0.55" />
        ))}
        {/* a meadow wash running down the middle */}
        {stops.map((s, i) =>
          i % 2 === 0 ? (
            <ellipse key={`m${i}`} cx={W / 2} cy={s.y + (desktop ? 180 : 215)} rx={W * 0.42} ry={desktop ? 90 : 60} fill="#cfdcbf" opacity="0.35" />
          ) : null,
        )}
      </g>

      {/* Pond near the third stop */}
      {stops[2] && (
        <g filter="url(#wc-edge)">
          <ellipse
            cx={stops[2].side === "left" ? W * 0.82 : W * 0.18}
            cy={stops[2].y + (desktop ? 120 : 210)}
            rx={desktop ? 90 : 46}
            ry={desktop ? 28 : 15}
            fill="#8fb6c9"
            opacity="0.7"
          />
          <path
            d={`M${(stops[2].side === "left" ? W * 0.82 : W * 0.18) - 30} ${stops[2].y + (desktop ? 118 : 208)} h24 m10 6 h20`}
            stroke="#fffaf0"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
      )}

      {/* Dusk band where the work chapter begins */}
      <g filter="url(#wc-wash)">
        <rect x={-40} y={chapterY - bandH * 0.6} width={W + 80} height={bandH * 1.2} fill={`url(#dusk-${L.mode})`} />
      </g>
      {/* Distant town rooftops at the work chapter edges */}
      <g fill="#b9876a" opacity="0.32" filter="url(#wc-edge)">
        {(desktop ? [40, 92, 130, W - 140, W - 95, W - 50] : [14, 44, 352, 380]).map((x, i) => {
          const w = desktop ? 34 + (i % 3) * 10 : 22;
          const h = (desktop ? 60 : 40) + ((i * 37) % 50);
          const base = chapterY + (desktop ? 90 : 120);
          return <rect key={x} x={x} y={base - h} width={w} height={h} />;
        })}
      </g>

      {/* Trees */}
      {trees.map((t, i) => (
        <TreeShape key={i} {...t} />
      ))}

      {/* Sunset glow toward the end of the road */}
      <g filter="url(#wc-wash)">
        <rect x={-40} y={L.tail.y - bandH} width={W + 80} height={H - L.tail.y + bandH + 40} fill={`url(#sunset-${L.mode})`} />
      </g>
    </svg>
  );
});

function TreeShape({ x, y, s, pine, tint }: { x: number; y: number; s: number; pine: boolean; tint: number }) {
  const greens = ["#7fa278", "#6f9468", "#9db596", "#8aab7f"];
  const g = greens[Math.floor(tint * greens.length) % greens.length];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#wc-edge)">
      <ellipse cx="0" cy="2" rx="18" ry="4" fill="#4d6b4a" opacity="0.18" />
      <rect x="-2.5" y="-18" width="5" height="20" fill="#7a5638" />
      {pine ? (
        <>
          <path d="M0 -62 L-16 -26 L16 -26 Z" fill={g} />
          <path d="M0 -48 L-20 -14 L20 -14 Z" fill={g} opacity="0.9" />
        </>
      ) : (
        <>
          <circle cx="0" cy="-34" r="17" fill={g} />
          <circle cx="-10" cy="-24" r="11" fill={g} opacity="0.85" />
          <circle cx="10" cy="-26" r="12" fill="#b4c9a6" opacity="0.7" />
        </>
      )}
    </g>
  );
}
