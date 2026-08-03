"use client";

import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/**
 * Leaflet's default marker icon relies on bundler-resolved image assets that
 * break under Turbopack, so the location is drawn as a vector CircleMarker —
 * no image loading, and it matches the dark palette.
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
  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full bg-surface"
      attributionControl
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        subdomains={["a", "b", "c", "d"]}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={19}
      />
      <CircleMarker
        center={[latitude, longitude]}
        radius={9}
        pathOptions={{
          color: "#38bdf8",
          weight: 3,
          fillColor: "#38bdf8",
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
