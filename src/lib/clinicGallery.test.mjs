import { expect, test } from "bun:test";
import { clinicGalleryPreview } from "./clinicGallery.ts";

test("show four thumbnails and count every additional clinic image without removing it", () => {
  const photos = ["1", "2", "3", "4", "5", "6", "7"];
  expect(clinicGalleryPreview(photos)).toEqual({ thumbnails: ["1", "2", "3", "4"], additionalCount: 3 });
  expect(photos).toHaveLength(7);
});

test("four or fewer clinic images have no additional-image tile", () => {
  for (const photos of [[], ["1"], ["1", "2", "3", "4"]]) {
    expect(clinicGalleryPreview(photos)).toEqual({ thumbnails: photos, additionalCount: 0 });
  }
});