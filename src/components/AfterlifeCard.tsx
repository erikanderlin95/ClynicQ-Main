import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

import nirvanaLogoAsset from "@/assets/nirvana-logo.png.asset.json";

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
    <Card className="group hover:shadow-[0_10px_28px_rgba(45,27,78,0.10)] hover:-translate-y-0.5 transition-all duration-300 border border-gray-200/80 hover:border-gray-300/80 shadow-[0_2px_12px_rgba(45,27,78,0.04)] bg-white overflow-hidden w-full">
      <CardContent className="p-3 sm:p-4 flex flex-col gap-2 sm:gap-2.5">
        {/* Logo left, text right — logo top-aligned with the text */}
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-xl overflow-hidden shrink-0 ring-1 ring-[#C9A84C]/25 shadow-[0_2px_8px_rgba(201,168,76,0.10)] bg-white">
            <img
              src={nirvanaLogoAsset.url}
              alt="Nirvana Joyful Life logo"
              className="w-full h-full object-contain bg-white"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] sm:text-base font-bold text-[#2D1B4E]">
              {name}
            </h3>
            {subtitle && (
              <p className="text-[12px] sm:text-[13px] text-[#8A7A9A]">{subtitle}</p>
            )}
            {description && (
              <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#7A6B8A] leading-snug">
                {description}
              </p>
            )}
          </div>
        </div>

        <Button
          className="self-start mt-0.5 ml-[76px] sm:ml-[104px] max-w-[calc(100%_-_76px)] sm:max-w-[calc(100%_-_104px)] whitespace-normal px-3 sm:px-4 h-auto min-h-7 py-1 bg-gradient-to-r from-[#9B7DB8] to-[#8A6BAA] hover:from-[#8A6BAA] hover:to-[#7A5B9A] text-white font-medium text-[12px] sm:text-[13px] shadow-[0_2px_6px_rgba(155,125,184,0.22)] hover:shadow-[0_4px_12px_rgba(155,125,184,0.32)] transition-all active:scale-[0.97] rounded-md"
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
