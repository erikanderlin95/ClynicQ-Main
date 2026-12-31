import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/content/desktopPromptTranslations";

const PROMPT_KEY = "clynicq_desktop_mobile_prompt_seen";
const DESKTOP_QUERY = "(min-width: 1024px)";
const MOBILE_SITE = "https://www.clynicq.com";

export const DesktopMobilePrompt = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const update = () => {
      if (!media.matches) {
        setOpen(false);
        return;
      }
      try {
        if (sessionStorage.getItem(PROMPT_KEY)) return;
        sessionStorage.setItem(PROMPT_KEY, "1");
        setOpen(true);
      } catch {
        setOpen(true);
      }
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent closeLabel={t("desktopPrompt.close")} className="w-[calc(100%-2rem)] max-w-md gap-5 rounded-2xl p-6 text-center sm:p-8">
        <DialogHeader className="space-y-2 text-center">
          <DialogTitle className="pr-5 text-xl font-bold leading-snug text-foreground">{t("desktopPrompt.title")}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">{t("desktopPrompt.description")}</DialogDescription>
        </DialogHeader>
        <div className="mx-auto rounded-2xl border border-border bg-background p-4 text-foreground shadow-sm" role="img" aria-label={t("desktopPrompt.qrAlt")}>
          <QRCodeSVG value={MOBILE_SITE} size={192} level="M" bgColor="transparent" fgColor="currentColor" />
        </div>
        <a href={MOBILE_SITE} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary underline underline-offset-4">
          www.clynicq.com
        </a>
      </DialogContent>
    </Dialog>
  );
};
