import { Link } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { HOME_HEALTHCARE_ROUTES, HOME_HEALTHCARE_ENABLED, type HomeHealthcareKind } from "@/data/homeHealthcare";
import "@/content/homeHealthcareTranslations";
import doctorImage from "@/assets/home-healthcare/doctor-home-visit.jpg";
import careImage from "@/assets/home-healthcare/home-nursing-care.jpg";

const images = { doctor: doctorImage, care: careImage };
const buttonStyles: Record<HomeHealthcareKind, string> = {
  doctor: "bg-home-doctor text-home-doctor-foreground group-hover:bg-home-doctor/90",
  care: "bg-home-care text-home-care-foreground group-hover:bg-home-care/90",
};

export function HealthcareAtHome() {
  const { t } = useLanguage();
  return (
    <section id="healthcare-at-home" aria-labelledby="healthcare-at-home-heading" className="scroll-mt-20 pt-6 md:pt-8 lg:pt-10">
      <header className="mb-4 text-center lg:mb-6">
        <h2 id="healthcare-at-home-heading" className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-snug">{t("homeHealth.heading")}</h2>
        <p className="mt-1 text-sm md:text-base text-muted-foreground">{t("homeHealth.description")}</p>
      </header>
      <div className="flex flex-col gap-2 md:gap-4 max-w-2xl mx-auto lg:grid lg:max-w-5xl lg:grid-cols-2 lg:gap-5">
        {(["doctor", "care"] as HomeHealthcareKind[]).map(kind => {
          const enabled = HOME_HEALTHCARE_ENABLED[kind];
          const content = <>
              <img src={images[kind]} alt={t(`homeHealth.${kind}.alt`)} width={1280} height={720} loading="lazy" decoding="async" className="w-[104px] md:w-44 lg:w-36 self-stretch object-cover shrink-0" />
              <div className="flex-1 min-w-0 p-2.5 md:p-5 lg:p-6 text-left flex flex-col justify-center">
                <h3 className="text-sm md:text-lg lg:text-xl font-semibold leading-snug">{t(`homeHealth.${kind}.title`)}</h3>
                <p className="mt-0.5 text-xs md:text-sm text-muted-foreground font-normal">{t(`homeHealth.${kind}.description`)}</p>
                <span className={`mt-2 inline-flex min-h-8 self-start items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold md:mt-3 md:min-h-10 md:gap-2 md:px-4 md:py-2 md:text-sm ${buttonStyles[kind]}`}>
                  {!enabled && <LockKeyhole className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  {t(`homeHealth.${kind}.cta`)}
                </span>
              </div>
          </>;
          return <Button key={kind} asChild disabled={!enabled} variant="ghost" className="group block h-auto p-0 whitespace-normal rounded-xl overflow-hidden border border-border bg-card text-card-foreground hover:bg-card hover:border-primary focus-visible:ring-primary">
            {enabled ? <Link to={HOME_HEALTHCARE_ROUTES[kind]} className="flex items-stretch">{content}</Link> : <div aria-disabled="true" className="flex items-stretch">{content}</div>}
          </Button>
        })}
      </div>
    </section>
  );
}
