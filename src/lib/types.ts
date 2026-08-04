export type HeritageCategory = "Cultural" | "Natural" | "Mixed";

export interface InterestingFact {
  question: string;
  answer: string;
}

/** A single UNESCO World Heritage property. */
export interface HeritageSite {
  id: string;
  country: string;
  countryCode: string;
  city: string;
  name: string;
  description: string;
  category: HeritageCategory;
  unescoYear: number;
  latitude: number;
  longitude: number;
  heroImage: string;
  gallery: string[];
  interestingFacts: InterestingFact[];
  location: string;
  /** English Wikipedia article title, used to resolve real photography. */
  wikipedia: string;
}

/** Source record for a site before image URLs are resolved. */
export type HeritageSiteSeed = Omit<HeritageSite, "heroImage" | "gallery" | "country" | "countryCode">;

export interface Country {
  code: string;
  name: string;
  nativeName: string;
  slug: string;
  flagEmoji: string;
  latitude: number;
  longitude: number;
  description: string;
  region: string;
}

export interface CountryWithSites extends Country {
  sites: HeritageSite[];
  siteCount: number;
}

/**
 * Translatable fields of a heritage site. Structural data — coordinates, year,
 * category, image paths — is locale-independent and stays in the seed files.
 * Any field left out falls back to the English seed.
 */
export interface LocalizedSite {
  name?: string;
  city?: string;
  location?: string;
  description?: string;
  interestingFacts?: InterestingFact[];
}

/** Translatable fields of a country. */
export interface LocalizedCountry {
  name?: string;
  description?: string;
  region?: string;
}

export interface GlobeMarker {
  slug: string;
  code: string;
  name: string;
  flagEmoji: string;
  lat: number;
  lng: number;
  siteCount: number;
}
