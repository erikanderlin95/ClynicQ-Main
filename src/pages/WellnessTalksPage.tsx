import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogSection } from "@/components/BlogSection";
import { WellnessTalks } from "@/components/WellnessTalks";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, HeartHandshake, ArrowRight, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { COMMUNITY_CARE_SERVICES } from "@/config/communityCare";

const WellnessTalksPage = () => {
  const { t } = useLanguage();
  return (
  <div className="min-h-screen bg-background flex flex-col">
    <Navbar />
    <main className="flex-1">
      <section className="container px-4 py-6 md:px-6 md:py-8">
        <header className="mb-5 text-center max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{t("sidebar.section.wellnessTalks")}</h1>
          <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground">{t("communityCare.subtitle")}</p>
        </header>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-base md:text-lg font-semibold text-foreground mb-3">{t("communityCare.explore")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMMUNITY_CARE_SERVICES.map(service => {
              const Icon = service.available ? Users : HeartHandshake;
              const content = (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-semibold text-sm leading-snug">{t(service.titleKey)}</h3>
                    {service.available && <ArrowRight className="h-4 w-4 ml-auto shrink-0" aria-hidden="true" />}
                  </div>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{t(service.descriptionKey)}</p>
                  {!service.available && (
                    <span className="inline-flex items-center gap-1.5 mt-2 rounded px-2 py-1 text-[11px] font-medium bg-muted text-muted-foreground">
                      <Lock className="h-3 w-3" aria-hidden="true" />{t("healthTools.locked")}
                    </span>
                  )}
                </>
              );
              return service.available && service.href ? (
                <Button key={service.id} asChild variant="outline" className="block h-full whitespace-normal p-4 rounded-lg text-left bg-card text-secondary-foreground border-primary/25 hover:bg-secondary">
                  <Link to={service.href}>{content}</Link>
                </Button>
              ) : (
                <div key={service.id} aria-disabled="true" className="h-full p-4 rounded-lg border border-border bg-muted/40 text-muted-foreground">{content}</div>
              );
            })}
          </div>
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
