import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Search, SlidersHorizontal, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect, useRef } from "react";

export interface ClinicFilters {
  openNow: boolean;
  queue: boolean;
  booking: boolean;
}

interface SearchFiltersProps {
  defaultCategory?: string;
  onCategoryChange?: (category: string) => void;
  onSearchChange?: (text: string) => void;
  onFiltersChange?: (filters: ClinicFilters) => void;
  initialSearch?: string;
  initialFilters?: ClinicFilters;
}

export const SearchFilters = ({
  defaultCategory = "all",
  onCategoryChange,
  onSearchChange,
  onFiltersChange,
  initialSearch = "",
  initialFilters,
}: SearchFiltersProps) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [searchText, setSearchText] = useState(initialSearch);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filters, setFilters] = useState<ClinicFilters>(
    initialFilters ?? { openNow: false, queue: false, booking: false }
  );
  const [draftFilters, setDraftFilters] = useState<ClinicFilters>(filters);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dragState = useRef<{ startX: number; startScroll: number; dragging: boolean; moved: boolean }>({
    startX: 0,
    startScroll: 0,
    dragging: false,
    moved: false,
  });

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = { startX: e.clientX, startScroll: el.scrollLeft, dragging: true, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || !dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;
    el.scrollLeft = dragState.current.startScroll - dx;
  };

  const handlePointerUp = () => {
    dragState.current.dragging = false;
  };


  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    setActiveCategory(defaultCategory);
  }, [defaultCategory]);

  useEffect(() => {
    onFiltersChange?.(filters);
  }, [filters, onFiltersChange]);

  const categories = [
    { key: "all", label: "All", emoji: "" },
    { key: "dna_health", label: "DNA & Health", emoji: "🧬" },
    { key: "dental", label: "Dental", emoji: "🦷" },
    { key: "gp", label: "General Practitioner", emoji: "🩺" },
    { key: "mental_wellness", label: "Mental Wellness", emoji: "🧠" },
    { key: "tcm", label: "TCM", emoji: "🌿" },
    { key: "therapy_rehab", label: "Therapy & Rehab", emoji: "💪" },
    { key: "vets", label: "Vets", emoji: "🐾" },
    { key: "specialist", label: "Specialist", emoji: "👨‍⚕️" },
  ];

  const handleCategoryClick = (key: string) => {
    if (dragState.current.moved) return;
    setActiveCategory(key);
    onCategoryChange?.(key);
  };


  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
    onSearchChange?.(value);
  };

  const handleSheetOpenChange = (open: boolean) => {
    if (open) setDraftFilters(filters);
    setSheetOpen(open);
  };

  const toggleDraft = (key: keyof ClinicFilters) =>
    setDraftFilters((d) => ({ ...d, [key]: !d[key] }));

  const applyFilters = () => {
    setFilters(draftFilters);
    setSheetOpen(false);
  };

  const clearFilters = () => {
    const clearedFilters = { openNow: false, queue: false, booking: false };
    setDraftFilters(clearedFilters);
    setFilters(clearedFilters);
  };

  const activeFilterCount = [filters.openNow, filters.queue, filters.booking].filter(Boolean).length;

  const filterRows: { key: keyof ClinicFilters; labelKey: string }[] = [
    { key: "openNow", labelKey: "search.filter.openNow" },
    { key: "queue", labelKey: "search.filter.queue" },
    { key: "booking", labelKey: "search.filter.booking" },
  ];

  return (
    <div className="space-y-2 lg:mx-auto lg:max-w-5xl lg:space-y-3">
      <div className="space-y-2 lg:grid lg:grid-cols-[minmax(0,1fr)_180px] lg:items-center lg:gap-3 lg:space-y-0">
      {/* Primary unified search bar */}
      <div className="relative w-full">
        <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder={t("search.placeholder")}
          className="h-11 sm:h-12 w-full pl-10 sm:pl-12 pr-4 rounded-full text-base sm:text-lg border border-input bg-background shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          value={searchText}
          onChange={handleSearchChange}
          aria-label={t("search.placeholder")}
        />
      </div>

      {/* Filter Clinics button */}
      <Sheet open={sheetOpen} onOpenChange={handleSheetOpenChange}>
        <SheetTrigger asChild>
          <button
            type="button"
            className="w-full h-9 lg:h-12 flex items-center justify-between px-3 lg:px-4 rounded-full border border-primary/20 bg-primary/10 text-primary hover:bg-primary/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background"
            aria-label={t("search.moreOptions")}
          >
            <span className="flex items-center gap-1.5 font-medium text-xs">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t("search.moreOptions")}
            </span>
            <span className="flex items-center gap-1.5">
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold">
                  {activeFilterCount}
                </span>
              )}
              <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>{t("search.filter.title")}</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-1">
            {filterRows.map((row) => (
              <label
                key={row.key}
                htmlFor={`filter-${row.key}`}
                className="flex items-center justify-between py-3 cursor-pointer"
              >
                <span className="text-base font-medium text-foreground">
                  {t(row.labelKey)}
                </span>
                <Switch
                  id={`filter-${row.key}`}
                  checked={draftFilters[row.key]}
                  onCheckedChange={() => toggleDraft(row.key)}
                />
              </label>
            ))}
          </div>
          <SheetFooter className="flex-row gap-3 items-center pt-4">
            <Button
              variant="ghost"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground font-medium"
            >
              {t("search.filter.clear")}
            </Button>
            <Button onClick={applyFilters} className="flex-1">
              {t("search.filter.apply")}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      </div>

      {/* Category chips */}
      <div className="relative -mr-4 md:-mr-6 lg:mr-0">
        <div
          ref={scrollRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5 pr-6 scrollbar-hide cursor-grab active:cursor-grabbing select-none touch-pan-x lg:flex-wrap lg:justify-center lg:overflow-visible lg:pr-0 lg:cursor-default"
        >
          {categories.map((category) => (
            <Badge
              key={category.key}
              variant={activeCategory === category.key ? "default" : "outline"}
              className="cursor-pointer whitespace-nowrap px-2.5 py-1.5 text-xs hover:bg-primary hover:text-primary-foreground transition-colors h-8 inline-flex items-center justify-center shrink-0"
              onClick={() => handleCategoryClick(category.key)}
            >
              <span className="inline-flex items-center gap-1">
                {category.emoji && <span aria-hidden="true">{category.emoji}</span>}
                <span>{category.label}</span>
              </span>
            </Badge>
          ))}
        </div>
      </div>

      {/* Drag to swipe indicator */}
      <div className="flex items-center gap-2 pr-4 md:pr-6 lg:hidden">
        <div className="relative h-1 flex-1 rounded-full bg-muted overflow-hidden">
          <div
            className="absolute top-0 h-full rounded-full bg-primary/60 transition-[left] duration-150"
            style={{ width: "34%", left: `${scrollProgress * 66}%` }}
          />
        </div>
        <span className="text-[10px] text-muted-foreground whitespace-nowrap">
          Drag to swipe
        </span>
      </div>

    </div>
  );
};
