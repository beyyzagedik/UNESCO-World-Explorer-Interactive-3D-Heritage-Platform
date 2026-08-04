"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SiteImage from "@/components/ui/SiteImage";
import { t, type Dictionary } from "@/lib/i18n";

/**
 * Scroll-snap slider. The scroll container is the source of truth for the
 * active slide, so dragging, arrow keys and the buttons all stay in sync
 * without competing state.
 */
export default function Gallery({
  images,
  title,
  dict,
}: {
  images: string[];
  title: string;
  dict: Dictionary;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, track.children.length - 1));
    const slide = track.children[clamped] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: track, threshold: 0.6 },
    );

    for (const child of Array.from(track.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [images]);

  if (images.length === 0) return null;

  return (
    <section aria-label={t(dict.detail.galleryLabel, { name: title })} className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">{dict.detail.gallery}</h3>
        <div className="flex gap-2">
          <GalleryButton
            label={dict.detail.previousPhoto}
            rotate
            disabled={active === 0}
            onClick={() => scrollTo(active - 1)}
          />
          <GalleryButton
            label={dict.detail.nextPhoto}
            disabled={active === images.length - 1}
            onClick={() => scrollTo(active + 1)}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollTo(active + 1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollTo(active - 1);
          }
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-[var(--radius-card)]"
      >
        {images.map((src, index) => (
          <div
            key={src}
            data-index={index}
            className="relative aspect-[16/10] w-[86%] shrink-0 snap-center overflow-hidden rounded-[var(--radius-card)] bg-surface sm:w-[62%]"
          >
            <SiteImage
              src={src}
              alt={t(dict.detail.photoAlt, {
                name: title,
                index: index + 1,
                total: images.length,
              })}
              fill
              sizes="(max-width: 640px) 86vw, 55vw"
              quality={70}
              loading="lazy"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-1.5" aria-hidden>
        {images.map((src, index) => (
          <span
            key={src}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === active ? "w-6 bg-aurora" : "w-1.5 bg-[var(--dot-inactive)]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function GalleryButton({
  label,
  rotate = false,
  disabled,
  onClick,
}: {
  label: string;
  rotate?: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="rounded-full glass p-2 text-ink transition hover:bg-[var(--hover-surface)] disabled:cursor-not-allowed disabled:opacity-35"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={rotate ? "rotate-180" : undefined}
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  );
}
