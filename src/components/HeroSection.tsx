import React, { useState, useEffect, useRef, useCallback } from 'react';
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

const SLIDE_COUNT = HERO_VIDEOS_DESKTOP.length;
const AUTO_ADVANCE_MS = 7000;

export const HeroSection: React.FC = () => {
  const reduceMotion = useReducedMotion() === true;
  // Pure CSS compositor transition (no JS RAF loop) so <video> layers never crawl/shudder on sub-pixels.
  // Index 0..3 are real slides; index 4 is a trailing clone of slide 0 for seamless leftward wrapping.
  const [trackIndex, setTrackIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<number>();
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeIndex = trackIndex % SLIDE_COUNT;
  const activeVideos = isDesktop ? HERO_VIDEOS_DESKTOP : HERO_VIDEOS_MOBILE;
  const slides = [...activeVideos, activeVideos[0]];

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const pauseAllExcept = useCallback((keepIdx: number) => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === keepIdx) vid.play().catch(() => {});
      else vid.pause();
    });
  }, []);

  const goToTrack = useCallback(
    (nextIdx: number, shouldAnimate = true) => {
      const useAnim = shouldAnimate && !reduceMotion && !document.hidden;
      setAnimate(useAnim);
      setTrackIndex(nextIdx);
      videoRefs.current[nextIdx]?.play().catch(() => {});
      if (!useAnim) {
        const settledIdx = nextIdx % SLIDE_COUNT;
        if (nextIdx === SLIDE_COUNT) setTrackIndex(0);
        pauseAllExcept(settledIdx);
      }
    },
    [reduceMotion, pauseAllExcept]
  );

  const scheduleAutoAdvance = useCallback(() => {
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      if (document.hidden) return;
      setTrackIndex((curr) => {
        const base = curr >= SLIDE_COUNT ? 0 : curr;
        const next = reduceMotion ? (base + 1) % SLIDE_COUNT : base + 1;
        setAnimate(!reduceMotion);
        videoRefs.current[next]?.play().catch(() => {});
        if (reduceMotion) pauseAllExcept(next);
        return next;
      });
    }, AUTO_ADVANCE_MS);
  }, [reduceMotion, pauseAllExcept]);

  useEffect(() => {
    pauseAllExcept(0);
    scheduleAutoAdvance();
    return () => window.clearInterval(timerRef.current);
  }, [scheduleAutoAdvance, pauseAllExcept]);

  // Resume active video cleanly when switching between mobile and desktop video sources.
  useEffect(() => {
    pauseAllExcept(activeIndex);
  }, [isDesktop, pauseAllExcept]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;

    if (trackIndex === SLIDE_COUNT) {
      const cloneVid = videoRefs.current[SLIDE_COUNT];
      const realVid = videoRefs.current[0];
      if (cloneVid && realVid && realVid.readyState >= 1) {
        realVid.currentTime = cloneVid.currentTime;
      }
      setAnimate(false);
      setTrackIndex(0);
      pauseAllExcept(0);
      return;
    }

    pauseAllExcept(trackIndex);
  };

  const handleDotClick = (idx: number) => {
    goToTrack(idx, true);
    scheduleAutoAdvance();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    scheduleAutoAdvance();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;

    const base = trackIndex >= SLIDE_COUNT ? 0 : trackIndex;
    if (dx < 0) {
      goToTrack(reduceMotion ? (base + 1) % SLIDE_COUNT : base + 1, true);
    } else {
      goToTrack((base - 1 + SLIDE_COUNT) % SLIDE_COUNT, true);
    }
    scheduleAutoAdvance();
  };

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip bg-[#17191D] text-white pt-[64px] lg:pt-[76px]"
    >
      {/* Fade: solid behind the mobile nav, then dissolves into the video's top edge (video starts at 64px). */}
      <div
        className="lg:hidden absolute inset-x-0 top-0 z-10 h-[116px] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #17191D 64px, rgba(23,25,29,0) 116px)' }}
        aria-hidden="true"
      />

      {/* Background Video Slider: starts right below the navbar on both mobile (64px) and desktop (76px). */}
      <div
        className="relative overflow-hidden select-none"
        style={{ touchAction: 'pan-y pinch-zoom' }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
        }}
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className="flex will-change-transform"
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transition: animate ? 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          {slides.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="relative shrink-0 grow-0 basis-full [backface-visibility:hidden]"
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={src}
                autoPlay={idx === 0}
                muted
                loop
                playsInline
                preload="auto"
                tabIndex={-1}
                className={
                  isDesktop
                    ? 'block w-full aspect-video object-cover'
                    : 'block w-full aspect-[9/16] object-cover'
                }
              />
            </div>
          ))}
        </div>

        {/* Single static tint overlay keeps <video> opaque for hardware overlay compositing */}
        <div className="pointer-events-none absolute inset-0 bg-[#17191D]/25 z-[5]" aria-hidden="true" />

        {/* Subtle video slider indicator dots */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 pointer-events-auto">
          {HERO_VIDEOS_DESKTOP.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleDotClick(idx)}
              aria-label={`Vídeo de fundo ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-5 sm:w-6 bg-[#D9252A]' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
