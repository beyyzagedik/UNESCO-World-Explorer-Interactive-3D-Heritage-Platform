import type {
  Country,
  CountryWithSites,
  GlobeMarker,
  HeritageSite,
  HeritageSiteSeed,
} from "@/lib/types";
import { countries, countryByCode } from "./countries";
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

function hydrate(seed: HeritageSiteSeed, country: Country): HeritageSite {
  const resolved = imagesFor(seed.id);
  return {
    ...seed,
    country: country.name,
    countryCode: country.code,
    heroImage: resolved.hero,
    gallery: resolved.gallery,
  };
}

export const sites: HeritageSite[] = countries.flatMap((country) =>
  (seedsByCountry[country.code] ?? []).map((seed) => hydrate(seed, country)),
);

export const siteById = new Map(sites.map((s) => [s.id, s]));

export const countriesWithSites: CountryWithSites[] = countries
  .map((country) => {
    const countrySites = sites
      .filter((s) => s.countryCode === country.code)
      .sort((a, b) => a.unescoYear - b.unescoYear || a.name.localeCompare(b.name));
    return { ...country, sites: countrySites, siteCount: countrySites.length };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const countryWithSitesBySlug = new Map(countriesWithSites.map((c) => [c.slug, c]));

export function getCountry(slug: string): CountryWithSites | undefined {
  return countryWithSitesBySlug.get(slug);
}

export const globeMarkers: GlobeMarker[] = countriesWithSites.map((country) => ({
  slug: country.slug,
  code: country.code,
  name: country.name,
  flagEmoji: country.flagEmoji,
  lat: country.latitude,
  lng: country.longitude,
  siteCount: country.siteCount,
}));

export const totalSiteCount = sites.length;
export const totalCountryCount = countries.length;

export { countries, countryByCode };
