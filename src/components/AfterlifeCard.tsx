import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

import nirvanaLogoAsset from "@/assets/nirvana-logo.png.asset.json";
import "@/content/afterlifePageTranslations";

interface AfterlifeCardProps {
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
}

const AfterlifeCard = ({ slug, name, subtitle, description }: AfterlifeCardProps) => {
  const { t } = useLanguage();

  return (
    <Link to={`/afterlife/${slug}`} aria-label={`${name} — ${t("afterlife.card.cta")}`} className="afterlife-service-card afterlife-memorial group flex items-start gap-3 w-full h-full p-3.5 sm:p-4 transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.99]">
        {/* Logo left, text right — logo top-aligned with the text */}
          <div className="afterlife-logo h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-xl overflow-hidden shrink-0 border bg-card">
            <img
              src={nirvanaLogoAsset.url}
              alt={t("afterlife.ui.nirvanaAlt")}
              className="w-full h-full object-contain bg-card"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="afterlife-heading text-[15px] sm:text-base font-bold">
              {name}
            </h3>
            {subtitle && (
              <p className="afterlife-copy text-[12px] sm:text-[13px]">{subtitle}</p>
            )}
            {description && (
              <p className="afterlife-copy mt-0.5 text-[12px] sm:text-[13px] leading-snug">
                {description}
              </p>
            )}
          </div>
        <ChevronRight className="afterlife-gold-chevron h-4 w-4 shrink-0 self-center" aria-hidden="true" />
    </Link>
  );
};

export default AfterlifeCard;
