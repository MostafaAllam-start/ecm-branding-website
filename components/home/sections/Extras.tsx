import type { Linker } from "../../shell/links";
import RoleTabs from "../../client/RoleTabs";
import type { HomeCopy } from "../copy";

type X = HomeCopy["extra"];
type P = { x: X; links: Linker };

/** Plain facts the page already states, as big numbers. */
export function Glance({ x }: P) {
  const items: [string, string][] = [["5", x.k07], ["7", x.k08], ["Multi", x.k09], ["1", x.k10]];
  return (
    <section className="hp-band glance" aria-labelledby="glance-title">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">
            <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-suite" /></svg>
            {x.k05}
          </p>
          <h2 id="glance-title">{x.k06}</h2>
        </div>
        <ul className="glance__list">
          {items.map(([n, label]) => (
            <li key={label} data-reveal=""><b>{n}</b><span>{label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** An illustrated path through the suite. Labelled as an example, not a customer story. */
export function Scenario({ x }: P) {
  const steps: [string, string, string][] = [
    ["i-ocr", x.k14, x.k15],
    ["i-tag", x.k16, x.k17],
    ["i-flow", x.k18, x.k19],
    ["i-archive", x.k20, x.k21],
  ];
  return (
    <section className="hp-band scn" aria-labelledby="scn-title">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">
            <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-path" /></svg>
            {x.k11}
          </p>
          <h2 id="scn-title">{x.k12}</h2>
          <p className="section-lead">{x.k13}</p>
        </div>
        <ol className="scn__steps">
          {steps.map(([icon, title, text], i) => (
            <li key={title} data-reveal="">
              <span className="scn__no" aria-hidden="true">{i + 1}</span>
              <svg className="icon scn__icon" aria-hidden="true" focusable="false"><use href={`#${icon}`} /></svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Three doors into things that already exist on the site. */
export function Explore({ x, links }: P) {
  const cards: [string, string, string, string][] = [
    ["i-demo", x.k24, x.k25, `${links.href("capture/")}#demo`],
    ["i-spark", x.k26, x.k27, links.href("chat/")],
    ["i-ticket", x.k28, x.k29, links.href("support-portal/")],
  ];
  return (
    <section className="hp-band xp" aria-labelledby="xp-title">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">
            <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-search" /></svg>
            {x.k22}
          </p>
          <h2 id="xp-title">{x.k23}</h2>
        </div>
        <ul className="xp__grid">
          {cards.map(([icon, title, text, href]) => (
            <li key={title} data-reveal="">
              <a className="xp__card" href={href}>
                <span className="xp__icon" aria-hidden="true"><svg className="icon" focusable="false"><use href={`#${icon}`} /></svg></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="xp__go">{x.k30}<svg className="icon" aria-hidden="true" focusable="false"><use href="#i-arrow" /></svg></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Browse the modules by the job you do. */
export function Roles({ x, links }: P) {
  const tabs = [
    { id: "records", label: x.k37, title: x.k41, text: x.k42, href: links.href("documents/") },
    { id: "registry", label: x.k38, title: x.k43, text: x.k44, href: links.href("correspondence/") },
    { id: "ops", label: x.k39, title: x.k45, text: x.k46, href: links.href("processes/") },
    { id: "board", label: x.k40, title: x.k47, text: x.k48, href: links.href("meetings/") },
  ];
  return (
    <section className="hp-band roles" aria-labelledby="roles-title">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">
            <svg className="icon eyebrow__icon" aria-hidden="true" focusable="false"><use href="#i-people" /></svg>
            {x.k34}
          </p>
          <h2 id="roles-title">{x.k35}</h2>
        </div>
        <RoleTabs label={x.k36} cta={x.k49} tabs={tabs} />
      </div>
    </section>
  );
}

/** A closing nudge above the contact form. No contact details are invented. */
export function Reach({ x, links }: P) {
  return (
    <section className="hp-band reach" aria-label={x.k31}>
      <div className="wrap reach__in" data-reveal="">
        <p>{x.k31}</p>
        <div className="reach__acts">
          <a className="btn btn--gold" href="#contact">{x.k32}</a>
          <a className="reach__link" href={links.href("support-portal/")}>{x.k33}</a>
        </div>
      </div>
    </section>
  );
}
