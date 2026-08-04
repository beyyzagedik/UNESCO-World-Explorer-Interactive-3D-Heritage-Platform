"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ResolvedTheme } from "./theme";

/**
 * Reads the `data-theme` attribute the head script stamps on <html> and
 * re-renders when it changes. The DOM is the single source of truth here, so
 * CSS and JS-driven surfaces (the Leaflet tile layer) can never disagree.
 */
export function useResolvedTheme(): ResolvedTheme {
  const subscribe = useCallback((onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"),
    () => "dark",
  );
}
