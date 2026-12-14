import { rich } from "@/lib/rich";
import { homePath, withBase, type Lang } from "@/lib/site";
import { SHELL } from "./dict";
import { BrandLogo } from "./Header";
import type { Linker } from "./links";

export default function Footer({ lang, links }: { lang: Lang; links: Linker }) {
  const f = SHELL[lang].footer;
  const h = SHELL[lang].header;
  // The portal column repeats the header's Support Portal menu, just before the company column.
  const columns: typeof f.columns = [...f.columns];
  columns.splice(-1, 0, { title: h.supportPortal, links: [h.partnerPortal, h.customerPortal] });
  return (
    <footer className="site-footer on-dark">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand ecmlogo ecmlogo--lg ecmlogo--on-dark" href={withBase(homePath(lang))} aria-label={h.homeAria}>
              <BrandLogo sizes="(max-width: 420px) 145px, 174px" lazyLight lazyDark />
            </a>
            <p className="footer__tagline">{f.tagline}</p>
            <div className="footer__ctc" id="about">
              <img src={withBase("/assets/brand/ctc-logo.webp")} alt={f.ctc.alt} width={44} height={44} loading="lazy" />
              <p>{f.ctc.text}</p>
            </div>
          </div>

          <nav className="footer__nav" aria-label={f.navAria}>
            {columns.map((col) => (
              <div className="footer__col" key={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <a
                        href={links.href(l.href)}
                        aria-current={links.ariaCurrent(l.href)}
                        data-prefill={l.prefill}
                        rel={l.rel}
                      >
                        {/* One flex item, so the space beside a <bdi> name survives. */}
                        <span>{rich(l.label)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>{rich(f.copyright)}</p>
          {f.legal.length > 0 && (
            <ul className="footer__legal">
              {f.legal.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
