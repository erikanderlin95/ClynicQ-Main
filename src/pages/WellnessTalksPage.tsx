import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogSection } from "@/components/BlogSection";
import { WellnessTalks } from "@/components/WellnessTalks";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronRight, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { COMMUNITY_CARE_SERVICES } from "@/config/communityCare";
import seniorPhoto from "@/assets/community-care/singapore-senior.webp.asset.json";
import specialNeedsPhoto from "@/assets/community-care/special-needs-youth-adult.webp.asset.json";
import communityBanner from "@/assets/community-care/community-multigen-banner-v2.webp.asset.json";

const WellnessTalksPage = () => {
  const { t } = useLanguage();
  return (
  <div className="min-h-screen bg-background flex flex-col">
    <Navbar />
    <main className="flex-1">
      <section className="container px-4 py-4 md:px-6 md:py-6">
        <header className="relative mb-4 mx-auto max-w-3xl overflow-hidden rounded-xl border border-primary/25 shadow-sm">
          <img
            src={communityBanner.url}
            alt={t("communityCare.bannerAlt")}
            width={2160}
            height={720}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
          <div className="relative flex h-[132px] md:h-[150px] flex-col justify-center px-4 md:px-6">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{t("sidebar.section.wellnessTalks")}</h1>
            <span className="mt-1.5 h-0.5 w-10 rounded-full bg-primary" aria-hidden="true" />
            <p className="mt-1.5 max-w-md text-[13px] md:text-[15px] leading-snug text-muted-foreground">{t("communityCare.subtitle")}</p>
          </div>
        </header>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMMUNITY_CARE_SERVICES.map(service => {
              const content = (
                <>
                  <div className="w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] shrink-0 overflow-hidden rounded-lg bg-muted ring-2 ring-background shadow-sm">
                    <img
                      src={service.available ? seniorPhoto.url : specialNeedsPhoto.url}
                      alt={t(service.available ? "communityCare.senior.photoAlt" : "communityCare.specialNeeds.photoAlt")}
                      width={100}
                      height={100}
                      loading="lazy"
                      className={"w-full h-full object-cover"}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[15px] leading-snug text-foreground mb-1">{t(service.titleKey)}</h3>
                    <p className="text-[13px] font-normal leading-snug text-foreground/80">{t(service.descriptionKey)}</p>
                    {!service.available && (
                      <span className="inline-flex items-center gap-1.5 mt-1 rounded px-1.5 py-0.5 text-[11px] font-medium bg-muted text-muted-foreground">
                        <Lock className="h-3 w-3" aria-hidden="true" />{t("healthTools.locked")}
                      </span>
                    )}
                  </div>
                  {service.available && <ChevronRight className="h-4 w-4 shrink-0 self-center text-muted-foreground" aria-hidden="true" />}
                </>
              );
              return service.available && service.href ? (
                <Button key={service.id} asChild variant="outline" className="flex items-center gap-2.5 h-full whitespace-normal p-2 overflow-hidden rounded-lg text-left bg-gradient-to-br from-primary/10 via-card to-card text-foreground border border-primary/40 shadow-sm hover:shadow-md hover:bg-primary/10 transition-shadow">
                  <Link to={service.href}>{content}</Link>
                </Button>
              ) : (
                <div key={service.id} aria-disabled="true" className="flex items-center gap-2.5 h-full p-2 overflow-hidden rounded-lg border border-border bg-gradient-to-br from-violet-50 via-card to-card text-foreground shadow-sm">{content}</div>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{t("communityCare.photoNote")}</p>
        </div>
      </section>
      <WellnessTalks />
      <BlogSection />
    </main>
    <Footer />
  </div>
  );
};

export default WellnessTalksPage;
