import type { Country } from "@/lib/types";

/**
 * Countries featured on the globe. `latitude`/`longitude` are the camera
 * targets used when flying to a country, not strict geographic centroids —
 * they are nudged toward where the heritage sites actually cluster.
 */
export const countries: Country[] = [
  {
    code: "tr",
    name: "Türkiye",
    nativeName: "Türkiye",
    slug: "turkiye",
    flagEmoji: "🇹🇷",
    latitude: 39.0,
    longitude: 35.2,
    region: "Western Asia",
    description:
      "Anatolia carries an unbroken memory of settlement stretching back ten thousand years. From Neolithic Göbekli Tepe to Roman theatres, Seljuk caravanserais and Ottoman mosque complexes, successive civilisations were layered onto the same ground.",
  },
  {
    code: "it",
    name: "Italy",
    nativeName: "Italia",
    slug: "italy",
    flagEmoji: "🇮🇹",
    latitude: 42.5,
    longitude: 12.5,
    region: "Southern Europe",
    description:
      "Italy holds more World Heritage properties than any other country. Its list reads as a history of European art itself: Roman engineering, Renaissance city-states, Baroque theatre and volcanic landscapes that buried and preserved entire towns.",
  },
  {
    code: "cn",
    name: "China",
    nativeName: "中国",
    slug: "china",
    flagEmoji: "🇨🇳",
    latitude: 35.0,
    longitude: 105.0,
    region: "Eastern Asia",
    description:
      "From imperial capitals to karst river valleys, China's inscriptions span four millennia of continuous statecraft, and include some of the largest engineered structures ever attempted by any civilisation.",
  },
  {
    code: "fr",
    name: "France",
    nativeName: "France",
    slug: "france",
    flagEmoji: "🇫🇷",
    latitude: 46.6,
    longitude: 2.4,
    region: "Western Europe",
    description:
      "France's heritage runs from Palaeolithic painted caves to Gothic cathedrals and the absolutist theatre of Versailles — a long argument about how light, stone and landscape can be shaped into national identity.",
  },
  {
    code: "es",
    name: "Spain",
    nativeName: "España",
    slug: "spain",
    flagEmoji: "🇪🇸",
    latitude: 40.2,
    longitude: -3.7,
    region: "Southern Europe",
    description:
      "Eight centuries of Islamic, Jewish and Christian coexistence left Spain with an architecture unlike anywhere else in Europe, later reinterpreted by Modernista architects who turned Barcelona into a laboratory of form.",
  },
  {
    code: "gr",
    name: "Greece",
    nativeName: "Ελλάδα",
    slug: "greece",
    flagEmoji: "🇬🇷",
    latitude: 38.6,
    longitude: 23.2,
    region: "Southern Europe",
    description:
      "The sanctuaries, theatres and monasteries of Greece are where Western ideas of proportion, democracy and drama were first given physical form — and where Byzantine spirituality later rebuilt them in mosaic and gold.",
  },
  {
    code: "de",
    name: "Germany",
    nativeName: "Deutschland",
    slug: "germany",
    flagEmoji: "🇩🇪",
    latitude: 51.1,
    longitude: 10.4,
    region: "Central Europe",
    description:
      "Germany's list moves from Carolingian chapels and Rhine castles to the Bauhaus — a country that repeatedly rebuilt its idea of what a building should mean after each rupture in its history.",
  },
  {
    code: "gb",
    name: "United Kingdom",
    nativeName: "United Kingdom",
    slug: "united-kingdom",
    flagEmoji: "🇬🇧",
    latitude: 54.0,
    longitude: -2.5,
    region: "Northern Europe",
    description:
      "Neolithic astronomy, a Roman frontier wall, Georgian urban planning and the first factories of the Industrial Revolution — Britain's inscriptions trace how an island exported its ideas of order to the world.",
  },
  {
    code: "in",
    name: "India",
    nativeName: "भारत",
    slug: "india",
    flagEmoji: "🇮🇳",
    latitude: 22.0,
    longitude: 79.0,
    region: "Southern Asia",
    description:
      "Buddhist rock-cut monasteries, Hindu temple towns, Mughal marble gardens and colonial railways sit side by side, recording a subcontinent that absorbed every faith and empire that reached it.",
  },
  {
    code: "jp",
    name: "Japan",
    nativeName: "日本",
    slug: "japan",
    flagEmoji: "🇯🇵",
    latitude: 36.2,
    longitude: 138.2,
    region: "Eastern Asia",
    description:
      "Japan's heritage is built largely in wood and rebuilt by ritual — temples renewed for over a millennium, castles engineered against earthquakes, and one ruin deliberately left broken as a warning.",
  },
  {
    code: "mx",
    name: "Mexico",
    nativeName: "México",
    slug: "mexico",
    flagEmoji: "🇲🇽",
    latitude: 19.8,
    longitude: -99.1,
    region: "North America",
    description:
      "Mesoamerican pyramids aligned to the sun and Spanish colonial cities built from their stones — Mexico's list is a record of collision, survival and the astronomy of civilisations that mapped the sky without telescopes.",
  },
  {
    code: "eg",
    name: "Egypt",
    nativeName: "مصر",
    slug: "egypt",
    flagEmoji: "🇪🇬",
    latitude: 26.2,
    longitude: 31.5,
    region: "Northern Africa",
    description:
      "Along a single river, Egypt preserves the oldest monumental architecture on Earth, plus the medieval Islamic capital of Cairo and the desert monasteries where Christian monasticism began.",
  },
  {
    code: "pe",
    name: "Peru",
    nativeName: "Perú",
    slug: "peru",
    flagEmoji: "🇵🇪",
    latitude: -12.0,
    longitude: -75.0,
    region: "South America",
    description:
      "Peru's sites climb from Pacific desert geoglyphs to Andean cloud forest citadels, tracing Inca and pre-Inca states that governed vertical empires without the wheel or written script.",
  },
  {
    code: "us",
    name: "United States",
    nativeName: "United States",
    slug: "united-states",
    flagEmoji: "🇺🇸",
    latitude: 39.5,
    longitude: -98.4,
    region: "North America",
    description:
      "The United States pioneered the national park idea, and most of its inscriptions are natural: canyons, geysers and cave systems protected before the word 'conservation' had entered common use.",
  },
  {
    code: "br",
    name: "Brazil",
    nativeName: "Brasil",
    slug: "brazil",
    flagEmoji: "🇧🇷",
    latitude: -12.0,
    longitude: -50.0,
    region: "South America",
    description:
      "Baroque mining towns, a modernist capital built from nothing in forty-one months, and the largest tropical forest reserves on the planet — Brazil's heritage is defined by extremes of scale.",
  },
  {
    code: "ru",
    name: "Russia",
    nativeName: "Россия",
    slug: "russia",
    flagEmoji: "🇷🇺",
    latitude: 58.0,
    longitude: 45.0,
    region: "Eastern Europe",
    description:
      "Onion domes, imperial palaces and the deepest lake on Earth: Russia's list stretches across eleven time zones, from medieval Orthodox kremlins to Siberian freshwater ecosystems.",
  },
  {
    code: "au",
    name: "Australia",
    nativeName: "Australia",
    slug: "australia",
    flagEmoji: "🇦🇺",
    latitude: -25.3,
    longitude: 133.8,
    region: "Oceania",
    description:
      "The oldest continuous human culture on Earth shares this list with the largest living structure — reef, desert and rainforest that evolved in isolation for tens of millions of years.",
  },
  {
    code: "ma",
    name: "Morocco",
    nativeName: "المغرب",
    slug: "morocco",
    flagEmoji: "🇲🇦",
    latitude: 31.8,
    longitude: -6.9,
    region: "Northern Africa",
    description:
      "Imperial cities of tile, cedar and rammed earth, where Andalusian, Berber and Saharan traditions met — including the labyrinth that is still the largest car-free urban area in the world.",
  },
  {
    code: "kh",
    name: "Cambodia",
    nativeName: "កម្ពុជា",
    slug: "cambodia",
    flagEmoji: "🇰🇭",
    latitude: 13.4,
    longitude: 104.0,
    region: "South-Eastern Asia",
    description:
      "The Khmer Empire built the largest religious complex ever constructed, sustained by a hydraulic city of canals and reservoirs that supported perhaps a million people in the twelfth century.",
  },
  {
    code: "jo",
    name: "Jordan",
    nativeName: "الأردن",
    slug: "jordan",
    flagEmoji: "🇯🇴",
    latitude: 31.0,
    longitude: 36.2,
    region: "Western Asia",
    description:
      "Carved facades in rose sandstone, a desert of wind-sculpted granite, and one of the oldest continuously inhabited towns on Earth — Jordan sits on the crossroads of every caravan route in the Levant.",
  },
];

export const countryByCode = new Map(countries.map((c) => [c.code, c]));
export const countryBySlug = new Map(countries.map((c) => [c.slug, c]));
