import { expect, test } from "bun:test";
import { clinicGalleryPreview } from "./clinicGallery.ts";

test("show four thumbnails and count every additional clinic image without removing it", () => {
  const photos = ["1", "2", "3", "4", "5", "6", "7"];
  expect(clinicGalleryPreview(photos)).toEqual({
    thumbnails: ["1", "2", "3", "4"],
    additionalCount: 3,
    tileCount: 4,
  });
  expect(photos).toHaveLength(7);
});

test("two clinic images show both tiles without an expansion count", () => {
  expect(clinicGalleryPreview(["1", "2"])).toEqual({
    thumbnails: ["1", "2"], additionalCount: 0, tileCount: 2,
  });
});

test("three clinic images preview two tiles with one hidden image", () => {
  expect(clinicGalleryPreview(["1", "2", "3"])).toEqual({
    thumbnails: ["1", "2"], additionalCount: 1, tileCount: 2,
  });
});

test("four clinic images show all four tiles", () => {
  expect(clinicGalleryPreview(["1", "2", "3", "4"])).toEqual({
    thumbnails: ["1", "2", "3", "4"], additionalCount: 0, tileCount: 4,
  });
});
