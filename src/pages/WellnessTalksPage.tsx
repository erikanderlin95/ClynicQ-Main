import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogSection } from "@/components/BlogSection";
import { WellnessTalks } from "@/components/WellnessTalks";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { COMMUNITY_CARE_SERVICES } from "@/config/communityCare";
import seniorPhoto from "@/assets/community-care/singapore-senior.webp.asset.json";
import specialNeedsPhoto from "@/assets/community-care/special-needs-youth-adult.webp.asset.json";

const WellnessTalksPage = () => {
  const { t } = useLanguage();
  return (
  <div className="min-h-screen bg-background flex flex-col">
    <Navbar />
    <main className="flex-1 max-sm:pr-12">
      <section className="container px-4 py-6 md:px-6 md:py-8">
        <header className="mb-5 text-center max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{t("sidebar.section.wellnessTalks")}</h1>
          <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground">{t("communityCare.subtitle")}</p>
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
                    <div className="flex items-center gap-1.5 mb-1">
                      <h3 className={`font-bold text-[15px] leading-snug min-w-0 ${service.available ? "text-primary" : "text-foreground"}`}>{t(service.titleKey)}</h3>
                      {service.available && <span className="ml-auto shrink-0 rounded-full bg-primary text-primary-foreground p-1"><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>}
                    </div>
                    <p className="text-[13px] leading-snug text-foreground/80">{t(service.descriptionKey)}</p>
                    {!service.available && (
                      <span className="inline-flex items-center gap-1.5 mt-1 rounded px-1.5 py-0.5 text-[11px] font-medium bg-accent text-accent-foreground">
                        <Lock className="h-3 w-3" aria-hidden="true" />{t("healthTools.locked")}
                      </span>
                    )}
                  </div>
                </>
              );
              return service.available && service.href ? (
                <Button key={service.id} asChild variant="outline" className="flex items-center gap-2.5 h-full whitespace-normal p-2 overflow-hidden rounded-lg text-left bg-gradient-to-br from-primary/10 via-card to-card text-secondary-foreground border-primary/30 shadow-sm hover:shadow-md hover:bg-primary/10 transition-shadow">
                  <Link to={service.href}>{content}</Link>
                </Button>
              ) : (
                <div key={service.id} aria-disabled="true" className="flex items-center gap-2.5 h-full p-2 overflow-hidden rounded-lg border border-violet-200 bg-gradient-to-br from-violet-50 via-card to-card text-foreground shadow-sm">{content}</div>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{t("communityCare.photoNote")}</p>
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
