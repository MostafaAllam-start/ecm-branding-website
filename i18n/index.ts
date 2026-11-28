// French and German are translations of the English copy: one dictionary per language, keyed by the English
// string (fr.json, de.json). A string with no entry stays English. English and Arabic are written in place.
import de from "./de.json";
import fr from "./fr.json";
import type { Lang } from "@/lib/site";

export type Extra = "fr" | "de";
const DICT: Record<Extra, Record<string, string>> = { fr, de };

/** The English string in `lang` (fr or de); English itself when there is no translation. */
export const tr = (lang: Extra, en: string): string => {
  (globalThis as { __i18nSeen?: Set<string> }).__i18nSeen?.add(en);
  return Object.prototype.hasOwnProperty.call(DICT[lang], en) ? DICT[lang][en] : en;
};

/** Values that are settings, not text. */
const KEEP = new Set(["href", "lang", "dir", "logo", "photo", "glyph", "code", "slug", "url", "rel"]);

/** A copy of an English copy tree with every string translated. */
export function localize<T>(value: T, lang: Extra): T {
  if (typeof value === "string") return tr(lang, value) as T;
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, KEEP.has(k) ? v : localize(v, lang)])) as T;
  }
  return value;
}

/** { en, ar } copy plus the French and German built from the English. */
export function withLangs<E, A>(copy: { en: E; ar: A }): { en: E; ar: A; fr: E; de: E } {
  return { ...copy, fr: localize(copy.en, "fr"), de: localize(copy.en, "de") };
}

/** One short string pair in all four languages. */
export function bi(en: string, ar: string): Record<Lang, string> {
  return { en, ar, fr: tr("fr", en), de: tr("de", en) };
}
