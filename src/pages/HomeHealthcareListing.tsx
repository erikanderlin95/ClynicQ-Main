import { Calendar, Phone, MessageCircle, Stethoscope, HeartHandshake } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { HOME_HEALTHCARE_PROVIDERS, houseCallProvider, providerContacts, type HomeHealthcareKind } from "@/data/homeHealthcare";
import "@/content/homeHealthcareTranslations";
import { HouseCallProviderCard } from "@/components/KidneyLifeHouseCall";
import { useState } from "react";
import { NursingProviderCard } from "@/components/SaloProvider";
import { nursingProvider } from "@/data/nursingProviders";

export default function HomeHealthcareListing({ kind }: { kind: HomeHealthcareKind }) {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const Icon = kind === "doctor" ? Stethoscope : HeartHandshake;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-5xl px-4 md:px-6 py-4 md:py-8 lg:max-w-6xl lg:py-10">
        <header className={`mb-5 lg:mb-8 ${kind === "care" ? "pr-10 md:pr-0" : ""}`}>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-snug">{t(`homeHealth.${kind}.page`)}</h1>
          <p className="mt-1 text-sm md:text-base text-muted-foreground">{t(`homeHealth.${kind}.description`)}</p>
        </header>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-5">
          {HOME_HEALTHCARE_PROVIDERS[kind].map(provider => {
            const houseCall = houseCallProvider(provider.id);
            if (houseCall) return <HouseCallProviderCard key={houseCall.id} provider={houseCall} />;
            const nursing = nursingProvider(provider.id);
            if (nursing) return <NursingProviderCard key={provider.id} provider={nursing} expanded={expandedId === nursing.id} onToggle={() => setExpandedId(id => id === nursing.id ? null : nursing.id)} />;
            const contacts = providerContacts(provider);
            const fields = [
              ["homeHealth.services", provider.serviceKeys?.map(key => t(key)).join(" · ")],
              ["homeHealth.coverage", provider.coverageKey ? t(provider.coverageKey) : undefined],
              ["homeHealth.hours", provider.hoursKey ? t(provider.hoursKey) : undefined],
              [`homeHealth.${kind}.fees`, provider.feesKey ? t(provider.feesKey) : undefined],
            ];
            return (
              <article key={provider.id} className="rounded-lg border border-border bg-card p-4 text-card-foreground">
                <Icon className="h-6 w-6 text-primary mb-2" aria-hidden="true" />
                {provider.placeholder && <p className="mb-2 text-xs font-medium text-secondary-foreground bg-secondary rounded-md px-2 py-1 w-fit">{t("homeHealth.placeholder")}</p>}
                <h2 className="text-lg font-semibold leading-snug">{t(provider.nameKey)}</h2>
                <dl className="mt-3 space-y-2 text-sm">
                  {fields.map(([label, value]) => <div key={label}><dt className="font-medium text-foreground">{t(label)}</dt><dd className="text-muted-foreground break-words">{value || t("homeHealth.pending")}</dd></div>)}
                </dl>
                {contacts.length ? <div className="mt-4 flex flex-wrap gap-2">
                  {contacts.map(contact => {
                    const ContactIcon = contact.key === "call" ? Phone : contact.key === "booking" ? Calendar : MessageCircle;
                    return <Button key={contact.key} asChild className="h-auto min-h-10 whitespace-normal text-left"><a href={contact.href} target={contact.key === "call" ? undefined : "_blank"} rel={contact.key === "call" ? undefined : "noopener noreferrer"}><ContactIcon aria-hidden="true" />{t(`homeHealth.${contact.key}`)}</a></Button>;
                  })}
                </div> : <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">{t("homeHealth.contact.pending")}</p>}
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
