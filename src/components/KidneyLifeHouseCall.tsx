import { useState } from "react";
import { MapPin, Clock, Stethoscope, Info } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { houseCallWhatsAppUrl, type HouseCallProvider } from "@/data/homeHealthcare";
import "@/content/kidneyLifeTranslations";
import "@/content/mobileDoctorTranslations";

const validMobile = (m: string) => /^\+?[0-9]{8,15}$/.test(m.trim().replace(/[\s-]/g, ""));

// Mirrors the Book Appointment intake; nothing is stored — details only prefill the WhatsApp message.
export function HouseCallProviderCard({ provider }: { provider: HouseCallProvider }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [consent, setConsent] = useState(false);
  const waUrl = houseCallWhatsAppUrl(provider.whatsapp, name, notes);
  const fieldId = (field: string) => `${provider.id}-${field}`;
  const turquoise = provider.theme === "turquoise";
  const iconColour = turquoise ? "text-primary" : "text-home-kidney";
  const buttonColour = turquoise ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-home-kidney text-home-kidney-foreground hover:bg-home-kidney/90";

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
    <article className={`mx-auto flex w-full max-w-[calc(100vw-6.5rem)] flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground md:col-span-2 md:max-w-xl ${turquoise ? "border-primary/30" : "border-home-kidney/30"}`}>
      <img src={provider.imageUrl} alt={t(provider.imageAltKey)} className={`h-28 w-full object-contain px-2 py-0 ${provider.imageStyle === "logo" ? "bg-home-kidney" : turquoise ? "bg-primary/5" : "bg-muted"}`} loading="lazy" />
      <div className="flex flex-1 flex-col p-4 sm:px-6">
        {provider.showName && <h2 className="mb-2 text-center text-[20px] font-bold leading-snug text-foreground">{t(provider.nameKey)}</h2>}
        <ul className="space-y-0.5 text-[13px] leading-snug text-foreground">
          {provider.serviceKeys?.map(key => <li key={key} className="flex gap-2"><Stethoscope className={`mt-0.5 h-4 w-4 shrink-0 ${iconColour}`} aria-hidden="true" />{t(key)}</li>)}
          <li className="flex gap-2"><MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${iconColour}`} aria-hidden="true" />{t(provider.coverageKey!)}</li>
          <li className="flex gap-2"><Clock className={`mt-0.5 h-4 w-4 shrink-0 ${iconColour}`} aria-hidden="true" />{t(provider.hoursKey!)}</li>
        </ul>
        <div className={`mt-2 rounded-lg border p-2 text-[11px] leading-snug text-foreground ${turquoise ? "border-primary/25 bg-primary/5" : "border-home-kidney/25 bg-home-kidney-soft"}`}>
          <p className="flex gap-1.5"><Info className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${iconColour}`} aria-hidden="true" /><span>{t(provider.disclaimerKey)}</span></p>
          {provider.enrolmentKey && <p className="mt-1 pl-5 text-muted-foreground">{t(provider.enrolmentKey)}</p>}
        </div>
        <Button onClick={() => { reset(); setOpen(true); }} className={`mt-2 h-9 w-full font-semibold ${buttonColour}`}>
          {t("kidneyLife.request")}
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-sm overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base">{t("kidneyLife.formTitle")}</DialogTitle>
            <DialogDescription className="text-xs">{t("kidneyLife.formDesc")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor={fieldId("name")} className="text-xs font-medium">{t("kidneyLife.name")} <span className="font-normal text-muted-foreground">{t("kidneyLife.nameHint")}</span> *</Label>
              <Input id={fieldId("name")} value={name} onChange={e => setName(e.target.value)} placeholder={t("kidneyLife.namePh")} className="mt-1 h-9 text-sm" />
            </div>
            <div>
              <Label htmlFor={fieldId("mobile")} className="text-xs font-medium">{t("kidneyLife.mobile")} *</Label>
              <Input id={fieldId("mobile")} type="tel" value={mobile} onChange={e => setMobile(e.target.value)} placeholder="e.g. +6591234567" className="mt-1 h-9 text-sm" />
              <p className="mt-0.5 text-[10px] text-muted-foreground">{t("kidneyLife.mobileHint")}</p>
            </div>
            <div>
              <Label htmlFor={fieldId("notes")} className="text-xs font-medium">{t("kidneyLife.notes")}</Label>
              <Textarea id={fieldId("notes")} value={notes} onChange={e => setNotes(e.target.value)} placeholder={t("kidneyLife.notesPh")} className="mt-1 min-h-[60px] text-sm" />
            </div>
            <div className="space-y-1.5 rounded-md border border-border/40 bg-muted/50 p-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{t("kidneyLife.note")}</p>
              <ul className="list-disc space-y-1 pl-3.5 text-[11px] text-muted-foreground">
                {[1, 2, 3, 4].map(i => <li key={i}>{t(`kidneyLife.note${i}`)}</li>)}
              </ul>
            </div>
            <div className="flex items-start gap-2">
              <Checkbox id={fieldId("agree")} checked={agree} onCheckedChange={c => setAgree(c === true)} className="mt-0.5" />
              <Label htmlFor={fieldId("agree")} className="cursor-pointer text-[11px] font-medium leading-tight">{t("kidneyLife.agree")}</Label>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-start gap-2">
                <Checkbox id={fieldId("consent")} checked={consent} onCheckedChange={c => setConsent(c === true)} className="mt-0.5" />
                <Label htmlFor={fieldId("consent")} className="cursor-pointer text-[11px] font-medium leading-tight">
                  {t(provider.consentKey)}{" "}<a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">{t("kidneyLife.privacy")}</a>.
                </Label>
              </div>
              <p className="text-[10px] leading-tight text-muted-foreground">{t("kidneyLife.emergency")}</p>
            </div>
          </div>
          <DialogFooter className="gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>{t("kidneyLife.cancel")}</Button>
            <Button size="sm" onClick={submit} disabled={!agree || !consent} className={`font-bold ${buttonColour}`}>{t("kidneyLife.continue")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}
