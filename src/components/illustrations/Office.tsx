import type { SVGProps } from "react";
import type { OfficeVariant } from "@/data/content";

type Props = SVGProps<SVGSVGElement> & { title?: string; variant?: OfficeVariant; glow?: boolean };

const TITLES: Record<OfficeVariant, string> = {
  desk: "A desk with a laptop, a mug and a plant",
  studio: "A small modern office building",
  tower: "A tall glass office tower with lit windows",
};

/** Work stops: a laptop desk, a small studio, or a glass tower. */
export function OfficeIllustration({ title, variant = "tower", glow = false, ...props }: Props) {
  const label = title ?? TITLES[variant];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label} {...props}>
      <title>{label}</title>
      {glow && <circle cx="100" cy="100" r="98" fill="url(#wc-glow)" />}
      <ellipse cx="100" cy="176" rx="94" ry="15" fill="#9db596" opacity="0.65" filter="url(#wc-edge)" />
      {variant === "desk" && <Desk />}
      {variant === "studio" && <Studio />}
      {variant === "tower" && <Tower glow={glow} />}
    </svg>
  );
}

function Desk() {
  return (
    <>
      <g filter="url(#wc-edge)">
        {/* desk */}
        <rect x="22" y="118" width="156" height="10" fill="#b07a4f" />
        <rect x="30" y="128" width="8" height="46" fill="#8a5c3a" />
        <rect x="162" y="128" width="8" height="46" fill="#8a5c3a" />
        {/* laptop */}
        <path d="M62 66 L138 66 L138 112 L62 112 Z" fill="#4a4f58" />
        <path d="M67 71 L133 71 L133 107 L67 107 Z" fill="#aecbd9" />
        <path d="M50 112 L150 112 L156 118 L44 118 Z" fill="#8d939c" />
        {/* plant */}
        <path d="M150 118 L152 100 L168 100 L170 118 Z" fill="#d08060" />
        <path d="M160 100 Q150 80 156 70 Q162 84 160 100 Z" fill="#6f9468" />
        <path d="M160 100 Q172 84 178 82 Q172 96 160 100 Z" fill="#9db596" />
        <path d="M160 100 Q148 92 142 86 Q154 88 160 100 Z" fill="#7fa278" />
        {/* mug */}
        <rect x="32" y="100" width="16" height="18" rx="2" fill="#f3e9d6" />
      </g>
      {/* code lines on screen */}
      <g strokeLinecap="round" strokeWidth="3">
        <path d="M73 80 h18" stroke="#d08060" />
        <path d="M95 80 h22" stroke="#33281f" opacity="0.5" />
        <path d="M79 88 h28" stroke="#4d6b4a" />
        <path d="M79 96 h16" stroke="#ddae52" />
        <path d="M99 96 h20" stroke="#33281f" opacity="0.5" />
      </g>
      <g fill="none" stroke="#33281f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M62 112 V66 H138 V112" />
        <path d="M44 118 L50 112 H150 L156 118 Z" />
        <path d="M22 118 H178 V128 H22 Z" />
        <path d="M30 128 V174 M170 128 V174" />
        <path d="M32 100 h16 v18 h-16 z M48 104 q6 0 6 5 q0 5 -6 5" />
        <path d="M38 94 q2 -4 0 -8 M43 94 q2 -4 0 -8" opacity="0.6" />
        <path d="M150 118 L152 100 H168 L170 118" />
      </g>
    </>
  );
}

function Studio() {
  return (
    <>
      <g filter="url(#wc-edge)">
        <rect x="40" y="70" width="120" height="102" fill="#e8e1d4" />
        <rect x="40" y="70" width="120" height="14" fill="#8a6b8f" />
        <rect x="120" y="84" width="40" height="88" fill="#d6cdbd" opacity="0.8" />
        {/* big glass front */}
        <rect x="52" y="96" width="56" height="44" fill="#aecbd9" />
        <path d="M52 96 L80 96 L60 140 L52 140 Z" fill="#ffffff" opacity="0.35" />
        <rect x="128" y="96" width="22" height="16" fill="#aecbd9" />
        <rect x="128" y="120" width="22" height="16" fill="#aecbd9" />
        <rect x="64" y="146" width="22" height="26" fill="#5e4d3f" />
        {/* rooftop plant */}
        <circle cx="146" cy="62" r="9" fill="#7fa278" />
        <rect x="140" y="64" width="12" height="7" fill="#d08060" />
      </g>
      <g fill="none" stroke="#33281f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M40 172 V70 H160 V172" />
        <path d="M40 84 H160" />
        <path d="M52 96 h56 v44 h-56 z M80 96 v44" />
        <path d="M128 96 h22 v16 h-22 z M128 120 h22 v16 h-22 z" />
        <path d="M64 172 V146 H86 V172" />
        <path d="M100 160 h40" opacity="0.5" />
      </g>
    </>
  );
}

function Tower({ glow }: { glow: boolean }) {
  const lit = glow ? "#ffe6a6" : "#cfe0e8";
  const rows = [44, 62, 80, 98, 116, 134];
  const cols = [72, 90, 108];
  return (
    <>
      <g filter="url(#wc-edge)">
        {/* side block */}
        <rect x="126" y="96" width="44" height="78" fill="#d9cfc0" />
        {/* tower */}
        <path d="M62 34 L138 26 L138 174 L62 174 Z" fill="#7aa3b8" />
        <path d="M110 29 L138 26 L138 174 L110 174 Z" fill="#4f7a91" opacity="0.55" />
        {rows.map((y, r) =>
          cols.map((x, c) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="12"
              height="10"
              fill={(r + c) % 3 === 0 ? lit : "#cfe0e8"}
              opacity={(r + c) % 3 === 0 ? 1 : 0.75}
            />
          )),
        )}
        {[106, 124, 142].map((y) => (
          <rect key={y} x="134" y={y} width="28" height="9" fill={y === 124 ? lit : "#efe7da"} />
        ))}
        {/* entrance */}
        <rect x="86" y="152" width="28" height="22" fill="#33281f" opacity="0.8" />
        {/* antenna */}
        <rect x="98" y="12" width="3" height="18" fill="#5e4d3f" />
      </g>
      <circle cx="99.5" cy="11" r="3" fill="#d08060" />
      <g fill="none" stroke="#33281f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M62 174 V34 L138 26 V174" />
        <path d="M138 96 H170 V174" />
        <path d="M86 174 V152 H114 V174" />
        <path d="M54 174 H178" />
        <path d="M70 150 H130" opacity="0.5" />
      </g>
    </>
  );
}
