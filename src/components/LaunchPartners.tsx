import azaas from "@/assets/partners/azaas.jpg?w=600&format=webp&quality=90";
import everest from "@/assets/partners/everest-clinic.jpg?w=600&format=webp&quality=90";
import macquarie from "@/assets/partners/macquarie.png?w=600&format=webp&quality=90";
import ihealth from "@/assets/partners/ihealth.png?w=600&format=webp&quality=90";
import stayingSane from "@/assets/partners/staying-sane.jpg?w=600&format=webp&quality=90";
import beTcm from "@/assets/partners/be-tcm.jpg?w=600&format=webp&quality=90";
import myDna from "@/assets/partners/mydna.png?w=600&format=webp&quality=90";
import partnerTealC from "@/assets/partners/partner-teal-c.jpg?w=600&format=webp&quality=90";
import partner123sg from "@/assets/partners/partner-123sg.jpg?w=600&format=webp&quality=90";
import hovicare from "@/assets/partners/hovicare-logo.jpg";
import newPartner from "@/assets/partners/launch-partner-new.jpg.asset.json";
import saloLogo from "@/assets/home-healthcare/salo-logo-trimmed.jpg.asset.json";

type PartnerLogo = { name: string; src: string; href?: string; size?: "small" | "large" };

const firstRowLogos: PartnerLogo[] = [
  { name: "Hovi Care", src: hovicare, href: "https://hovicare.sg/elderly-care-services/home-care-services/?gad_source=1&gad_campaignid=23448463320&gbraid=0AAAAADJrQKbzI7c5qY_RBIgbo5sx6CxVZ&gclid=CjwKCAjw7p_UBhBlEiwAhpIs7-jRY2A8gzezdp9urdeC9pThYmHdAvvXzu80y6VfFjMnnQ45e31TeBoCgtAQAvD_BwE" },
  { name: "SALO", src: saloLogo.url, href: "https://www.salo.sg/" },
  { name: "Everest Clinic", src: everest, size: "small" },
  { name: "Macquarie Chiropractic", src: macquarie },
  { name: "I-Health", src: ihealth, size: "large" },
  { name: "Staying Sane 101", src: stayingSane },
];

const secondRowLogos: PartnerLogo[] = [
  { name: "Be TCM Clinic", src: beTcm, size: "small" },
  { name: "myDNA", src: myDna },
  { name: "Launch partner", src: newPartner.url },
  { name: "Partner", src: partnerTealC },
  { name: "123 S.G.", src: partner123sg },
];

const LogoCell = ({ logo }: { logo: PartnerLogo }) => {
  const is123 = logo.name === "123 S.G.";
  const small = logo.size === "small";
  const large = logo.size === "large";
  const widthClass = large
    ? ""
    : small
    ? "max-w-[44px] sm:max-w-[68px] md:max-w-[88px]"
    : is123
    ? "max-w-[68px] sm:max-w-[100px] md:max-w-[132px]"
    : "max-w-[54px] sm:max-w-[84px] md:max-w-[108px]";
  const heightClass = large
    ? "h-[46px] sm:h-[54px] md:h-[62px]"
    : small
    ? "h-[36px] sm:h-[40px] md:h-[44px]"
    : "";
  const cellHeight = large ? "h-[46px] sm:h-[54px] md:h-[62px]" : "h-[40px] sm:h-[46px] md:h-[52px]";
  const img = (
    <img
      src={logo.src}
      alt={logo.name}
      loading="lazy"
      className={`w-auto object-contain ${widthClass} ${heightClass ? `${heightClass} max-h-none` : "max-h-full"}`}
    />
  );
  return (
    <div className={`flex items-center justify-center ${cellHeight}`}>
      {logo.href ? (
        <a
          href={logo.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${logo.name}`}
          className="flex items-center justify-center h-full transition-opacity duration-300 hover:opacity-80"
        >
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  );
};

export const LaunchPartners = () => {
  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container px-4 md:px-6">


        <div className="max-w-3xl mx-auto lg:max-w-5xl">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
            Launch Partners
          </h2>
          <p className="text-center text-sm md:text-base text-muted-foreground mb-4 md:mb-5">
            Early clinics and partners supporting ClynicQ.
          </p>

          {/* Top row — Azaas */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 md:gap-14 mb-2 md:mb-3">
            <a
              href="https://www.azaas.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Azaas"
              className="flex items-center justify-center h-[58px] sm:h-[68px] md:h-[78px] transition-opacity duration-300 hover:opacity-80"
            >
              <img
                src={azaas}
                alt="Azaas"
                loading="lazy"
                className="max-h-full w-auto max-w-[88px] sm:max-w-[140px] md:max-w-[180px] lg:max-w-[160px] lg:max-h-[64px] object-contain"
              />
            </a>
          </div>

          {/* First partner row — SALO beside Hovi Care */}
          <div className="grid grid-cols-6 gap-x-2 gap-y-5 sm:gap-x-5 sm:gap-y-5 md:gap-x-6 md:gap-y-6 lg:gap-x-10 max-w-[420px] sm:max-w-[720px] md:max-w-[880px] lg:max-w-5xl mx-auto mt-3 [&_a]:max-w-full [&_img]:max-w-full">
            {firstRowLogos.map((logo) => (
              <LogoCell key={logo.name} logo={logo} />
            ))}
          </div>

          {/* Second partner row — same five-column spacing as the row above */}
          <div className="grid grid-cols-5 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-5 md:gap-x-6 md:gap-y-6 lg:gap-x-10 max-w-[420px] sm:max-w-[720px] md:max-w-[880px] lg:max-w-5xl mx-auto mt-3">
            {secondRowLogos.map((logo) => (
              <LogoCell key={logo.name} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
