import { withLangs } from "@/i18n";
import { CONTACT_URL, homePath, srcSetWithBase, withBase, type Lang } from "@/lib/site";
import DemoForm from "./client/DemoForm";
import { SHELL } from "./shell/dict";
import Shell from "./shell/Shell";

const COPY = withLangs({
  en: {
    crumb: "Contact",
    title: "Contact the ECM+ team",
    lead: "Send us a question or a message. For a product demo, use the demo request instead.",
    name: "Your name",
    email: "Work email",
    emailHint: "We reply to this address.",
    organization: "Organization (optional)",
    subject: "Subject",
    message: "Your message",
    submit: "Send message",
    panelTitle: "Other ways to reach us",
    demo: "Request a demo",
    customer: "Customer Portal",
    partner: "Partner Portal",
  },
  ar: {
    crumb: "تواصل معنا",
    title: "تواصلوا مع فريق ECM+‎",
    lead: "أرسلوا إلينا سؤالًا أو رسالة. وللحصول على عرض تجريبي للمنتج، استخدموا نموذج طلب العرض.",
    name: "الاسم",
    email: "البريد الإلكتروني للعمل",
    emailHint: "سنردّ على هذا العنوان.",
    organization: "المؤسسة (اختياري)",
    subject: "الموضوع",
    message: "رسالتكم",
    submit: "إرسال الرسالة",
    panelTitle: "طرق أخرى للتواصل",
    demo: "اطلب عرضًا تجريبيًا",
    customer: "بوابة العملاء",
    partner: "بوابة الشركاء",
  },
});

/** A general contact form, separate from the demo request on the home page. */
export default function ContactPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const h = SHELL[lang].header;
  const home = withBase(homePath(lang));
  const go = (href: string) => (href.startsWith("/") ? withBase(href) : href);
  return (
    <Shell lang={lang} current="contact-us">
      <main id="main" className="sp sp--support">
        <section className="sp-hero sp-hero--slim" aria-labelledby="page-title">
          <div className="wrap">
            <div className="login login--contact">
              <div className="login__form">
                <h1 id="page-title">{c.title}</h1>
                <p className="sp-lead">{c.lead}</p>
                <form id="contact-form" action={CONTACT_URL} method="post" aria-labelledby="page-title">
                  <input type="hidden" name="lang" value={lang} />
                  <input type="hidden" name="form" value="contact" />
                  <div className="field">
                    <label htmlFor="contact-name">{c.name}</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">{c.email}</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" required dir="ltr" aria-describedby="contact-email-hint" />
                    <p className="field__hint" id="contact-email-hint">{c.emailHint}</p>
                  </div>
                  <div className="field">
                    <label htmlFor="contact-org">{c.organization}</label>
                    <input id="contact-org" name="organization" type="text" autoComplete="organization" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-subject">{c.subject}</label>
                    <input id="contact-subject" name="subject" type="text" autoComplete="off" required />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="contact-message">{c.message}</label>
                    <textarea id="contact-message" name="message" rows={3} autoComplete="off" required />
                  </div>
                  <button className="btn btn--gold btn--lg login__submit field--full" type="submit">{c.submit}</button>
                </form>
              </div>
              <aside className="login__panel" aria-label={c.panelTitle}>
                <img
                  className="login__photo"
                  src={withBase("/assets/photos/portico/p10-contact-1200.webp")}
                  srcSet={srcSetWithBase("/assets/photos/portico/p10-contact-800.webp 800w, /assets/photos/portico/p10-contact-1200.webp 1200w")}
                  sizes="(max-width: 800px) 100vw, 50vw"
                  width="1200" height="800" alt="" decoding="async"
                />
                <h2>{c.panelTitle}</h2>
                <ul>
                  <li><a href={`${home}#contact`}>{c.demo}</a></li>
                  <li><a href={go(h.customerPortal.href)}>{c.customer}</a></li>
                  <li><a href={go(h.partnerPortal.href)}>{c.partner}</a></li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <DemoForm lang={lang} />
    </Shell>
  );
}
