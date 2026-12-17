import type { SectionProps } from "../types";

/** A home-page card that sells the interactive Document Capture demo. The window is decorative. */
export default function Tour({ t, links }: SectionProps<"tour">) {
  const href = `${links.href("capture/")}#demo`;
  const steps = [t.k07, t.k08, t.k09];
  return (
    <section className="hp-band tour" aria-labelledby="tour-title">
      <div className="wrap">
        <div className="tour__card" data-reveal="">
          <div className="tour__shot" aria-hidden="true">
            <div className="tour__bar"><i /><i /><i /><span>{t.k05}</span></div>
            <div className="tour__body">
              <div className="tour__stage">
                <div className="tour__stack"><i /><i /><i /></div>
                <div className="tour__sheet">
                  <b />
                  <i /><i /><i /><i />
                  <span className="tour__clip" />
                </div>
                <span className="tour__flag"><em>{t.k06}</em><em>{t.k10}</em></span>
              </div>
              <ol className="tour__steps">
                {steps.map((s, i) => (
                  <li key={s} data-on={i === 0 ? "" : undefined}><b>{i + 1}</b>{s}</li>
                ))}
              </ol>
            </div>
          </div>
          <div className="tour__copy">
            <p className="eyebrow">
              <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-demo" /></svg>
              {t.k01}
            </p>
            <h2 id="tour-title">{t.k02}</h2>
            <p className="section-lead">{t.k03}</p>
            <a className="btn btn--gold" href={href}>{t.k04}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
