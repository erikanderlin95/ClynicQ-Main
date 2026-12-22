import { test, expect } from "bun:test";
import { CCOD_DOCTOR } from "../data/ccod.ts";

test("CCOD WhatsApp enquiries use Dr Chua Boon Ling's confirmed number", () => {
  const url = new URL(CCOD_DOCTOR.whatsappUrl);
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe("/6598764520");
});
