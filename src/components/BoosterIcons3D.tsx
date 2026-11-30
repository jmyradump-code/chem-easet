import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** Cute 3D Golden Idea Bulb (Hints) */
export const BoosterHint3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="b3d-bulb" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="48%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EA580C" />
      </radialGradient>
      <linearGradient id="b3d-base" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    {/* Sparkle Rays */}
    <path d="M32 4V10M11 15L15 19M53 15L49 19M6 31H11M53 31H58" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
    {/* Bulb Glass */}
    <path
      d="M32 13C21.5 13 15 20.4 15 29.5C15 35.4 18.4 40 22 43.2C23.5 44.5 24 46.2 24.3 48H39.7C40 46.2 40.5 44.5 42 43.2C45.6 40 49 35.4 49 29.5C49 20.4 42.5 13 32 13Z"
      fill="url(#b3d-bulb)"
      stroke="#B45309"
      strokeWidth="2.4"
    />
    {/* Glossy Highlight */}
    <ellipse cx="24.5" cy="23.5" rx="4.5" ry="7.2" transform="rotate(-24 24.5 23.5)" fill="#FFFFFF" opacity="0.65" />
    {/* Cute Face */}
    <circle cx="27" cy="31" r="2.1" fill="#7C2D12" />
    <circle cx="37" cy="31" r="2.1" fill="#7C2D12" />
    <path d="M29 35.5C30.4 37.2 33.6 37.2 35 35.5" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
    {/* Screw Cap */}
    <rect x="24" y="48" width="16" height="5" rx="2.5" fill="url(#b3d-base)" stroke="#334155" strokeWidth="1.6" />
    <rect x="26" y="53" width="12" height="5" rx="2.5" fill="#64748B" stroke="#334155" strokeWidth="1.6" />
  </svg>
);

/** Cute 3D Teal Crystal Prism (50/50 Elimination / Range Split) */
export const BoosterFiftyFifty3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="b3d-gemL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5EEAD4" />
        <stop offset="100%" stopColor="#0F766E" />
      </linearGradient>
      <linearGradient id="b3d-gemR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#F97316" />
      </linearGradient>
    </defs>
    {/* Left Crystal Half */}
    <path d="M30 8L11 26L22 55L30 48V8Z" fill="url(#b3d-gemL)" stroke="#0F766E" strokeWidth="2.4" strokeLinejoin="round" />
    {/* Right Crystal Half */}
    <path d="M34 8L53 26L42 55L34 48V8Z" fill="url(#b3d-gemR)" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
    {/* Gloss Facets */}
    <path d="M30 12L17 26L24 44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
    <path d="M34 12L47 26L40 44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
    {/* Cute Sparkle Center */}
    <path d="M32 23L34.5 29.5L41 32L34.5 34.5L32 41L29.5 34.5L23 32L29.5 29.5Z" fill="#FFFFFF" stroke="#0F2A2A" strokeWidth="1.4" />
  </svg>
);

/** Cute 3D Sky-Blue Bubbling Flask (Formula Reveal) */
export const BoosterFormula3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="b3d-flask-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="100%" stopColor="#7DD3FC" />
      </linearGradient>
      <linearGradient id="b3d-flask-liq" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2DD4BF" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    {/* Cute Bubbles */}
    <circle cx="29" cy="9" r="3.2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.4" />
    <circle cx="37" cy="13" r="2.3" fill="#FB7185" stroke="#BE123C" strokeWidth="1.3" />
    {/* Flask Body */}
    <path
      d="M25 18H39V26L52 47C54.2 50.6 51.6 56 47.2 56H16.8C12.4 56 9.8 50.6 12 47L25 26V18Z"
      fill="url(#b3d-flask-glass)"
      stroke="#0369A1"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Liquid */}
    <path
      d="M17.5 39H46.5L51 47C52.6 49.7 50.7 53.5 47.4 53.5H16.6C13.3 53.5 11.4 49.7 13 47L17.5 39Z"
      fill="url(#b3d-flask-liq)"
    />
    {/* Neck Rim */}
    <rect x="22" y="15" width="20" height="5" rx="2.5" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
    {/* Cute Face */}
    <circle cx="26.5" cy="44.5" r="2" fill="#FFFFFF" />
    <circle cx="37.5" cy="44.5" r="2" fill="#FFFFFF" />
    <path d="M29.5 48C31 49.8 33 49.8 34.5 48" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    {/* Gloss */}
    <path d="M21 31L16 41" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
  </svg>
);

