import React, { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useReducedMotion } from 'framer-motion';

const HERO_VIDEOS_MOBILE = [
  '/videos/hero-mobile-1.mp4',
  '/videos/hero-mobile-2.mp4',
  '/videos/hero-mobile-3.mp4',
  '/videos/hero-mobile-4.mp4',
];

const HERO_VIDEOS_DESKTOP = [
  '/videos/hero-desktop-1.mp4',
  '/videos/hero-desktop-2.mp4',
  '/videos/hero-desktop-3.mp4',
  '/videos/hero-desktop-4.mp4',
];

export const HeroSection: React.FC = () => {
  const reduceMotion = useReducedMotion() === true;
  // Horizontal slide carousel: drags with finger or mouse, loops and always advances leftward on its own.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: reduceMotion ? 0 : 32 });
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Auto-advance every 7s; every slide change (auto or swipe) restarts the timer so a gesture is never cut short.
  useEffect(() => {
    if (!emblaApi) return;

    let timer: number;
    const restart = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => emblaApi.scrollNext(), 7000);
    };
    const onSelect = () => {
      setCurrentVideoIndex(emblaApi.selectedScrollSnap());
      restart();
    };

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('pointerDown', restart);

    return () => {
      window.clearInterval(timer);
      emblaApi.off('select', onSelect);
      emblaApi.off('pointerDown', restart);
    };
  }, [emblaApi]);

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip bg-[#17191D] text-white pt-[86px] lg:pt-0 lg:min-h-screen"
    >
      {/* Fade: solid behind the nav, then dissolves into the video's top edge (video starts at 86px).
          Sits above the video (z-10) so the seam actually disappears. */}
      <div
        className="lg:hidden absolute inset-x-0 top-0 z-10 h-[142px] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #17191D 86px, rgba(23,25,29,0) 142px)' }}
        aria-hidden="true"
      />

      {/* Background Video Slider: one slide per index, each holding its mobile and notebook/desktop video.
          On mobile it sits in flow right below the 86px header at its exact 9:16 ratio (zero dead strip). */}
      <div
        ref={emblaRef}
        className="relative overflow-hidden lg:absolute lg:inset-0"
        style={{ touchAction: 'pan-y pinch-zoom' }}
      >
        <div className="flex lg:h-full">
          {HERO_VIDEOS_DESKTOP.map((src, idx) => (
            <div key={src} className="relative shrink-0 grow-0 basis-full lg:h-full">
              {/* Mobile Background Video (< lg) */}
              <video
                src={HERO_VIDEOS_MOBILE[idx]}
                autoPlay
                muted
                loop
                playsInline
                tabIndex={-1}
                className="lg:hidden block w-full aspect-[9/16] object-cover opacity-75"
              />

              {/* Notebook & Desktop Background Video (>= lg) */}
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                tabIndex={-1}
                className="hidden lg:block absolute inset-0 w-full h-full object-cover opacity-75"
              />
            </div>
          ))}
        </div>

        {/* Subtle video slider indicator dots */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 pointer-events-auto">
          {HERO_VIDEOS_DESKTOP.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Vídeo de fundo ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentVideoIndex ? 'w-5 sm:w-6 bg-[#D9252A]' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
