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

// Kidney Life Centre business WhatsApp confirmed by the project owner; used after intake completion.
export const KIDNEY_LIFE_WHATSAPP = "+6589098062";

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
  doctor: [{ id: "kidney-life-centre", nameKey: "kidneyLife.clinic", houseCallIntake: true }],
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
