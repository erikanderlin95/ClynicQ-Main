/**
 * ClynicQ in Action videos — edit this list to change homepage videos.
 * `youtubeId` is the ID from a YouTube Shorts URL (youtube.com/shorts/<ID>).
 * `titleKey` is a translation key in src/content/actionVideoTranslations.ts.
 */
export interface ActionVideo {
  youtubeId: string;
  titleKey: string;
}

export const ACTION_VIDEOS: ActionVideo[] = [
  { youtubeId: "UiLW2IQPvZM", titleKey: "actionVideos.video1" },
  { youtubeId: "cxBBgTACdO0", titleKey: "actionVideos.video2" },
  { youtubeId: "XQXCNy6BdmY", titleKey: "actionVideos.video3" },
];

/**
 * Cover photo for a card. `oardefault` is YouTube's original-aspect-ratio
 * frame: for Shorts it is the true vertical 9:16 cover, so the card shows the
 * video's real cover instead of a cropped wide frame. Falls back to
 * `hqdefault` in the component when a video has no vertical frame.
 */
export const actionVideoCoverSrc = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/oardefault.jpg`;

