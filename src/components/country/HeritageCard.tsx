"use client";

import { motion } from "framer-motion";
import type { HeritageSite } from "@/lib/types";
import { categoryStyles } from "@/lib/format";
import { t, type Dictionary } from "@/lib/i18n";
import UnescoMark from "@/components/ui/UnescoMark";
import SiteImage from "@/components/ui/SiteImage";

interface HeritageCardProps {
  site: HeritageSite;
  dict: Dictionary;
  index: number;
  onSelect: (site: HeritageSite) => void;
  /** Hidden while its expanded twin is on screen, so the shared layout reads as one element. */
  isExpanded: boolean;
}

export default function HeritageCard({
  site,
  dict,
  index,
  onSelect,
  isExpanded,
}: HeritageCardProps) {
  const category = categoryStyles[site.category];

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index, 8) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ visibility: isExpanded ? "hidden" : "visible" }}
    >
      <motion.button
        type="button"
        layoutId={`site-card-${site.id}`}
        onClick={() => onSelect(site)}
        aria-label={t(dict.card.openDetails, { name: site.name, city: site.city })}
        className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] glass text-left transition-shadow duration-500 ${category.glow}`}
        whileHover={{ y: -6, scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        <motion.div
          layoutId={`site-media-${site.id}`}
          className="relative aspect-[4/3] w-full overflow-hidden bg-surface"
        >
          <SiteImage
            src={site.heroImage}
            alt={site.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={70}
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent opacity-90" />

          <span className="absolute left-4 top-4">
            <UnescoMark className="h-8 w-8 text-white/85 drop-shadow-lg" />
          </span>

          <span
            className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${category.chip}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${category.dot}`} aria-hidden />
            {dict.categories[site.category]}
          </span>
        </motion.div>

        <div className="flex flex-1 flex-col gap-1.5 p-5">
          <motion.h3
            layoutId={`site-title-${site.id}`}
            className="font-display text-lg font-semibold leading-snug tracking-tight text-ink"
          >
            {site.name}
          </motion.h3>

          <p className="flex items-center gap-2 text-sm text-muted">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
              className="shrink-0"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {site.city}
          </p>

          <p className="mt-auto pt-3 text-xs uppercase tracking-[0.16em] text-faint">
            {t(dict.card.inscribed, { year: site.unescoYear })}
          </p>
        </div>
      </motion.button>
    </motion.li>
  );
}
