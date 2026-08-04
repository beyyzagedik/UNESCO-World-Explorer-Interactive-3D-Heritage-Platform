import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Outfit } from "next/font/google";
import { getDictionary, isLocale, locales, localeTags, t, type Locale } from "@/lib/i18n";
import { themeInitScript } from "@/lib/theme";
import InlineScript from "@/components/ui/InlineScript";
import { totalCountryCount, totalSiteCount } from "@/data";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://unesco-world-explorer.example";

/**
 * This is the root layout: it lives under `[locale]` so that `<html lang>`
 * reflects the requested language, which the docs explicitly allow.
 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const counts = { sites: totalSiteCount, countries: totalCountryCount };

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.meta.siteTitle,
      template: dict.meta.titleTemplate,
    },
    description: t(dict.meta.description, counts),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        locales.map((option) => [localeTags[option], `/${option}`]),
      ),
    },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteTitle,
      locale: localeTags[locale],
      title: dict.meta.siteTitle,
      description: t(dict.meta.ogDescription, counts),
      url: `/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteTitle,
      description: t(dict.meta.ogDescription, counts),
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04060d" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
  ],
  width: "device-width",
  initialScale: 1,
  // The globe is a direct-manipulation surface; unrestricted page zoom would
  // fight the camera controls.
  maximumScale: 5,
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  return (
    <html
      lang={localeTags[locale]}
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} h-full`}
    >
      <head>
        {/* Heritage photography is served locally; only flags are remote. */}
        <link rel="preconnect" href="https://flagcdn.com" />
        {/* Stamps data-theme before first paint so the page never flashes. */}
        <InlineScript html={themeInitScript} />
      </head>
      <body className="flex min-h-full flex-col bg-void text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-aurora focus:px-5 focus:py-2.5 focus:font-medium focus:text-void"
        >
          {dict.common.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
