import { useEffect, useMemo, useRef, useState } from "react";
import { GraduationCap } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getCategories } from "../../services/home.service";

interface CategoryItem {
  id: string | number;
  name: string;
  image?: string | null;
}

const PLAIN_CATEGORY_IMAGES: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ["art", "draw", "paint", "craft", "design"],
    url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: ["language", "english", "bangla", "arabic", "speaking", "learn"],
    url: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: ["test", "exam", "prep", "ielts", "toefl", "gre", "gmat", "admission"],
    url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: ["profession", "develop", "skill", "career", "code", "coding", "computer", "ict", "tech"],
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: ["science", "math", "physics", "chemistry", "biology"],
    url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: ["religious", "religion", "quran", "studies"],
    url: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=800&q=80",
  },
];

const DEFAULT_PLAIN_IMAGES = [
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
];

function getCategoryImage(category: CategoryItem, index: number): string {
  if (category.image && category.image.trim()) {
    return category.image;
  }
  const lower = (category.name || "").toLowerCase();
  const matched = PLAIN_CATEGORY_IMAGES.find((item) =>
    item.keywords.some((kw) => lower.includes(kw))
  );
  if (matched) return matched.url;
  return DEFAULT_PLAIN_IMAGES[index % DEFAULT_PLAIN_IMAGES.length];
}

const CARD_WIDTH = 285;
const CARD_GAP = 24;
const STEP_PX = CARD_WIDTH + CARD_GAP;

const Categories = () => {
  const { data, loading } = useApi(getCategories);
  const categories: CategoryItem[] = Array.isArray(data) ? data : [];

  const [offsetX, setOffsetX] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [failedKeys, setFailedKeys] = useState<Record<string, boolean>>({});

  const dragStartX = useRef<number | null>(null);
  const dragStartOffset = useRef<number>(0);

  const totalWidth = categories.length * STEP_PX;

  const sliderCards = useMemo(() => {
    if (categories.length === 0) return [];
    return [...categories, ...categories, ...categories];
  }, [categories]);

  const activeDot = useMemo(() => {
    if (categories.length === 0 || totalWidth === 0) return 0;
    const normalized = ((offsetX % totalWidth) + totalWidth) % totalWidth;
    return Math.round(normalized / STEP_PX) % categories.length;
  }, [offsetX, categories.length, totalWidth]);

  useEffect(() => {
    if (categories.length <= 1 || isPaused || totalWidth === 0) return;

    const timer = setInterval(() => {
      setOffsetX((prev) => {
        const next = prev + STEP_PX;
        if (next >= totalWidth) {
          return next - totalWidth;
        }
        return next;
      });
    }, 2200);

    return () => clearInterval(timer);
  }, [categories.length, isPaused, totalWidth]);

  const handleDotClick = (index: number) => {
    setOffsetX(index * STEP_PX);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragStartOffset.current = offsetX;
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || totalWidth === 0) return;
    const delta = dragStartX.current - e.clientX;
    let next = dragStartOffset.current + delta;
    if (next < 0) next += totalWidth;
    if (next >= totalWidth) next -= totalWidth;
    setOffsetX(next);
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
          Serving Categories
        </h2>

        {loading && (
          <p className="py-10 text-center text-base text-base-content/60">Loading...</p>
        )}

        {!loading && !categories.length && (
          <p className="py-10 text-center text-base text-base-content/60">
            No categories found.
          </p>
        )}

        {!loading && categories.length > 0 && (
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-base-200 to-transparent sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-base-200 to-transparent sm:w-20" />

            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="cursor-grab select-none overflow-hidden py-3 active:cursor-grabbing"
            >
              <div
                style={{
                  transform: `translate3d(-${offsetX}px, 0, 0)`,
                  gap: `${CARD_GAP}px`,
                }}
                className="flex w-max transition-transform duration-700 ease-out will-change-transform"
              >
                {sliderCards.map((category, idx) => {
                  const originalIdx = idx % categories.length;
                  const cardKey = `${category.id}-${idx}`;
                  const imgSrc = getCategoryImage(category, originalIdx);
                  const isBroken = failedKeys[cardKey];

                  return (
                    <div
                      key={cardKey}
                      style={{ width: `${CARD_WIDTH}px` }}
                      className="group flex shrink-0 flex-col rounded-2xl border border-base-300/70 bg-base-100 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md"
                    >
                      <div className="h-56 w-full overflow-hidden rounded-xl bg-base-200">
                        {!isBroken && imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={category.name}
                            draggable={false}
                            onError={() =>
                              setFailedKeys((prev) => ({ ...prev, [cardKey]: true }))
                            }
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-brand/10">
                            <GraduationCap size={56} className="text-brand" />
                          </div>
                        )}
                      </div>

                      <p className="pt-4 pb-1.5 text-center text-base font-semibold text-base-content sm:text-lg">
                        {category.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2.5">
              {categories.map((category, idx) => {
                const isActive = activeDot === idx;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-label={`Show ${category.name}`}
                    onClick={() => handleDotClick(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-brand"
                        : "w-2.5 bg-base-content/20 hover:bg-base-content/40"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;