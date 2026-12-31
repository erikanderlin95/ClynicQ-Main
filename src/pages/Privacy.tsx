import { Navigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/content/marketingConsentTranslations";
import "@/content/privacyDisclosureTranslations";
import "@/content/privacyPolicyTranslations";
const Privacy = () => {
  const { t } = useLanguage();
  const { hash } = useLocation();
  if (/^#marketing=[a-f0-9]{64}$/.test(hash)) return <Navigate to={`/marketing-preferences${hash}`} replace />;
  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("privacy.title")}</h1>
          <p className="text-sm text-muted-foreground">{t("privacy.updated")}</p>
          <p className="text-sm text-muted-foreground mt-2">{t("privacy.operator")}</p>
        </header>
        <section className="space-y-6 text-foreground text-sm leading-relaxed">
          {[1, 2, 3, 4, 5, 6, 7].map(number => (
            <div key={number}>
              <h2 className="text-lg font-semibold mb-2">{number}. {t(`privacy.title${number}`)}</h2>
              <p>{t(`privacy.body${number}`)}</p>
            </div>
          ))}

          <div id="marketing">
            <h2 className="text-lg font-semibold mb-2">8. {t("marketing.policyTitle")}</h2>
            <p className="mb-2">{t("privacy.marketingIntro")}</p>
            <p>{t("privacy.marketingBody")}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">9. {t("marketing.analyticsTitle")}</h2>
            <p className="mb-2">{t("marketing.analyticsBasic")}</p>
            <p className="mb-2">{t("marketing.analyticsDetails")}</p>
            <p className="mb-2">{t("marketing.analyticsClicks")}</p>
            <p className="mb-2">{t("marketing.analyticsPrivacy")} <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">{t("marketing.lovablePrivacy")}</a> {t("marketing.analyticsRetention")}</p>
            <p className="mb-2">{t("marketing.hostingCookie")}</p>
            <p>{t("marketing.otherStorage")}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">10. {t("privacy.contactTitle")}</h2>
            <p>{t("privacy.contactBody")}</p>
            <p className="mt-1">{t("privacy.email")} <a href="mailto:hello@ealvon.com" className="text-primary underline">hello@ealvon.com</a></p>
          </div>
        </section>
      </article>
    </main>
  );
};

export default Privacy;
