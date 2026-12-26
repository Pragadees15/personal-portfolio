/**
 * Ambient background — pure CSS, zero runtime cost.
 * A soft warm light wash, a fine hairline grid faded at the edges, and a
 * quiet bottom vignette. No gradients-as-decoration, no glow, no dots.
 */
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Soft warm light from the top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 0%, color-mix(in oklab, var(--foreground) 3.5%, transparent), transparent 70%)",
        }}
      />

      {/* Fine hairline grid, faded toward the edges */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 4%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 4%, transparent) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(75% 55% at 50% 18%, black 15%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(75% 55% at 50% 18%, black 15%, transparent 100%)",
        }}
      />

      {/* Quiet bottom vignette to ground content */}
      <div
        className="absolute inset-x-0 bottom-0 h-[35vh]"
        style={{
          background:
            "linear-gradient(to top, color-mix(in oklab, var(--foreground) 2.5%, transparent), transparent)",
        }}
      />
    </div>
  );
}
