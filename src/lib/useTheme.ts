"use client";

import { useCallback, useSyncExternalStore } from "react";
import { readTheme, THEME_STORAGE_KEY, type Theme } from "./theme";

/**
 * The `data-theme` attribute on <html> is the single source of truth: the head
 * script sets it before paint, CSS reads it, and so does this hook. Nothing is
 * mirrored into React state, so the toggle can never disagree with the page.
 */
export function useTheme(): Theme {
  const subscribe = useCallback((onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return useSyncExternalStore(subscribe, readTheme, () => "dark");
}

export function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* private mode — the choice simply will not persist */
  }
}
