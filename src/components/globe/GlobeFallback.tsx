/**
 * Placeholder shown while the WebGL bundle loads. It mimics the globe's
 * silhouette so the first paint does not jump when the real scene appears.
 */
export default function GlobeFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 grid place-items-center"
      aria-hidden
    >
      <div className="relative">
        <div className="h-[52vmin] w-[52vmin] rounded-full bg-[radial-gradient(circle_at_32%_28%,var(--color-deep),var(--color-abyss)_58%,var(--color-void)_100%)] shadow-[0_0_120px_30px_rgb(var(--marker-glow-rgb)/0.12)]" />
        <div className="absolute inset-0 animate-pulse rounded-full ring-1 ring-aurora/20" />
      </div>
    </div>
  );
}
