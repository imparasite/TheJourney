import { forwardRef } from "react";

/**
 * A little paper airplane. It is drawn pointing along +x around the origin;
 * JourneyMap moves it by writing a `transform` attribute (translate + rotate)
 * every animation frame, so React never re-renders while scrolling.
 */
export const Marker = forwardRef<SVGGElement, { scale: number; initial: string }>(function Marker({ scale, initial }, ref) {
  return (
    <g ref={ref} transform={initial} style={{ willChange: "transform" }}>
      <g transform={`scale(${scale})`}>
        {/* soft shadow on the paper */}
        <ellipse cx="-4" cy="16" rx="16" ry="4" fill="#33281f" opacity="0.12" />
        <path d="M20 0 L-16 -14 L-8 0 L-16 14 Z" fill="#fffaf0" stroke="#33281f" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M20 0 L-8 0 L-16 14 Z" fill="#e9dcc3" stroke="#33281f" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M-8 0 L-4 7" stroke="#33281f" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="-14" cy="-10" r="1.6" fill="#d08060" />
      </g>
    </g>
  );
});
