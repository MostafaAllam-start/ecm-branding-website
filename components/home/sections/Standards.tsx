import type { SectionProps } from "../types";

/** A scannable row of the controls the page already describes in detail further down. */
export default function Standards({ t }: SectionProps<"standards">) {
  const items = [
    ["i-trace", t.k03, t.k04],
    ["i-key", t.k05, t.k06],
    ["i-server", t.k07, t.k08],
    ["i-audit", t.k09, t.k10],
    ["i-globe", t.k11, t.k12],
  ] as const;
  return (
    <section className="hp-band std" aria-labelledby="std-title">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">
            <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-shield" /></svg>
            {t.k01}
          </p>
          <h2 id="std-title">{t.k02}</h2>
        </div>
        <ul className="std__list">
          {items.map(([icon, title, text]) => (
            <li key={title} className="std__item" data-reveal="">
              <span className="std__icon" aria-hidden="true"><svg className="icon" focusable="false"><use href={`#${icon}`} /></svg></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
