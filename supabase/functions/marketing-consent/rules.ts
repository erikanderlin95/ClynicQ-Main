export const CONSENT_VERSION = "2026-12-31.v4";
export const CONSENT_WORDING = "Keep me updated on relevant products, services and offers.\nReceive relevant updates and offers from ClynicQ and its participating partners via WhatsApp, SMS or email.\nOptional. Unsubscribe anytime. Privacy Policy.";
export const CONSENT_VERSIONS = {
  "2026-12-28.v1": "I agree to receive updates, offers and promotions from ClynicQ, clinics and participating service providers via WhatsApp, SMS or email.",
  "2026-12-30.v2": "Keep me updated on healthcare services and offers.\nReceive relevant healthcare updates and promotions from ClynicQ and participating care providers via WhatsApp, SMS or email.\nOptional. Unsubscribe anytime. Privacy Policy.",
  "2026-12-31.v3": "Keep me updated on healthcare services.\nReceive relevant healthcare updates and offers from ClynicQ and participating care providers via WhatsApp, SMS or email.\nOptional. Privacy Policy.",
  [CONSENT_VERSION]: CONSENT_WORDING,
} as const;
export const SOURCES = ["live_queue_card", "live_queue_profile", "live_queue_page", "booking_card", "booking_profile", "managed_care_card", "managed_care_modal", "managed_care_page", "service_intake", "house_call", "home_nursing", "event_reservation", "managed_care_profile", "clinic_onboarding", "partner_enquiry", "talk_host"] as const;
export function normalizeContact(mobile: string, email?: string) {
  const clean = mobile.trim().replace(/[\s()-]/g, "");
  if (/^\+?[0-9]{8,15}$/.test(clean)) {
    const digits = clean.replace(/^\+/, "");
    return `tel:${digits.length === 8 ? `65${digits}` : digits}`;
  }
  if (!mobile.trim() && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254) return `email:${email.trim().toLowerCase()}`;
  throw new Error("Invalid contact");
}
export function explicitChoice(value: unknown): boolean {
  if (typeof value !== "boolean") throw new Error("Explicit choice required");
  return value;
}
