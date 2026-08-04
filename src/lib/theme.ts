export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

export const THEME_STORAGE_KEY = "uwe-theme";
export const DEFAULT_THEME: Theme = "dark";

/**
 * Runs before first paint to stamp `data-theme` on <html>, so the page never
 * flashes the wrong theme. Inlined into the document head, hence the terse
 * hand-written form — it has to stay small and cannot import anything.
 *
 * With no stored choice it still honours the OS preference for the first
 * visit; once the user picks a side, that choice wins from then on.
 */
export const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = stored === 'light' || stored === 'dark' ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : '${DEFAULT_THEME}');
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = '${DEFAULT_THEME}';
  }
})();
`.trim();

export function readTheme(): Theme {
  if (typeof document === "undefined") return DEFAULT_THEME;
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
