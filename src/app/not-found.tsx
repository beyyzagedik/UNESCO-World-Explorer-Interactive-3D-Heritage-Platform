import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="starfield flex min-h-dvh flex-col items-center justify-center px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 aurora-wash" aria-hidden />

      <div className="relative">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-aurora/80">
          Off the map
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Nothing inscribed here
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          This page does not exist. The globe, however, still has plenty of
          places worth finding.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-void transition hover:bg-white active:scale-[0.98]"
        >
          Back to the globe
        </Link>
      </div>
    </main>
  );
}
