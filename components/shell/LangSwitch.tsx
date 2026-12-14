import { LANGS, LANG_NAMES, homePath, pagePath, withBase, type Lang } from "@/lib/site";
import { NOT_FOUND } from "./links";

const LABEL: Record<Lang, string> = { en: "Language", ar: "اللغة", fr: "Langue", de: "Sprache" };

/**
 * Language menu: plain <a> links (not next/link) so the browser does a full navigation
 * and the cross-document view transition keeps working. Each points at the same page in
 * that language ("home" or a page slug). A <details>, so it also opens without scripts;
 * NavMenus closes it on Escape and on an outside click.
 */
export default function LangSwitch({ lang, current }: { lang: Lang; current: string }) {
  return (
    <details className="lang-menu">
      <summary className="lang-switch" aria-label={`${LABEL[lang]}: ${LANG_NAMES[lang]}`}>
        <svg className="icon lang-menu__globe" aria-hidden="true" focusable="false"><use href="#i-globe" /></svg>
        <span lang={lang}>{LANG_NAMES[lang]}</span>
        <svg className="icon lang-menu__chev" aria-hidden="true" focusable="false"><use href="#i-chev" /></svg>
      </summary>
      <ul className="lang-menu__list">
        {LANGS.map((to) => (
          <li key={to}>
            <a href={withBase(current === "home" || current === NOT_FOUND ? homePath(to) : pagePath(to, current))} lang={to} hrefLang={to} aria-current={to === lang ? "true" : undefined}>
              {LANG_NAMES[to]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
