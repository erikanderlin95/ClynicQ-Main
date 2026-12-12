import type { LucideIcon } from "lucide-react";
import { HeartPulse, Home, Coffee, GraduationCap, Syringe } from "lucide-react";
import saloLogo from "@/assets/home-healthcare/salo-logo-trimmed.jpg.asset.json";
import { SALO, saloWhatsAppUrl } from "@/data/salo";

export interface NursingService { id: string; icon: LucideIcon; }
/** Every text key is `${keyPrefix}.<field>`; services read `${keyPrefix}.<id>` and `${keyPrefix}.<id>Desc`. */
export interface NursingProvider {
  id: string;
  keyPrefix: string;
  logoUrl: string;
  route: string;
  website: string;
  tags: string[];
  services: NursingService[];
  whatsAppUrl: (name: string, mobile: string, notes: string) => string | null;
}

const saloIcons: Record<(typeof SALO.services)[number], LucideIcon> = {
  palliative: HeartPulse, private: Home, respite: Coffee, training: GraduationCap, advanced: Syringe,
};

export const NURSING_PROVIDERS: NursingProvider[] = [{
  id: "salo",
  keyPrefix: "salo",
  logoUrl: saloLogo.url,
  route: SALO.route,
  website: SALO.website,
  tags: ["tagPalliative", "tagNursing", "tagRespite", "tagProcedures"],
  services: SALO.services.map(id => ({ id, icon: saloIcons[id] })),
  whatsAppUrl: saloWhatsAppUrl,
}];

export const nursingProvider = (id: string) => NURSING_PROVIDERS.find(p => p.id === id);
