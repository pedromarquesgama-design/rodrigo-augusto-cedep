import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const SPLASH_HOLD_MS = 1350;
const SPLASH_FADE_MS = 1000;

export const SplashScreen: React.FC = () => {
  const reduceMotion = useReducedMotion() === true;
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    const holdMs = reduceMotion ? 300 : SPLASH_HOLD_MS;
    const fadeMs = reduceMotion ? 200 : SPLASH_FADE_MS;

    const fadeTimer = window.setTimeout(() => setPhase('fading'), holdMs);
    const removeTimer = window.setTimeout(() => setPhase('gone'), holdMs + fadeMs + 150);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [reduceMotion]);

  if (phase === 'gone') return null;

  const isFading = phase === 'fading';
  const fadeMs = reduceMotion ? 200 : SPLASH_FADE_MS;

  return (
    <div
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === 'opacity' && isFading) {
          setPhase('gone');
        }
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#17191D] px-6 select-none will-change-[opacity] ${
        isFading ? 'pointer-events-none' : ''
      }`}
      style={{
        opacity: isFading ? 0 : 1,
        transition: `opacity ${fadeMs}ms cubic-bezier(0.25, 0.1, 0.25, 1)`,
      }}
      role="status"
      aria-label="Carregando CEDEP Lubrificantes"
    >
      {/* Subtle full-bleed radial backing so the metallic navy rings read crisply with zero edge banding */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.09) 0%, rgba(32,44,112,0.06) 24%, rgba(23,25,29,0) 52%)',
        }}
        aria-hidden="true"
      />

      {/* Unified fade via parent opacity (no double-multiplied child opacity) + gentle scale drift on exit */}
      <div
        className="relative flex flex-col items-center will-change-transform"
        style={{
          transform: isFading && !reduceMotion ? 'scale(1.03)' : 'scale(1)',
          transition: `transform ${fadeMs}ms cubic-bezier(0.25, 0.1, 0.25, 1)`,
        }}
      >
        <div
          className="flex flex-col items-center"
          style={
            reduceMotion
              ? undefined
              : { animation: 'splash-logo-in 650ms cubic-bezier(0.22, 1, 0.36, 1) both' }
          }
        >
          <img
            src="/images/cedep-logo-header.png?v=2"
            alt="CEDEP Lubrificantes — Desde 1982"
            className="w-56 sm:w-72 h-auto object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
          />

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
            Rodrigo Augusto
          </p>

          {/* Razor-thin GPU-composited progress bar */}
          <div
            className="mt-4 h-[2px] w-40 sm:w-48 overflow-hidden rounded-full bg-white/15"
            aria-hidden="true"
          >
            <div
              className="h-full w-full origin-left bg-[#D9252A]"
              style={
                reduceMotion
                  ? undefined
                  : {
                      animation: `splash-bar-fill ${SPLASH_HOLD_MS - 100}ms cubic-bezier(0.25, 0.1, 0.25, 1) both`,
                    }
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};
