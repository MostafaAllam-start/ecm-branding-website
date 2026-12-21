import ReactDOM from "react-dom";
import { srcSetWithBase, withBase, type Lang } from "@/lib/site";
import AskLauncher from "../client/AskLauncher";
import ContactPrefill from "../client/ContactPrefill";
import DemoForm from "../client/DemoForm";
import SectorScroller from "../client/SectorScroller";
import TraceEvidence from "../client/TraceEvidence";
import { createLinker } from "../shell/links";
import Shell from "../shell/Shell";
import { ASSISTANT, QAS, plain } from "@/data/chat";
import { COPY } from "./copy";
import { homeJsonLd } from "./jsonld";
import Ai from "./sections/Ai";
import Contact from "./sections/Contact";
import Deploy from "./sections/Deploy";
import { Explore, Glance, Reach, Roles, Scenario } from "./sections/Extras";
import Governance from "./sections/Governance";
import Hero from "./sections/Hero";
import Lifecycle from "./sections/Lifecycle";
import News from "./sections/News";
import Sectors from "./sections/Sectors";
import Standards from "./sections/Standards";
import Start from "./sections/Start";
import Suite from "./sections/Suite";
import Support from "./sections/Support";
import Tour from "./sections/Tour";
import Why from "./sections/Why";

/** The floating "Ask ECM+" button is hidden for now; set this to true to show it again. */
const SHOW_ASK = false;

const HERO_SET = [800, 1200, 1600].map((w) => `/assets/photos/portico/p01-suite-${w}.webp ${w}w`).join(", ");

/** The Portico home page, one component for both languages (copy in ./copy.ts). */
export default function HomePage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const links = createLinker(lang, "home");
  const p = { links, lang };
  // The hero photograph is the largest paint: fetch it first, with the same candidates as the <img>.
  ReactDOM.preload(withBase("/assets/photos/portico/p01-suite-1600.webp"), {
    as: "image",
    imageSrcSet: srcSetWithBase(HERO_SET),
    imageSizes: "100vw",
    fetchPriority: "high",
    type: "image/webp",
  });
  const ld = JSON.stringify(homeJsonLd(lang)).replace(/</g, "\u003c");

  return (
    <Shell lang={lang} current="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <main id="main" tabIndex={-1}>
        <Hero t={t.hero} x={t.extra} {...p} />
        <Suite t={t.suite} {...p} />
        <Tour t={t.tour} {...p} />
        <Why t={t.why} {...p} />
        <Glance x={t.extra} links={links} />
        <Ai t={t.ai} {...p} />
        <Lifecycle t={t.lifecycle} {...p} />
        <Scenario x={t.extra} links={links} />
        <Governance t={t.governance} {...p} />
        <Standards t={t.standards} {...p} />
        <Deploy t={t.deploy} {...p} />
        <Sectors t={t.sectors} {...p} />
        <Roles x={t.extra} links={links} />
        <Start t={t.start} {...p} />
        <Support t={t.support} {...p} />
        <Explore x={t.extra} links={links} />
        <News t={t.news} {...p} />
        <Reach x={t.extra} links={links} />
        <Contact t={t.contact} {...p} />
      </main>
      <TraceEvidence />
      {SHOW_ASK ? (
      <AskLauncher
        t={t.ask}
        chatHref={links.href("chat/")}
        contactHref={links.href("contact-us/")}
        questionsLabel={plain(ASSISTANT.suggested, lang)}
        questions={QAS.map((q) => ({ id: q.id, text: plain(q.q, lang) }))}
      />
      ) : null}
      <SectorScroller />
      <ContactPrefill />
      <DemoForm lang={lang} />
    </Shell>
  );
}
