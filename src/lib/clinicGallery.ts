export function clinicGalleryPreview(photos: readonly string[]) {
  return { thumbnails: photos.slice(0, 4), additionalCount: Math.max(0, photos.length - 4) };
}