"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CountryWithSites } from "@/lib/types";
import { flagUrl } from "@/lib/format";
import type { Dictionary, Locale } from "@/lib/i18n";
import LocaleSwitcher from "@/components/ui/LocaleSwitcher";
import ThemeToggle from "@/components/ui/ThemeToggle";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function CountryHero({
  country,
  backdrop,
  dict,
  locale,
}: {
  country: CountryWithSites;
  /** Photograph from one of the country's sites, used as an ambient wash. */
  backdrop?: string;
  dict: Dictionary;
  locale: Locale;
}) {
  const oldest = country.sites[0]?.unescoYear;

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden>
        {backdrop && (
          <Image
            src={backdrop}
            alt=""
            fill
            priority
            quality={70}
            sizes="100vw"
            className="scale-110 object-cover opacity-30 blur-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/85 to-void" />
        <div className="absolute inset-0 aurora-wash" />
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.09, delayChildren: 0.06 }}
        className="relative mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10"
      >
        <motion.div
          variants={rise}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-muted transition hover:bg-[var(--hover-surface)] hover:text-ink"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            {dict.country.back}
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle dict={dict} />
            <LocaleSwitcher locale={locale} />
          </div>
        </motion.div>

        <motion.div
          variants={rise}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7"
        >
          <div className="relative h-[68px] w-[102px] shrink-0 overflow-hidden rounded-xl shadow-[0_18px_50px_-12px_rgba(0,0,0,0.9)] ring-1 ring-[var(--ring-subtle)] sm:h-[92px] sm:w-[138px]">
            <Image
              src={flagUrl(country.code, 320)}
              alt={country.name}
              fill
              priority
              sizes="138px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-aurora/80">
              {country.region}
            </p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              {country.name}
            </h1>
            {country.nativeName !== country.name && (
              <p className="mt-1 text-sm text-faint">{country.nativeName}</p>
            )}
          </div>
        </motion.div>

        <motion.p
          variants={rise}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-prose text-balance-pretty sm:text-lg"
        >
          {country.description}
        </motion.p>

        <motion.dl
          variants={rise}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <HeroStat label={dict.country.stats.heritageSites} value={String(country.siteCount)} />
          {oldest && (
            <HeroStat label={dict.country.stats.firstInscribed} value={String(oldest)} />
          )}
          <HeroStat
            label={dict.country.stats.cultural}
            value={String(country.sites.filter((s) => s.category === "Cultural").length)}
          />
          <HeroStat
            label={dict.country.stats.natural}
            value={String(country.sites.filter((s) => s.category === "Natural").length)}
          />
        </motion.dl>
      </motion.div>
    </header>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl glass px-5 py-3">
      <dt className="text-[10px] uppercase tracking-[0.18em] text-faint">{label}</dt>
      <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
