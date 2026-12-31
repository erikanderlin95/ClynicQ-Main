import { test, expect } from "bun:test";
import { normalizeContact, explicitChoice, CONSENT_VERSION, CONSENT_VERSIONS } from "../../supabase/functions/marketing-consent/rules.ts";
import { appendMarketingToWhatsApp, withdrawalToken } from "./marketingConsent.ts";
import { hasPreviousAppPage } from "./backNavigation.ts";
test("marketing consent requires an explicit boolean, never inferred from a service request", () => {
 expect(explicitChoice(false)).toBe(false); expect(explicitChoice(true)).toBe(true);
 for (const value of [undefined, null, "yes", "false", 1]) expect(() => explicitChoice(value)).toThrow();
});
test("consent contacts normalize local and international numbers for withdrawal", () => {
 expect(normalizeContact("9123 4567")).toBe(normalizeContact("+65 9123-4567"));
 expect(() => normalizeContact("9123abcd")).toThrow();
 expect(normalizeContact("", "Test@Example.com")).toBe("email:test@example.com");
});
test("new marketing wording has a new version and preserves earlier wording", () => {
 expect(CONSENT_VERSION).toBe("2026-12-31.v4");
 expect(CONSENT_VERSIONS[CONSENT_VERSION]).toBe("Keep me updated on relevant products, services and offers.\nReceive relevant updates and offers from ClynicQ and its participating partners via WhatsApp, SMS or email.\nOptional. Unsubscribe anytime. Privacy Policy.");
 expect(CONSENT_VERSIONS["2026-12-31.v3"]).toContain("updated on healthcare services.");
 expect(CONSENT_VERSIONS["2026-12-30.v2"]).toContain("services and offers.");
 expect(CONSENT_VERSIONS["2026-12-28.v1"]).toContain("I agree to receive updates");
});
test("private withdrawal links retain the exact token without the separator", () => {
 const token = "a".repeat(64);
 expect(withdrawalToken(`/marketing-preferences#marketing=${token}`)).toBe(token);
 expect(withdrawalToken(`/privacy#marketing=${token}`)).toBe(token);
 expect(withdrawalToken("#marketing")).toBeNull();
 expect(withdrawalToken(`=${token}`)).toBeNull();
});
test("WhatsApp handoff keeps existing request and explicit decline", () => {
 const result = new URL(appendMarketingToWhatsApp("https://wa.me/6588681573?text=Service%20request", "Marketing consent: I do not agree."));
 expect(result.pathname).toBe("/6588681573");
 expect(result.searchParams.get("text")).toBe("Service request\n\nMarketing consent: I do not agree.");
 expect(appendMarketingToWhatsApp("https://clinic.example/booking?x=1", "Consent")).toBe("https://clinic.example/booking?x=1");
});
test("page back uses in-app history only, and direct entries fall back home", () => {
 expect(hasPreviousAppPage({ idx: 1 })).toBe(true);
 for (const state of [null, {}, { idx: 0 }, { idx: -1 }, { idx: "2" }]) expect(hasPreviousAppPage(state)).toBe(false);
});
