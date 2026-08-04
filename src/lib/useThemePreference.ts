"use client";

import { useSyncExternalStore } from "react";
import {
  readStoredPreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemePreference,
} from "./theme";

/**
 * localStorage is not a reactive source, so writes go through here and the
 * subscribers are notified explicitly. Reading via `useSyncExternalStore`
 * avoids a setState-in-effect round trip and keeps SSR returning "system".
 */
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Another tab changing the preference should update this one too.
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setThemePreference(next: ThemePreference) {
  try {
    if (next === "system") window.localStorage.removeItem(THEME_STORAGE_KEY);
    else window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* private mode — the choice simply will not persist */
  }

  document.documentElement.dataset.theme = resolveTheme(next);
  emit();
}

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(subscribe, readStoredPreference, () => "system");
}
