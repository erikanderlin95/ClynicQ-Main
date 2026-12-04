import { test, expect } from "bun:test";
import { HOME_HEALTHCARE_ROUTES, HOME_HEALTHCARE_ENABLED, HOME_HEALTHCARE_PROVIDERS, KIDNEY_LIFE_WHATSAPP, providerContacts, houseCallWhatsAppUrl } from "../data/homeHealthcare.ts";

test("only Home Nursing and Care is locked while doctor access remains enabled", () => {
  expect(HOME_HEALTHCARE_ENABLED.care).toBe(false);
  expect(HOME_HEALTHCARE_ENABLED.doctor).toBe(true);
});

test("home healthcare categories have separate requested listing URLs", () => {
  expect(HOME_HEALTHCARE_ROUTES.doctor).toBe("/house-call-doctors");
  expect(HOME_HEALTHCARE_ROUTES.care).toBe("/home-care");
});
test("unconfirmed providers are explicitly placeholders without invented contact details", () => {
  for (const kind of ["care"]) {
    expect(HOME_HEALTHCARE_PROVIDERS[kind]).toHaveLength(1);
    const provider = HOME_HEALTHCARE_PROVIDERS[kind][0];
    expect(provider.placeholder).toBe(true);
    expect(provider.feesKey).toBeUndefined();
    expect(providerContacts(provider)).toEqual([]);
  }
});
test("provider records accommodate booking, call and WhatsApp options", () => {
  expect(providerContacts({id:"verified",nameKey:"verified.name",bookingUrl:"https://example.com/book",phone:"+6591234567",whatsapp:"91234567"})).toEqual([
    { key: "booking", href: "https://example.com/book" },
    { key: "call", href: "tel:+6591234567" },
    { key: "whatsapp", href: "https://wa.me/6591234567" },
  ]);
});
test("phone options reject numbers outside the required format", () => {
  expect(providerContacts({id:"invalid",nameKey:"invalid.name",phone:"123",whatsapp:"9123 abc"})).toEqual([]);
});
test("Kidney Life Centre is the house-call doctor and uses the intake form", () => {
  expect(HOME_HEALTHCARE_PROVIDERS.doctor[0].id).toBe("kidney-life-centre");
  expect(HOME_HEALTHCARE_PROVIDERS.doctor[0].houseCallIntake).toBe(true);
});
test("house-call WhatsApp message carries the name and forwards notes when given", () => {
  expect(houseCallWhatsAppUrl("91234567", " Tan Ah Kow ")).toBe("https://wa.me/6591234567?text=" + encodeURIComponent("Hi, I'd like to request a house call.\nName: Tan Ah Kow"));
  expect(houseCallWhatsAppUrl("91234567", "Tan", "   ")).toBe("https://wa.me/6591234567?text=" + encodeURIComponent("Hi, I'd like to request a house call.\nName: Tan"));
  expect(houseCallWhatsAppUrl("91234567", "Tan", " Needs help rising from bed ")).toBe("https://wa.me/6591234567?text=" + encodeURIComponent("Hi, I'd like to request a house call.\nName: Tan\nNotes: Needs help rising from bed"));
  expect(houseCallWhatsAppUrl("", "Tan")).toBeNull();
});
test("completed Kidney Life intake hands off to the confirmed Singapore WhatsApp number", () => {
  const url = new URL(houseCallWhatsAppUrl(KIDNEY_LIFE_WHATSAPP, " Test Patient ", " Prefers morning visits"));
  expect(url.origin + url.pathname).toBe("https://wa.me/6589098062");
  expect(url.searchParams.get("text")).toBe("Hi, I'd like to request a house call.\nName: Test Patient\nNotes: Prefers morning visits");
});
