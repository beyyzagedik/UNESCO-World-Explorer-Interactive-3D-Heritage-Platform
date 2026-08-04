"use client";

import type { Dictionary } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/useTheme";

/** Two-state switch: light or dark, nothing in between. */
export default function ThemeToggle({ dict }: { dict: Dictionary }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  // The label names where the button will take you, not where you are.
  const label = next === "light" ? dict.common.themeLight : dict.common.themeDark;

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`${dict.common.theme}: ${label}`}
      title={`${dict.common.theme}: ${label}`}
      className="pointer-events-auto inline-flex items-center gap-2 rounded-full glass px-3.5 py-2.5 text-sm font-medium text-ink transition hover:bg-[var(--hover-surface)]"
    >
      <span aria-hidden className="grid place-items-center">
        {theme === "light" ? <SunIcon /> : <MoonIcon />}
      </span>
      <span className="sr-only sm:not-sr-only">{label}</span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}
