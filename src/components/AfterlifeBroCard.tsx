import afterlifeBroLogo from "@/assets/afterlifebro-logo.png";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/content/afterlifePageTranslations";

const AfterlifeBroCard = () => {
  const { t } = useLanguage();
  return (
    <a
      href="https://www.afterlifebro.com"
      target="_blank"
      rel="noopener noreferrer"
      className="afterlife-service-card afterlife-consultant group flex items-start gap-3 w-full h-full p-3.5 sm:p-4 transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.99]"
      aria-label={t("afterlife.ui.broVisit")}
    >
      {/* Logo */}
      <div className="afterlife-logo h-12 w-12 sm:h-14 sm:w-14 rounded-xl overflow-hidden shrink-0 border bg-card">
        <img
          src={afterlifeBroLogo}
          alt={t("afterlife.ui.broAlt")}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className="afterlife-heading text-[15px] sm:text-base font-bold break-words">
          {t("afterlife.ui.broName")}
        </p>
        <p className="afterlife-copy mt-1 text-[12px] sm:text-[13px] leading-snug break-words">
          {t("afterlife.ui.broDesc")}
        </p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 self-center text-muted-foreground" aria-hidden="true" />
    </a>
  );
};

export default AfterlifeBroCard;
