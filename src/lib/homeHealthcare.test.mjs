import { test, expect } from "bun:test";
import { HOME_HEALTHCARE_ROUTES, HOME_HEALTHCARE_ENABLED, HOME_HEALTHCARE_PROVIDERS, KIDNEY_LIFE_WHATSAPP, MOBILE_DOCTOR_WHATSAPP, providerContacts, houseCallWhatsAppUrl } from "../data/homeHealthcare.ts";

test("Home Nursing and Care is available with SALO while doctor access remains enabled", () => {
  expect(HOME_HEALTHCARE_ENABLED.care).toBe(true);
  expect(HOME_HEALTHCARE_ENABLED.doctor).toBe(true);
});

test("home healthcare categories have separate requested listing URLs", () => {
  expect(HOME_HEALTHCARE_ROUTES.doctor).toBe("/house-call-doctors");
  expect(HOME_HEALTHCARE_ROUTES.care).toBe("/home-care");
});
test("SALO is listed only under Home Nursing and Care with its dedicated profile", () => {
  expect(HOME_HEALTHCARE_PROVIDERS.care).toHaveLength(1);
  expect(HOME_HEALTHCARE_PROVIDERS.care[0].id).toBe("salo");
  expect(HOME_HEALTHCARE_PROVIDERS.care[0].profileUrl).toBe("/home-care/salo");
  expect(HOME_HEALTHCARE_PROVIDERS.doctor.some(p => p.id === "salo")).toBe(false);
});
test("placeholders never offer contact actions", () => {
  expect(providerContacts({ id: "placeholder", nameKey: "pending", placeholder: true, whatsapp: "+6588681573" })).toEqual([]);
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
test("The Mobile Doctor appears above Kidney Life and both use the intake form", () => {
  expect(HOME_HEALTHCARE_PROVIDERS.doctor.map(provider => provider.id)).toEqual(["the-mobile-doctor", "kidney-life-centre"]);
  expect(HOME_HEALTHCARE_PROVIDERS.doctor.every(provider => provider.houseCallIntake)).toBe(true);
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
test("completed Mobile Doctor intake hands off only to the confirmed Singapore WhatsApp number", () => {
  const provider = HOME_HEALTHCARE_PROVIDERS.doctor[0];
  const url = new URL(houseCallWhatsAppUrl(provider.whatsapp, " Test Patient ", " Prefers evening visits"));
  expect(MOBILE_DOCTOR_WHATSAPP).toBe("+6598764520");
  expect(url.origin + url.pathname).toBe("https://wa.me/6598764520");
  expect(url.searchParams.get("text")).toBe("Hi, I'd like to request a house call.\nName: Test Patient\nNotes: Prefers evening visits");
});
