import { en, type Dictionary } from "./dictionaries/en";
import { tr } from "./dictionaries/tr";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/**
 * Substitutes `{name}` placeholders. Kept deliberately small — the copy here
 * never needs gender, ordinals or nested plurals.
 */
export function t(template: string, values: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * English needs a separate plural string; Turkish does not inflect the noun
 * after a number, so both keys hold the same text there.
 */
export function plural(
  count: number,
  singular: string,
  pluralForm: string,
  values: Record<string, string | number> = {},
): string {
  return t(count === 1 ? singular : pluralForm, { count, ...values });
}

export { locales, defaultLocale, localeNames, localeTags, isLocale, matchLocale } from "./config";
export type { Locale } from "./config";
export type { Dictionary } from "./dictionaries/en";
