"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { HeritageSite } from "@/lib/types";
import { categoryStyles } from "@/lib/format";
import { t, type Dictionary } from "@/lib/i18n";
import UnescoMark from "@/components/ui/UnescoMark";
import SiteImage from "@/components/ui/SiteImage";
import Gallery from "./Gallery";
import FactsAccordion from "./FactsAccordion";
import SiteMap from "./SiteMap";

/**
 * The expanded twin of a HeritageCard. It shares `layoutId`s with the card so
 * Framer Motion morphs one into the other rather than cross-fading a modal.
 */
export default function SiteDetail({
  site,
  dict,
  onClose,
}: {
  site: HeritageSite;
  dict: Dictionary;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const category = categoryStyles[site.category];

  // Lock the page behind the overlay and restore focus on the way out.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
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
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const facts = [
    { term: dict.detail.terms.city, value: site.city },
    { term: dict.detail.terms.region, value: site.location },
    { term: dict.detail.terms.category, value: dict.categories[site.category] },
    { term: dict.detail.terms.inscribed, value: String(site.unescoYear) },
  ];

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto scrollbar-slim">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 bg-void/80 backdrop-blur-md"
        aria-hidden
      />

      <div className="relative flex min-h-full items-start justify-center p-0 sm:p-6">
        <motion.div
          ref={panelRef}
          layoutId={`site-card-${site.id}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`site-heading-${site.id}`}
          transition={{ type: "spring", stiffness: 240, damping: 30 }}
          className="relative w-full max-w-4xl overflow-hidden rounded-none glass-strong shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-[28px]"
        >
          <motion.div
            layoutId={`site-media-${site.id}`}
            className="relative aspect-[16/10] w-full overflow-hidden bg-surface sm:aspect-[21/9]"
          >
            <SiteImage
              src={site.heroImage}
              alt={site.name}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              quality={82}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />

            <span className="absolute left-5 top-5 sm:left-7 sm:top-7">
              <UnescoMark className="h-9 w-9 text-white/85 drop-shadow-lg" />
            </span>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={dict.detail.close}
              className="absolute right-4 top-4 rounded-full bg-void/60 p-2.5 text-ink backdrop-blur-md transition hover:bg-void/85 sm:right-6 sm:top-6"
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

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${category.chip}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${category.dot}`} aria-hidden />
                {dict.categories[site.category]}
              </span>

              <motion.h2
                layoutId={`site-title-${site.id}`}
                id={`site-heading-${site.id}`}
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-balance-pretty sm:text-4xl"
              >
                {site.name}
              </motion.h2>

              <p className="mt-1.5 text-sm text-muted">
                {t(dict.detail.subtitle, {
                  city: site.city,
                  country: site.country,
                  year: site.unescoYear,
                })}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-9 p-5 sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr] sm:gap-8">
              <p className="text-base leading-relaxed text-slate-300 text-balance-pretty">
                {site.description}
              </p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 self-start rounded-[var(--radius-card)] glass p-5 sm:grid-cols-1">
                {facts.map((fact) => (
                  <div key={fact.term}>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-faint">
                      {fact.term}
                    </dt>
                    <dd className="mt-0.5 text-sm text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Gallery images={site.gallery} title={site.name} dict={dict} />

            <SiteMap
              latitude={site.latitude}
              longitude={site.longitude}
              name={site.name}
              dict={dict}
            />

            <FactsAccordion facts={site.interestingFacts} dict={dict} />

            <p className="border-t border-[var(--glass-border)] pt-5 text-xs leading-relaxed text-faint">
              {dict.detail.credit}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
