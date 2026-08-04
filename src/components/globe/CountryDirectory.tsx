"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { GlobeMarker } from "@/lib/types";
import { useIsClient } from "@/lib/useIsClient";
import { t, type Dictionary, type Locale } from "@/lib/i18n";

/**
 * A searchable list of every country on the globe. The 3D markers are the
 * primary way in, but they are not reachable by screen readers or on small
 * touch targets — this panel is the equivalent path to the same pages.
 */
export default function CountryDirectory({
  markers,
  dict,
  locale,
}: {
  markers: GlobeMarker[];
  dict: Dictionary;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const isClient = useIsClient();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? markers.filter(
          (m) => m.name.toLowerCase().includes(q) || m.slug.includes(q),
        )
      : markers;
    return [...list].sort((a, b) => b.siteCount - a.siteCount);
  }, [markers, query]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      // Keep focus inside the panel while it is open.
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button, input, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const dialog = (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-void/70 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={dict.directory.dialogLabel}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col glass-strong sm:rounded-l-[28px]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--glass-border)] p-5">
              <h2 className="font-display text-lg font-semibold">{dict.directory.title}</h2>
              <button
                type="button"
                onClick={close}
                className="rounded-full p-2 text-muted transition hover:bg-[var(--hover-surface)] hover:text-ink"
                aria-label={dict.common.close}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 pb-3">
              <label htmlFor={listId} className="sr-only">
                {dict.directory.searchLabel}
              </label>
              <input
                ref={inputRef}
                id={listId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.directory.searchPlaceholder}
                className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-faint focus:border-aurora/60 focus:bg-[var(--active-surface)]"
              />
            </div>

            <ul className="scrollbar-slim flex-1 space-y-1 overflow-y-auto px-3 pb-6">
              {results.map((marker) => (
                <li key={marker.slug}>
                  <Link
                    href={`/${locale}/country/${marker.slug}`}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-[var(--hover-surface)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://flagcdn.com/w80/${marker.code}.png`}
                      alt=""
                      width={32}
                      height={22}
                      loading="lazy"
                      className="h-[22px] w-8 rounded-[3px] object-cover ring-1 ring-[var(--ring-subtle)]"
                    />
                    <span className="flex-1 text-sm font-medium">{marker.name}</span>
                    <span className="text-xs tabular-nums text-muted">
                      {marker.siteCount}
                    </span>
                  </Link>
                </li>
              ))}
              {results.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-muted">
                  {t(dict.directory.empty, { query })}
                </li>
              )}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium text-ink transition hover:bg-[var(--hover-surface)] active:scale-[0.98]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        {dict.home.browseCountries}
      </button>

      {/* Rendered into <body>: the home page wraps its overlay chrome in
          `pointer-events-none` so the globe stays draggable, and a dialog
          nested inside it would inherit that and ignore every click. */}
      {isClient && createPortal(dialog, document.body)}
    </>
  );
}
