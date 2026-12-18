import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { title?: string };

/** A cosy house with chimney smoke and a tree. Original painterly drawing. */
export function HomeIllustration({ title = "A cosy house with a tree", ...props }: Props) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={title} {...props}>
      <title>{title}</title>
      {/* ground */}
      <ellipse cx="100" cy="172" rx="92" ry="18" fill="#9db596" opacity="0.7" filter="url(#wc-edge)" />
      <ellipse cx="96" cy="176" rx="60" ry="9" fill="#4d6b4a" opacity="0.25" filter="url(#wc-edge)" />

      {/* tree */}
      <g filter="url(#wc-edge)">
        <path d="M160 170 L161 122 L166 122 L167 170 Z" fill="#7a5638" />
        <circle cx="163" cy="104" r="24" fill="#7fa278" />
        <circle cx="150" cy="116" r="16" fill="#9db596" />
        <circle cx="176" cy="114" r="15" fill="#6f9468" />
        <circle cx="168" cy="92" r="12" fill="#b4c9a6" opacity="0.9" />
      </g>

      {/* chimney + smoke */}
      <g filter="url(#wc-edge)">
        <rect x="112" y="58" width="14" height="30" fill="#9c4a2f" />
        <rect x="109" y="54" width="20" height="7" fill="#7d3b26" />
      </g>
      <g fill="#ffffff" opacity="0.85">
        <circle className="motion-loop animate-smoke" cx="119" cy="46" r="7" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <circle className="motion-loop animate-smoke" cx="121" cy="40" r="6" style={{ animationDelay: "1.5s", transformBox: "fill-box", transformOrigin: "center" }} />
        <circle className="motion-loop animate-smoke" cx="117" cy="44" r="5" style={{ animationDelay: "3s", transformBox: "fill-box", transformOrigin: "center" }} />
      </g>

      {/* house body */}
      <g filter="url(#wc-edge)">
        <path d="M44 104 L136 104 L136 168 L44 168 Z" fill="#f0d9a8" />
        <path d="M44 150 L136 150 L136 168 L44 168 Z" fill="#e2c38b" opacity="0.7" />
        {/* roof */}
        <path d="M32 108 L90 56 L148 108 Z" fill="#d08060" />
        <path d="M90 56 L148 108 L132 108 L90 70 Z" fill="#9c4a2f" opacity="0.55" />
        {/* door */}
        <path d="M80 168 L80 134 Q90 124 100 134 L100 168 Z" fill="#7a5638" />
        {/* windows */}
        <rect x="54" y="118" width="18" height="18" rx="2" fill="#aecbd9" />
        <rect x="108" y="118" width="18" height="18" rx="2" fill="#ffe6a6" />
        <circle cx="90" cy="88" r="7" fill="#ffe6a6" />
      </g>

      {/* ink lines */}
      <g fill="none" stroke="#33281f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M32 108 L90 56 L148 108" />
        <path d="M44 106 L44 168 L136 168 L136 106" />
        <path d="M80 168 L80 134 Q90 124 100 134 L100 168" />
        <path d="M54 118 h18 v18 h-18 z M63 118 v18 M54 127 h18" />
        <path d="M108 118 h18 v18 h-18 z M117 118 v18 M108 127 h18" />
        <path d="M112 76 L112 58 L126 58 L126 86" />
        <circle cx="96" cy="152" r="1.4" fill="#33281f" />
        <path d="M150 170 q4 -6 8 0 M24 172 q3 -5 6 0 M30 170 q3 -6 6 0" />
      </g>
    </svg>
  );
}
