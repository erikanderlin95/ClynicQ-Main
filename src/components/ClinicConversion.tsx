import { Button } from "@/components/ui/button";
import { Smartphone, MessageSquareOff, Settings2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { partnerWhatsAppUrl } from "@/lib/partnerContact";

// Healthcare blue-led palette
const BLUE = "#1d4ed8";
const BLUE_DARK = "#1e40af";
const TEAL = "#0d9488";
// Toned purple for CTA only
const PURPLE_SOFT = "#8b5cf6";

export const ClinicConversion = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const whatsappHref = partnerWhatsAppUrl();

  const points = [
    {
      icon: Smartphone,
      title: "Reach More Patients",
    },
    {
      icon: MessageSquareOff,
      title: "Reduce Front Desk Work",
    },
    {
      icon: Settings2,
      title: "Works With Your Existing System",
    },
  ];

  const iconGradient = `linear-gradient(135deg, ${BLUE}, ${TEAL})`;

  return (
    <section id="for-clinics" className="relative pt-12 md:pt-16 pb-6 md:pb-8 overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, rgba(29,78,216,0.05) 0%, hsl(var(--background)) 45%, rgba(13,148,136,0.05) 100%)`,
        }}
      />
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full -z-10 blur-[100px] opacity-30" style={{ background: BLUE }} />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full -z-10 blur-[100px] opacity-25" style={{ background: TEAL }} />

      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-2xl p-6 md:p-10 backdrop-blur-sm"
            style={{
              background: "hsl(var(--card) / 0.85)",
              border: "2px solid #3730a3",
              boxShadow: "0 10px 40px -15px rgba(55,48,163,0.35)",
            }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
              <div>
                <span
                  className="inline-block text-[10.5px] font-semibold tracking-[0.16em] uppercase mb-2 px-2.5 py-1 rounded-full"
                  style={{
                    color: BLUE_DARK,
                    background: "rgba(29,78,216,0.10)",
                    border: "1px solid rgba(29,78,216,0.30)",
                  }}
                >
                  FOR CLINIC OWNERS
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-foreground leading-tight">
                  Bring More Patients. Keep Your Workflow.
                </h2>
                <p className="text-[14px] md:text-[15px] text-muted-foreground mt-2 max-w-xl leading-relaxed">
                  An additional patient access channel that helps more patients discover and connect with your clinic while continuing to use your existing clinic management system.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-3 md:w-72">
              <Button
                size="lg"
                className="shrink-0 gap-2 font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
                style={{
                  background: `linear-gradient(135deg, ${PURPLE_SOFT} 0%, ${BLUE} 60%, ${BLUE_DARK} 100%)`,
                  color: "#fff",
                }}
                onClick={() => navigate("/for-clinics")}
              >
                Register Your Clinic
                <ArrowRight className="h-4 w-4" />
              </Button>
              {whatsappHref && (
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-foreground">
                    {t("forClinics.whatsappHeading")}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">
                    {t("forClinics.whatsappDesc")}
                  </p>
                  <Button asChild variant="outline" className="partner-whatsapp-cta mt-2 h-auto min-h-11 w-full gap-2 whitespace-normal px-3 py-2 text-sm leading-snug">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>{t("forClinics.whatsappButton")}</span>
                    </a>
                  </Button>
                </div>
              )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5 md:gap-2 mt-3">
              {points.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={i}
                    className="rounded-lg px-2.5 py-1.5 md:px-3 md:py-2 transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: "hsl(var(--background) / 0.7)",
                      border: "1px solid rgba(29,78,216,0.15)",
                      boxShadow: "0 1px 2px rgba(16,24,40,0.04), 0 4px 12px -8px rgba(29,78,216,0.10)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-6 w-6 md:h-7 md:w-7 rounded-md flex items-center justify-center shrink-0"
                        style={{ background: iconGradient }}
                      >
                        <Icon className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary-foreground" strokeWidth={2.25} />
                      </div>
                      <h3 className="text-[13px] font-semibold text-foreground leading-snug">
                        {p.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[12.5px] text-muted-foreground mt-3 max-w-3xl leading-relaxed">
              Existing patients continue contacting your clinic directly. ClynicQ helps you reach and convert new patients who are still deciding where to seek care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
