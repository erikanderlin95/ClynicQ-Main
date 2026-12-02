// ClynicQ partnership WhatsApp line confirmed by the project owner; used by the
// "Partner with Us" page below the registration button, outside the clinic form.
export const PARTNER_WHATSAPP = "+6592206418";

export const PARTNER_WHATSAPP_MESSAGE =
  "Hi ClynicQ, I'm interested in exploring partnership opportunities. Could you share more details?";

/** wa.me link with the prefilled partnership enquiry, or null for an unusable number. */
export function partnerWhatsAppUrl(number: string = PARTNER_WHATSAPP): string | null {
  if (!/^\+?[0-9]{8,15}$/.test(number)) return null;
  const digits = number.replace(/^\+/, "");
  const to = digits.length === 8 ? `65${digits}` : digits;
  return `https://wa.me/${to}?text=${encodeURIComponent(PARTNER_WHATSAPP_MESSAGE)}`;
}
