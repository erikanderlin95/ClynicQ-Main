import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Stethoscope, Info } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { SALO, saloWhatsAppUrl } from "@/data/salo";
import logo from "@/assets/home-healthcare/salo-logo.jpg.asset.json";
import "@/content/kidneyLifeTranslations";
import "@/content/saloTranslations";
import "./salo.css";

const validMobile = (m: string) => /^\+?[0-9]{8,15}$/.test(m.trim().replace(/[\s-]/g, ""));

// Mirrors the Book Appointment intake; nothing is stored — details only prefill the WhatsApp message.
export function SaloProvider({ profile = false }: { profile?: boolean }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [consent, setConsent] = useState(false);
  const waUrl = saloWhatsAppUrl(name, mobile, notes);

  const reset = () => { setName(""); setMobile(""); setNotes(""); setAgree(false); setConsent(false); };
  const submit = () => {
    if (!name.trim() || !mobile.trim()) return toast.error(t("kidneyLife.errFill"));
    if (!validMobile(mobile)) return toast.error(t("kidneyLife.errMobile"));
    if (!waUrl) return toast.error(t("kidneyLife.whatsappPending"));
    // User-initiated handoff: opens WhatsApp in a new tab without navigating away from the app.
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setOpen(false);
  };

  return (
    <article className="salo-provider salo-card overflow-hidden rounded-xl border bg-card text-card-foreground md:col-span-2 md:max-w-xl">
      <img src={logo.url} alt={t("salo.logoAlt")} className="h-16 w-full object-contain salo-logo px-2 py-0" loading="lazy" />
      <div className="p-2.5 md:p-3">
        {!profile && <Link to={SALO.route} className="block text-sm font-semibold text-foreground underline underline-offset-2 mb-1" aria-label={t("salo.details")}>{t("salo.name")}</Link>}
        <ul className="space-y-0.5 text-[13px] leading-snug text-foreground">
          <li className="flex gap-2"><Stethoscope className="h-4 w-4 mt-0.5 shrink-0 salo-accent" aria-hidden="true" />{t("salo.service")}</li>
          <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0 salo-accent" aria-hidden="true" />{t("salo.coverage")}</li>
          <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 shrink-0 salo-accent" aria-hidden="true" />{t("salo.availability")}</li>
        </ul>
        <div className="mt-2 rounded-lg border salo-note p-2 text-[11px] leading-snug text-foreground">
          <p className="flex gap-1.5"><Info className="h-3.5 w-3.5 mt-0.5 shrink-0 salo-accent" aria-hidden="true" /><span>{t("salo.disclaimer")}</span></p>
          <p className="mt-1 pl-5 text-muted-foreground">{t("salo.enrolment")}</p>
        </div>
        <Button onClick={() => { reset(); setOpen(true); }} className="mt-2 w-full min-h-9 h-auto py-2 whitespace-normal text-sm leading-snug salo-cta font-semibold">
          {t("salo.request")}
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="salo-provider max-w-sm max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base">{t("salo.formTitle")}</DialogTitle>
            <DialogDescription className="text-xs">{t("salo.formDesc")}</DialogDescription>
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
                {[1, 2, 3, 4].map(i => <li key={i}>{t(`salo.note${i}`)}</li>)}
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
                  {t("salo.consent")}{" "}<a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary">{t("kidneyLife.privacy")}</a>.
                </Label>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">{t("kidneyLife.emergency")}</p>
            </div>
          </div>
          <DialogFooter className="gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>{t("kidneyLife.cancel")}</Button>
            <Button size="sm" onClick={submit} disabled={!agree || !consent} className="salo-cta font-bold">{t("kidneyLife.continue")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}
