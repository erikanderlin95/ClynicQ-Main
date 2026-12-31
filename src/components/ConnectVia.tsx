import { useLanguage } from "@/contexts/LanguageContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import sgimed from "@/assets/partners/sgimed.jpg?w=600&format=webp&quality=90";
import cliniko from "@/assets/partners/cliniko.png.asset.json";
import plato from "@/assets/partners/plato.png.asset.json";

const Dot = () => (
  <span className="text-muted-foreground/50 select-none text-sm md:text-base">·</span>
);

// Shared class keeps the square marks at exactly the same height.
const LOGO = "h-11 sm:h-12 md:h-14 lg:h-[52px] w-auto object-contain rounded-md";
// Cliniko is a wide wordmark, so it sits a step smaller to keep the row balanced.
const WIDE_LOGO = "h-8 sm:h-9 md:h-11 lg:h-[40px] w-auto object-contain rounded-md";

export const ConnectVia = () => {
  const { t } = useLanguage();

  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container px-4 md:px-6">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-5">
          {t("connectVia.title")}
        </h2>
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 flex-wrap">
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
          <img src={cliniko.url} alt="Cliniko" loading="lazy" className={WIDE_LOGO} />
          <Dot />
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-11 lg:w-11" />
          <Dot />
          <span className="text-sm md:text-base lg:text-xl lg:min-h-[52px] lg:flex lg:items-center text-muted-foreground">
            {t("connectVia.bookingLinks")}
          </span>
        </div>
      </div>
    </section>
  );
};
