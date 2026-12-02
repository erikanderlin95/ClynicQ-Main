import { test, expect } from "bun:test";
import { COMMUNITY_CARE_ROUTE, COMMUNITY_CARE_SERVICES } from "../config/communityCare.ts";

test("Senior Daycare remains available at its existing URL", () => {
  const senior = COMMUNITY_CARE_SERVICES.find(service => service.id === "senior-daycare");
  expect(senior?.available).toBe(true);
  expect(senior?.href).toBe("/senior-day-care");
});

test("Disability Care and Support is locked without a navigation destination", () => {
  const disability = COMMUNITY_CARE_SERVICES.find(service => service.id === "disability-support");
  expect(disability?.available).toBe(false);
  expect(disability?.href).toBeNull();
});

test("care pages return to the preserved community URL", () => {
  expect(COMMUNITY_CARE_ROUTE).toBe("/wellness-talks");
});