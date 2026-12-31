import { useLanguage } from "@/contexts/LanguageContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import sgimed from "@/assets/partners/sgimed.jpg?w=600&format=webp&quality=90";

const Dot = () => (
  <span className="text-muted-foreground/50 select-none text-sm md:text-base">·</span>
);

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
            <img
              src={sgimed}
              alt="SGiMED"
              loading="lazy"
              className="h-11 sm:h-12 md:h-14 lg:h-[52px] lg:max-w-[108px] w-auto object-contain rounded-md"
            />
          </a>
          <Dot />
          <span className="text-sm md:text-base lg:text-xl lg:min-h-[52px] lg:flex lg:items-center text-muted-foreground">Plato</span>
          <Dot />
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-[52px] lg:w-[52px]" />
          <Dot />
          <span className="text-sm md:text-base lg:text-xl lg:min-h-[52px] lg:flex lg:items-center text-muted-foreground">
            {t("connectVia.bookingLinks")}
          </span>
        </div>
      </div>
    </section>
  );
};
