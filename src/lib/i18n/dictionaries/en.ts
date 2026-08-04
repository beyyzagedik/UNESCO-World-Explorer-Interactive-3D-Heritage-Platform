/**
 * Canonical UI copy. `tr.ts` is typed against this object, so a missing or
 * misspelled key fails the build rather than silently rendering English.
 */
export const en = {
  meta: {
    siteTitle: "UNESCO World Explorer — Interactive 3D Heritage Platform",
    titleTemplate: "%s · UNESCO World Explorer",
    description:
      "Explore {sites} UNESCO World Heritage Sites across {countries} countries on an interactive 3D globe, with photography, maps and the stories behind each inscription.",
    ogDescription:
      "Spin the globe and discover {sites} World Heritage Sites across {countries} countries.",
    countryTitle: "{country} — {count} UNESCO World Heritage Sites",
  },
  common: {
    skipToContent: "Skip to content",
    close: "Close",
    language: "Language",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
  },
  home: {
    eyebrow: "World Heritage",
    title: "UNESCO World Explorer",
    subtitle:
      "Spin the globe and open a country to explore the places UNESCO considers irreplaceable.",
    hint: "Drag to rotate · scroll to zoom · tap a flag to travel",
    browseCountries: "Browse all countries",
    stats: {
      sites: "Sites",
      countries: "Countries",
      cultural: "Cultural",
      natural: "Natural",
    },
    marker: {
      /** Shown in the globe tooltip and as the marker's accessible name. */
      siteCount: "{count} UNESCO Heritage Site",
      siteCountPlural: "{count} UNESCO Heritage Sites",
    },
  },
  directory: {
    title: "Countries",
    searchLabel: "Search countries",
    searchPlaceholder: "Search countries…",
    empty: "No countries match “{query}”.",
    dialogLabel: "Browse countries",
  },
  country: {
    back: "Back to the globe",
    sectionTitle: "World Heritage Sites",
    sectionLabel: "Heritage sites in {country}",
    inscribedCount: "{count} inscribed property",
    inscribedCountPlural: "{count} inscribed properties",
    stats: {
      heritageSites: "Heritage sites",
      firstInscribed: "First inscribed",
      cultural: "Cultural",
      natural: "Natural",
    },
    filterLabel: "Filter by category",
    filterAll: "All",
    footerNote: "An independent educational project. Not affiliated with UNESCO.",
    footerLink: "Return to the globe →",
  },
  card: {
    inscribed: "Inscribed {year}",
    openDetails: "{name}, {city}. Open details.",
  },
  detail: {
    close: "Close details",
    subtitle: "{city}, {country} · Inscribed {year}",
    terms: {
      city: "City",
      region: "Region",
      category: "Category",
      inscribed: "Inscribed",
    },
    gallery: "Gallery",
    galleryLabel: "Photo gallery of {name}",
    photoAlt: "{name} — photograph {index} of {total}",
    nextPhoto: "Next photo",
    previousPhoto: "Previous photo",
    location: "Location",
    mapLabel: "Map showing the location of {name}",
    facts: "Good to know",
    factsLabel: "Interesting facts",
    credit:
      "Photography from Wikimedia Commons. Inscription details follow the UNESCO World Heritage List.",
  },
  categories: {
    Cultural: "Cultural",
    Natural: "Natural",
    Mixed: "Mixed",
  },
  notFound: {
    eyebrow: "Off the map",
    title: "Nothing inscribed here",
    body: "This page does not exist. The globe, however, still has plenty of places worth finding.",
    action: "Back to the globe",
  },
};

/**
 * Deliberately not `as const`: the literal types would force every translation
 * to repeat the English string. This keeps the shape and widens values to
 * `string`, so a missing or misspelled key still fails the build.
 */
export type Dictionary = typeof en;
