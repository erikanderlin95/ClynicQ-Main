import kidneyLifeLogo from "@/assets/home-healthcare/kidney-life-logo.jpg.asset.json";
import mobileDoctorPhoto from "@/assets/home-healthcare/the-mobile-doctor.jpg.asset.json";
import { Stethoscope, ClipboardCheck, FileCheck2, type LucideIcon } from "lucide-react";

export type HomeHealthcareKind = "doctor" | "care";
export interface HomeHealthcareProvider {
  id: string;
  nameKey: string;
  placeholder?: boolean;
  serviceKeys?: string[];
  coverageKey?: string;
  hoursKey?: string;
  feesKey?: string;
  bookingUrl?: string;
  phone?: string;
  whatsapp?: string;
  /** Uses the Book Appointment-style intake that hands off to WhatsApp. */
  houseCallIntake?: boolean;
  profileUrl?: string;
}

export interface HouseCallProvider extends HomeHealthcareProvider {
  houseCallIntake: true;
  whatsapp: string;
  imageUrl: string;
  imageAltKey: string;
  imageStyle: "logo" | "photo";
  theme: "turquoise" | "kidney";
  showName?: boolean;
  disclaimerKey: string;
  enrolmentKey?: string;
  consentKey: string;
  details?: {
    introductionKey: string;
    services: { titleKey: string; descriptionKey: string; icon: LucideIcon }[];
    rateKey: string;
    schemesKey: string;
    reviewsUrl: string;
    reviewsKey: string;
  };
}

// Business WhatsApp destinations confirmed by the project owner; used only after intake completion.
export const KIDNEY_LIFE_WHATSAPP = "+6589098062";
export const MOBILE_DOCTOR_WHATSAPP = "+6598764520";

export const HOUSE_CALL_PROVIDERS: HouseCallProvider[] = [
  {
    id: "the-mobile-doctor",
    nameKey: "mobileDoctor.name",
    coverageKey: "mobileDoctor.coverage",
    hoursKey: "mobileDoctor.availability",
    houseCallIntake: true,
    whatsapp: MOBILE_DOCTOR_WHATSAPP,
    imageUrl: mobileDoctorPhoto.url,
    imageAltKey: "mobileDoctor.photoAlt",
    imageStyle: "photo",
    theme: "turquoise",
    showName: true,
    disclaimerKey: "mobileDoctor.disclaimer",
    consentKey: "mobileDoctor.consent",
    details: {
      introductionKey: "mobileDoctor.introduction",
      services: [
        { titleKey: "mobileDoctor.consultations", descriptionKey: "mobileDoctor.consultationsDesc", icon: Stethoscope },
        { titleKey: "mobileDoctor.assessments", descriptionKey: "mobileDoctor.assessmentsDesc", icon: ClipboardCheck },
        { titleKey: "mobileDoctor.ccod", descriptionKey: "mobileDoctor.ccodDesc", icon: FileCheck2 },
      ],
      rateKey: "mobileDoctor.rate",
      schemesKey: "mobileDoctor.schemes",
      reviewsUrl: "https://share.google/Xn9EjaZAbbvfaskBU",
      reviewsKey: "mobileDoctor.reviews",
    },
  },
  {
    id: "kidney-life-centre",
    nameKey: "kidneyLife.clinic",
    serviceKeys: ["kidneyLife.service"],
    coverageKey: "kidneyLife.coverage",
    hoursKey: "kidneyLife.availability",
    houseCallIntake: true,
    whatsapp: KIDNEY_LIFE_WHATSAPP,
    imageUrl: kidneyLifeLogo.url,
    imageAltKey: "kidneyLife.logoAlt",
    imageStyle: "logo",
    theme: "kidney",
    disclaimerKey: "kidneyLife.disclaimer",
    enrolmentKey: "kidneyLife.enrolment",
    consentKey: "kidneyLife.consent",
  },
];

export const houseCallProvider = (id: string) => HOUSE_CALL_PROVIDERS.find(provider => provider.id === id);

export function houseCallWhatsAppUrl(number: string, patientName: string, notes = "") {
  if (!/^\+?[0-9]{8,15}$/.test(number)) return null;
  const digits = number.replace(/^\+/, "");
  const to = digits.length === 8 ? `65${digits}` : digits;
  const lines = [`Hi, I'd like to request a house call.`, `Name: ${patientName.trim()}`];
  const detail = notes.trim();
  if (detail) lines.push(`Notes: ${detail}`);
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${to}?text=${text}`;
}

export const HOME_HEALTHCARE_ROUTES: Record<HomeHealthcareKind, string> = {
  doctor: "/house-call-doctors",
  care: "/home-care",
};

export const HOME_HEALTHCARE_ENABLED: Record<HomeHealthcareKind, boolean> = {
  doctor: true,
  care: true,
};

// Add verified provider records and their localized details here; never invent missing information.
export const HOME_HEALTHCARE_PROVIDERS: Record<HomeHealthcareKind, HomeHealthcareProvider[]> = {
  doctor: HOUSE_CALL_PROVIDERS,
  care: [{ id: "salo", nameKey: "salo.name", profileUrl: "/home-care/salo", whatsapp: "+6588681573" }],
};

export function providerContacts(provider: HomeHealthcareProvider) {
  // Placeholders must never offer a booking or contact action.
  if (provider.placeholder) return [];
  const contacts: { key: string; href: string }[] = [];
  if (provider.bookingUrl?.startsWith("https://")) contacts.push({ key: "booking", href: provider.bookingUrl });
  if (provider.phone && /^\+?[0-9]{8,15}$/.test(provider.phone)) contacts.push({ key: "call", href: `tel:${provider.phone}` });
  if (provider.whatsapp && /^\+?[0-9]{8,15}$/.test(provider.whatsapp)) {
    const number = provider.whatsapp.replace(/^\+/, "");
    contacts.push({ key: "whatsapp", href: `https://wa.me/${number.length === 8 ? `65${number}` : number}` });
  }
  return contacts;
}
