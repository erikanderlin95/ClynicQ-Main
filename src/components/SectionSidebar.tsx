import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useNavigate, useLocation } from "react-router-dom";
import { Building2, Stethoscope, HeartHandshake, Home, Menu, ChevronLeft, Mail, ChevronRight, Lock, Info, Facebook, Instagram, Youtube } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";


const sections = [
  { id: "marketplace", key: "sidebar.section.browseClinics", icon: Building2, type: "scroll" as const, emoji: null as string | null, iconColor: "text-sky-600 bg-sky-50", disabled: false },
  { id: "healthcare-at-home", key: "sidebar.section.bmiCalculator", icon: Home, type: "scroll" as const, emoji: null, iconColor: "text-rose-500 bg-rose-50", disabled: false },
  { id: "/wellness-talks", key: "sidebar.section.wellnessTalks", icon: HeartHandshake, type: "route" as const, emoji: null, iconColor: "text-violet-500 bg-violet-50", disabled: false },
  { id: "/afterlife", key: "sidebar.section.afterlife", icon: null as unknown as typeof Building2, type: "route" as const, emoji: "🕊️", iconColor: "text-purple-600 bg-purple-50", disabled: false },
  { id: "/clinic-owners", key: "sidebar.section.forClinics", icon: Stethoscope, type: "route" as const, emoji: null, iconColor: "text-teal-600 bg-teal-50", disabled: false },
];

const FIRST_VISIT_KEY = "clynicq_sidebar_hint_shown";

