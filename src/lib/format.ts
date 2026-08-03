import type { HeritageCategory } from "./types";

interface CategoryStyle {
  label: string;
  /** Tailwind classes for the pill shown on cards and in the detail view. */
  chip: string;
  dot: string;
  glow: string;
}

export const categoryStyles: Record<HeritageCategory, CategoryStyle> = {
  Cultural: {
    label: "Cultural",
    chip: "bg-cultural/12 text-cultural ring-1 ring-cultural/30",
    dot: "bg-cultural",
    glow: "group-hover:shadow-[0_28px_70px_-24px_rgba(212,162,76,0.55)]",
  },
  Natural: {
    label: "Natural",
    chip: "bg-natural/12 text-natural ring-1 ring-natural/30",
    dot: "bg-natural",
    glow: "group-hover:shadow-[0_28px_70px_-24px_rgba(52,211,153,0.5)]",
  },
  Mixed: {
    label: "Mixed",
    chip: "bg-mixed/12 text-mixed ring-1 ring-mixed/30",
    dot: "bg-mixed",
    glow: "group-hover:shadow-[0_28px_70px_-24px_rgba(167,139,250,0.5)]",
  },
};

/** 39.0128 → "39.0128° N" */
export function formatCoordinate(value: number, axis: "lat" | "lng"): string {
  const positive = axis === "lat" ? "N" : "E";
  const negative = axis === "lat" ? "S" : "W";
  return `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;
}

export function flagUrl(code: string, width: 80 | 160 | 320 | 640 = 320): string {
  return `https://flagcdn.com/w${width}/${code}.png`;
}
