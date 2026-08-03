"use client";

import dynamic from "next/dynamic";
import { formatCoordinate } from "@/lib/format";

// Leaflet touches `window` at module scope, so it can only load in the browser.
const SiteMapInner = dynamic(() => import("./SiteMapInner"), {
  ssr: false,
  loading: () => (
    <div className="skeleton-shimmer relative h-full w-full overflow-hidden bg-surface" />
  ),
});

export default function SiteMap({
  latitude,
  longitude,
  name,
}: {
  latitude: number;
  longitude: number;
  name: string;
}) {
  return (
    <section aria-label={`Map showing the location of ${name}`} className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-semibold">Location</h3>
        <p className="text-xs tabular-nums text-faint">
          {formatCoordinate(latitude, "lat")} · {formatCoordinate(longitude, "lng")}
        </p>
      </div>

      <div className="h-72 overflow-hidden rounded-[var(--radius-card)] border border-white/10 sm:h-80">
        <SiteMapInner latitude={latitude} longitude={longitude} name={name} />
      </div>
    </section>
  );
}
