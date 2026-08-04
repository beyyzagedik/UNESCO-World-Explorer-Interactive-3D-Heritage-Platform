import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CountryHero from "@/components/country/CountryHero";
import HeritageGrid from "@/components/country/HeritageGrid";
import { getDictionary, isLocale, locales, localeTags, plural, t } from "@/lib/i18n";
import { countrySlugs, getCountry } from "@/data";

export function generateStaticParams() {
  return locales.flatMap((locale) => countrySlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/country/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const country = getCountry(locale, slug);
  if (!country) return { title: "Not found" };

  const dict = getDictionary(locale);
  const title = t(dict.meta.countryTitle, {
    country: country.name,
    count: country.siteCount,
  });

  return {
    title,
    description: country.description,
    alternates: {
      canonical: `/${locale}/country/${country.slug}`,
      languages: Object.fromEntries(
        locales.map((option) => [localeTags[option], `/${option}/country/${country.slug}`]),
      ),
    },
    openGraph: {
      title,
      description: country.description,
      url: `/${locale}/country/${country.slug}`,
      images: country.sites[0]?.heroImage
        ? [{ url: country.sites[0].heroImage, alt: country.sites[0].name }]
        : undefined,
    },
  };
}

export default async function CountryPage({
  params,
}: PageProps<"/[locale]/country/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const country = getCountry(locale, slug);
  if (!country) notFound();

  const dict = getDictionary(locale);
  const backdrop = country.sites.find((site) => site.heroImage)?.heroImage;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t(dict.meta.countryTitle, { country: country.name, count: country.siteCount }),
    numberOfItems: country.siteCount,
    itemListElement: country.sites.map((site, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "LandmarksOrHistoricalBuildings",
        name: site.name,
        description: site.description,
        image: site.heroImage || undefined,
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.latitude,
          longitude: site.longitude,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: country.name,
        },
      },
    })),
  };

  return (
    <main id="main" className="starfield min-h-dvh">
      <script
        type="application/ld+json"
        // The data is authored in this repo, but escaping `<` is the documented
        // guard against a payload closing the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <CountryHero country={country} backdrop={backdrop} dict={dict} locale={locale} />

      <section
        aria-label={t(dict.country.sectionLabel, { country: country.name })}
        className="mx-auto max-w-6xl px-5 pb-24 sm:px-8"
      >
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {dict.country.sectionTitle}
          </h2>
          <p className="text-sm text-muted">
            {plural(
              country.siteCount,
              dict.country.inscribedCount,
              dict.country.inscribedCountPlural,
            )}
          </p>
        </div>

        <HeritageGrid sites={country.sites} dict={dict} />
      </section>

      <footer className="border-t border-[var(--glass-border)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-faint sm:px-8">
          <p>{dict.country.footerNote}</p>
          <Link href={`/${locale}`} className="text-muted transition hover:text-ink">
            {dict.country.footerLink}
          </Link>
        </div>
      </footer>
    </main>
  );
}
