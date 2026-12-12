export const SALO = {
  name: "SALOHealth Management",
  whatsapp: "+6588681573",
  route: "/home-care/salo",
  website: "https://www.salo.sg/",
  services: ["palliative", "private", "respite", "training", "advanced"],
} as const;

export function saloWhatsAppUrl(name: string, mobile: string, notes = "") {
  const cleanMobile = mobile.trim().replace(/[\s-]/g, "");
  if (!name.trim() || !/^\+?[0-9]{8,15}$/.test(cleanMobile)) return null;
  const lines = ["Hi SALO, I'd like to enquire about home nursing and palliative care.", `Name: ${name.trim()}`, `Mobile: ${cleanMobile}`];
  if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
  return `https://wa.me/${SALO.whatsapp.replace(/^\+/, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
}
