import { useMarketingConsent } from "@/components/MarketingConsent";
import { appendMarketingToWhatsApp } from "@/lib/marketingConsent";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { nursingProvider, type NursingProvider } from "@/data/nursingProviders";
import "@/content/kidneyLifeTranslations";
import "@/content/saloTranslations";
import "./salo.css";

const validMobile = (m: string) => /^\+?[0-9]{8,15}$/.test(m.trim().replace(/[\s-]/g, ""));

// Mirrors the Book Appointment intake; nothing is stored — details only prefill the WhatsApp message.
interface CardProps { provider: NursingProvider; profile?: boolean; expanded?: boolean; onToggle?: () => void; }

export function NursingProviderCard({ provider, profile = false, expanded = false, onToggle }: CardProps) {
  const { t } = useLanguage();
  const k = (field: string) => t(`${provider.keyPrefix}.${field}`);
  const panelId = `${provider.id}-services`;
  // Listings control expansion so only one provider is open; standalone (profile) cards manage their own.
  const [selfOpen, setSelfOpen] = useState(false);
  const isOpen = onToggle ? expanded : selfOpen;
  const toggle = onToggle ?? (() => setSelfOpen(v => !v));
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [consent, setConsent] = useState(false);
  const marketing = useMarketingConsent("home_nursing");
  const waUrl = provider.whatsAppUrl(name, mobile, notes);

  const reset = () => { setName(""); setMobile(""); setNotes(""); setAgree(false); setConsent(false); marketing.reset(); };
  const submit = async () => {
    if (!name.trim() || !mobile.trim()) return toast.error(t("kidneyLife.errFill"));
    if (!validMobile(mobile)) return toast.error(t("kidneyLife.errMobile"));
    if (!waUrl) return toast.error(t("kidneyLife.whatsappPending"));
    // User-initiated handoff: opens WhatsApp in a new tab without navigating away from the app.
    const link = document.createElement("a");
    link.href = appendMarketingToWhatsApp(waUrl, await marketing.save(mobile));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setOpen(false);
  };

  return (
    <article className="salo-provider salo-card mx-auto w-full overflow-hidden rounded-2xl border bg-card text-card-foreground max-w-[calc(100vw-6.5rem)] md:col-span-2 md:max-w-xl">
      <div className="px-4 py-4 text-center sm:px-6">
        <img src={provider.logoUrl} alt={k("logoAlt")} className="mx-auto h-auto w-[90px] object-contain salo-logo" loading="lazy" />
        {profile
          ? <h2 className="mt-2 text-[22px] font-bold text-foreground leading-snug">{k("name")}</h2>
          : <Link to={provider.route} className="mt-2 block text-[22px] font-bold text-foreground leading-snug hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label={k("details")}>{k("name")}</Link>}
        <p className="mt-0.5 text-base font-medium leading-snug salo-accent">{k("service")}</p>
        <p className="mt-2 text-sm leading-snug text-muted-foreground">{k("summary")}</p>
        <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
          {provider.tags.map(key => <li key={key} className="salo-tag rounded-full px-2.5 py-0.5 text-[11px] leading-snug font-medium">{k(key)}</li>)}
        </ul>
        <button type="button" onClick={toggle} aria-expanded={isOpen} aria-controls={panelId} className="salo-profile-link mt-2 inline-flex items-center gap-1 text-[13px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          {t(isOpen ? "nursing.hideServices" : "nursing.viewServices")}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div id={panelId} className={`grid text-left transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} {...(!isOpen ? { inert: "" } : {})}>
          <div className="min-h-0 overflow-hidden">
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {provider.services.map(({ id, icon: Icon }) => (
                <li key={id} className="nursing-tile flex gap-2.5 rounded-xl p-2.5">
                  <span className="nursing-tile-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full"><Icon className="h-3.5 w-3.5" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold leading-snug text-foreground">{k(id)}</p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{k(`${id}Desc`)}</p>
                  </div>
                </li>
              ))}
            </ul>
            {provider.id !== "salo" && <a href={provider.website} target="_blank" rel="noopener noreferrer" className="mt-2 block text-center text-[13px] font-medium underline salo-accent">{k("website")}</a>}
          </div>
        </div>
        <p className="mt-2 text-xs leading-snug text-muted-foreground">{k("cardDisclaimer")}</p>
        <Button onClick={() => { reset(); setOpen(true); }} className="salo-cta mt-2 w-full min-h-9 h-auto py-2 whitespace-normal text-sm leading-snug font-semibold">
          <WhatsAppIcon className="salo-whatsapp h-4 w-4 shrink-0" />
          {k("request")}
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="salo-provider max-w-sm max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base">{k("formTitle")}</DialogTitle>
            <DialogDescription className="text-xs">{k("formDesc")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="salo-name" className="text-xs font-medium">{t("kidneyLife.name")} <span className="text-muted-foreground font-normal">{t("kidneyLife.nameHint")}</span> *</Label>
              <Input id="salo-name" value={name} onChange={e => setName(e.target.value)} placeholder={t("kidneyLife.namePh")} className="mt-1 h-9 text-sm" />
            </div>
            <div>
              <Label htmlFor="salo-mobile" className="text-xs font-medium">{t("kidneyLife.mobile")} *</Label>
              <Input id="salo-mobile" type="tel" value={mobile} onChange={e => setMobile(e.target.value)} placeholder="+6591234567" className="mt-1 h-9 text-sm" />
              <p className="text-[10px] text-muted-foreground mt-0.5">{t("kidneyLife.mobileHint")}</p>
            </div>
            <div>
              <Label htmlFor="salo-notes" className="text-xs font-medium">{t("kidneyLife.notes")}</Label>
              <Textarea id="salo-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder={t("kidneyLife.notesPh")} className="mt-1 text-sm min-h-[60px]" />
            </div>
            <div className="p-2.5 rounded-md bg-muted/50 border border-border/40 space-y-1.5">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{t("kidneyLife.note")}</p>
              <ul className="space-y-1 text-[11px] text-muted-foreground list-disc pl-3.5">
                {[1, 2, 3, 4].map(i => <li key={i}>{k(`note${i}`)}</li>)}
              </ul>
            </div>
            <div className="flex items-start gap-2">
              <Checkbox id="salo-agree" checked={agree} onCheckedChange={c => setAgree(c === true)} className="mt-0.5" />
              <Label htmlFor="salo-agree" className="text-[11px] font-medium cursor-pointer leading-tight">{t("kidneyLife.agree")}</Label>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-start gap-2">
                <Checkbox id="salo-consent" checked={consent} onCheckedChange={c => setConsent(c === true)} className="mt-0.5" />
                <Label htmlFor="salo-consent" className="text-[11px] font-medium cursor-pointer leading-tight">
                  {k("consent")}{" "}<a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary">{t("kidneyLife.privacy")}</a>.
                </Label>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">{t("kidneyLife.emergency")}</p>
            </div>
          </div>
          {marketing.field}
          <DialogFooter className="gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>{t("kidneyLife.cancel")}</Button>
            <Button size="sm" onClick={submit} disabled={!agree || !consent} className="salo-cta font-bold">{t("kidneyLife.continue")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}

/** SALO's profile block; listings render NursingProviderCard from NURSING_PROVIDERS. */
export function SaloProvider({ profile = false }: { profile?: boolean }) {
  return <NursingProviderCard provider={nursingProvider("salo")!} profile={profile} />;
}
