import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { withdrawalToken } from "@/lib/marketingConsent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import "@/content/marketingConsentTranslations";
export function MarketingPreferences() {
 const { t } = useLanguage();
 const [link, setLink] = useState(() => window.location.hash.startsWith("#marketing=") ? window.location.hash.slice("#marketing=".length) : "");
 const [pending, setPending] = useState(false);
 const [result, setResult] = useState("");
 const withdraw = async () => {
  const token = withdrawalToken(link.trim());
  if (!token) return setResult("marketing.error");
  setPending(true);
  try {
   const { data, error } = await supabase.functions.invoke("marketing-consent", { body: { action: "withdraw", token } });
   setResult(!error && data?.success ? "marketing.done" : "marketing.error");
  } catch { setResult("marketing.error"); } finally { setPending(false); }
 };
 return <section id="marketing" className="mb-6 space-y-2 rounded-xl border bg-muted/30 p-3 text-sm">
  <h2 className="text-lg font-semibold">{t("marketing.title")}</h2>
  <p>{t("marketing.info")}</p><p className="text-xs text-muted-foreground">{t("marketing.instructions")}</p>
  <Label htmlFor="marketing-withdrawal-link" className="text-xs">{t("marketing.linkLabel")}</Label>
  <Input id="marketing-withdrawal-link" type="password" value={link} onChange={e => { setLink(e.target.value); setResult(""); }} autoComplete="off" />
  <Button size="sm" onClick={withdraw} disabled={pending || result === "marketing.done"}>{t("marketing.confirm")}</Button>
  {result && <p role="status">{t(result)}</p>}
  <p className="text-xs text-muted-foreground">{t("marketing.partnerNote")}</p>
 </section>;
}
