import type { Dictionary } from "./en";

/**
 * Turkish UI copy. Typed as `Dictionary`, so any key that drifts from `en.ts`
 * becomes a build error.
 */
export const tr: Dictionary = {
  meta: {
    siteTitle: "UNESCO Dünya Kâşifi — Etkileşimli 3B Miras Platformu",
    titleTemplate: "%s · UNESCO Dünya Kâşifi",
    description:
      "{countries} ülkedeki {sites} UNESCO Dünya Mirası'nı etkileşimli 3B dünya üzerinde keşfedin; fotoğraflar, haritalar ve her mirasın listeye alınma hikâyesiyle birlikte.",
    ogDescription:
      "Dünyayı döndürün, {countries} ülkeden {sites} Dünya Mirası'nı keşfedin.",
    countryTitle: "{country} — {count} UNESCO Dünya Mirası",
  },
  common: {
    skipToContent: "İçeriğe geç",
    close: "Kapat",
    language: "Dil",
    theme: "Tema",
    themeLight: "Açık",
    themeDark: "Koyu",
    themeSystem: "Sistem",
  },
  home: {
    eyebrow: "Dünya Mirası",
    title: "UNESCO Dünya Kâşifi",
    subtitle:
      "Dünyayı döndürün ve bir ülkeyi açarak UNESCO'nun yeri doldurulamaz saydığı yerleri keşfedin.",
    hint: "Döndürmek için sürükleyin · yakınlaşmak için kaydırın · yolculuk için bir bayrağa dokunun",
    browseCountries: "Tüm ülkelere göz at",
    stats: {
      sites: "Miras",
      countries: "Ülke",
      cultural: "Kültürel",
      natural: "Doğal",
    },
    marker: {
      siteCount: "{count} UNESCO Dünya Mirası",
      siteCountPlural: "{count} UNESCO Dünya Mirası",
    },
  },
  directory: {
    title: "Ülkeler",
    searchLabel: "Ülke ara",
    searchPlaceholder: "Ülke ara…",
    empty: "“{query}” ile eşleşen ülke yok.",
    dialogLabel: "Ülkelere göz at",
  },
  country: {
    back: "Dünyaya dön",
    sectionTitle: "Dünya Mirasları",
    sectionLabel: "{country} ülkesindeki miraslar",
    inscribedCount: "{count} kayıtlı miras",
    inscribedCountPlural: "{count} kayıtlı miras",
    stats: {
      heritageSites: "Miras sayısı",
      firstInscribed: "İlk kayıt",
      cultural: "Kültürel",
      natural: "Doğal",
    },
    filterLabel: "Kategoriye göre süz",
    filterAll: "Tümü",
    footerNote: "Bağımsız bir eğitim projesidir. UNESCO ile bağlantılı değildir.",
    footerLink: "Dünyaya dön →",
  },
  card: {
    inscribed: "{year} yılında listeye alındı",
    openDetails: "{name}, {city}. Ayrıntıları aç.",
  },
  detail: {
    close: "Ayrıntıları kapat",
    subtitle: "{city}, {country} · {year} yılında listeye alındı",
    terms: {
      city: "Şehir",
      region: "Bölge",
      category: "Kategori",
      inscribed: "Listeye alınma",
    },
    gallery: "Galeri",
    galleryLabel: "{name} fotoğraf galerisi",
    photoAlt: "{name} — {total} fotoğraftan {index}.",
    nextPhoto: "Sonraki fotoğraf",
    previousPhoto: "Önceki fotoğraf",
    location: "Konum",
    mapLabel: "{name} konumunu gösteren harita",
    facts: "Bilmekte fayda var",
    factsLabel: "İlginç bilgiler",
    credit:
      "Fotoğraflar Wikimedia Commons'tan alınmıştır. Kayıt bilgileri UNESCO Dünya Mirası Listesi'ne dayanır.",
  },
  categories: {
    Cultural: "Kültürel",
    Natural: "Doğal",
    Mixed: "Karma",
  },
  notFound: {
    eyebrow: "Haritanın dışında",
    title: "Burada kayıtlı bir miras yok",
    body: "Bu sayfa mevcut değil. Yine de dünyada keşfetmeye değer pek çok yer var.",
    action: "Dünyaya dön",
  },
};
