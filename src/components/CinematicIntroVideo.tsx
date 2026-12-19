import { useEffect, useRef, useState, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { DACEY_SHOWCASE_SLIDES, HOTEL_INFO } from '../data/hotelData';
import { DaceyCrest } from './DaceyCrest';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface CinematicIntroVideoProps {
  onComplete: () => void;
}

const SLIDE_DURATION_MS = 3400;
const TOTAL_DURATION_MS = DACEY_SHOWCASE_SLIDES.length * SLIDE_DURATION_MS;

export function CinematicIntroVideo({ onComplete }: CinematicIntroVideoProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const completedRef = useRef(false);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  pausedRef.current = isPaused;

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 800);
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Smooth 60fps Ken Burns photo reel timeline auto-advancing into the main hotel site
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      if (completedRef.current) return;
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(120, now - lastFrameRef.current);
      lastFrameRef.current = now;

      if (!pausedRef.current) {
        elapsedRef.current = Math.min(TOTAL_DURATION_MS, elapsedRef.current + delta);
        const ratio = elapsedRef.current / TOTAL_DURATION_MS;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
        const nextIdx = Math.min(
          DACEY_SHOWCASE_SLIDES.length - 1,
          Math.floor(elapsedRef.current / SLIDE_DURATION_MS)
        );
        setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));

        if (elapsedRef.current >= TOTAL_DURATION_MS) {
          triggerExit();
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleSelectSlide = (idx: number) => {
    elapsedRef.current = idx * SLIDE_DURATION_MS;
    setActiveIndex(idx);
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${(elapsedRef.current / TOTAL_DURATION_MS).toFixed(4)})`;
    }
  };

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || exiting || !frameRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    frameRef.current.style.transform = `perspective(1400px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
  };

  const handleStageMouseLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const activeSlide = DACEY_SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      aria-label="Dacey Hotels and Suites Showcase"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      style={{
        opacity: exiting ? 0 : entered ? 1 : 0,
        transform: exiting ? 'scale(1.04)' : entered ? 'scale(1)' : 'scale(0.96)',
        transitionProperty: 'opacity, transform',
        transitionDuration: exiting ? '800ms' : '900ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-[#070B0E] text-[#F7F5F0] overflow-hidden flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none"
    >
      {/* Ambient Radial Golden Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,156,83,0.14)_0%,rgba(7,11,14,0.92)_68%)] animate-ambient-breath"
      />

      {/* Top Editorial Crest Bar */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 180ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 180ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#C69C53]/80 shrink-0 shadow-md">
            <DaceyCrest size="sm" className="w-full h-full" />
          </div>
          <div>
            <span className="block text-[10px] sm:text-xs text-[#C69C53] tracking-widest uppercase font-medium">
              Private Showcase
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F7F5F0] leading-none">
              {HOTEL_INFO.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPaused((v) => !v)}
            aria-label={isPaused ? 'Resume showcase' : 'Pause showcase'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#10181F]/85 text-[#F7F5F0]/85 border border-white/15 rounded-md hover:border-[#C69C53]/65 hover:text-[#C69C53] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C69C53]" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C69C53] text-[#0B1210] rounded-md hover:bg-[#DFB770] transition-colors cursor-pointer sheen-sweep relative overflow-hidden whitespace-nowrap"
          >
            <span>Enter Hotel</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>

      {/* Central Widescreen Gold-Framed Dacey Gallery Reel */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center my-4 sm:my-6">
        <div
          ref={frameRef}
          style={{
            clipPath:
              entered && !exiting
                ? 'inset(0% 0% 0% 0% round 1rem)'
                : 'inset(10% 10% 10% 10% round 1rem)',
            opacity: entered && !exiting ? 1 : 0.25,
            transition:
              'clip-path 1050ms cubic-bezier(0.16, 1, 0.3, 1), opacity 850ms ease, transform 300ms ease-out',
          }}
          className="relative w-full max-w-4xl max-h-[70dvh] aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#C69C53]/45 bg-[#0C1217] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_55px_rgba(198,156,83,0.14)] will-change-transform"
        >
          {DACEY_SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <div className={`w-full h-full ${isActive && !reducedMotion ? 'animate-cinema-drift' : ''}`}>
                  <ResilientImage
                    src={slide.src}
                    alt={slide.title}
                    title={HOTEL_INFO.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Measured Contrast Scrim & Inner Brass Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#070B0E]/88 via-[#070B0E]/15 to-[#070B0E]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 z-20 rounded-xl border border-[#C69C53]/25"
          />

          {/* Bottom Slide Caption, Selector Dots & Real-Time Gold Playback Hairline */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-30">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
              <div key={activeSlide.id} className="animate-metric-swap">
                <p className="text-[11px] sm:text-xs font-medium text-[#C69C53] tracking-wider">
                  {activeSlide.kicker}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0] mt-0.5">
                  {activeSlide.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {DACEY_SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`View ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-[#C69C53]'
                        : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 60fps Champagne-Gold Showcase Timeline */}
            <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressRef}
                style={{ transform: 'scaleX(0)' }}
                className="origin-left w-full h-full bg-gradient-to-r from-[#C69C53] via-[#F7E09E] to-[#C69C53] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Whisper Cue */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 300ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 300ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs text-[#F7F5F0]/55 shrink-0"
      >
        <span>Touring {HOTEL_INFO.name} — the full residence opens automatically after the reel.</span>
        <span className="hidden sm:inline font-mono-tabular text-[#C69C53]/80">
          {HOTEL_INFO.streetAddress}
        </span>
      </div>
    </section>
  );
}
