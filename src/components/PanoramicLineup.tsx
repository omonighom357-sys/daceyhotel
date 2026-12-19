import { useRef, MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowDownUp,
  ArrowRight,
  Waves,
  Wine,
  Trees,
  Wifi,
  Car,
  Tv,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { HOTEL_INFO, HOTEL_SPACES, HotelSuite, formatNaira } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface PanoramicLineupProps {
  selectedSuiteId: string;
  onSelectSuite: (suite: HotelSuite) => void;
  onReverseFlow: () => void;
  flowDirection: 'down' | 'up';
}

const AMENITY_ROW_TOP = [
  { icon: Waves, label: 'Outdoor Swimming Pool' },
  { icon: Wine, label: 'Marble Bar & Lounge' },
  { icon: Trees, label: 'Shaded Beer Garden' },
  { icon: Wifi, label: 'Complimentary Wi-Fi' },
];

const AMENITY_ROW_BOTTOM = [
  { icon: Car, label: 'Private On-Site Parking' },
  { icon: Tv, label: 'Flat-Screen TV & AC' },
  { icon: ShieldCheck, label: '24-Hour Front Desk' },
  { icon: Utensils, label: 'Restaurant & Room Service' },
];

export function PanoramicLineup({
  selectedSuiteId,
  onSelectSuite,
  onReverseFlow,
  flowDirection,
}: PanoramicLineupProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, true);

  const handleCardMove = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="panoramic-lineup"
      className="w-full bg-[#F7F5F0] text-[#0B1014] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0B1014]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0B1014]/10">
          <div>
            <RevealOnScroll variant="fade-left" durationMs={700}>
              <p className="text-xs text-[#8C6A2E] font-medium tracking-wide">
                Suites, Lounge &amp; Grounds · {HOTEL_INFO.name}
              </p>
            </RevealOnScroll>
            <AnimatedText
              as="h2"
              text="Every suite, the marble bar, and the poolside courtyard in one view."
              className="font-display font-semibold tracking-tight text-[#0B1014] mt-2 leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
              staggerMs={38}
            />
          </div>

          <RevealOnScroll variant="fade-right" delayMs={120}>
            <MagneticButton
              type="button"
              onClick={onReverseFlow}
              className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-white text-[#0B1014] border border-[#0B1014]/15 rounded-lg hover:border-[#0B1014]/50 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ArrowDownUp
                className="w-3.5 h-3.5 text-[#8C6A2E] transition-transform duration-300 group-hover:rotate-180"
                aria-hidden="true"
              />
              <span>
                {flowDirection === 'down'
                  ? 'Reverse Upward to Entrance'
                  : 'Continue Downward to Location'}
              </span>
            </MagneticButton>
          </RevealOnScroll>
        </div>

        {/* 3x2 Museum Gallery Grid for All 6 Real Dacey Photos */}
        <div className="group/runway mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOTEL_SPACES.map((space, idx) => {
            const isSelected = space.id === selectedSuiteId;
            const parallaxClass =
              idx % 2 === 0 ? 'scroll-parallax-even' : 'scroll-parallax-odd';
            return (
              <div key={space.id} className={parallaxClass}>
                <RevealOnScroll
                  variant="clip-up"
                  delayMs={idx * 65}
                  durationMs={860}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectSuite(space)}
                    onMouseMove={handleCardMove}
                    className={`card-spotlight group w-full h-full text-left rounded-xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col bg-white group-hover/runway:opacity-80 hover:!opacity-100 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(11,16,20,0.13)] ${
                      isSelected
                        ? 'border-[#0B1014] shadow-md'
                        : 'border-[#0B1014]/10 hover:border-[#C69C53]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121A20]">
                      <ResilientImage
                        src={space.image}
                        alt={space.name}
                        title={space.name}
                        className={`w-full h-full object-cover ${space.imagePosition ?? 'object-center'} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 font-mono-tabular text-[11px] text-[#F7F5F0]/92 transition-transform duration-300 group-hover:translate-x-0.5">
                        {space.code}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 relative z-10">
                      <div>
                        <span className="text-[11px] text-[#0B1014]/55 block">
                          {space.category} · {space.bedType}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[#0B1014] mt-1 leading-snug group-hover:text-[#8C6A2E] transition-colors">
                          {space.name}
                        </h3>
                        <p className="text-xs text-[#0B1014]/65 mt-1.5 leading-relaxed">
                          {space.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#0B1014]/10 flex items-center justify-between text-xs">
                        <span className="font-mono-tabular font-medium text-[#0B1014]">
                          {space.bookable ? `${formatNaira(space.nightlyRate)} / night` : `${space.sizeSqm} m² Space`}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#0B1014] text-[#F7F5F0] group-hover:bg-[#C69C53] group-hover:text-[#0B1014] group-hover:scale-110 flex items-center justify-center transition-all duration-300 shrink-0">
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </RevealOnScroll>
              </div>
            );
          })}
        </div>

        {/* Dual Opposing-Direction & Scroll-Reactive Amenities Ribbon */}
        <RevealOnScroll variant="clip-center" delayMs={140} durationMs={860}>
          <div className="mt-14 marquee-wrapper relative overflow-hidden rounded-xl bg-white border border-[#0B1014]/12 shadow-sm divide-y divide-[#0B1014]/8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10"
            />

            <div
              className="will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(calc(var(--scroll-center, 0) * -28px), 0, 0)',
              }}
            >
              <div className="animate-marquee">
                {[...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP].map(
                  (item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={`top-${item.label}-${idx}`}
                        className="w-60 py-3.5 px-5 border-r border-[#0B1014]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#FAF8F4] transition-colors"
                      >
                        <Icon
                          className="w-4 h-4 text-[#0B1014]/75 group-hover:text-[#8C6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#0B1014]/80 whitespace-nowrap">
                          {item.label}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            <div
              className="will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(calc(var(--scroll-center, 0) * 28px), 0, 0)',
              }}
            >
              <div className="animate-marquee-reverse">
                {[
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={`bottom-${item.label}-${idx}`}
                      className="w-60 py-3.5 px-5 border-r border-[#0B1014]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#FAF8F4] transition-colors"
                    >
                      <Icon
                        className="w-4 h-4 text-[#0B1014]/75 group-hover:text-[#8C6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#0B1014]/80 whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