/** Cute 3D Lavender-Sky Heart Shield */
export const BoosterShield3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="b3d-shield" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C4B5FD" />
        <stop offset="55%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    <path
      d="M32 7L53 15V31C53 44.5 43.2 53.2 32 58C20.8 53.2 11 44.5 11 31V15L32 7Z"
      fill="url(#b3d-shield)"
      stroke="#4C1D95"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 11L49 17.5V30.8C49 41.5 41.2 48.8 32 53.2"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.45"
    />
    {/* Mini Inner Pink Heart */}
    <path
      d="M32 42.5C32 42.5 21.5 35.8 21.5 28.5C21.5 24.8 24.4 22 27.9 22C29.9 22 31.3 23 32 24.3C32.7 23 34.1 22 36.1 22C39.6 22 42.5 24.8 42.5 28.5C42.5 35.8 32 42.5 32 42.5Z"
      fill="#FB7185"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    <ellipse cx="26.5" cy="27" rx="2" ry="1.2" transform="rotate(-30 26.5 27)" fill="#FFFFFF" opacity="0.7" />
  </svg>
);

/** Cute 3D Sunlit Gold Double Stars */
export const BoosterDoubleStars3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="b3d-star1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="b3d-star2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    {/* Back Star */}
    <path
      d="M44 10L47.5 17.4L55.6 18.6L49.8 24.3L51.1 32.3L44 28.5L36.9 32.3L38.2 24.3L32.4 18.6L40.5 17.4L44 10Z"
      fill="url(#b3d-star2)"
      stroke="#9A3412"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Front Big Cute Star */}
    <path
      d="M27 16L32.4 27L44.5 28.8L35.7 37.3L37.8 49.4L27 43.7L16.2 49.4L18.3 37.3L9.5 28.8L21.6 27L27 16Z"
      fill="url(#b3d-star1)"
      stroke="#B45309"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Gloss + Cute Face */}
    <circle cx="23.5" cy="33.5" r="1.9" fill="#78350F" />
    <circle cx="30.5" cy="33.5" r="1.9" fill="#78350F" />
    <path d="M25 37C26.2 38.4 27.8 38.4 29 37" stroke="#78350F" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

/** Cute 3D Coral-Rose Heart Gem */
export const BoosterHeart3D: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="b3d-heart" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="55%" stopColor="#FB7185" />
        <stop offset="100%" stopColor="#E11D48" />
      </radialGradient>
    </defs>
    <path
      d="M32 54C32 54 10 40.5 10 24.5C10 16.4 16.3 11 23.2 11C27.4 11 30.3 13.1 32 16C33.7 13.1 36.6 11 40.8 11C47.7 11 54 16.4 54 24.5C54 40.5 32 54 32 54Z"
      fill="url(#b3d-heart)"
      stroke="#9F1239"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <ellipse cx="21.5" cy="21" rx="4.2" ry="2.4" transform="rotate(-32 21.5 21)" fill="#FFFFFF" opacity="0.65" />
    <circle cx="26.5" cy="29.5" r="2.1" fill="#881337" />
    <circle cx="37.5" cy="29.5" r="2.1" fill="#881337" />
    <path d="M29.2 34C30.8 35.8 33.2 35.8 34.8 34" stroke="#881337" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);
