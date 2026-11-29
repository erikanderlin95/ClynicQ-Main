import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClynicQInAction } from "@/components/ClynicQInAction";
import { MarketplaceSection } from "@/components/MarketplaceSection";
import { ConnectVia } from "@/components/ConnectVia";
import { ClynicQPlusFlyer } from "@/components/ClynicQPlusFlyer";
import { FeaturedConsultants } from "@/components/FeaturedConsultants";
import { LaunchPartners } from "@/components/LaunchPartners";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router-dom";
import { Compass, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

import { OnboardingTour } from "@/components/OnboardingTour";
import { useOnboarding } from "@/hooks/useOnboarding";

const Index = () => {
  const { showOnboarding, completeOnboarding, startOnboarding } = useOnboarding();
  const [searchParams] = useSearchParams();
  const defaultCategory = searchParams.get("category") || "all";
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar onRestartTour={startOnboarding} />
      <main>
        <Hero />
        <ClynicQInAction />
        <MarketplaceSection defaultCategory={defaultCategory} />
        <FeaturedConsultants />
        <LaunchPartners />

        <section className="container px-4 md:px-6 py-6 md:py-8">
          <div className="flex justify-center">
            <Button
              className="explore-cta group h-10 w-48 justify-center gap-2 rounded-lg bg-primary hover:bg-primary/95 text-sm font-semibold tracking-wide transition-colors duration-200"
              onClick={() => window.dispatchEvent(new Event("open-explore-sidebar"))}
            >
              <Compass className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              {t("explore.more.title")}
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/25">
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </Button>
          </div>
        </section>

        <ConnectVia />
        <ClynicQPlusFlyer />
      </main>
      <Footer />

      {showOnboarding && <OnboardingTour onComplete={completeOnboarding} />}
    </div>
  );
};

export default Index;
