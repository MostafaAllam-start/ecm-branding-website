# Batch 1: global branding, navigation, header and footer

**Status:** reviewed. Ten proposals were approved and are now in the site's source; see [Implementation](#implementation).

| Decision | Proposals |
|---|---|
| Approved, implemented | B1-03 (its Sectors menu was later removed), B1-04, B1-05, B1-06, B1-07, B1-08, B1-10, B1-15, B1-17, B1-18 |
| On hold | B1-02, B1-13, B1-14 |
| Rejected | B1-11, B1-12, B1-16 |
| Not decided | B1-01, B1-09 |

Every "after" image is a prototype: the live page with a small stylesheet or script added in a test browser. Those files are in `prototypes/batch-1/`. Screenshots of the implemented source are in `screenshots/batch-1/implemented/`.

**Scope.** The shell that appears on every page of the ECM+ branding site:

- the announcement bar
- the header and the primary navigation, with its dropdown menus
- the language and theme controls
- the phone and tablet menu
- the footer
- the page shown when a link leads nowhere

These parts are shared by every page, so each issue below lists "All pages" with the section. Batches 2 to 5 cover individual pages.

**How it was checked.**

- **Languages:** English (LTR) and Arabic (RTL). French and German were spot-checked at 1100 px.
- **Widths:** 1440, 1280, 1024, 768 and 390 px.
- **Themes:** light, and dark where it matters.
- **Checks:**
  - keyboard tab order and focus rings
  - contrast and target-size measurements (`findings/batch-1-measurements.json`)
  - an HTTP check of every link target in the shell
  - a two-part Impeccable critique:
    - A: a design review against its heuristics
    - B: its automated detector, run on the source and on `/` and `/ar/` at 1440 and 390 px
- **Guidance:** UI UX Pro Max guidelines on navigation state, touch targets and trust for government buyers.

---

## Summary

