import type { SVGProps } from "react";
import type { SchoolVariant } from "@/data/content";

type Palette = { wall: string; wallShade: string; roof: string; flag: string; door: string };

const PALETTES: Record<SchoolVariant, Palette> = {
  terracotta: { wall: "#f2d3b8", wallShade: "#e3b896", roof: "#b85c3c", flag: "#4f7a91", door: "#7a5638" },
  sage: { wall: "#e3ead2", wallShade: "#c9d6b4", roof: "#5f7d5c", flag: "#d08060", door: "#6a4a32" },
  sky: { wall: "#dfeaf0", wallShade: "#bfd3de", roof: "#4f7a91", flag: "#ddae52", door: "#7a5638" },
  ochre: { wall: "#f5e2b0", wallShade: "#e7c983", roof: "#c08a2e", flag: "#9c4a2f", door: "#6a4a32" },
  plum: { wall: "#ece0ea", wallShade: "#d6c3d3", roof: "#7a5a80", flag: "#9db596", door: "#5a3d2a" },
  brick: { wall: "#e9c3ad", wallShade: "#d6a385", roof: "#7d3b26", flag: "#f0c75e", door: "#4d3424" },
};

type Props = SVGProps<SVGSVGElement> & { title?: string; variant?: SchoolVariant };

/** A small school building with a bell tower and a flag. Colour varies with `variant`. */
export function SchoolIllustration({ title = "A school building with a flag and a bell", variant = "terracotta", ...props }: Props) {
  const p = PALETTES[variant];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={title} {...props}>
      <title>{title}</title>
      {/* ground */}
      <ellipse cx="100" cy="174" rx="94" ry="16" fill="#9db596" opacity="0.7" filter="url(#wc-edge)" />

      {/* flag pole + flag */}
      <g filter="url(#wc-edge)">
        <path d="M100 12 Q 116 8 128 16 Q 116 22 100 26 Z" fill={p.flag} />
      </g>

      <g filter="url(#wc-edge)">
        {/* wings */}
        <rect x="24" y="96" width="152" height="74" fill={p.wall} />
        <rect x="24" y="150" width="152" height="20" fill={p.wallShade} opacity="0.8" />
        <path d="M16 100 L36 80 L164 80 L184 100 Z" fill={p.roof} />
        {/* central bell tower */}
        <rect x="76" y="58" width="48" height="112" fill={p.wall} />
        <rect x="76" y="58" width="48" height="10" fill={p.wallShade} />
        <path d="M70 62 L100 32 L130 62 Z" fill={p.roof} />
        {/* belfry opening */}
        <path d="M90 92 L90 78 Q100 68 110 78 L110 92 Z" fill="#4d3a2c" opacity="0.85" />
        <path d="M95 84 Q100 76 105 84 L104 88 L96 88 Z" fill="#ddae52" />
        {/* door */}
        <path d="M88 170 L88 136 Q100 124 112 136 L112 170 Z" fill={p.door} />
        {/* windows */}
        {[36, 56, 136, 156].map((x) => (
          <rect key={x} x={x} y="112" width="12" height="18" rx="1.5" fill="#aecbd9" />
        ))}
        {[36, 56, 136, 156].map((x) => (
          <rect key={`b${x}`} x={x} y="140" width="12" height="16" rx="1.5" fill="#cfe0e8" />
        ))}
        {/* steps */}
        <rect x="82" y="170" width="36" height="4" fill="#c9b79a" />
      </g>

      {/* ink */}
      <g fill="none" stroke="#33281f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M100 32 L100 10" />
        <path d="M100 12 Q 116 8 128 16 Q 116 22 100 26" />
        <path d="M70 62 L100 32 L130 62" />
        <path d="M76 62 V170 M124 62 V170" />
        <path d="M16 100 L36 80 L76 80 M124 80 L164 80 L184 100" />
        <path d="M24 100 V170 H176 V100" />
        <path d="M88 170 L88 136 Q100 124 112 136 L112 170" />
        <path d="M90 92 L90 78 Q100 68 110 78 L110 92 Z" />
        <path d="M100 76 v4" />
        {[36, 56, 136, 156].map((x) => (
          <path key={x} d={`M${x} 112 h12 v18 h-12 z M${x + 6} 112 v18`} />
        ))}
        <path d="M84 116 h32" opacity="0.6" />
      </g>
      <text x="100" y="121" textAnchor="middle" fontSize="7" fontFamily="var(--font-caveat), cursive" fill="#33281f" opacity="0.8">
        SCHOOL
      </text>
    </svg>
  );
}
