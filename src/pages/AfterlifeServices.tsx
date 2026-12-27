import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import AfterlifeCard from "@/components/AfterlifeCard";
import AfterlifeBroCard from "@/components/AfterlifeBroCard";
import { Stethoscope } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CCOD_DOCTOR } from "@/data/ccod";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import garden from "@/assets/afterlife/peaceful-garden.webp.asset.json";
import "@/content/afterlifePageTranslations";

const AfterlifeServicesPage = () => {
  const { t } = useLanguage();
  return (
    <div className="afterlife-page min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-4 md:px-6 md:py-6">
        <header className="afterlife-banner mx-auto max-w-3xl overflow-hidden rounded-xl border shadow-sm">
          <img src={garden.url} alt={t("afterlife.ui.gardenAlt")} width={1792} height={1008} className="block h-[132px] w-full object-cover object-center md:h-[170px]" fetchPriority="high" />
          <div className="afterlife-banner-title px-4 py-3 text-center md:py-4">
            <p className="afterlife-eyebrow mb-1 text-[10px] font-semibold tracking-wider">{t("afterlife.ui.partners")}</p>
            <h1 className="afterlife-heading text-2xl font-bold md:text-3xl">{t("afterlife.title")}</h1>
            <span className="afterlife-divider mx-auto mt-1.5 block h-0.5 w-10 rounded-full" aria-hidden="true" />
            <p className="afterlife-copy mx-auto mt-1.5 max-w-md text-[13px] leading-snug md:text-[15px]">{t("afterlife.desc")}</p>
          </div>
        </header>
        <p className="mx-auto mt-1.5 max-w-3xl text-center text-[10px] leading-snug text-muted-foreground">{t("afterlife.ui.imageNote")}</p>

        <div className="afterlife-services mx-auto mt-3 max-w-3xl">
          <article className="afterlife-service-card afterlife-doctor afterlife-narrow mx-auto p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center gap-2.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card">
                <Stethoscope className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h2 className="afterlife-heading text-[17px] font-bold leading-snug">{t("afterlife.ccod.title")}</h2>
            </div>
            <p className="afterlife-copy text-[13px] leading-snug">{t("afterlife.ccod.desc")}</p>
            <div className="afterlife-doctor-details my-2.5 rounded-lg px-2.5 py-2">
              <p className="afterlife-heading text-[14px] font-semibold break-words">{t(CCOD_DOCTOR.nameKey)}</p>
              <p className="afterlife-copy text-[12px] break-words">{t(CCOD_DOCTOR.clinicKey)}</p>
            </div>
            <Button asChild className="afterlife-whatsapp h-auto min-h-9 w-full whitespace-normal rounded-lg px-3 py-2 text-[12px] font-semibold">
              <a href={CCOD_DOCTOR.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={t("afterlife.ccod.whatsappAria")}>
                <WhatsAppIcon className="h-4 w-4" />{t("afterlife.ccod.whatsappAria")}
              </a>
            </Button>
          </article>
          <div className="mt-3 flex flex-col items-center gap-3 md:flex-row md:items-stretch md:justify-center">
            <div className="afterlife-narrow"><AfterlifeBroCard /></div>
            <div className="afterlife-narrow"><AfterlifeCard slug="nirvana" name="Nirvana" subtitle={t("afterlife.card.subtitle")} description={t("afterlife.card.services")} /></div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default AfterlifeServicesPage;
