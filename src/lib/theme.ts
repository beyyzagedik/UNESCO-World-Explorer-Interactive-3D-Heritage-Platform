export const themes = ["light", "dark", "system"] as const;
export type ThemePreference = (typeof themes)[number];
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "uwe-theme";

/**
 * Runs before first paint to stamp `data-theme` on <html>, so the page never
 * flashes the wrong theme. Inlined into the document head, hence the terse
 * hand-written form — it has to stay small and cannot import anything.
 */
export const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var pref = stored === 'light' || stored === 'dark' ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = pref;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`.trim();

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference !== "system") return preference;
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}
