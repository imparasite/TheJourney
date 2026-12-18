/**
 * Paper texture overlay: soft colour washes plus a tiled grain.
 * Drop it inside any `relative` container.
 */
export function PaperTexture({
  className = "",
  grain = 0.35,
  wash = true,
}: {
  className?: string;
  grain?: number;
  wash?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {wash && <div className="paper-wash absolute inset-0" />}
      <div className="paper-grain absolute inset-0 mix-blend-multiply" style={{ opacity: grain }} />
    </div>
  );
}
