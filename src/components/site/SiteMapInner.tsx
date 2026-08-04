"use client";

import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import { useResolvedTheme } from "@/lib/useResolvedTheme";
import "leaflet/dist/leaflet.css";

/**
 * Leaflet's default marker icon relies on bundler-resolved image assets that
 * break under Turbopack, so the location is drawn as a vector CircleMarker —
 * no image loading, and it recolours with the theme.
 */
export default function SiteMapInner({
  latitude,
  longitude,
  name,
}: {
  latitude: number;
  longitude: number;
  name: string;
}) {
  const theme = useResolvedTheme();
  const isLight = theme === "light";

  // CARTO ships matched light and dark basemaps, so the map never fights the
  // surrounding page. The `key` forces Leaflet to swap the tile layer rather
  // than keep the previous theme's tiles cached in place.
  const tiles = isLight
    ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

  const accent = isLight ? "#0369a1" : "#38bdf8";

  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full bg-surface"
      attributionControl
    >
      <TileLayer
        key={theme}
        url={tiles}
        subdomains={["a", "b", "c", "d"]}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={19}
      />
      <CircleMarker
        center={[latitude, longitude]}
        radius={9}
        pathOptions={{
          color: accent,
          weight: 3,
          fillColor: accent,
          fillOpacity: 0.35,
        }}
      >
        <Tooltip direction="top" offset={[0, -10]} opacity={1}>
          {name}
        </Tooltip>
      </CircleMarker>
    </MapContainer>
  );
}
