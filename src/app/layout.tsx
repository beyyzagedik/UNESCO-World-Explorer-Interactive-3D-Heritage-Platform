import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { totalCountryCount, totalSiteCount } from "@/data";
import MotionProvider from "@/components/ui/MotionProvider";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UNESCO World Explorer — Interactive 3D Heritage Platform",
    template: "%s · UNESCO World Explorer",
  },
  description: `Explore ${totalSiteCount} UNESCO World Heritage Sites across ${totalCountryCount} countries on an interactive 3D globe, with photography, maps and the stories behind each inscription.`,
  keywords: [
    "UNESCO",
    "World Heritage",
    "3D globe",
    "interactive map",
    "cultural heritage",
    "natural heritage",
    "travel",
  ],
  openGraph: {
    type: "website",
    siteName: "UNESCO World Explorer",
    title: "UNESCO World Explorer — Interactive 3D Heritage Platform",
    description: `Spin the globe and discover ${totalSiteCount} World Heritage Sites across ${totalCountryCount} countries.`,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "UNESCO World Explorer",
    description: `Spin the globe and discover ${totalSiteCount} World Heritage Sites across ${totalCountryCount} countries.`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  // The globe is a direct-manipulation surface; allowing pinch zoom on the
  // page itself would fight the camera controls.
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full`}>
      <head>
        {/* Heritage photography is served locally; only flags are remote. */}
        <link rel="preconnect" href="https://flagcdn.com" />

        {/* Preload globe textures — the browser discovers them before JS runs,
            shaving seconds off the initial globe render. */}
        <link rel="preload" href="/textures/earth-day.webp" as="fetch" crossOrigin="anonymous" />
        <link rel="preload" href="/textures/earth-night.webp" as="fetch" crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-full flex-col bg-void text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-aurora focus:px-5 focus:py-2.5 focus:font-medium focus:text-void"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
