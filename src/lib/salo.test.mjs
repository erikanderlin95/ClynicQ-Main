import { test, expect } from "bun:test";
import { SALO, saloWhatsAppUrl } from "../data/salo.ts";

test("SALO enquiries reach the confirmed WhatsApp number", () => {
  expect(SALO.whatsapp).toBe("+6588681573");
  const url = new URL(saloWhatsAppUrl(" Tan ", "+65 9123-4567", " Please contact me in the afternoon. "));
  expect(url.origin + url.pathname).toBe("https://wa.me/6588681573");
});
test("SALO forwards all completed intake details in the prefilled message", () => {
  const url = new URL(saloWhatsAppUrl(" Tan ", "+65 9123-4567", " Please contact me in the afternoon. "));
  expect(url.searchParams.get("text")).toBe("Hi SALO, I'd like to enquire about home nursing and palliative care.\nName: Tan\nMobile: +6591234567\nNotes: Please contact me in the afternoon.");
});
test("blank optional notes are omitted", () => {
  expect(new URL(saloWhatsAppUrl("Tan", "91234567", " ")).searchParams.get("text")).toBe("Hi SALO, I'd like to enquire about home nursing and palliative care.\nName: Tan\nMobile: 91234567");
});
test("SALO uses the existing mobile validation requirement", () => {
  for (const mobile of ["1234567", "1234567890123456", "9123abcd", ""]) expect(saloWhatsAppUrl("Tan", mobile)).toBeNull();
  expect(saloWhatsAppUrl(" ", "91234567")).toBeNull();
  expect(saloWhatsAppUrl("Tan", "12345678")).not.toBeNull();
  expect(saloWhatsAppUrl("Tan", "+123456789012345")).not.toBeNull();
});