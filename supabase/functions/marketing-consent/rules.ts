export const CONSENT_VERSION = "2026-12-28.v1";
export const CONSENT_WORDING = "I agree to receive updates, offers and promotions from ClynicQ, clinics and participating service providers via WhatsApp, SMS or email.";
export const SOURCES = ["live_queue_card", "live_queue_profile", "live_queue_page", "booking_card", "booking_profile", "managed_care_card", "managed_care_modal", "managed_care_page", "service_intake", "house_call", "home_nursing", "event_reservation", "managed_care_profile"] as const;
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
