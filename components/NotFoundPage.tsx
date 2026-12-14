import type { Metadata } from "next";
import { BASE, homePath, withBase, type Lang } from "@/lib/site";
import Shell from "./shell/Shell";
import { NOT_FOUND, createLinker } from "./shell/links";
import { SHELL } from "./shell/dict";

export const notFoundMetadata = (lang: Lang): Metadata => ({
  title: { absolute: `${SHELL[lang].notFound.title} — ECM Plus` },
  robots: { index: false },
});

/**
 * The static export has one 404.html (app/global-not-found.tsx, in English) for every missing
 * address. On an /ar/, /fr/ or /de/ address it sends the visitor on to that language's own
 * not-found page before anything is drawn, so the message and the shell match the address.
 */
const PICK_LANGUAGE = `(function () {
  var base = ${JSON.stringify(BASE)}, path = location.pathname;
  if (base && path.indexOf(base) === 0) path = path.slice(base.length);
  var m = /^\\/(ar|fr|de)(\\/|$)/.exec(path);
  if (m) location.replace(base + "/" + m[1] + "/${NOT_FOUND}/");
})();`;

/** "Page not found", inside the site's own header and footer, with two ways forward. */
export default function NotFoundPage({ lang, pickLanguage = false }: { lang: Lang; pickLanguage?: boolean }) {
  const t = SHELL[lang].notFound;
  const links = createLinker(lang, NOT_FOUND);
  return (
    <>
      {pickLanguage && <script dangerouslySetInnerHTML={{ __html: PICK_LANGUAGE }} />}
      <Shell lang={lang} current={NOT_FOUND}>
        <main id="main" className="nf">
          <div className="wrap nf__inner">
            <p className="nf__code">404</p>
            <h1 className="nf__h">{t.title}</h1>
            <p className="nf__p">{t.text}</p>
            <div className="nf__actions">
              <a className="btn btn--ink btn--lg" href={withBase(homePath(lang))}>{t.home}</a>
              <a className="btn btn--gold btn--lg" href={links.href("#contact")}>{SHELL[lang].header.cta}</a>
            </div>
          </div>
        </main>
      </Shell>
    </>
  );
}
