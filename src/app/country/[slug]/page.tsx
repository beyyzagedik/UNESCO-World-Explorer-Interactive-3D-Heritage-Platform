import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CountryHero from "@/components/country/CountryHero";
import HeritageGrid from "@/components/country/HeritageGrid";
import { countriesWithSites, getCountry } from "@/data";

export function generateStaticParams() {
  return countriesWithSites.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/country/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);

  if (!country) return { title: "Country not found" };

  const title = `${country.name} — ${country.siteCount} UNESCO World Heritage Sites`;
  const description = country.description;

  return {
    title,
    description,
    alternates: { canonical: `/country/${country.slug}` },
    openGraph: {
      title,
      description,
      url: `/country/${country.slug}`,
      images: country.sites[0]?.heroImage
        ? [{ url: country.sites[0].heroImage, alt: country.sites[0].name }]
        : undefined,
    },
  };
}

export default async function CountryPage({ params }: PageProps<"/country/[slug]">) {
  const { slug } = await params;
  const country = getCountry(slug);

  if (!country) notFound();

  const backdrop = country.sites.find((site) => site.heroImage)?.heroImage;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `UNESCO World Heritage Sites in ${country.name}`,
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
        // Data is authored in this repo, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CountryHero country={country} backdrop={backdrop} />

      <section
        aria-label={`Heritage sites in ${country.name}`}
        className="mx-auto max-w-6xl px-5 pb-24 sm:px-8"
      >
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            World Heritage Sites
          </h2>
          <p className="text-sm text-muted">
            {country.siteCount} inscribed {country.siteCount === 1 ? "property" : "properties"}
          </p>
        </div>

        <HeritageGrid sites={country.sites} />
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-faint sm:px-8">
          <p>
            An independent educational project. Not affiliated with UNESCO.
          </p>
          <Link href="/" className="text-muted transition hover:text-ink">
            Return to the globe →
          </Link>
        </div>
      </footer>
    </main>
  );
}
