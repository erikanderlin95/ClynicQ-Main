export { CONSENT_VERSION } from "../../supabase/functions/marketing-consent/rules";
export function appendMarketingToWhatsApp(url: string, text: string) {
  if (!text) return url;
  const parsed = new URL(url);
  if (parsed.hostname !== "wa.me") return url;
  parsed.searchParams.set("text", `${parsed.searchParams.get("text") || ""}\n\n${text}`);
  return parsed.toString();
}
export function withdrawalToken(value: string) {
  const raw = value.includes("#marketing=") ? value.split("#marketing=")[1] : value;
  return /^[a-f0-9]{64}$/.test(raw) ? raw : null;
}
