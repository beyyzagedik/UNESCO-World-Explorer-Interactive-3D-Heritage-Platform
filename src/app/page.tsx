import HeritageGlobe from "@/components/globe/HeritageGlobe";
import CountryDirectory from "@/components/globe/CountryDirectory";
import {
  countriesWithSites,
  globeMarkers,
  totalCountryCount,
  totalSiteCount,
} from "@/data";

const categoryCounts = countriesWithSites
  .flatMap((c) => c.sites)
  .reduce<Record<string, number>>((acc, site) => {
    acc[site.category] = (acc[site.category] ?? 0) + 1;
    return acc;
  }, {});

export default function HomePage() {
  return (
    <main id="main" className="starfield relative h-dvh w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 aurora-wash" aria-hidden />

      <HeritageGlobe markers={globeMarkers} />

      {/* Overlay chrome. The wrapper stays click-through so the globe keeps
          receiving drag events; individual controls opt back in. */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-aurora/80">
              World Heritage
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              UNESCO World Explorer
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              Spin the globe and open a country to explore the places UNESCO
              considers irreplaceable.
            </p>
          </div>

          <dl className="hidden gap-3 sm:flex">
            <Stat label="Sites" value={totalSiteCount} />
            <Stat label="Countries" value={totalCountryCount} />
            <Stat label="Cultural" value={categoryCounts.Cultural ?? 0} />
            <Stat label="Natural" value={categoryCounts.Natural ?? 0} />
          </dl>
        </header>

        <footer className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[16rem] text-xs leading-relaxed text-faint">
            Drag to rotate · scroll to zoom · tap a flag to travel
          </p>
          <CountryDirectory markers={globeMarkers} />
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
