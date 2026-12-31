import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { CONSENT_VERSION } from "@/lib/marketingConsent";
import type { SOURCES } from "../../supabase/functions/marketing-consent/rules";
import "@/content/marketingConsentTranslations";

type Source = typeof SOURCES[number];
export function MarketingConsent({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  const id = useId();
  const { t } = useLanguage();
  return <div className="space-y-1 text-left" data-testid="marketing-consent">
    <div className="flex items-start gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={value => onChange(value === true)} className="mt-0.5 shrink-0" />
      <Label htmlFor={id} className="cursor-pointer text-[11px] font-medium leading-snug text-black dark:text-foreground">{t("marketing.heading")}</Label>
    </div>
    <p className="pl-6 text-[11px] leading-snug text-muted-foreground">{t("marketing.wording")}</p>
    <p className="pl-6 text-[10px] leading-snug text-muted-foreground">{t("marketing.optional")} {" "}<Link to="/privacy#marketing" target="_blank" rel="noopener noreferrer" className="text-primary underline">{t("footer.privacyPolicy")}</Link></p>
  </div>;
}
export function useMarketingConsent(source: Source) {
  const { t, language } = useLanguage();
  const [checked, setChecked] = useState(false);
  const [handoff, setHandoff] = useState("");
  const reset = () => { setChecked(false); setHandoff(""); };
  const save = async (mobile: string, email?: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("marketing-consent", { body: {
        action: "record", mobile, ...(email ? { email } : {}), consent: checked, source, version: CONSENT_VERSION, language,
      } });
      if (error || !data?.success || !data?.token) throw new Error("consent failed");
      const path = `/marketing-preferences#marketing=${data.token}`;
      const message = `${checked ? `${t("marketing.yes")}\n${t("marketing.heading")}\n${t("marketing.wording")}` : t("marketing.no")}\n${t("marketing.optional")}\n${t("marketing.withdraw")}: ${window.location.origin}${path}`;
      setHandoff(message);
      if (checked) toast(t("marketing.saved"), { duration: 20000, action: { label: t("marketing.withdraw"), onClick: () => window.open(path, "_blank", "noopener,noreferrer") } });
      return message;
    } catch {
      setHandoff(t("marketing.no"));
      toast.error(t("marketing.failed"));
      return t("marketing.no");
    }
  };
  return { field: <MarketingConsent checked={checked} onChange={setChecked} />, checked, reset, save, handoff };
}
