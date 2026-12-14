import { rich } from "@/lib/rich";
import type { Lang } from "@/lib/site";
import NoticeClose from "../client/NoticeClose";
import { SHELL } from "./dict";
import type { Linker } from "./links";

/** Announcement bar: one sentence with its link, and a button that hides it for the visit. */
export default function Notice({ lang, links }: { lang: Lang; links: Linker }) {
  const n = SHELL[lang].notice;
  return (
    <aside className="notice" aria-label={n.aria}>
      <div className="wrap notice__row">
        <p className="notice__text">
          <span className="notice__badge">{n.badge}</span>
          {rich(n.text)}
          <a className="notice__link" href={links.href("#news")}>
            {n.link}
            <svg className="icon flip" aria-hidden="true" focusable="false"><use href="#i-arrow" /></svg>
          </a>
        </p>
        <NoticeClose label={n.close} />
      </div>
    </aside>
  );
}
