import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { title?: string };

/** A domed campus building with columns and a graduation cap. */
export function CollegeIllustration({ title = "A college campus building with a dome and columns", ...props }: Props) {
  const columns = [46, 70, 94, 118, 142];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={title} {...props}>
      <title>{title}</title>
      <ellipse cx="100" cy="176" rx="96" ry="16" fill="#9db596" opacity="0.7" filter="url(#wc-edge)" />

      <g filter="url(#wc-edge)">
        {/* dome */}
        <rect x="80" y="54" width="40" height="16" fill="#e8dcc4" />
        <path d="M74 58 Q100 14 126 58 Z" fill="#7aa3b8" />
        <path d="M100 16 Q122 30 126 58 L112 58 Q110 34 100 16 Z" fill="#4f7a91" opacity="0.5" />
        <rect x="98" y="8" width="4" height="12" fill="#c08a2e" />
        {/* pediment */}
        <path d="M30 96 L100 66 L170 96 Z" fill="#f3e9d6" />
        <path d="M30 96 L170 96 L170 104 L30 104 Z" fill="#d9c7a6" />
        {/* body */}
        <rect x="34" y="104" width="132" height="60" fill="#f3e9d6" />
        {/* columns */}
        {columns.map((x) => (
          <rect key={x} x={x} y="106" width="12" height="56" fill="#fffaf0" />
        ))}
        {columns.map((x) => (
          <rect key={`s${x}`} x={x + 8} y="106" width="4" height="56" fill="#d9c7a6" opacity="0.8" />
        ))}
        {/* door */}
        <path d="M92 164 L92 132 Q100 124 108 132 L108 164 Z" fill="#6a4a32" />
        {/* steps */}
        <rect x="26" y="164" width="148" height="6" fill="#d9c7a6" />
        <rect x="20" y="170" width="160" height="6" fill="#c9b79a" />
      </g>

      {/* graduation cap */}
      <g transform="translate(150 22) rotate(-14)" filter="url(#wc-edge)">
        <path d="M0 10 L22 0 L44 10 L22 20 Z" fill="#33281f" />
        <path d="M10 14 L10 24 Q22 31 34 24 L34 14 L22 20 Z" fill="#4a3b30" />
        <path d="M40 11 L40 26" stroke="#ddae52" strokeWidth="2" />
        <circle cx="40" cy="27" r="2.5" fill="#ddae52" />
      </g>

      <g fill="none" stroke="#33281f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#wc-ink)" opacity="0.85">
        <path d="M74 58 Q100 14 126 58" />
        <path d="M80 58 V70 M120 58 V70 M100 20 V8" />
        <path d="M30 96 L100 66 L170 96 Z" />
        <path d="M30 104 H170" />
        <path d="M34 104 V164 M166 104 V164" />
        {columns.map((x) => (
          <path key={x} d={`M${x} 106 V162 M${x + 12} 106 V162`} />
        ))}
        <path d="M92 164 L92 132 Q100 124 108 132 L108 164" />
        <path d="M20 176 H180 M26 170 H174" />
        <circle cx="100" cy="84" r="6" />
      </g>
    </svg>
  );
}
