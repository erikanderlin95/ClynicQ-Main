import { useLanguage } from "@/contexts/LanguageContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import sgimed from "@/assets/partners/sgimed.jpg?w=600&format=webp&quality=90";
import cliniko from "@/assets/partners/cliniko.png.asset.json";
import plato from "@/assets/partners/plato.png.asset.json";

const Dot = () => (
  <span className="text-muted-foreground/50 select-none text-sm md:text-base">·</span>
);

// Match the standard second-row Launch Partners footprint without distorting artwork.
const LOGO = "w-[54px] h-[40px] sm:w-[84px] sm:h-[46px] md:w-[108px] md:h-[52px] object-contain";

export const ConnectVia = () => {
  const { t } = useLanguage();

  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container px-4 md:px-6">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-5">
          {t("connectVia.title")}
        </h2>
        <div className="flex items-center justify-center gap-x-2.5 gap-y-2 sm:gap-x-4 flex-wrap">
          <div className="flex items-center gap-2.5 sm:gap-4">
          <a
            href="https://sgimed.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit SGiMED"
            className="flex items-center transition-opacity duration-300 hover:opacity-80"
          >
            <img src={sgimed} alt="SGiMED" loading="lazy" className={LOGO} />
          </a>
          <Dot />
          <img src={plato.url} alt="Plato" loading="lazy" className={LOGO} />
          <Dot />
          <img src={cliniko.url} alt="Cliniko" loading="lazy" className={LOGO} />
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4">
          <Dot />
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-11 lg:w-11" />
          <Dot />
          <span className="text-sm md:text-base lg:text-xl lg:min-h-[52px] lg:flex lg:items-center text-muted-foreground">
            {t("connectVia.bookingLinks")}
          </span>
          </div>
        </div>
      </div>
    </section>
  );
};
