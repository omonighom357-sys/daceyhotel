import { useId } from 'react';

interface DaceyCrestProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function DaceyCrest({ className = '', size = 'md' }: DaceyCrestProps) {
  const showWordmark = size === 'lg';
  const showSub = size === 'lg';
  const gradId = useId();

  return (
    <div
      className={`relative flex items-center justify-center bg-[radial-gradient(circle_at_35%_25%,#1E2A2E_0%,#0E1418_58%,#070A0D_100%)] select-none ${className}`}
      role="img"
      aria-label="Dacey Hotels and Suites Crest"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E2A6" />
            <stop offset="48%" stopColor="#C69C53" />
            <stop offset="100%" stopColor="#856125" />
          </linearGradient>
        </defs>

        {/* Outer Architectural Hairline Rings */}
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={size === 'sm' ? '3.5' : '2'}
          opacity="0.9"
        />
        <circle
          cx="100"
          cy="100"
          r="79"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={size === 'sm' ? '1.5' : '0.9'}
          opacity="0.45"
        />

        {/* Subtle Architectural Crown Diamond */}
        {showWordmark && (
          <path
            d="M100 32 L106 41 L100 46 L94 41 Z"
            fill={`url(#${gradId})`}
            opacity="0.95"
          />
        )}

        {/* Primary Embossed Monogram "D" */}
        <text
          x="100"
          y={showWordmark ? '114' : '122'}
          textAnchor="middle"
          fill={`url(#${gradId})`}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="600"
          fontSize={showWordmark ? '78' : '98'}
          letterSpacing="-0.02em"
        >
          D
        </text>

        {/* Refined Wordmark inside Large Medallion */}
        {showWordmark && (
          <>
            <line
              x1="62"
              y1="130"
              x2="138"
              y2="130"
              stroke={`url(#${gradId})`}
              strokeWidth="0.9"
              opacity="0.55"
            />
            <text
              x="100"
              y="148"
              textAnchor="middle"
              fill="#F7F5F0"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="600"
              fontSize="13.5"
              letterSpacing="0.28em"
            >
              DACEY
            </text>
          </>
        )}

        {showSub && (
          <text
            x="100"
            y="163"
            textAnchor="middle"
            fill="#C69C53"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="500"
            fontSize="7"
            letterSpacing="0.24em"
          >
            HOTELS &amp; SUITES
          </text>
        )}
      </svg>
    </div>
  );
}
