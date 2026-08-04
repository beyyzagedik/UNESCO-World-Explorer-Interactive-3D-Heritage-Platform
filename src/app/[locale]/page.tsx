import { notFound } from "next/navigation";
import HeritageGlobe from "@/components/globe/HeritageGlobe";
import CountryDirectory from "@/components/globe/CountryDirectory";
import LocaleSwitcher from "@/components/ui/LocaleSwitcher";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getGlobeMarkers, getSites, totalCountryCount, totalSiteCount } from "@/data";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const markers = getGlobeMarkers(locale);

  const categoryCounts = getSites(locale).reduce<Record<string, number>>((acc, site) => {
    acc[site.category] = (acc[site.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    // The globe is a view of space, so this screen keeps the night palette
    // whatever the site-wide theme is set to.
    <main
      id="main"
      data-theme="dark"
      className="starfield relative h-dvh w-full overflow-hidden bg-void text-ink"
    >
      <div className="pointer-events-none absolute inset-0 aurora-wash" aria-hidden />

      <HeritageGlobe markers={markers} dict={dict} locale={locale} />

      {/* Overlay chrome. The wrapper stays click-through so the globe keeps
          receiving drag events; individual controls opt back in. */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-aurora/80">
              {dict.home.eyebrow}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.home.title}
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {dict.home.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-2">
              <ThemeToggle dict={dict} />
              <LocaleSwitcher locale={locale} />
            </div>
            <dl className="hidden gap-3 sm:flex">
              <Stat label={dict.home.stats.sites} value={totalSiteCount} />
              <Stat label={dict.home.stats.countries} value={totalCountryCount} />
              <Stat label={dict.home.stats.cultural} value={categoryCounts.Cultural ?? 0} />
              <Stat label={dict.home.stats.natural} value={categoryCounts.Natural ?? 0} />
            </dl>
          </div>
        </header>

        <footer className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[16rem] text-xs leading-relaxed text-faint">{dict.home.hint}</p>
          <CountryDirectory markers={markers} dict={dict} locale={locale} />
        </footer>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl glass px-4 py-2.5 text-center">
      <dt className="text-[10px] uppercase tracking-[0.18em] text-faint">{label}</dt>
      <dd className="font-display text-xl font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
