import React, { useState, useEffect, useRef } from 'react';

export interface SliderItem {
  id: string;
  title: string;
  subtitle?: string;
  bgColor: string;
  titleColor?: string;
  subtitleColor?: string;
  image: string;
}

interface CategoryStackSliderProps {
  items?: SliderItem[];
  autoPlay?: boolean;
  intervalMs?: number;
}

const DEFAULT_ITEMS: SliderItem[] = [
  {
    id: 'english-version',
    title: 'English',
    subtitle: 'Version',
    bgColor: '#E8F8EA',
    titleColor: '#0F2942',
    subtitleColor: '#3B5266',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'english-medium',
    title: 'English',
    subtitle: 'Medium',
    bgColor: '#81C4EE',
    titleColor: '#0F2942',
    subtitleColor: '#1E3A5F',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'bangla-medium',
    title: 'Bangla',
    subtitle: 'Medium',
    bgColor: '#9CD5DC',
    titleColor: '#0F2942',
    subtitleColor: '#274659',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'arts',
    title: 'Arts',
    subtitle: '',
    bgColor: '#B5C5F5',
    titleColor: '#0F2942',
    subtitleColor: '#2B3F6C',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'religious-studies',
    title: 'Religious',
    subtitle: 'Studies',
    bgColor: '#E9DFCC',
    titleColor: '#0F2942',
    subtitleColor: '#4A4338',
    image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'special-child',
    title: 'Special Child',
    subtitle: 'Education',
    bgColor: '#9AC0CE',
    titleColor: '#0F2942',
    subtitleColor: '#244252',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=80',
  },
];

export const CategoryStackSlider: React.FC<CategoryStackSliderProps> = ({
  items = DEFAULT_ITEMS,
  autoPlay = false,
  intervalMs = 3500,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const dragStartX = useRef<number | null>(null);

  const total = items.length;

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Optional auto-play
  useEffect(() => {
    if (!autoPlay || isPaused || total <= 1) return;
    const timer = setInterval(goNext, intervalMs);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, intervalMs, total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [total]);

  // Calculate shortest circular offset (-2, -1, 0, +1, +2)
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Pointer / Touch drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="relative flex w-full select-none items-center justify-center overflow-hidden py-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Slider Stage */}
      <div className="relative flex h-[340px] w-full max-w-[820px] items-center justify-center sm:h-[380px]">
        {items.map((item, index) => {
          const offset = getRelativeOffset(index);
          const absOffset = Math.abs(offset);

          // Show center card + 2 cards on each side (total 5 visible cards)
          const isVisible = absOffset <= 2;

          // Position, scale, z-index & blur matching the video coverflow deck
          let translateX = offset * 105; // px shift for inner cards
          if (absOffset === 2) {
            translateX = offset * 92; // outer cards peek slightly tighter
          }

          const scale =
            offset === 0 ? 1 : absOffset === 1 ? 0.86 : absOffset === 2 ? 0.74 : 0.65;

          const zIndex = 30 - absOffset * 10;
          const opacity = !isVisible ? 0 : offset === 0 ? 1 : absOffset === 1 ? 0.92 : 0.8;

          return (
            <div
              key={item.id}
              onClick={() => {
                if (offset !== 0) setActiveIndex(index);
              }}
              style={{
                transform: `translateX(${translateX}px) scale(${scale})`,
                zIndex,
                opacity,
                backgroundColor: item.bgColor,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              className={`absolute h-[310px] w-[280px] overflow-hidden rounded-[22px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[345px] sm:w-[325px] ${
                offset === 0
                  ? 'cursor-grab shadow-[0_20px_45px_rgba(15,23,42,0.18)] active:cursor-grabbing'
                  : 'cursor-pointer shadow-[0_10px_25px_rgba(15,23,42,0.10)] hover:brightness-95'
              }`}
            >
              {/* Soft frosted/blur veil on background cards */}
              <div
                className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
                  offset === 0
                    ? 'opacity-0'
                    : absOffset === 1
                    ? 'bg-white/25 backdrop-blur-[1.5px] opacity-100'
                    : 'bg-white/40 backdrop-blur-[2.5px] opacity-100'
                }`}
              />

              {/* Top Left Heading & Subtitle */}
              <div className="relative z-10 px-6 pt-6 text-left">
                <h3
                  style={{ color: item.titleColor || '#0F2942' }}
                  className="text-[24px] font-bold leading-tight tracking-tight sm:text-[27px]"
                >
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p
                    style={{ color: item.subtitleColor || '#334155' }}
                    className="mt-0.5 text-[15px] font-medium sm:text-[16px]"
                  >
                    {item.subtitle}
                  </p>
                )}
              </div>

              {/* Bottom Subject Photo with Smooth Top Fade */}
              <div className="absolute inset-x-0 bottom-0 h-[72%] w-full">
                <img
                  src={item.image}
                  alt={`${item.title} ${item.subtitle || ''}`.trim()}
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                />
                {/* Top gradient blend into the card's pastel background */}
                <div
                  style={{
                    background: `linear-gradient(to bottom, ${item.bgColor} 0%, ${item.bgColor}99 22%, transparent 55%)`,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-20"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryStackSlider;