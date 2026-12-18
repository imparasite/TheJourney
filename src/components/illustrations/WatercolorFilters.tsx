/**
 * Shared SVG filter definitions. Rendered once in the layout; every inline SVG on the
 * page can reference them with filter="url(#wc-edge)" and friends.
 */
export function WatercolorFilters() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        {/* Wobbly, bleeding edges for painted shapes (illustrations). */}
        <filter id="wc-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="0.5" />
        </filter>

        {/* Large, soft washes for skies and hills. */}
        <filter id="wc-wash" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="3" />
        </filter>

        {/* Slight hand-drawn wobble for ink outlines. */}
        <filter id="wc-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Pigment granulation inside a shape. */}
        <filter id="wc-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="5" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.1" result="alpha" />
          <feComposite in="SourceGraphic" in2="alpha" operator="in" />
        </filter>

        {/* Warm glow for the current destination. */}
        <radialGradient id="wc-glow">
          <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#ffd98a" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
