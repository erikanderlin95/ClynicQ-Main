import { Navigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/content/marketingConsentTranslations";
import "@/content/privacyDisclosureTranslations";
const Privacy = () => {
  const { t } = useLanguage();
  const { hash } = useLocation();
  if (/^#marketing=[a-f0-9]{64}$/.test(hash)) return <Navigate to={`/marketing-preferences${hash}`} replace />;
  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Last updated: 30 April 2026</p>
          <p className="text-sm text-muted-foreground mt-2">ClynicQ is operated by EALVON PTE LTD.</p>
        </header>

        <section className="space-y-6 text-foreground text-sm leading-relaxed">
          <div>
            <h2 className="text-lg font-semibold mb-2">1. What We Collect</h2>
            <p className="mb-2">We collect personal information such as your name, contact details and, only where required by your selected clinic for patient registration or identity verification, your NRIC/FIN. You submit this information when you:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Join a queue or submit a booking request</li>
              <li>Submit a clinic listing, partnership, or event request</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">2. How We Use Your Information</h2>
            <p className="mb-2">Your information is used to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Facilitate queue management and appointment coordination</li>
              <li>Facilitate patient registration, identity verification (where required by your selected clinic), queue management and appointment coordination.</li>
              <li>Process clinic listings, partnership requests, and event collaborations</li>
              <li>Communicate with you regarding your submission or request</li>
              <li>Support operational and follow-up purposes</li>
            </ul>
            <p className="mb-2">We only collect NRIC/FIN where it is required by your selected clinic for patient registration or identity verification. If your selected clinic does not require it, ClynicQ will not collect your NRIC/FIN.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">3. Who We Share It With</h2>
            <p className="mb-2">Your information may be shared:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>With the clinic you selected, including information required to facilitate your registration, queue management, appointment coordination, or visit.</li>
              <li>Internally for coordination of listings, partnerships, or events</li>
              <li>With trusted service providers or integration partners only where necessary to support the operation of ClynicQ and your requested healthcare service.</li>
            </ul>
            <p className="mt-2">We do not share your data for unrelated purposes without consent.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">4. Third-Party Services</h2>
            <p>We may use secure third-party service providers (such as hosting infrastructure) to support the operation of ClynicQ.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">5. Data Retention</h2>
            <p>We retain your personal information only for as long as reasonably necessary to provide our services and meet operational or legal requirements. Where applicable, personal data that is no longer required will be securely deleted or anonymised.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">6. Data Security</h2>
            <p>We implement reasonable technical and organisational measures, including encryption where appropriate and access controls, to protect your personal data from unauthorised access, use, disclosure or loss. Where applicable, sensitive personal data such as NRIC/FIN is protected using appropriate security measures including encryption and access controls.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">7. Your Rights</h2>
            <p>You may request access to, correction of, or withdrawal of consent for your personal data at any time.</p>
          </div>

          <div id="marketing">
            <h2 className="text-lg font-semibold mb-2">8. {t("marketing.policyTitle")}</h2>
            <p className="mb-2">{t("marketing.policyIntro")}</p>
            <p>{t("marketing.policyBody")}</p>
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
            <h2 className="text-lg font-semibold mb-2">10. Contact</h2>
            <p>For any questions or requests regarding your personal data, please contact us at:</p>
            <p className="mt-1">Email: <a href="mailto:hello@ealvon.com" className="text-primary underline">hello@ealvon.com</a></p>
          </div>
        </section>
      </article>
    </main>
  );
};

export default Privacy;
