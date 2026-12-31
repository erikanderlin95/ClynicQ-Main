// Three-photo sets preview two tiles with +1; larger sets preview four.
export function clinicGalleryPreview(photos: readonly string[]) {
  const limit = photos.length === 3 ? 2 : 4;
  const thumbnails = photos.slice(0, limit);
  const additionalCount = Math.max(0, photos.length - limit);
  return { thumbnails, additionalCount, tileCount: thumbnails.length };
}
