import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { ACTION_VIDEOS, actionVideoCoverSrc, type ActionVideo } from "@/config/actionVideos";
import "@/content/actionVideoTranslations";

export const ClynicQInAction = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState<ActionVideo | null>(null);
  const [lastId, setLastId] = useState<string | null>(null);

  if (ACTION_VIDEOS.length === 0) return null;

  return (
    <section className="bg-background py-3 md:py-5" aria-labelledby="clynicq-in-action-heading">
      <div className="container px-4 md:max-w-[760px] md:px-6">
        <h2 id="clynicq-in-action-heading" className="mb-2 text-left text-sm font-semibold text-foreground sm:text-base">
          {t("actionVideos.heading")}
        </h2>
        <div className="-mx-4 flex snap-x snap-mandatory justify-between gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:gap-3 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {ACTION_VIDEOS.map((video) => (
            <button
              key={video.youtubeId}
              type="button"
              data-video-id={video.youtubeId}
              onClick={() => {
                setLastId(video.youtubeId);
                setActive(video);
              }}
              className="group shrink-0 snap-start text-left"
              aria-label={`${t("actionVideos.play")}: ${t(video.titleKey)}`}
            >
              <div className="relative aspect-[9/16] h-[168px] overflow-hidden rounded-xl bg-muted sm:h-[190px] md:h-[320px]">
                <img
                  src={actionVideoCoverSrc(video.youtubeId)}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackUsed !== "1") {
                      img.dataset.fallbackUsed = "1";
                      img.src = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
                    }
                  }}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/85 text-primary sm:h-9 sm:w-9">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            (document.querySelector(`[data-video-id="${lastId}"]`) as HTMLElement | null)?.focus({ preventScroll: true });
          }}
          className="w-[min(90vw,calc(85vh*9/16))] max-w-none gap-0 overflow-hidden border-0 bg-foreground p-0 sm:rounded-xl [&>button]:z-10 [&>button]:rounded-full [&>button]:bg-background [&>button]:p-1 [&>button]:opacity-90">
          <DialogTitle className="sr-only">{active ? t(active.titleKey) : ""}</DialogTitle>
          {active && (
            <div className="aspect-[9/16] w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?rel=0&playsinline=1`}
                title={t(active.titleKey)}
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
