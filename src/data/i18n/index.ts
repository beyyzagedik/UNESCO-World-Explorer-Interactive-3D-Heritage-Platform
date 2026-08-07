import type { Locale } from "@/lib/i18n/config";
import type { LocalizedCountry, LocalizedSite } from "@/lib/types";
import { trCountries } from "./tr/countries";
import { trTurkiye } from "./tr/sites/turkiye";
import { trEuropeWest } from "./tr/sites/europe-west";
import { trEuropeNorth } from "./tr/sites/europe-north";
import { trAsia } from "./tr/sites/asia";
import { trAmericas } from "./tr/sites/americas";
import { trAfricaOceania } from "./tr/sites/africa-oceania";

/**
 * Translation overlays keyed by locale. English lives in the seed files, so it
 * has no overlay — an empty record means "use the seed as written".
 *
 * Entries are merged field by field, so a partially translated record still
 * renders, falling back to English for anything missing. That is what lets the
 * remaining site translations land in batches without breaking the build.
 */
const siteOverlays: Record<Locale, Record<string, LocalizedSite>> = {
  en: {},
  tr: {
    ...trTurkiye,
    ...trEuropeWest,
    ...trEuropeNorth,
    ...trAsia,
    ...trAmericas,
    ...trAfricaOceania,
  },
};

const countryOverlays: Record<Locale, Record<string, LocalizedCountry>> = {
  en: {},
  tr: trCountries,
};

export function siteOverlay(locale: Locale, id: string): LocalizedSite | undefined {
  return siteOverlays[locale][id];
}

export function countryOverlay(locale: Locale, code: string): LocalizedCountry | undefined {
  return countryOverlays[locale][code];
}

/** Coverage figures, used by the translation status script. */
export function overlayCoverage(locale: Locale) {
  return {
    sites: Object.keys(siteOverlays[locale]).length,
    countries: Object.keys(countryOverlays[locale]).length,
  };
}
