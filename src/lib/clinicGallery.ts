// Four square tiles fill a 2×2 grid; a fifth and later photos collapse into the
// "+X" count on the last tile so the grid never shows an empty cell.
export function clinicGalleryPreview(photos: readonly string[]) {
  const thumbnails = photos.slice(0, 4);
  const additionalCount = Math.max(0, photos.length - 4);
  return { thumbnails, additionalCount, tileCount: thumbnails.length };
}
