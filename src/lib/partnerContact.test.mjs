import { test, expect } from "bun:test";
import {
  PARTNER_WHATSAPP,
  PARTNER_WHATSAPP_MESSAGE,
  partnerWhatsAppUrl,
} from "./partnerContact.ts";

test("partnership WhatsApp uses the confirmed number with the approved enquiry text", () => {
  expect(PARTNER_WHATSAPP).toBe("+6592206418");
  expect(PARTNER_WHATSAPP_MESSAGE).toBe(
    "Hi ClynicQ, I'm interested in exploring partnership opportunities. Could you share more details?",
  );
});

test("partnership WhatsApp link targets the number with a prefilled message", () => {
  const url = partnerWhatsAppUrl();
  expect(url).toBe(
    "https://wa.me/6592206418?text=Hi%20ClynicQ%2C%20I'm%20interested%20in%20exploring%20partnership%20opportunities.%20Could%20you%20share%20more%20details%3F",
  );
});

test("partnership WhatsApp link rejects numbers outside the required format", () => {
  expect(partnerWhatsAppUrl("123")).toBeNull();
  expect(partnerWhatsAppUrl("9220 6418")).toBeNull();
});

