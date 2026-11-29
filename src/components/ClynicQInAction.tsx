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
    <section className="bg-background py-4 md:py-6" aria-labelledby="clynicq-in-action-heading">
      <div className="container px-4 md:px-6">
        <h2 id="clynicq-in-action-heading" className="mb-2.5 text-left text-sm font-semibold text-foreground sm:text-base">
          {t("actionVideos.heading")}
        </h2>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {ACTION_VIDEOS.map((video) => (
            <button
              key={video.youtubeId}
              type="button"
              data-video-id={video.youtubeId}
              onClick={() => {
                setLastId(video.youtubeId);
                setActive(video);
              }}
              className="group w-[36%] shrink-0 snap-start text-left sm:w-[22%] md:w-40 lg:w-44"
              aria-label={`${t("actionVideos.play")}: ${t(video.titleKey)}`}
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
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
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/85 text-primary">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-snug text-foreground sm:text-sm">
                {t(video.titleKey)}
              </p>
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
