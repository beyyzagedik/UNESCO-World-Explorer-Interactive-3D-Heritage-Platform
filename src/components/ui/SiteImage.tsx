"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * Photography is hotlinked from Wikimedia, so an individual URL can fail
 * (rate limiting, a file moved on Commons). Rather than leaving a broken
 * frame, fall back to the same gradient used when a site has no image at all.
 */
export default function SiteImage({
  src,
  alt,
  className,
  ...rest
}: Omit<ImageProps, "src"> & { src: string | undefined }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={typeof alt === "string" ? alt : undefined}
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,#1e293b,#0b1120)]"
      />
    );
  }

  return (
    <Image
      {...rest}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
