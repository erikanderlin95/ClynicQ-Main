import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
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

test("partner page wires the CTA to the shared helper and all four languages", () => {
  const page = readFileSync(new URL("../pages/ForClinics.tsx", import.meta.url), "utf8");
  expect(page).toContain("partnerWhatsAppUrl()");
  expect(page).toContain('t("forClinics.whatsappHeading")');
  expect(page).toContain('t("forClinics.whatsappDesc")');
  expect(page).toContain('t("forClinics.whatsappButton")');

  const dictionary = readFileSync(
    new URL("../contexts/LanguageContext.tsx", import.meta.url),
    "utf8",
  );
  for (const key of [
    "forClinics.whatsappHeading",
    "forClinics.whatsappDesc",
    "forClinics.whatsappButton",
  ]) {
    expect(dictionary.split(`"${key}"`).length - 1).toBe(4);
  }
});
