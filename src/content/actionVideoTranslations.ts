import { registerArticleTranslations } from "./translationRegistry";

const en = {
  "actionVideos.heading": "ClynicQ in Action",
  "actionVideos.play": "Play video",
  "actionVideos.close": "Close video",
  "actionVideos.video1": "ClynicQ walkthrough 1",
  "actionVideos.video2": "ClynicQ walkthrough 2",
  "actionVideos.video3": "ClynicQ walkthrough 3",
};
const zh: Record<keyof typeof en, string> = {
  "actionVideos.heading": "ClynicQ 实际操作",
  "actionVideos.play": "播放视频",
  "actionVideos.close": "关闭视频",
  "actionVideos.video1": "ClynicQ 演示 1",
  "actionVideos.video2": "ClynicQ 演示 2",
  "actionVideos.video3": "ClynicQ 演示 3",
};
const ms: Record<keyof typeof en, string> = {
  "actionVideos.heading": "ClynicQ Beraksi",
  "actionVideos.play": "Main video",
  "actionVideos.close": "Tutup video",
  "actionVideos.video1": "Panduan ClynicQ 1",
  "actionVideos.video2": "Panduan ClynicQ 2",
  "actionVideos.video3": "Panduan ClynicQ 3",
};
const ta: Record<keyof typeof en, string> = {
  "actionVideos.heading": "செயல்பாட்டில் ClynicQ",
  "actionVideos.play": "வீடியோவை இயக்கு",
  "actionVideos.close": "வீடியோவை மூடு",
  "actionVideos.video1": "ClynicQ வழிகாட்டி 1",
  "actionVideos.video2": "ClynicQ வழிகாட்டி 2",
  "actionVideos.video3": "ClynicQ வழிகாட்டி 3",
};

registerArticleTranslations({ en, zh, ms, ta });
