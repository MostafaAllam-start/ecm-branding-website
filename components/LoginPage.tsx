import { CUSTOMER_FEATURES, CUSTOMER_FEATURE_ICONS } from "@/data/customer-features";
import { PARTNER_FEATURES, PARTNER_FEATURE_ICONS } from "@/data/partner-features";
import { withLangs } from "@/i18n";
import { homePath, srcSetWithBase, withBase, type Lang } from "@/lib/site";
import LoginForm from "./client/LoginForm";
import PasswordInput from "./client/PasswordInput";
import Shell from "./shell/Shell";

type Kind = "customer" | "partner";

/** The overview picture in each language (the translated ones come from scripts/partner-images.cjs). */
const PARTNER_IMAGE: Record<Lang, string> = {
  en: "/assets/photos/partner-portal.webp",
  ar: "/assets/photos/partner-portal-ar.webp",
  fr: "/assets/photos/partner-portal-fr.webp",
  de: "/assets/photos/partner-portal-de.webp",
};

const COPY = withLangs({
  en: {
    crumb: "Support Portal",
    customer: {
      title: "Customer Portal",
      lead: "Sign in to open and follow your support tickets.",
      panelTitle: "Support, in one place",
      points: ["Open and track tickets", "Share suggestions and feedback", "Reach the ECM+ team directly"],
    },
    partner: {
      title: "Partner Portal",
      lead: "Sign in to reach your partner resources and support.",
    },
    identifier: "Username or email",
    password: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    submit: "Sign in",
    error: "The username or password is incorrect.",
    note: "Need access?",
    contact: "Contact the ECM+ team",
  },
  ar: {
    crumb: "بوابة الدعم",
    customer: {
      title: "بوابة العملاء",
      lead: "سجّلوا الدخول لفتح تذاكر الدعم ومتابعتها.",
      panelTitle: "الدعم في مكان واحد",
      points: ["فتح التذاكر ومتابعتها", "مشاركة الاقتراحات والملاحظات", "التواصل مع فريق ECM+‎ مباشرة"],
    },
    partner: {
      title: "بوابة الشركاء",
      lead: "سجّلوا الدخول للوصول إلى خدمات الشركاء والدعم.",
    },
    identifier: "اسم المستخدم أو البريد الإلكتروني",
    password: "كلمة المرور",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    submit: "تسجيل الدخول",
    error: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    note: "تحتاجون إلى صلاحية الدخول؟",
    contact: "تواصلوا مع فريق ECM+‎",
  },
});

/** Sign-in screen shown when a portal has no external address configured. */
export default function LoginPage({ lang, kind }: { lang: Lang; kind: Kind }) {
  const c = COPY[lang];
  const k = c[kind];
  // The partner screen also has the overview picture; each portal lists its own features below the card.
  const partner = kind === "partner" ? PARTNER_FEATURES[lang] : null;
  const features = partner ?? CUSTOMER_FEATURES[lang];
  const icons = partner ? PARTNER_FEATURE_ICONS : CUSTOMER_FEATURE_ICONS;
  const home = withBase(homePath(lang));
  // The full path, so the language menu opens this same sign-in screen in the other language.
  return (
    <Shell lang={lang} current={kind === "partner" ? "support/partner-login" : "support/login"}>
      <main id="main" className="sp sp--support">
        <section className="sp-hero" aria-labelledby="page-title">
          <div className="wrap">
            <div className={partner ? "login login--partner" : "login"}>
              <div className="login__form">
                <h1 id="page-title">{k.title}</h1>
                <p className="sp-lead">{k.lead}</p>
                <LoginForm labelledBy="page-title" error={c.error}>
                  <div className="field">
                    <label htmlFor="login-identifier">{c.identifier}</label>
                    <input id="login-identifier" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} required dir="ltr" />
                  </div>
                  <div className="field">
                    <label htmlFor="login-password">{c.password}</label>
                    <PasswordInput id="login-password" showLabel={c.showPassword} hideLabel={c.hidePassword} />
                  </div>
                  <button className="btn btn--gold btn--lg login__submit" type="submit">{c.submit}</button>
                  <p className="field__hint">{c.note} <a href={`${home}#contact`}>{c.contact}</a></p>
                </LoginForm>
              </div>
              {partner ? (
                // The overview picture is full of text, so it is shown whole and opens full size.
                <a className="login__poster" href={withBase(PARTNER_IMAGE[lang])} target="_blank" rel="noopener" title={partner.imageOpen}>
                  <img src={withBase(PARTNER_IMAGE[lang])} width="1672" height="941" alt={partner.imageAlt} decoding="async" />
                </a>
              ) : (
                <aside className="login__panel" aria-label={c.customer.panelTitle}>
                  <img
                    className="login__photo"
                    src={withBase("/assets/photos/portico/p09-support-1200.webp")}
                    srcSet={srcSetWithBase("/assets/photos/portico/p09-support-800.webp 800w, /assets/photos/portico/p09-support-1200.webp 1200w")}
                    sizes="(max-width: 800px) 100vw, 50vw"
                    width="1200" height="800" alt="" decoding="async"
                  />
                  <h2>{c.customer.panelTitle}</h2>
                  <ul>
                    {c.customer.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </aside>
              )}
            </div>
            <section className="pf" aria-labelledby="portal-features-title">
              <h2 id="portal-features-title">{features.title}</h2>
              <ol className="pf__grid">
                {features.items.map(([title, text], i) => (
                  <li className="pf__card" key={icons[i]}>
                    <div className="pf__top">
                      <svg className="icon pf__icon" aria-hidden="true" focusable="false"><use href={`#${icons[i]}`} /></svg>
                      <h3>{title}</h3>
                      <span className="pf__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </section>
      </main>
    </Shell>
  );
}