export const SectionSidebar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  // First-visit auto-expand hint
  useEffect(() => {
    const seen = localStorage.getItem(FIRST_VISIT_KEY);
    if (!seen) {
      const openTimer = setTimeout(() => setOpen(true), 1500);
      const closeTimer = setTimeout(() => {
        setOpen(false);
        localStorage.setItem(FIRST_VISIT_KEY, "1");
      }, 4500);
      return () => {
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
      };
    }
  }, []);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-explore-sidebar", handler);
    return () => window.removeEventListener("open-explore-sidebar", handler);
  }, []);

  const scrollToSection = (id: string, attempts = 0) => {
    const el = document.getElementById(id);
    if (!el) {
      if (attempts < 10) setTimeout(() => scrollToSection(id, attempts + 1), 150);
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Listings above the target can grow after the scroll lands: re-apply briefly.
    if (attempts === 0) {
      setTimeout(() => scrollToSection(id, 1), 350);
      setTimeout(() => scrollToSection(id, 2), 800);
    }
  };

  const revealSection = (id: string) => {
    window.dispatchEvent(new CustomEvent("clynicq-reveal-section", { detail: { id } }));
  };

  const handleClick = (item: typeof sections[number]) => {
    if (item.disabled) return;
    setOpen(false);
    if ((item.type as string) === "route") {
      navigate(item.id);
      return;
    }
    if (location.pathname !== "/") {
      navigate(`/#${item.id}`);
      setTimeout(() => {
        revealSection(item.id);
        scrollToSection(item.id);
      }, 400);
    } else {
      revealSection(item.id);
      scrollToSection(item.id);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {location.pathname !== "/" && location.pathname !== "/index" && location.pathname !== "/wellness-talks" && (
        <SheetTrigger asChild>
          <div className="fixed right-0 z-40 top-1/2 animate-[sidebar-bob_3s_ease-in-out_infinite]">
          <Button
            variant="ghost"
            aria-label={t("sidebar.explore")}
            className={cn(
              "group h-auto px-0",
              "flex flex-col items-center gap-1.5 md:gap-2",
              "py-3 pl-2.5 pr-1.5 md:py-4 md:pl-3 md:pr-2.5",
              "rounded-l-2xl rounded-r-none",
              "bg-gradient-to-b from-primary to-primary/90 text-primary-foreground",
              "shadow-[0_8px_24px_-6px_hsl(var(--primary)/0.55),0_2px_8px_rgba(0,0,0,0.12)]",
              "ring-1 ring-primary-foreground/15",
              "transition-all duration-300 ease-out",
              "hover:pl-3 hover:pr-2 md:hover:pl-4 md:hover:pr-3 hover:shadow-[0_12px_32px_-6px_hsl(var(--primary)/0.7)]",
              "active:scale-[0.97]",
              "min-h-[100px] md:min-h-[120px] min-w-[40px] md:min-w-[44px]"
            )}
          >
            {/* Subtle ambient glow — always on, very gentle */}
            <span className="pointer-events-none absolute inset-0 rounded-l-2xl bg-white/10 blur-md animate-[sidebar-glow_3s_ease-in-out_infinite]" />

            <div className="relative z-10 flex flex-col items-center gap-1.5 md:gap-2">
              <Menu className="h-4 w-4 md:h-5 md:w-5" strokeWidth={2.5} />
              <span
                className="text-[11px] md:text-[12px] font-semibold tracking-wider uppercase leading-none max-h-[120px] md:max-h-[140px] overflow-hidden text-ellipsis"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {t("sidebar.explore")}
              </span>
              <ChevronLeft className="h-3 w-3 md:h-3.5 md:w-3.5 opacity-80 animate-[sidebar-chevron_2.5s_ease-in-out_infinite]" strokeWidth={2.5} />
            </div>

            <style>{`
              @keyframes sidebar-glow {
                0%, 100% { opacity: 0.25; transform: scale(1); }
                50% { opacity: 0.45; transform: scale(1.03); }
              }
              @keyframes sidebar-bob {
                0%, 100% { transform: translateY(-50%) translateX(0); }
                50% { transform: translateY(-50%) translateX(-6px); }
              }
              @keyframes sidebar-chevron {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(-2px); }
              }
            `}</style>
          </Button>
          </div>
        </SheetTrigger>
      )}
      <SheetContent side="right" className="w-80 p-0 border-l border-border/50">
        <div className="relative flex flex-col h-full overflow-hidden bg-background/95 backdrop-blur-xl">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-ai-indigo/20 blur-[80px]" />

          <SheetHeader className="relative z-10 px-6 pt-8 pb-4">
            <SheetTitle className="text-2xl font-bold text-foreground">
              {t("sidebar.title")}
            </SheetTitle>
          </SheetHeader>


          <nav className="relative z-10 flex-1 px-4 space-y-2 overflow-y-auto">
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => handleClick(s)}
                  disabled={s.disabled}
                  className={cn(
                    "group w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all",
                    s.disabled
                      ? "bg-muted/30 border-border/30 cursor-not-allowed"
                      : "bg-muted/40 border-border/50 hover:bg-muted/60 active:scale-[0.98]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl shrink-0", s.iconColor || "bg-primary/10 text-primary")}>
                      {s.emoji ? <span className="text-base leading-none">{s.emoji}</span> : <Icon className="h-4 w-4" />}
                    </span>
                    <span className={cn("text-sm font-semibold break-words leading-snug", s.disabled ? "text-foreground" : "text-foreground/90 group-hover:text-foreground")}>
                      {t(s.key)}
                    </span>
                  </div>
                  {s.disabled ? (
                    <Lock className="h-3.5 w-3.5 shrink-0 text-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Contact footer */}
          <div className="relative z-10 p-6 bg-muted/30 border-t border-border/50 mt-auto">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                navigate("/about");
              }}
              className="group flex items-center justify-between -mx-6 px-6 py-2.5 font-poppins text-sm font-semibold text-[#102A43] hover:bg-[#12B8C4]/10 active:bg-[#12B8C4]/15 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Info className="h-4 w-4 text-[#12B8C4]" strokeWidth={2.5} />
                {t("sidebar.aboutUs")}
              </span>
              <ChevronRight className="h-4 w-4 text-[#12B8C4] transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
            </a>

            <div className="flex items-center justify-between gap-2 mt-3 mb-1">
              <p className="text-sm font-semibold text-foreground">{t("sidebar.contactUs")}</p>
              <div className="flex items-center gap-1 shrink-0">
                <Button asChild variant="ghost" size="icon" className="h-9 w-9 hover:opacity-80 text-[#25D366]">
                  <a href="https://wa.me/6592206418" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
                    <WhatsAppIcon className="!h-6 !w-6" />
                  </a>
                </Button>
                {[
                  { name: "Facebook", href: "https://www.facebook.com/share/1bMEZjJhMS/", Icon: Facebook, colour: "text-[hsl(var(--social-facebook))]" },
                  { name: "Instagram", href: "https://www.instagram.com/getclynicq?xtok=MWdpZXFsOHJtbHpiZQ==", Icon: Instagram, colour: "text-[hsl(var(--social-instagram))]" },
                  { name: "YouTube", href: "https://youtube.com/@clynicq?si=KxUz-MsTbxSAeJ06", Icon: Youtube, colour: "text-[hsl(var(--social-youtube))]" },
                ].map(({ name, href, Icon, colour }) => (
                  <Button key={name} asChild variant="ghost" size="icon" className={cn("h-9 w-9 hover:opacity-80", colour)}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                      <Icon className="!h-6 !w-6" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <a
              href="mailto:hello@ealvon.com"
              className="text-lg font-bold text-foreground hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              hello@ealvon.com
            </a>
            <div className="mt-6 h-1 w-12 bg-primary rounded-full" />
          </div>



        </div>
      </SheetContent>
    </Sheet>
  );
};
