"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { GlobeMethods } from "react-globe.gl";
import type { GlobeMarker } from "@/lib/types";
import { useMediaQuery } from "@/lib/useMediaQuery";
import GlobeFallback from "./GlobeFallback";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

interface HoverState {
  marker: GlobeMarker;
  x: number;
  y: number;
}

/** Camera altitude when resting vs. when flying into a country. */
const RESTING_ALTITUDE = 2.4;
const FLYTO_ALTITUDE = 0.62;
const FLYTO_MS = 1500;

export default function HeritageGlobe({ markers }: { markers: GlobeMarker[] }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const flyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [size, setSize] = useState({ width: 0, height: 0 });
  const [hover, setHover] = useState<HoverState | null>(null);
  const [ready, setReady] = useState(false);
  const [departing, setDeparting] = useState<GlobeMarker | null>(null);

  // Bloom and a 2x pixel ratio are wasted on small or low-power devices.
  const coarsePointer = useMediaQuery("(pointer: coarse)");
  const smallScreen = useMediaQuery("(max-width: 900px)");
  const quality = coarsePointer || smallScreen ? "low" : "high";

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Settle the camera on a pleasant starting view once the globe exists.
  // We set the POV instantly (0 ms) so the first visible frame is already
  // at the correct altitude — otherwise the default camera starts very close
  // to the globe, making it look like a thin ring for the duration of the
  // transition.
  useEffect(() => {
    if (!ready) return;
    globeRef.current?.pointOfView(
      { lat: 25, lng: 20, altitude: RESTING_ALTITUDE },
      0,
    );
  }, [ready]);

  useEffect(() => {
    return () => {
      if (flyTimer.current) clearTimeout(flyTimer.current);
    };
  }, []);

  const handleHover = useCallback(
    (marker: GlobeMarker | null, screen?: { x: number; y: number }) => {
      setHover(marker && screen ? { marker, x: screen.x, y: screen.y } : null);

      // Prefetch the country page as soon as the user hovers a marker.
      // This way the JS modules for the country page start downloading
      // while the cursor is still on the flag, well before any click.
      if (marker) {
        router.prefetch(`/country/${marker.slug}`);
      }
    },
    [router],
  );

  const handleSelect = useCallback(
    (marker: GlobeMarker) => {
      if (departing) return;
      setHover(null);
      setDeparting(marker);

      const href = `/country/${marker.slug}`;
      router.prefetch(href);

      if (reduceMotion) {
        router.push(href);
        return;
      }

      // Fly the camera into the country, then hand over to the country page.
      globeRef.current?.pointOfView(
        { lat: marker.lat, lng: marker.lng, altitude: FLYTO_ALTITUDE },
        FLYTO_MS,
      );
      flyTimer.current = setTimeout(() => router.push(href), FLYTO_MS - 180);
    },
    [departing, reduceMotion, router],
  );

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {size.width > 0 && (
        <GlobeCanvas
          markers={markers}
          width={size.width}
          height={size.height}
          globeRef={globeRef}
          onMarkerHover={handleHover}
          onMarkerSelect={handleSelect}
          onReady={() => setReady(true)}
          autoRotate={!hover && !departing}
          quality={quality}
        />
      )}

      <AnimatePresence>
        {!ready && (
          <motion.div
            key="globe-fallback"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <GlobeFallback />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tooltip follows the cursor but is clamped inside the viewport. */}
      <AnimatePresence>
        {hover && (
          <motion.div
            key={hover.marker.slug}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+18px)] rounded-2xl glass-strong px-4 py-3 shadow-2xl"
            style={{
              left: Math.min(Math.max(hover.x, 110), (size.width || 0) - 110),
              top: Math.max(hover.y, 90),
            }}
          >
            <p className="flex items-center gap-2 font-display text-base font-semibold text-ink">
              <span aria-hidden>{hover.marker.flagEmoji}</span>
              {hover.marker.name}
            </p>
            <p className="mt-0.5 text-sm text-muted">
              {hover.marker.siteCount} UNESCO Heritage{" "}
              {hover.marker.siteCount === 1 ? "Site" : "Sites"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fade-through that covers the seam between the fly-to and the page. */}
      <AnimatePresence>
        {departing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: FLYTO_MS / 1000, times: [0, 1], ease: "easeIn" }}
            className="pointer-events-none absolute inset-0 z-40 bg-void"
          >
            <div className="flex h-full items-center justify-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: FLYTO_MS / 1600, duration: 0.5 }}
                className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
              >
                <span aria-hidden className="mr-3">
                  {departing.flagEmoji}
                </span>
                {departing.name}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
