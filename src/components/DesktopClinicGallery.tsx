import { useState, type SyntheticEvent } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { clinicGalleryPreview } from "@/lib/clinicGallery";
import "@/content/clinicGalleryTranslations";

type Props = {
  name: string;
  photos: string[];
  videoUrl: string;
  onVideoPlay: () => void;
  onVideoPause: () => void;
  onVideoTimeUpdate: (event: SyntheticEvent<HTMLVideoElement>) => void;
};

export const DesktopClinicGallery = ({ name, photos, videoUrl, onVideoPlay, onVideoPause, onVideoTimeUpdate }: Props) => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const { thumbnails, additionalCount } = clinicGalleryPreview(photos);
  const index = Math.min(selected ?? 0, photos.length - 1);
  const label = (key: string, number = 1) => t(key).replace("{name}", name).replace("{number}", String(number));
  const step = (amount: number) => setSelected((index + amount + photos.length) % photos.length);
  if (!photos.length) return null;

  return (
    <div className="hidden space-y-2 lg:block" data-testid="desktop-clinic-gallery">
      <div className="flex gap-2" data-testid="desktop-gallery-thumbnails">
        {thumbnails.map((photo, i) => {
          const more = i === 3 && additionalCount > 0;
          return (
            <button key={`${photo}-${i}`} type="button" onClick={() => setSelected(i)}
              aria-label={more ? t("clinicGallery.more").replace("{count}", String(additionalCount)) : label("clinicGallery.open", i + 1)}
              className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <img src={photo} alt={label("clinicGallery.photo", i + 1)} loading="lazy" className="h-full w-full object-cover" />
              {more && <span className="absolute inset-0 flex items-center justify-center bg-foreground/65 text-2xl font-bold text-background">+{additionalCount}</span>}
            </button>
          );
        })}
      </div>
      {videoUrl && (
        <Dialog>
          <DialogTrigger asChild>
            <button type="button" aria-label={t("clinicGallery.video")}
              className="group relative block h-[108px] w-48 overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <img src={photos[0]} alt="" className="h-full w-full object-cover" loading="lazy" />
              <span className="absolute inset-0 flex items-center justify-center bg-foreground/25 group-hover:bg-foreground/15">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 shadow-sm"><Play className="ml-0.5 h-5 w-5 fill-primary text-primary" /></span>
              </span>
            </button>
          </DialogTrigger>
          <DialogContent closeLabel={t("clinicGallery.close")} aria-describedby={undefined} className="max-w-4xl">
            <DialogHeader><DialogTitle>{t("clinicGallery.video")}</DialogTitle></DialogHeader>
            <video src={videoUrl} poster={photos[0]} controls playsInline autoPlay preload="metadata" onPlay={onVideoPlay} onPause={onVideoPause} onTimeUpdate={onVideoTimeUpdate} className="max-h-[75vh] w-full rounded-lg bg-foreground" />
          </DialogContent>
        </Dialog>
      )}
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent closeLabel={t("clinicGallery.close")} aria-describedby={undefined} className="max-w-5xl gap-3"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              step(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}>
          <DialogHeader><DialogTitle className="pr-6">{label("clinicGallery.title")}</DialogTitle></DialogHeader>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" disabled={photos.length < 2} aria-label={t("clinicGallery.previous")} onClick={() => step(-1)} className="shrink-0"><ChevronLeft /></Button>
            <img src={photos[index]} alt={label("clinicGallery.photo", index + 1)} className="h-[min(60vh,600px)] min-w-0 flex-1 rounded-lg bg-muted object-contain" />
            <Button variant="outline" size="icon" disabled={photos.length < 2} aria-label={t("clinicGallery.next")} onClick={() => step(1)} className="shrink-0"><ChevronRight /></Button>
          </div>
          <p className="text-center text-sm text-muted-foreground" aria-live="polite">{index + 1} / {photos.length}</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {photos.map((photo, i) => (
              <button key={`${photo}-${i}`} type="button" aria-label={label("clinicGallery.open", i + 1)} aria-pressed={i === index} onClick={() => setSelected(i)}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 border-transparent aria-pressed:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};