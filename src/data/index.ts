import type {
  Country,
  CountryWithSites,
  GlobeMarker,
  HeritageSite,
  HeritageSiteSeed,
} from "@/lib/types";
import type { Locale } from "@/lib/i18n/config";
import { countries as countrySeeds, countryByCode } from "./countries";
import { countryOverlay, siteOverlay } from "./i18n";
import { turkiye } from "./sites/turkiye";
import { france, italy, spain } from "./sites/europe-west";
import { germany, greece, russia, unitedKingdom } from "./sites/europe-north";
import { cambodia, china, india, japan, jordan } from "./sites/asia";
import { brazil, mexico, peru, unitedStates } from "./sites/americas";
import { australia, egypt, morocco } from "./sites/africa-oceania";
import remoteImages from "./images.generated.json";
import localImages from "./images.local.json";

type ImageSet = { hero: string; gallery: string[] };

/**
 * Photography is served from `public/heritage/` (`npm run download:images`).
 * Wikimedia rate-limits hotlinked requests, so the remote URLs resolved by
 * `npm run fetch:images` are only a fallback for anything not yet downloaded.
 */
const local = localImages as Record<string, ImageSet>;
const remote = remoteImages as Record<string, ImageSet>;

function imagesFor(id: string): ImageSet {
  const downloaded = local[id];
  const fallback = remote[id];

  return {
    hero: downloaded?.hero || fallback?.hero || "",
    gallery: downloaded?.gallery?.length ? downloaded.gallery : (fallback?.gallery ?? []),
  };
}

const seedsByCountry: Record<string, HeritageSiteSeed[]> = {
  tr: turkiye,
  it: italy,
  fr: france,
  es: spain,
  gr: greece,
  de: germany,
  gb: unitedKingdom,
  ru: russia,
  cn: china,
  in: india,
  jp: japan,
  kh: cambodia,
  jo: jordan,
  us: unitedStates,
  mx: mexico,
  pe: peru,
  br: brazil,
  eg: egypt,
  ma: morocco,
  au: australia,
};

function localiseCountry(seed: Country, locale: Locale): Country {
  const overlay = countryOverlay(locale, seed.code);
  if (!overlay) return seed;

  return {
    ...seed,
    name: overlay.name ?? seed.name,
    description: overlay.description ?? seed.description,
    region: overlay.region ?? seed.region,
  };
}

function hydrate(seed: HeritageSiteSeed, country: Country, locale: Locale): HeritageSite {
  const images = imagesFor(seed.id);
  const overlay = siteOverlay(locale, seed.id);

  return {
    ...seed,
    name: overlay?.name ?? seed.name,
    city: overlay?.city ?? seed.city,
    location: overlay?.location ?? seed.location,
    description: overlay?.description ?? seed.description,
    interestingFacts: overlay?.interestingFacts ?? seed.interestingFacts,
    country: country.name,
    countryCode: country.code,
    heroImage: images.hero,
    gallery: images.gallery,
  };
}

/**
 * Built per locale and memoised. The data set is small and fully static, so
 * building it once per locale at module scope keeps every page render cheap.
 */
const cache = new Map<Locale, CountryWithSites[]>();

export function getCountriesWithSites(locale: Locale): CountryWithSites[] {
  const cached = cache.get(locale);
  if (cached) return cached;

  const built = countrySeeds
    .map((seed) => {
      const country = localiseCountry(seed, locale);
      const sites = (seedsByCountry[country.code] ?? [])
        .map((site) => hydrate(site, country, locale))
        .sort((a, b) => a.unescoYear - b.unescoYear || a.name.localeCompare(b.name, locale));

      return { ...country, sites, siteCount: sites.length };
    })
    // Alphabetical order differs by locale — "Almanya" sorts very differently
    // from "Germany", and Turkish has its own collation rules.
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  cache.set(locale, built);
  return built;
}

export function getSites(locale: Locale): HeritageSite[] {
  return getCountriesWithSites(locale).flatMap((country) => country.sites);
}

export function getCountry(locale: Locale, slug: string): CountryWithSites | undefined {
  return getCountriesWithSites(locale).find((country) => country.slug === slug);
}

export function getGlobeMarkers(locale: Locale): GlobeMarker[] {
  return getCountriesWithSites(locale).map((country) => ({
    slug: country.slug,
    code: country.code,
    name: country.name,
    flagEmoji: country.flagEmoji,
    lat: country.latitude,
    lng: country.longitude,
    siteCount: country.siteCount,
  }));
}

/** Locale-independent totals, safe to use in any locale's copy. */
export const totalSiteCount = Object.values(seedsByCountry).reduce(
  (sum, list) => sum + list.length,
  0,
);
export const totalCountryCount = countrySeeds.length;

/** All slugs, for `generateStaticParams`. Slugs do not vary by locale. */
export const countrySlugs = countrySeeds.map((country) => country.slug);

export { countrySeeds as countries, countryByCode };