| ID | Issue | Section | Priority | Expected impact | Complexity | Approval |
|---|---|---|---|---|---|---|
| [B1-14](#b1-14) | "Request a demo" disappears below 1100 px | Header | P1 | High | Medium | On hold |
| [B1-15](#b1-15) | Phone menu: the demo button can't be reached when a menu is expanded | Phone menu | P1 | High | Low | Approved, implemented |
| [B1-10](#b1-10) | Five footer links lead to "404" | Footer | P1 | High | Low | Approved, implemented |
| [B1-11](#b1-11) | Arabic footer support links open English pages | Footer (Arabic) | P1 | High | Low | Rejected |
| [B1-12](#b1-12) | No company address, phone or email anywhere | Footer | P1 | High | Low (content needed) | Rejected |
| [B1-06](#b1-06) | Phone and tablet menu is see-through | Phone/tablet menu | P2 | Medium | Low | Approved, implemented |
| [B1-02](#b1-02) | Customer and partner sign-in takes a primary nav slot, under the name "Support Portal" | Header | P2 | Medium | Medium | On hold |
| [B1-03](#b1-03) | Nav starts with "About us" and has no way in by sector | Header | P2 | Medium | Medium | Approved, implemented; Sectors menu later removed |
| [B1-04](#b1-04) | Nav never shows which section you're in (except About) | Header | P2 | Medium | Low | Approved, implemented |
| [B1-16](#b1-16) | Arabic hidden behind a menu labelled "English"; theme toggle looks like a button | Header | P2 | Medium | Low | Rejected |
| [B1-01](#b1-01) | Header logo too small to read | Header (brand) | P2 | Medium | Low | Pending approval |
| [B1-07](#b1-07) | Announcement bar: link far from its sentence, 3 lines on phones, can't be dismissed | Announcement bar | P2 | Medium | Low | Approved, implemented |
| [B1-09](#b1-09) | Footer is a 32-link wall with no closing call to action | Footer | P2 | Medium | Medium | Pending approval |
| [B1-13](#b1-13) | Company statement says different things in English and Arabic | Footer | P2 | Medium | Low | On hold |
| [B1-17](#b1-17) | "Page not found" has no header, footer or way back | Missing pages | P2 | Medium | Medium | Approved, implemented |
| [B1-05](#b1-05) | Products menu is one tall column with three names for one thing | Products menu | P3 | Low–Medium | Low | Approved, implemented |
| [B1-08](#b1-08) | Phone header controls and footer links are smaller than a fingertip | Header and footer (phones) | P3 | Low–Medium | Low | Approved, implemented |
| [B1-18](#b1-18) | Escape in the language menu drops keyboard focus | Header | P3 | Low | Low | Approved, implemented |

**Priority key:**
- **P1:** blocks a visitor or loses a lead.
- **P2:** weakens trust or wayfinding.
- **P3:** polish and accessibility detail.

**What a combined preview shows:** `screenshots/batch-1/after/B1-ALL/` has every proposal applied together except B1-17, which only applies to missing pages. Use it to judge the whole shell, then approve items individually.

---

<a id="implementation"></a>
## Implementation

The ten approved proposals were built into the source, following the prototypes. Nothing else in the site was changed: held, rejected and undecided proposals are untouched.

| ID | What changed | Files |
|---|---|---|
| B1-03 | Nav order is now Products, Sectors, Partners, About us, Support Portal. New Sectors menu lists the five sector sections of the home page, taken from the footer's Sectors column, so the four languages stay in step. Without JavaScript, "Sectors" links to the home page's sectors section. **Later removed at the user's request:** the header has no Sectors menu, and the order is Products, Partners, About us, Support Portal. The footer's Sectors column is unchanged. | `Header.tsx`, `dict.ts` |
| B1-04 | The Products menu button carries the gold current-page line on the four module pages, Capture and Chat; the Partners button does on the partners page. A button can't take `aria-current`, so this is visual only; the current link inside the menu keeps its `aria-current="page"`. | `Header.tsx`, `styles.css` |
| B1-05 | Products menu in two columns at 1100 px and wider: 820 × 368 px instead of one 679 px column. The heading "Modules" is now "The suite" (Arabic "المنظومة", French "La suite", German "Die Suite"). | `Header.tsx`, `dict.ts`, `styles.css` |
| B1-06 | The phone and tablet menu is an opaque sheet; the page below it is dimmed. One change from the prototype: the dimmed area is a real element (`.nav-scrim`), so tapping it closes the menu instead of activating whatever is underneath. | `Header.tsx`, `NavMenus.tsx`, `styles.css` |
| B1-07 | The announcement is an `<aside aria-label="Announcement">`. "Details" follows its sentence, and on phones the bar takes two lines instead of three. A close button hides it for the rest of the visit (`sessionStorage`); later pages hide it before they are drawn, so it does not flash. Focus moves on to the logo after closing. Without JavaScript the button is not shown. | `Notice.tsx`, new `client/NoticeClose.tsx`, `RootDocument.tsx`, `dict.ts`, `styles.css` |
| B1-08 | Below 1100 px the language, theme and menu buttons are 44 px with 8 px between them (`--header-hit: 44px`); footer links are 44 px rows. | `styles.css` |
| B1-10 | Removed from the footer in every language: Submit a support ticket, Track your tickets, Submit a suggestion or complaint, Privacy, Terms. The empty legal list is no longer rendered. Support Portal and Sign in stay, with `?lang=ar` on the Arabic links, because B1-11 was rejected. The links can return when CG-1 and CG-10 are settled. | `dict.ts`, `Footer.tsx` |
| B1-15 | The phone menu's height is measured from where it really starts: below the announcement bar while that is in view. `NavMenus` sets `--panel-top` on open, scroll and resize. "Request a demo" stays pinned to the foot of the menu. | `NavMenus.tsx`, `styles.css` |
| B1-17 | Missing addresses show "Page not found" inside the normal header and footer, with "Go to the home page" and "Request a demo". It is built with Next.js's `experimental.globalNotFound` (`app/global-not-found.tsx`), which becomes the export's single `404.html`, in English and marked `noindex`. On an `/ar/`, `/fr/` or `/de/` address, a short script in that page sends the visitor to `/ar/page-not-found/` (and the French and German equivalents), the same page in that language. | `next.config.mjs`, new `app/global-not-found.tsx`, new `components/NotFoundPage.tsx`, new `app/{ar,fr,de}/page-not-found/page.tsx`, `LangSwitch.tsx`, `links.ts`, `dict.ts`, `styles.css` |
| B1-18 | Escape inside the language menu closes it and puts focus back on the language button. | `NavMenus.tsx` |

New French and German strings were added to `i18n/fr.json` and `i18n/de.json`: the announcement and close-button labels, and the not-found page. "Sectors" and "The suite" already had translations.

**Known limits:**

- **Not-found address (B1-17).** On `/ar/`, `/fr/` and `/de/` addresses the browser ends up on `…/page-not-found/`, so the visitor no longer sees the address they typed. Once the host is known, a host rule can serve that page with a 404 status at the original address, and the script can go.
- **Development server only.** An unknown single-segment address such as `/privacy/` still returns a 500 error in `next dev`. This is Next.js behaviour with `output: "export"` and `generateStaticParams`. The exported site serves the not-found page for it.
- **Page content, not the shell.** The home page's Support section still links to `/support/tickets/new` and `/support/tickets`. That belongs to Batch 2.
- **Wording to review:** the new Arabic label "المنظومة" (CG-7), and the new French and German strings.
- **The announcement still has no end date (CG-4).**

**Checked:**

- `npm run typecheck` passes.
- `npm run build` produces the static export, including `404.html` and the three language not-found pages.
- In the browser at 1440 and 375 px:
  - nav order and the Sectors menu;
  - the Products current-page line on `/documents/`;
  - menu size and the badges on one line;
  - Escape on the Sectors menu and the language menu;
  - announcement height (40 px on desktop, two lines on phones), its close button, and that it stays hidden on the next page;
  - 44 px controls;
  - the menu demo button in view;
  - tapping the dimmed page closes the menu;
  - the Arabic not-found page at `/ar/support/tickets/`.

---

## Critique summary (Impeccable)

### Verdict
The shell is well engineered but generic. What is specific to ECM+ sits inside the dropdowns:
- module badges and verb-led descriptions in the Products menu
- real partner logos in the Partners menu
- the limestone-and-gold palette with its gold hairline

The composition itself is the standard B2B SaaS template: an announcement strip, logo left, four chevron items, then language, theme and a gold button, and finally a six-column dark footer. Two things weaken it further:
- The logo, the one element that carries the brand, is shrunk until its sub-lines can't be read.
- Bilingualism is the product's headline difference ("one bilingual suite"), but in the chrome it appears only as a dropdown that says "English".

### Heuristic scores (Assessment A)

| # | Heuristic | Score /4 | Addressed by |
|---|---|---|---|
| 1 | Visibility of system status | 3 | B1-04 |
| 2 | Match with the real world | 3 | B1-03, B1-07, B1-09 |
| 3 | User control and freedom | 3 | B1-15, B1-18 |
| 4 | Consistency and standards | 2 | B1-02, B1-11, B1-13 |
| 5 | Error prevention | 2 | B1-10, B1-09, B1-08 |
| 6 | Recognition rather than recall | 2 | B1-14, B1-16, B1-03 |
| 7 | Flexibility and efficiency | n/a | Marketing shell; keyboard covered by B1-18 |
| 8 | Aesthetic and minimalist design | 2 | B1-01, B1-06, B1-09, B1-05 |
| 9 | Error recognition and recovery | 1 | B1-17, B1-10 |
| 10 | Help and documentation | 2 | B1-12 |
| | **Total** | **20/36 (56%): acceptable** | |

- **Cognitive load:** moderate (3 of 8 checks fail).
  - The desktop bar has 7 controls.
  - The footer has 32 links of equal weight, 4 of them going to the same form.
  - The phone menu reaches 11 options once Products is expanded.

### Detector results (Assessment B)
- **Shell:** the detector found **one** issue, in the shell itself: in the Arabic footer at 1440 px, the word "المنتج." sits alone on the last line of the company statement. It is fixed in [B1-13](#b1-13).
- **Coverage:** the header, menus (opened one by one, in both themes) and footer were otherwise clean in both languages at both widths.
- **Source scan:** the source-only scan reported 0, but it only uses text patterns. It is an undercount, not a clean bill of health.
- **Body sections:** everything else the detector found is in page sections, which belong to Batch 2/3. See [Deferred](#deferred-to-later-batches).

### Strengths to keep
1. **RTL craft.** Logical properties mirror the whole shell, arrows flip, and Latin names sit in `<bdi>`. Arabic uses Readex Pro, and the language links keep you on the same page.
2. **Products menu content.** It is specific and easy to scan: icon, name, module code and a one-line description.
3. **Engineered accessibility:**
   - a skip link
   - click-toggled menus with `aria-expanded`
   - Escape returns focus to the trigger
   - menus close when you tab out
   - no-JavaScript fallbacks
   - visible focus rings in both themes
   - reduced-motion and reduced-transparency preferences are respected
4. **Contrast:** every measured pair passes WCAG AA. The lowest is the nav link at 4.98:1.

### Not counted as an issue
- **Header on desktop:** in the headless test browser, page text seemed to show through the sticky header after scrolling. Measured in that browser, the header's background layer is solid white over the full 60 px. In the real browser pane the bar renders solid. It is a rendering artifact of the test setup, so no change is proposed.
- **The phone menu is different:** its see-through panel was confirmed in a real browser, and it is [B1-06](#b1-06).
- **Arabic bold weight:** Assessment A noted that Readex Pro is loaded without its 700 weight. Testing showed this is deliberate. Arabic headings are set to 600 on purpose (`app/styles.css:2426-2428`, with `font-synthesis: none`), and loading 700 changed nothing visible. Only a few small labels (the "جديد" badge, the current language) ask for 700, so no change is proposed.

---

## Issues

Paths are relative to `docs/ui-ux-audit/`. "Before" images are in `screenshots/batch-1/before/`; "after" images are in `screenshots/batch-1/after/<ID>/`.

<a id="b1-14"></a>
### B1-14 · "Request a demo" disappears below 1100 px

- **Page and section:** all pages · header, at tablet and phone widths (1024 px and below).
- **Original screenshots:**
  - ![before: phone top](screenshots/batch-1/before/en-mobile-top.png)
  - [en-mobile-scrolled](screenshots/batch-1/before/en-mobile-scrolled.png)
  - [ar-mobile-top](screenshots/batch-1/before/ar-mobile-top.png)
  - [en-tablet-top](screenshots/batch-1/before/en-tablet-top.png)
  - [en-tabletL-top](screenshots/batch-1/before/en-tabletL-top.png)
- **Problem:** below 1100 px the header's utility area is hidden (`app/styles.css:936`), and the demo button exists only inside the closed menu. So on every tablet, including 1024 px landscape, and every phone:
  - there is no visible way to ask for a demo once the hero has scrolled away;
  - inner pages never show one.
- **Why it matters:**
  - The demo request is the site's only conversion.
  - Phones and tablets are where government buyers first open a link that was forwarded to them.
  - A primary action hidden behind a menu is found far less often.
- **Recommended improvement:**
  - Keep a compact gold "Request a demo" in the bar at every width.
  - Make room on phones:
    - the theme toggle moves into the menu;
    - the language trigger shows "EN" or "ع".
  - The label and target are the same as the menu's button.
- **Proposed after screenshots:**
  - ![after: phone top](screenshots/batch-1/after/B1-14/en-mobile-top.png)
  - [en-mobile-scrolled](screenshots/batch-1/after/B1-14/en-mobile-scrolled.png)
  - [ar-mobile-top](screenshots/batch-1/after/B1-14/ar-mobile-top.png)
  - [en-tablet-top](screenshots/batch-1/after/B1-14/en-tablet-top.png)
  - [en-tabletL-top](screenshots/batch-1/after/B1-14/en-tabletL-top.png)
- **Expected impact:** high. The main conversion becomes visible on every page at every width.
- **Implementation complexity:** medium. Files: `Header.tsx` (render the button in `.header__quick`), `LangSwitch.tsx` (short code under 480 px), and `styles.css` (bar layout under 1100 px and under 480 px). Test at 360 px in all four languages, because German labels are longest.
- **Prototype:** `prototypes/batch-1/B1-14.css`, `B1-14.js`.
- **Approval status:** On hold.

<a id="b1-15"></a>
### B1-15 · Phone menu: the demo button can't be reached when a menu is expanded

- **Page and section:** all pages · phone menu (390 × 844).
- **Original screenshot:** ![before: Products expanded](screenshots/batch-1/before/en-mobile-menu-products.png)
- **Problem:**
  - The menu's maximum height is `100dvh - header height` (`app/styles.css:853`). It ignores the announcement bar above the header, which is 75 px on phones.
  - With Products expanded, the panel runs from 131 px to 919 px in an 844 px screen. The last ~75 px can never scroll into view, and that is exactly where "Request a demo" sits (measured at y = 846–894).
  - `overscroll-behavior: contain` also stops the page itself from scrolling.
- **Why it matters:** a visitor who explores Products on a phone, which is the most interested visitor, loses the button that converts them.
- **Recommended improvement:**
  - Size the panel from where it really starts on screen.
  - Pin the demo button to the panel's bottom edge, so it is visible at any scroll position.
- **Proposed after screenshot:** ![after](screenshots/batch-1/after/B1-15/en-mobile-menu-products.png)
- **Expected impact:** high on phones.
- **Implementation complexity:** low. Files: `styles.css` (panel height from a `--panel-top` value, sticky button) and `NavMenus.tsx` (set `--panel-top` when the menu opens and on scroll).
- **Prototype:** `B1-15.css`, `B1-15.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-10"></a>
### B1-10 · Five footer links lead to "404"

- **Page and section:** all pages · footer (Resources, Client portal and Company columns, and the bottom bar).
- **Original screenshots:**
  - ![before: footer](screenshots/batch-1/before/en-desktop-footer.png)
  - [en-mobile-footer](screenshots/batch-1/before/en-mobile-footer.png)
  - [what the visitor lands on](screenshots/batch-1/before/en-404-desktop.png)
- **Problem:** these targets return 404 on this site:
  - `/privacy/` and `/terms/`, each linked twice;
  - `/support/tickets/new/`, `/support/tickets/` and `/support/suggestions/`.

  Sources: `components/shell/dict.ts:140-142, 152-153, 159-160`, and the Arabic copies at `:245-247, 257-258, 264-265`. The dictionary notes that the support links belong to a separate support application, which this standalone site does not include.
- **Why it matters:**
  - A government buyer who checks the privacy policy before filling in the demo form, which asks for name, organisation and work email, reaches a bare error page. That is a trust failure at the moment of conversion.
  - It may also be a compliance gap.
- **Recommended improvement:**
  - **Now:** remove links to pages that don't exist on this site.
  - **When the content exists:** add `/privacy/` and `/terms/` in all four languages, under language prefixes (`/ar/privacy/`). Keep them in the bottom bar only.
  - **If the support application is served on the same domain in production:** point those links at it, the way the header already does with `NEXT_PUBLIC_CUSTOMER_PORTAL_URL`, instead of removing them.
- **Proposed after screenshots:**
  - ![after: footer](screenshots/batch-1/after/B1-10/en-desktop-footer.png)
  - [en-mobile-footer](screenshots/batch-1/after/B1-10/en-mobile-footer.png)
- **Expected impact:** high. It removes five dead ends from every page.
- **Implementation complexity:** low (edit `dict.ts`). Adding legal pages is medium and depends on content gap CG-1.
- **Prototype:** `B1-10.js`.
- **Approval status:** Approved, implemented: the five links were removed (see [Implementation](#implementation)).

<a id="b1-11"></a>
### B1-11 · Arabic footer support links open English pages

- **Page and section:** Arabic pages · footer, "Client portal" column.
- **Original screenshot:** ![before: after clicking مركز الدعم](screenshots/batch-1/before/ar-footer-support-click.png)
- **Problem:**
  - The Arabic footer links to `/support?lang=ar` and `/support/login?lang=ar` (`dict.ts:243-244`). This static site ignores `?lang=`, so both render in English, left to right (`<html lang="en" dir="ltr">`).
  - The Arabic header links to the same pages at `/ar/support/` and `/ar/support/login/`, which render in Arabic.
- **Why it matters:**
  - An Arabic-speaking customer is switched to English with no warning.
  - The same destination has two addresses, and one of them is wrong.
- **Recommended improvement:** build the footer's portal links from the same values the header uses, so they always match. Never use `?lang=`.
- **Proposed after screenshot:** ![after](screenshots/batch-1/after/B1-11/ar-footer-support-click.png)
- **Expected impact:** high for Arabic customers.
- **Implementation complexity:** low. Edit `dict.ts`; ideally the footer reads `header.support.href` and `header.customerPortal.href`.
- **Prototype:** `B1-11.js`.
- **Approval status:** Rejected.

<a id="b1-12"></a>
### B1-12 · No company address, phone or email anywhere

- **Page and section:** all pages · footer, brand column.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-footer.png)
  - [ar-desktop-footer](screenshots/batch-1/before/ar-desktop-footer.png)
- **Problem:** the footer, and the whole shell, has none of:
  - an address or office location;
  - a phone number or sales email;
  - social profiles.

  The only contact path is the demo form.
- **Why it matters:** in MENA government procurement, a vendor that can't be located or called reads as unverifiable. UI UX Pro Max's guidance for government and B2B buyers marks credibility as essential.
- **Recommended improvement:** add an `<address>` block under the company statement, with real details for ECM Plus and CTC MENA.
  - The prototype shows **placeholders, clearly marked**, for example "[Phone: content needed]". No details were invented.
  - Add certifications or compliance marks only if they exist (CG-3).
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-12/en-desktop-footer.png)
  - [ar-desktop-footer](screenshots/batch-1/after/B1-12/ar-desktop-footer.png)
- **Expected impact:** high for trust, once real details are supplied.
- **Implementation complexity:** low (`Footer.tsx`, `dict.ts`, a few lines of CSS). Blocked on content gap CG-2.
- **Prototype:** `B1-12.css`, `B1-12.js`.
- **Approval status:** Rejected.

<a id="b1-06"></a>
### B1-06 · Phone and tablet menu is see-through

- **Page and section:** all pages · menu panel below 1100 px.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-mobile-menu-open.png)
  - [ar-mobile-menu-open](screenshots/batch-1/before/ar-mobile-menu-open.png)
  - [en-tablet-menu-open](screenshots/batch-1/before/en-tablet-menu-open.png)
  - [en-tabletL-menu-open](screenshots/batch-1/before/en-tabletL-menu-open.png)
- **Problem:**
  - The open panel uses the frosted "glass" background (`app/styles.css:863-871`).
  - The hero headline reads straight through the menu items.
  - The hero's own gold "Request a demo" sits right under the panel's, so two demo buttons appear stacked.
  - Nothing dims the page below, so the menu doesn't read as a separate layer.
  - Confirmed in a real browser, not only in test screenshots.
- **Why it matters:**
  - Menu labels compete with body copy.
  - The doubled button looks like a rendering fault, on the screen where the visitor is deciding where to go.
- **Recommended improvement:** an opaque panel in the header colour, with a dark scrim over the page below it.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-06/en-mobile-menu-open.png)
  - [ar-mobile-menu-open](screenshots/batch-1/after/B1-06/ar-mobile-menu-open.png)
  - [en-tablet-menu-open](screenshots/batch-1/after/B1-06/en-tablet-menu-open.png)
  - [en-tabletL-menu-open](screenshots/batch-1/after/B1-06/en-tabletL-menu-open.png)
- **Expected impact:** medium. Clearer navigation on every phone visit.
- **Implementation complexity:** low (`styles.css` only). A real build could add a click-to-close scrim element. The prototype's scrim is visual only.
- **Prototype:** `B1-06.css`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-02"></a>
### B1-02 · Customer and partner sign-in takes a primary nav slot, under the name "Support Portal"

- **Page and section:** all pages · header, fourth nav item and its menu.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-menu-support.png)
  - [en-desktop-header-detail](screenshots/batch-1/before/en-desktop-header-detail.png)
  - [ar-desktop-menu-support](screenshots/batch-1/before/ar-desktop-menu-support.png)
  - [en-mobile-menu-open](screenshots/batch-1/before/en-mobile-menu-open.png)
- **Problem:**
  - "Support Portal" opens two sign-ins: "Partner Portal" and "Customer Portal". A partner signing in isn't looking for support.
  - Customers meet four names for one place:
    - "Support Portal" and "Customer Portal" in the header;
    - "Client portal" and "Sign in to the client portal" in the footer.
  - On a sales site, a quarter of the primary nav serves people who have already bought.
  - The menu items have no descriptions, while the other menus do.
- **Why it matters:** it splits attention away from the buying path, and it leaves returning customers guessing which link is theirs.
- **Recommended improvement:**
  - Move sign-in to the utility area as a quiet "Sign in" (Arabic "تسجيل الدخول"). It opens Customer Portal, Partner Portal and Support centre.
  - On phones, the same three links appear as a "Customers and partners" group below the demo button.
  - Use "Customer portal" as the one name everywhere.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-02/en-desktop-menu-support.png)
  - [en-desktop-header-detail](screenshots/batch-1/after/B1-02/en-desktop-header-detail.png)
  - [ar-desktop-menu-support](screenshots/batch-1/after/B1-02/ar-desktop-menu-support.png)
  - [en-mobile-menu-open](screenshots/batch-1/after/B1-02/en-mobile-menu-open.png)
- **Expected impact:** medium. A cleaner buying path, and a predictable sign-in for customers.
- **Implementation complexity:** medium (`Header.tsx`, `dict.ts` labels in four languages, `styles.css`, plus a check of `NavMenus.tsx` for the moved menu).
- **Open content question:** a one-line description per portal (who it is for). This needs ECM+ wording (CG-9).
- **Prototype:** `B1-02.css`, `B1-02.js`.
- **Approval status:** On hold.

<a id="b1-03"></a>
### B1-03 · Nav starts with "About us" and has no way in by sector

- **Page and section:** all pages · header, primary navigation.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-header-detail.png)
  - [ar-desktop-top](screenshots/batch-1/before/ar-desktop-top.png)
- **Problem:**
  - The order is About us, Products, Partners, Support Portal.
  - The site has sector content (government, finance and three more, at `#sector-…`), but only the footer links to it.
- **Why it matters:** government and finance buyers identify themselves by sector first, and the first nav item is the one most often read.
- **Recommended improvement:**
  - Reorder to Products, Sectors, Partners, About us.
  - Add a "Sectors" (Arabic "القطاعات") menu, built from the five sector links that already exist.
  - No new sector claims are made.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-03/en-desktop-menu-sectors.png)
  - [en-desktop-header-detail](screenshots/batch-1/after/B1-03/en-desktop-header-detail.png)
  - [ar-desktop-menu-sectors](screenshots/batch-1/after/B1-03/ar-desktop-menu-sectors.png)
- **Expected impact:** medium. A direct route to the buyer's own context.
- **Implementation complexity:** medium (`Header.tsx` new menu, `dict.ts` four languages, `NavMenus.tsx` already handles any `.nav__trigger`). Sector descriptions can come later.
- **Note:** sector pages are covered in Batch 4. For now the menu links to the home-page sector anchors.
- **Prototype:** `B1-03.css`, `B1-03.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-04"></a>
### B1-04 · Nav never shows which section you're in (except About)

- **Page and section:** all inner pages · header.
- **Original screenshot:** ![before: /documents/](screenshots/batch-1/before/en-desktop-inner-documents.png)
- **Problem:** Products and Partners are buttons that open menus. They never get a "current" state, so on `/documents/`, `/capture/` or `/partners/` nothing in the nav is marked. Only a plain link like About us gets the gold underline (`aria-current`).
- **Why it matters:** visitors lose their place, especially after following a link from search.
- **Recommended improvement:** mark the menu button whose menu contains the current page, with the same gold underline and darker text.
- **Proposed after screenshot:** ![after](screenshots/batch-1/after/B1-04/en-desktop-inner-documents.png)
- **Expected impact:** medium.
- **Implementation complexity:** low (`Header.tsx`: a `data-current` attribute on the trigger, and 2 CSS rules).
- **Prototype:** `B1-04.css`, `B1-04.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-16"></a>
### B1-16 · Arabic hidden behind a menu labelled "English"; theme toggle looks like a button

- **Page and section:** all pages · header utility area and phone menu.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-header-detail.png)
  - [ar-desktop-top](screenshots/batch-1/before/ar-desktop-top.png)
  - [en-mobile-menu-open](screenshots/batch-1/before/en-mobile-menu-open.png)
- **Problem:**
  - An Arabic-speaking visitor who lands on an English page sees "English ⌄". There is no globe, and no Arabic script until they open the menu.
  - The theme toggle is a bordered 40 px box between the language menu and the demo button, so it reads as a second button. It isn't a buyer action.
- **Why it matters:** bilingual Arabic/English support is the product's core promise, yet the site makes Arabic speakers hunt for it.
- **Recommended improvement:**
  - Add a direct "العربية" link next to the language menu on English, French and German pages, and "English" on Arabic pages. Each keeps you on the same page.
  - Add a globe to the menu trigger.
  - Make the theme toggle borderless.
  - On phones and tablets the direct link is the first row of the menu.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-16/en-desktop-header-detail.png)
  - [ar-desktop-top](screenshots/batch-1/after/B1-16/ar-desktop-top.png)
  - [en-mobile-menu-open](screenshots/batch-1/after/B1-16/en-mobile-menu-open.png)
- **Expected impact:** medium for Arabic-first visitors.
- **Implementation complexity:** low (`LangSwitch.tsx`, `styles.css`; the globe icon `#i-globe` already exists in the sprite).
- **Prototype:** `B1-16.css`, `B1-16.js`.
- **Approval status:** Rejected.

<a id="b1-01"></a>
### B1-01 · Header logo too small to read

- **Page and section:** all pages · header, brand.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-header-detail.png)
  - [en-mobile-header-detail](screenshots/batch-1/before/en-mobile-header-detail.png)
  - [en-tablet-top](screenshots/batch-1/before/en-tablet-top.png)
  - [ar-desktop-top](screenshots/batch-1/before/ar-desktop-top.png)
- **Problem:**
  - The header uses the full lockup, with ring, "ECM+", "Business Suite" and "AI Powered" (`Header.tsx:20`), at 79 × 44 px (68 × 38 on phones).
  - The two sub-lines come out about 4–5 px tall and read as a smudge.
  - The brand is the weakest element in the bar.
- **Why it matters:** the logo is the brand's main carrier, and a blurred mark undermines the "premium, trustworthy" impression the gold palette is built for.
- **Recommended improvement:**
  - In the header, use the existing mark: ring and "ECM+" without sub-lines (`public/assets/brand/ecmplus-mark.png`), at 56 px tall (48 on tablets, 44 on phones).
  - The bar grows from 60 to 72 px.
  - Keep the full lockup in the footer at 96 px, where its lines can be read.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-01/en-desktop-header-detail.png)
  - [en-mobile-header-detail](screenshots/batch-1/after/B1-01/en-mobile-header-detail.png)
  - [en-tablet-top](screenshots/batch-1/after/B1-01/en-tablet-top.png)
  - [ar-desktop-top](screenshots/batch-1/after/B1-01/ar-desktop-top.png)
- **Expected impact:** medium for brand recognition.
- **Implementation complexity:** low (`Header.tsx` image source, `styles.css` sizes), plus assets:
  - a 2× WebP export of the mark;
  - a **dark-theme version of the mark**, which doesn't exist yet. The prototype keeps the current dark lockup in dark mode (CG-5).
- **Prototype:** `B1-01.css`, `B1-01.js`.
- **Approval status:** Pending approval. Please confirm with the brand owner that the mark may be used without the sub-lines.

<a id="b1-07"></a>
### B1-07 · Announcement bar: link far from its sentence, 3 lines on phones, can't be dismissed

- **Page and section:** all pages · announcement bar above the header.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-header-detail.png)
  - [en-mobile-header-detail](screenshots/batch-1/before/en-mobile-header-detail.png)
  - [ar-mobile-top](screenshots/batch-1/before/ar-mobile-top.png)
- **Problem:**
  - On desktop, "Details →" sits at the far edge of the screen, about 700 px from the sentence it belongs to.
  - On phones the bar takes 3 lines (75 px). Together with the header, it uses 131 px before any content.
  - It can't be dismissed.
  - It sits outside any landmark, so screen-reader users get no name for it.
  - Its link is 20 px tall.
  - The news itself is about an event that took place 30 Sep–3 Oct 2026, yet it is still marked "NEW" (content gap CG-4).
- **Why it matters:** it costs space on every page, and a dated "NEW" badge undermines the freshness it is meant to signal.
- **Recommended improvement:**
  - Put the link straight after the sentence.
  - Phones: 2 lines.
  - Add a dismiss button (remembered for the visit).
  - Wrap the bar in `<aside aria-label="Announcement">`.
  - Make the link 24 px tall.
  - Drive the notice from dated content with an end date, so it retires itself.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-07/en-desktop-header-detail.png)
  - [en-mobile-header-detail](screenshots/batch-1/after/B1-07/en-mobile-header-detail.png)
  - [ar-mobile-top](screenshots/batch-1/after/B1-07/ar-mobile-top.png)
- **Expected impact:** medium.
- **Implementation complexity:** low (`Notice.tsx`, `styles.css`; a small client script for dismissal). The end-date logic is low to medium.
- **Prototype:** `B1-07.css`, `B1-07.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-09"></a>
### B1-09 · Footer is a 32-link wall with no closing call to action

- **Page and section:** all pages · footer.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-footer.png)
  - [ar-desktop-footer](screenshots/batch-1/before/ar-desktop-footer.png)
  - [en-tablet-footer](screenshots/batch-1/before/en-tablet-footer.png)
  - [en-mobile-footer](screenshots/batch-1/before/en-mobile-footer.png)
- **Problem:**
  - There are six equal columns of about 125 px, which forces 2–3-line wraps such as "Board and / Committee / Management".
  - 32 links all have the same weight, and 4 of them open the same contact form.
  - "Product overview" and "Integration guide" sit under Resources and read as downloads, but they open the demo form.
  - On inner pages they open it with an empty message, so the request is lost (the pre-fill only works when the form is on the same page).
  - The footer's "Sign in to the client portal" is hard-coded to `/support/login`, while the header follows the configured portal address (`dict.ts:139` vs `:94`).
- **Why it matters:** the footer is where undecided visitors look for "what next". A wall of equal links offers no next step, and mislabelled links break trust.
- **Recommended improvement:**
  - Add a closing band, "Talk to the ECM+ team", with three buttons:
    - "Request a demo" (gold);
    - "Ask for the overview";
    - "Ask for the integration guide".
  - Rebuild the links into five columns: Products, Sectors, Resources, Company, Customers and partners.
  - Every column is built from existing links. Portal links reuse the header's configured addresses.
  - 5 columns on desktop, 3 on tablet, 2 on phones.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-09/en-desktop-footer.png)
  - [ar-desktop-footer](screenshots/batch-1/after/B1-09/ar-desktop-footer.png)
  - [en-tablet-footer](screenshots/batch-1/after/B1-09/en-tablet-footer.png)
  - [en-mobile-footer](screenshots/batch-1/after/B1-09/en-mobile-footer.png)
- **Expected impact:** medium. One clear next step at the end of every page.
- **Implementation complexity:** medium (`Footer.tsx`, `dict.ts` in four languages, `styles.css`).
- **Follow-up (Batch 5):** carry the request type in the link, such as `/#contact?topic=overview`, so it survives the move from inner pages.
- **Content gap:** if downloadable documents exist, link them directly instead (CG-6).
- **Prototype:** `B1-09.css`, `B1-09.js`.
- **Approval status:** Pending approval.

<a id="b1-13"></a>
### B1-13 · Company statement says different things in English and Arabic

- **Page and section:** all pages · footer, brand column.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/ar-desktop-footer.png)
  - [en-desktop-footer](screenshots/batch-1/before/en-desktop-footer.png)
- **Problem:**
  - English (`dict.ts:99`): "ECM Plus is a Canadian company. CTC MENA is its exclusive agent."
  - Arabic (`dict.ts:204`): "الوكيل الحصري والمسؤولة عن تعريب المنتج." ("The exclusive agent and responsible for localising the product.")
  - The Arabic version has no subject, drops the Canadian origin, and names CTC MENA only in the logo's alt text.
  - The English version leaves out the localisation role. The English Partners menu does mention it.
  - The detector also flagged "المنتج." standing alone on the last line.
- **Why it matters:**
  - Provenance is a trust signal buyers weigh.
  - The two languages should state the same facts.
- **Recommended improvement:** one statement, with both facts, in both languages:
  - EN: "ECM Plus is a Canadian company. CTC MENA is its exclusive agent and handles the Arabic localization."
  - AR: "‏ECM Plus شركة كندية، و‏CTC MENA وكيلها الحصري والمسؤولة عن تعريب المنتج."
  - Plus `text-wrap: pretty`, so no word is left alone on a line.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-13/ar-desktop-footer.png)
  - [en-desktop-footer](screenshots/batch-1/after/B1-13/en-desktop-footer.png)
- **Expected impact:** medium for trust and consistency.
- **Implementation complexity:** low (`dict.ts`, one CSS line).
- **Before shipping:** a **native Arabic reviewer** should check the wording (CG-7). The facts come from the site's own copy; nothing was added.
- **Prototype:** `B1-13.css`, `B1-13.js`.
- **Approval status:** On hold.

<a id="b1-17"></a>
### B1-17 · "Page not found" has no header, footer or way back

- **Page and section:** any missing address (including the links in B1-10).
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-404-desktop.png)
  - [en-404-mobile](screenshots/batch-1/before/en-404-mobile.png)
  - [ar-404-desktop](screenshots/batch-1/before/ar-404-desktop.png)
- **Problem:**
  - Every dead link lands on the default "404 | This page could not be found." screen, in English only.
  - It has no logo, navigation, language switch or way home.
- **Why it matters:** a visitor who hits it is likely to leave, and an English-only system message on an Arabic path breaks the bilingual promise.
- **Recommended improvement:** a not-found page inside the normal shell, with:
  - a plain heading and one explanatory sentence, in the visitor's language;
  - two ways forward: "Go to the home page" and "Request a demo".
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-17/en-404-desktop.png)
  - [en-404-mobile](screenshots/batch-1/after/B1-17/en-404-mobile.png)
  - [ar-404-desktop](screenshots/batch-1/after/B1-17/ar-404-desktop.png)
- **Expected impact:** medium.
- **Implementation complexity:** medium.
  - `app/not-found.tsx` wrapped in `Shell`.
  - With `output: "export"` the build produces a single `404.html`, so showing the Arabic version on `/ar/…` paths needs a rule on the hosting side (or a small script that picks the language from the path).
  - In development, unknown single-segment paths (such as `/privacy/`) currently return a 500 error instead of 404, because of `generateStaticParams`. That is worth fixing at the same time.
- **Prototype:** `B1-17.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-05"></a>
### B1-05 · Products menu is one tall column with three names for one thing

- **Page and section:** all pages · Products menu (desktop).
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-desktop-menu-products.png)
  - [ar-desktop-menu-products](screenshots/batch-1/before/ar-desktop-menu-products.png)
  - [en-laptop-menu-products](screenshots/batch-1/before/en-laptop-menu-products.png)
- **Problem:**
  - The menu is one column, 679 px tall at 1280 × 800 (85% of the screen), so it scrolls on common 1366 × 768 laptops.
  - The "MMS" badge wraps onto its own line.
  - The same set of modules is called "Products" (nav), "Modules" (menu heading) and "Suite" (breadcrumb and footer).
- **Why it matters:** a menu that needs scrolling hides its last items, which are "Explore the suite" and the two Solutions. Mixed names make the product structure harder to learn.
- **Recommended improvement:**
  - Two columns: "The suite" (the four modules) beside Solutions and "Explore the suite". The menu drops to about 370 px tall.
  - Badges stay on one line.
  - Use "suite" consistently as the name for the set of modules.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-05/en-desktop-menu-products.png)
  - [ar-desktop-menu-products](screenshots/batch-1/after/B1-05/ar-desktop-menu-products.png)
  - [en-laptop-menu-products](screenshots/batch-1/after/B1-05/en-laptop-menu-products.png)
- **Expected impact:** low to medium.
- **Implementation complexity:** low (`Header.tsx` markup wrappers, `styles.css` grid, `dict.ts` heading).
- **Open question:** the two Solutions (Capture, Chat) carry a "DMS" badge, which can make them read as extra modules. Should the badge become a line such as "Part of Document Management"? That needs ECM+ wording.
- **Prototype:** `B1-05.css`, `B1-05.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-08"></a>
### B1-08 · Phone header controls and footer links are smaller than a fingertip

- **Page and section:** all pages · header controls and footer links, at phone widths.
- **Original screenshots:**
  - ![before](screenshots/batch-1/before/en-mobile-header-detail.png)
  - [ar-mobile-top](screenshots/batch-1/before/ar-mobile-top.png)
  - [en-mobile-footer](screenshots/batch-1/before/en-mobile-footer.png)
- **Problem:**
  - The language, theme and menu controls are 40 × 40 px with 4 px between them (`--header-hit: 40px`, `app/styles.css:127`).
  - Footer links are about 32 px tall, with 2 px gaps.
  - The guideline is 44 px (Apple) / 48 dp (Android), with at least 8 px between targets.
- **Why it matters:** mis-taps on the controls used most on phones.
- **Recommended improvement:**
  - Under 1100 px, make the controls 44 px with 8 px gaps.
  - Give footer links 44 px rows.
- **Proposed after screenshots:**
  - ![after](screenshots/batch-1/after/B1-08/en-mobile-header-detail.png)
  - [ar-mobile-top](screenshots/batch-1/after/B1-08/ar-mobile-top.png)
  - [en-mobile-footer](screenshots/batch-1/after/B1-08/en-mobile-footer.png)
- **Expected impact:** low to medium.
- **Implementation complexity:** low (`styles.css` only).
- **Prototype:** `B1-08.css`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

<a id="b1-18"></a>
### B1-18 · Escape in the language menu drops keyboard focus

- **Page and section:** all pages · header language menu (keyboard).
- **Original screenshot:** ![before: no focus ring after Escape](screenshots/batch-1/before/en-desktop-lang-escape.png)
- **Problem:**
  - The language menu closes on Escape (`components/client/NavMenus.tsx:113`), but focus isn't moved.
  - If a language link had focus, it becomes hidden and focus falls back to the top of the page.
  - The other menus already return focus to their trigger.
- **Why it matters:** keyboard and screen-reader users lose their place (WCAG 2.4.3 Focus order).
- **Recommended improvement:** when Escape closes the menu and focus was inside it, move focus to the menu's "English ⌄" trigger.
- **Proposed after screenshot:** ![after: focus ring on the trigger](screenshots/batch-1/after/B1-18/en-desktop-lang-escape.png)
- **Expected impact:** low, but it is an accessibility fix.
- **Implementation complexity:** low (one line in `NavMenus.tsx`).
- **Prototype:** `B1-18.js`.
- **Approval status:** Approved, implemented (see [Implementation](#implementation)).

---

## Content gaps

Nothing below was invented in the prototypes. Each item needs information from ECM+ or CTC MENA.

| ID | Gap | Needed for |
|---|---|---|
| CG-1 | Privacy policy and terms of use text, in all four languages | B1-10 |
| CG-2 | Company contact details: registered address(es) for ECM Plus and CTC MENA, phone, sales email, social profiles | B1-12 |
| CG-3 | Certifications or compliance marks, only if they exist | B1-12 |
| CG-4 | Current announcement, with an end date. The ITEX Iraq item dates from 30 Sep–3 Oct 2026 | B1-07 |
| CG-5 | Brand assets: a 2× WebP of the ring-and-wordmark mark, and a dark-theme version of it | B1-01 |
| CG-6 | Product overview and integration guide as downloadable documents, if they exist | B1-09 |
| CG-7 | Native Arabic review of new wording: the company statement, "تسجيل الدخول", "المنظومة", "العملاء والشركاء", the not-found page, and the footer buttons. Also the new French and German strings | B1-02, B1-05, B1-09, B1-13, B1-17 |
| CG-8 | Official module name: buyers search for "correspondence management", but the label is "Administrative Communications" | Batch 3 |
| CG-9 | One line per portal saying who it is for | B1-02 |
| CG-10 | Whether the support application (tickets, suggestions) is served on this domain in production | B1-10 |
| CG-11 | Support Portal as a module: an official short code like DMS or CMS (none is shown until one exists); a photograph of the portal itself (the page uses the existing `p09-support` headset photo); native review of the new Arabic copy on `/ar/support-portal/` and the home Suite card; the French and German copy | Support Portal module |

## Support Portal module (requested separately)

The user asked to add the Support Portal as a fifth suite module, with its own page at `/support-portal/` and no code badge for now. `/support/` stays the sign-in page.

- **New page** `/support-portal/` in all four languages, built from the module template: overview, the eight Customer Portal capabilities (wording taken from `data/customer-features.ts`), five illustrated steps, and the other four modules. The template now skips the code and the "Works with" section when a module has neither. A line under the overview links to the sign-in page.
- **Listed with the other modules** in the Products menu (without a badge), the home hero rail, the home Suite section (a full-width fifth card), the footer Suite column, the About page and every module page's "other modules". "4 integrated modules" now reads 5.
- **Not changed:** sentences that list four areas ("documents, correspondence, processes and meetings") in the home and Suite intros and the footer statement. The top-level "Support Portal" nav menu still opens the sign-ins, so two things share the name (see B1-02, on hold).
- **Checked:** type-check and build pass; `out/support-portal/` and the ar, fr and de pages are exported; English and Arabic pages and the home Suite were looked at in the browser at 1440, 1024, 768 and 390 px.

## Deferred to later batches

- **Batch 5 (responsive):**
  - **German at 360 px scrolls sideways.** The page is 413 px wide on the live site, with or without these prototypes. The cause is outside the header.
  - **Header breakpoint.** At 1024 px landscape the bar shows the logo, about 600 px of empty space, and the hamburger. Measured at 1100 px in German (the longest labels), the full nav still had about 170 px to spare. Moving the desktop breakpoint to about 960 px (`NavMenus.tsx:16`, `styles.css:839`) belongs with the responsive refinements.
  - **Module context in the demo button.** On `/documents/`, "Request a demo" could pre-select "Document Management" in the form.
- **Batch 2 (homepage):**
  - **Keyboard.** On phones, the suite cards (tab stops 9, 11, 12 and 13) have no visible focus ring.
  - **Development console.** It shows a hydration mismatch error, the "1 Issue" badge.
- **Batch 2/3 (detector, page sections):**
  - a gold top border on rounded cards ×9;
  - a label above every heading ×11, English only;
  - a side-stripe callout;
  - a ~110-character line in the capture ledger;
  - single words left alone on last lines in card copy.

  The detector's "nested cards" on the demo form and the document illustration are likely false positives: the form's inner boxes are its input fields.

## Reproducing the screenshots

From `docs/ui-ux-audit/tools/`, with the dev server running on port 3000:

```
node capture.mjs before                # all before shots
node capture.mjs after B1-14           # one proposal
node build-combined.mjs                # writes B1-ALL.css/.js from the individual proposals
node capture.mjs after B1-ALL          # combined preview
node capture.mjs implemented           # the implemented source, no overlays
node measure-batch1.mjs                # contrast, targets, landmarks, tab order
```

On Git Bash for Windows, prefix with `MSYS_NO_PATHCONV=1`.

The prototypes are layered onto the running site in a separate, headless Chrome (Playwright MCP). The "before" shots show the site as it was before the approved proposals were implemented.
