import { forwardRef, type ReactNode, type Ref } from "react";
import type { MapLayout } from "./geometry";

interface Props {
  layout: MapLayout;
  maskId: string;
  /** Mask path: its dash offset is the "how much is drawn" value. */
  maskRef: Ref<SVGPathElement>;
  children?: ReactNode;
}

/**
 * The dashed route. A dashed ink path is revealed through a mask whose solid
 * stroke is drawn with stroke-dashoffset, so the visible line stays dashed
 * while it "draws itself". The `measureRef` path is used for getPointAtLength.
 */
export const RoutePath = forwardRef<SVGPathElement, Props>(function RoutePath({ layout, maskId, maskRef, children }, measureRef) {
  const { W, H, d, stroke, dash } = layout;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
      style={{ contain: "paint" }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <path
            ref={maskRef}
            className="js-draw"
            d={d}
            fill="none"
            stroke="#fff"
            strokeWidth={stroke * 8}
            pathLength={1}
            strokeDasharray="1 1"
            style={{ strokeDashoffset: 1 }}
          />
        </mask>
      </defs>

      {/* Faint pencil sketch of the whole route, so visitors see where it leads. */}
      <path d={d} fill="none" stroke="#33281f" strokeOpacity="0.14" strokeWidth={stroke * 0.5} strokeDasharray="2 9" strokeLinecap="round" />

      {/* The inked, dashed route, revealed by the mask. */}
      <g mask={`url(#${maskId})`}>
        <path
          ref={measureRef}
          d={d}
          fill="none"
          stroke="#5e4d3f"
          strokeWidth={stroke}
          strokeDasharray={dash}
          strokeLinecap="round"
        />
      </g>

      {children}
    </svg>
  );
});
