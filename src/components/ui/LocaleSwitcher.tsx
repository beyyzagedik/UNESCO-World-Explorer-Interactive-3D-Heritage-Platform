"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n";

/**
 * Swaps the locale segment while keeping the rest of the path, so switching
 * language on a country page lands on the same country.
 */
export default function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <div className="pointer-events-auto inline-flex items-center gap-0.5 rounded-full glass p-1">
      {locales.map((option) => {
        const active = option === locale;
        const segments = pathname.split("/");
        segments[1] = option;
        const href = segments.join("/") || `/${option}`;

        return (
          <Link
            key={option}
            href={href}
            hrefLang={option}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              active ? "bg-ink text-void" : "text-muted hover:bg-[var(--hover-surface)] hover:text-ink"
            }`}
          >
            <span className="sr-only">{localeNames[option]}</span>
            <span aria-hidden>{option}</span>
          </Link>
        );
      })}
    </div>
  );
}
