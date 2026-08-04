import Link from "next/link";
import { defaultLocale, getDictionary } from "@/lib/i18n";

/**
 * `not-found` renders outside the matched route, so it receives no params and
 * cannot know the requested locale. It falls back to the default language.
 */
export default function NotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <main
      id="main"
      className="starfield relative flex min-h-dvh flex-col items-center justify-center px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 aurora-wash" aria-hidden />

      <div className="relative">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-aurora/80">
          {dict.notFound.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.notFound.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          {dict.notFound.body}
        </p>
        <Link
          href={`/${defaultLocale}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-void transition hover:opacity-90 active:scale-[0.98]"
        >
          {dict.notFound.action}
        </Link>
      </div>
    </main>
  );
}
