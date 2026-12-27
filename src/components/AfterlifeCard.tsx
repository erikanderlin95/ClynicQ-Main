import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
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
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Card className="afterlife-service-card afterlife-memorial group hover:shadow-md transition-shadow duration-200 overflow-hidden w-full h-full">
      <CardContent className="p-3.5 sm:p-4 flex flex-col gap-2 sm:gap-2.5">
        {/* Logo left, text right — logo top-aligned with the text */}
        <div className="flex items-start gap-3 sm:gap-4">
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
        </div>

        <Button
          className="afterlife-explore self-start mt-0.5 ml-[76px] sm:ml-[88px] max-w-[calc(100%_-_76px)] sm:max-w-[calc(100%_-_88px)] whitespace-normal px-3 h-auto min-h-8 py-1.5 font-medium text-[12px] sm:text-[13px] transition-colors active:scale-[0.97] rounded-lg"
          onClick={() => navigate(`/afterlife/${slug}`)}
        >
          {t("afterlife.card.cta")}
          <ArrowRight className="ml-1 h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default AfterlifeCard;
