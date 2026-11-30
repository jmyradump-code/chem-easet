import React from 'react';

export type AvatarId =
  | 'beaker-buddy'
  | 'pipette-pal'
  | 'bunsen-spark'
  | 'microscope-mochi'
  | 'atomie-orbit'
  | 'flasky-swirl'
  | 'testtube-twins'
  | 'scale-sprite';

export interface AvatarOption {
  id: AvatarId;
  name: string;
  tagline: string;
  accentHex: string;
}

export const LAB_AVATARS: AvatarOption[] = [
  { id: 'beaker-buddy', name: 'Beaker Buddy', tagline: 'Bubbling teal & sky curiosity', accentHex: '#0D9488' },
  { id: 'flasky-swirl', name: 'Erlenmeyer Elf', tagline: 'Swirls rosy endpoint titrations', accentHex: '#FB7185' },
  { id: 'pipette-pal', name: 'Pipette Pal', tagline: 'Drops exact sky-blue microliters', accentHex: '#0EA5E9' },
  { id: 'bunsen-spark', name: 'Bunsen Spirit', tagline: 'Keeps thermochemistry warm & bright', accentHex: '#F59E0B' },
  { id: 'atomie-orbit', name: 'Atomie', tagline: 'Spins lavender & teal orbitals', accentHex: '#8B5CF6' },
  { id: 'microscope-mochi', name: 'Scope Sprite', tagline: 'Spots 3D crystal unit lattices', accentHex: '#10B981' },
  { id: 'testtube-twins', name: 'Tube Twins', tagline: 'Colorful coral & aqua duo', accentHex: '#F97316' },
  { id: 'scale-sprite', name: 'Balance Buddy', tagline: 'Weighs molar masses cleanly', accentHex: '#0284C7' },
];

/** Recognizable 3D "C" Chemistry Solver Brand Logo */
export const ChemEasetLogo: React.FC<{ size?: number; className?: string }> = ({ size = 40, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ce-logo-bg" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14B8A6" />
        <stop offset="55%" stopColor="#0D9488" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
      <linearGradient id="ce-logo-c" x1="28" y1="22" x2="96" y2="106" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#CCFBF1" />
      </linearGradient>
    </defs>
    <rect x="6" y="10" width="116" height="114" rx="30" fill="#0F766E" />
    <rect x="6" y="4" width="116" height="114" rx="30" fill="url(#ce-logo-bg)" />
    <rect x="12" y="10" width="104" height="102" rx="25" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2.5" />
    <polygon points="64,22 92,38 92,74 64,90 36,74 36,38" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="3" fill="none" />
    <path
      d="M 88 38 C 78 26, 52 24, 38 38 C 24 52, 24 74, 38 88 C 52 102, 78 100, 88 88"
      stroke="url(#ce-logo-c)"
      strokeWidth="20"
      strokeLinecap="round"
    />
    <path
      d="M 86 40 C 77 30, 54 28, 41 41 C 29 53, 29 73, 41 85 C 54 98, 77 96, 86 86"
      stroke="#2DD4BF"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <circle cx="88" cy="38" r="10.5" fill="#FB7185" stroke="#FFFFFF" strokeWidth="3" />
    <circle cx="88" cy="88" r="10.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
    <path d="M62 50 L62 57 L54 71 C52.5 73.5 54 77 57.5 77 L74.5 77 C78 77 79.5 73.5 78 71 L70 57 L70 50 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M57 67 Q66 64 75 67 L77.2 71.4 C78 73.2 76.8 75 74.2 75 L57.8 75 C55.2 75 54 73.2 54.8 71.4 Z" fill="#8B5CF6" />
    <circle cx="66" cy="40" r="2.8" fill="#FFFFFF" opacity="0.95" />
  </svg>
);

interface LabAvatarSvgProps {
  id: AvatarId;
  size?: number;
  className?: string;
}

/** Colorful 3D-shaded living chemistry equipment avatars */
export const LabAvatarSvg: React.FC<LabAvatarSvgProps> = ({ id, size = 64, className = '' }) => {
  switch (id) {
    case 'beaker-buddy':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-bb-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#CCFBF1" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="av-bb-liq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="55%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#99F6E4" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-bb-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="44" cy="72" rx="21" ry="4.5" fill="#0F766E" opacity="0.18" />
          <path d="M24 22 L20 17 L66 17 L64 23 L64 64 C64 68 60.5 71 56 71 L32 71 C27.5 71 24 68 24 64 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M26 43 Q35 39 44 43 Q53 47 62 43 L62 63 C62 66.5 59.5 69 56 69 L32 69 C28.5 69 26 66.5 26 63 Z" fill="url(#av-bb-liq)" />
          <path d="M29 24 L29 63" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <line x1="27" y1="32" x2="34" y2="32" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="38" x2="32" y2="38" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
          <circle cx="37" cy="54" r="3" fill="#0F2A2A" />
          <circle cx="51" cy="54" r="3" fill="#0F2A2A" />
          <circle cx="38" cy="53" r="1.1" fill="#FFFFFF" />
          <circle cx="52" cy="53" r="1.1" fill="#FFFFFF" />
          <ellipse cx="32.5" cy="57.5" rx="3" ry="1.6" fill="#FB7185" opacity="0.85" />
          <ellipse cx="55.5" cy="57.5" rx="3" ry="1.6" fill="#FB7185" opacity="0.85" />
          <path d="M40.5 58 Q44 62 47.5 58" fill="none" stroke="#0F2A2A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="43" cy="31" r="3.4" fill="#FB7185" />
          <circle cx="52" cy="24" r="2.5" fill="#F59E0B" />
        </svg>
      );

    case 'flasky-swirl':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-fs-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
            <linearGradient id="av-fs-liq" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="50%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#FDA4AF" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-fs-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="44" cy="72" rx="23" ry="4.5" fill="#BE123C" opacity="0.16" />
          <rect x="35" y="13" width="18" height="6" rx="3" fill="#5EEAD4" stroke="#0F766E" strokeWidth="2.2" />
          <path d="M38 19 L38 33 L21 60 C18.5 64.5 21.5 70 26.5 70 L61.5 70 C66.5 70 69.5 64.5 67 60 L50 33 L50 19 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M29 49 Q37 45 44 49 Q51 53 59 49 L65 60 C66.6 63 64.5 68 60.5 68 L27.5 68 C23.5 68 21.4 63 23 60 Z" fill="url(#av-fs-liq)" />
          <path d="M40 24 L40 35 L28 57" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" fill="none" />
          <circle cx="38" cy="57" r="2.8" fill="#0F2A2A" />
          <circle cx="50" cy="57" r="2.8" fill="#0F2A2A" />
          <circle cx="39" cy="56" r="1.1" fill="#FFFFFF" />
          <circle cx="51" cy="56" r="1.1" fill="#FFFFFF" />
          <ellipse cx="33" cy="60.5" rx="2.7" ry="1.4" fill="#FFE4E6" />
          <ellipse cx="55" cy="60.5" rx="2.7" ry="1.4" fill="#FFE4E6" />
          <path d="M41 61 Q44 64.5 47 61" fill="none" stroke="#0F2A2A" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="46" cy="40" r="2.7" fill="#FDE047" />
        </svg>
      );

    case 'pipette-pal':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-pp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
            <radialGradient id="av-pp-bulb" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#7DD3FC" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-pp-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M34 25 C34 13 54 13 54 25 L54 32 L34 32 Z" fill="url(#av-pp-bulb)" stroke="#0369A1" strokeWidth="2.5" />
          <path d="M36 32 L52 32 L49 58 L44 67 L39 58 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M38.5 46 L49.5 46 L47.8 57.5 L44 64.5 L40.2 57.5 Z" fill="#2DD4BF" />
          <path d="M44 68.5 C44 68.5 39.5 73.5 39.5 76 A4.5 4.5 0 0 0 48.5 76 C48.5 73.5 44 68.5 44 68.5 Z" fill="#0EA5E9" />
          <circle cx="40.5" cy="23.5" r="2.1" fill="#FFFFFF" />
          <circle cx="47.5" cy="23.5" r="2.1" fill="#FFFFFF" />
          <path d="M41.5 27 Q44 29.5 46.5 27" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="39" y1="38" x2="43" y2="38" stroke="#0F766E" strokeWidth="1.8" />
          <line x1="39" y1="43" x2="42" y2="43" stroke="#0F766E" strokeWidth="1.8" />
        </svg>
      );

    case 'bunsen-spark':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-bs-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
            <linearGradient id="av-bs-flame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#FCD34D" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-bs-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M26 71 L62 71 L56 63 L32 63 Z" fill="#0F766E" />
          <rect x="38" y="41" width="12" height="22" rx="3" fill="#CBD5E1" stroke="#0F2A2A" strokeWidth="2.2" />
          <circle cx="44" cy="56" r="2.5" fill="#F59E0B" />
          <path d="M44 13 C55 24 58 34 51 41 C47.5 44 40.5 44 37 41 C30 34 33 24 44 13 Z" fill="url(#av-bs-flame)" stroke="#B45309" strokeWidth="2" />
          <path d="M44 22 C49.5 28 50.5 34.5 46 39 C44.5 40.2 43.5 40.2 42 39 C37.5 34.5 38.5 28 44 22 Z" fill="#FEF9C3" />
          <circle cx="40.5" cy="31.5" r="2.1" fill="#0F2A2A" />
          <circle cx="47.5" cy="31.5" r="2.1" fill="#0F2A2A" />
          <path d="M41.8 35.5 Q44 37.8 46.2 35.5" fill="none" stroke="#0F2A2A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'atomie-orbit':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-ao-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
            <radialGradient id="av-ao-nuc" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </radialGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#C4B5FD" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-ao-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="44" cy="44" rx="28" ry="11" transform="rotate(35 44 44)" fill="none" stroke="#0D9488" strokeWidth="2.6" />
          <ellipse cx="44" cy="44" rx="28" ry="11" transform="rotate(-35 44 44)" fill="none" stroke="#8B5CF6" strokeWidth="2.6" />
          <ellipse cx="44" cy="44" rx="28" ry="11" transform="rotate(90 44 44)" fill="none" stroke="#0EA5E9" strokeWidth="2.4" />
          <circle cx="44" cy="44" r="13" fill="url(#av-ao-nuc)" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="40" cy="43" r="2" fill="#FFFFFF" />
          <circle cx="48" cy="43" r="2" fill="#FFFFFF" />
          <path d="M41.5 47 Q44 49.5 46.5 47" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="67" cy="28" r="3.6" fill="#FB7185" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="21" cy="60" r="3.6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="44" cy="16" r="3.6" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'microscope-mochi':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-mm-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D1FAE5" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#6EE7B7" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-mm-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="21" y="65" width="46" height="8" rx="4" fill="#047857" />
          <path d="M52 65 C62 58 63 36 49 28" fill="none" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
          <rect x="26" y="52" width="25" height="4.5" rx="2.2" fill="#0F766E" />
          <rect x="33" y="19" width="16" height="25" rx="5" transform="rotate(-18 41 31)" fill="#FFFFFF" stroke="#047857" strokeWidth="2.6" />
          <rect x="30" y="14" width="14" height="6" rx="2.5" transform="rotate(-18 37 17)" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <circle cx="37.5" cy="31" r="2" fill="#0F2A2A" />
          <circle cx="44" cy="29" r="2" fill="#0F2A2A" />
          <path d="M39 35 Q41.8 37.2 44.5 34" fill="none" stroke="#0F2A2A" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'testtube-twins':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-tt-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFEDD5" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#FDBA74" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-tt-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="25" y="18" width="15" height="49" rx="7.5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M27 42 L38 42 L38 59 A5.5 5.5 0 0 1 27 59 Z" fill="#FB7185" />
          <circle cx="30" cy="51" r="1.7" fill="#0F2A2A" />
          <circle cx="35" cy="51" r="1.7" fill="#0F2A2A" />
          <path d="M31 55 Q32.5 56.8 34 55" fill="none" stroke="#0F2A2A" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="48" y="18" width="15" height="49" rx="7.5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M50 35 L61 35 L61 59 A5.5 5.5 0 0 1 50 59 Z" fill="#2DD4BF" />
          <circle cx="53" cy="47" r="1.7" fill="#0F2A2A" />
          <circle cx="58" cy="47" r="1.7" fill="#0F2A2A" />
          <path d="M54 51 Q55.5 52.8 57 51" fill="none" stroke="#0F2A2A" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="18" y="30" width="52" height="5" rx="2.5" fill="#F97316" />
          <rect x="18" y="64" width="52" height="5.5" rx="2.5" fill="#EA580C" />
        </svg>
      );

    case 'scale-sprite':
      return (
        <svg width={size} height={size} viewBox="0 0 88 88" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="av-ss-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#EDE9FE" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="76" height="76" rx="22" fill="#93C5FD" />
          <rect x="6" y="4" width="76" height="76" rx="22" fill="url(#av-ss-bg)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="18" y="46" width="52" height="24" rx="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.6" />
          <rect x="24" y="36" width="40" height="5.5" rx="2.7" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
          <line x1="44" y1="41.5" x2="44" y2="46" stroke="#0369A1" strokeWidth="3.5" />
          <polygon points="44,21 53,30 44,36 35,30" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.2" />
          <rect x="26" y="52" width="36" height="12" rx="3.5" fill="#E0F2FE" />
          <circle cx="37.5" cy="57.5" r="2" fill="#0F2A2A" />
          <circle cx="50.5" cy="57.5" r="2" fill="#0F2A2A" />
          <path d="M41.5 60.5 Q44 63 46.5 60.5" fill="none" stroke="#0F2A2A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

// ============================================================================
// ABOUT US: 5 DISTINCT CUTE TEAM AVATARS HOLDING CHEMISTRY ICONS
// ============================================================================

export type TeamMemberId = 'jamiel' | 'krisha' | 'jameirah' | 'kryza' | 'keziah';

export interface TeamMemberInfo {
  id: TeamMemberId;
  name: string;
  colorName: string;
  primaryHex: string;
  softHex: string;
  borderHex: string;
  chemPropLabel: string;
  role: string;
}

export const TEAM_MEMBERS: TeamMemberInfo[] = [
  {
    id: 'jamiel',
    name: 'JAMIEL',
    colorName: 'Blue',
    primaryHex: '#2563EB',
    softHex: '#EFF6FF',
    borderHex: '#93C5FD',
    chemPropLabel: 'Orbital Atom',
    role: 'Formula & Derivation Architect',
  },
  {
    id: 'krisha',
    name: 'KRISHA',
    colorName: 'Pink',
    primaryHex: '#EC4899',
    softHex: '#FDF2F8',
    borderHex: '#F9A8D4',
    chemPropLabel: 'Bubbling Flask',
    role: 'Curriculum & Titration Designer',
  },
  {
    id: 'jameirah',
    name: 'JAMEIRAH',
    colorName: 'Purple',
    primaryHex: '#7C3AED',
    softHex: '#F5F3FF',
    borderHex: '#C4B5FD',
    chemPropLabel: 'Benzene Hexagon',
    role: 'Bonding & Molecular UI Lead',
  },
  {
    id: 'kryza',
    name: 'KRYZA',
    colorName: 'Yellow',
    primaryHex: '#D97706',
    softHex: '#FEFCE8',
    borderHex: '#FDE047',
    chemPropLabel: 'Thermo Beaker',
    role: 'Unit Conversion & Sound FX',
  },
  {
    id: 'keziah',
    name: 'KEZIAH',
    colorName: 'Maroon',
    primaryHex: '#881337',
    softHex: '#FFF1F2',
    borderHex: '#FDA4AF',
    chemPropLabel: 'Precision Pipette',
    role: 'Problem Verification & QA',
  },
];

export const TeamMemberAvatar: React.FC<{ id: TeamMemberId; size?: number }> = ({ id, size = 96 }) => {
  switch (id) {
    // 1. JAMIEL in BLUE holding a cute glowing Atom Sphere
    case 'jamiel':
      return (
        <svg width={size} height={size} viewBox="0 0 112 112" aria-hidden="true">
          <defs>
            <linearGradient id="tm-jamiel-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DBEAFE" />
              <stop offset="100%" stopColor="#93C5FD" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="100" height="100" rx="28" fill="#60A5FA" />
          <rect x="6" y="4" width="100" height="100" rx="28" fill="url(#tm-jamiel-bg)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Blue Lab Coat Shoulders */}
          <path d="M24 98 C24 76 34 68 52 68 C70 68 78 76 78 98 Z" fill="#2563EB" stroke="#1E40AF" strokeWidth="2.4" />
          <path d="M44 68 L52 84 L60 68 Z" fill="#FFFFFF" />
          {/* Cute Boy Hair & Face */}
          <circle cx="52" cy="46" r="19" fill="#FDE2C8" stroke="#1E3A8A" strokeWidth="2.2" />
          <path d="M32 43 C32 25 72 24 71 42 C64 33 53 31 44 35 C38 37 35 40 32 43 Z" fill="#1E3A8A" />
          {/* Blue Glasses */}
          <rect x="38" y="43" width="11" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.4" stroke="#1D4ED8" strokeWidth="2" />
          <rect x="54" y="43" width="11" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.4" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="49" y1="47" x2="54" y2="47" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="43.5" cy="47" r="2.1" fill="#0F172A" />
          <circle cx="59.5" cy="47" r="2.1" fill="#0F172A" />
          <path d="M48 54 Q52 57.5 56 54" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          {/* Chemistry Icon Held: Glowing Atom Model */}
          <g transform="translate(76, 62)">
            <circle cx="14" cy="14" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
            <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(35 14 14)" fill="none" stroke="#2563EB" strokeWidth="1.8" />
            <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(-35 14 14)" fill="none" stroke="#0EA5E9" strokeWidth="1.8" />
            <circle cx="14" cy="14" r="4" fill="#1D4ED8" />
          </g>
        </svg>
      );

    // 2. KRISHA in PINK holding a cute bubbling Erlenmeyer Flask
    case 'krisha':
      return (
        <svg width={size} height={size} viewBox="0 0 112 112" aria-hidden="true">
          <defs>
            <linearGradient id="tm-krisha-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FCE7F3" />
              <stop offset="100%" stopColor="#F9A8D4" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="100" height="100" rx="28" fill="#F472B6" />
          <rect x="6" y="4" width="100" height="100" rx="28" fill="url(#tm-krisha-bg)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Long Hair Back */}
          <path d="M30 42 C26 62 28 74 34 78 L70 78 C76 74 78 62 74 42 Z" fill="#831843" />
          {/* Pink Outfit Shoulders */}
          <path d="M24 98 C24 76 34 68 52 68 C70 68 78 76 78 98 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2.4" />
          <path d="M44 68 L52 80 L60 68 Z" fill="#FFF1F2" />
          {/* Cute Face & Pink Bow */}
          <circle cx="52" cy="47" r="19" fill="#FFE4CC" stroke="#9D174D" strokeWidth="2.2" />
          <path d="M33 44 C34 25 70 25 71 44 C64 35 55 34 52 38 C49 34 40 35 33 44 Z" fill="#831843" />
          <circle cx="67" cy="29" r="5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="45" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="59" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="46" cy="47" r="0.9" fill="#FFFFFF" />
          <circle cx="60" cy="47" r="0.9" fill="#FFFFFF" />
          <ellipse cx="40" cy="52" rx="3" ry="1.5" fill="#F472B6" opacity="0.65" />
          <ellipse cx="64" cy="52" rx="3" ry="1.5" fill="#F472B6" opacity="0.65" />
          <path d="M48 54 Q52 58 56 54" fill="none" stroke="#9D174D" strokeWidth="2" strokeLinecap="round" />
          {/* Chemistry Icon Held: Bubbling Pink Flask */}
          <g transform="translate(73, 56)">
            <path d="M13 4 L13 11 L4 27 C3 29 4.5 32 7.5 32 L24.5 32 C27.5 32 29 29 28 27 L19 11 L19 4 Z" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M7 21 Q16 18 25 21 L27 27 C27.5 29 26 30 24 30 L8 30 C6 30 4.5 29 5 27 Z" fill="#EC4899" />
            <circle cx="16" cy="0" r="2.5" fill="#F472B6" />
          </g>
        </svg>
      );

    // 3. JAMEIRAH in PURPLE holding a molecular Benzene Hexagon
    case 'jameirah':
      return (
        <svg width={size} height={size} viewBox="0 0 112 112" aria-hidden="true">
          <defs>
            <linearGradient id="tm-jameirah-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="100" height="100" rx="28" fill="#A78BFA" />
          <rect x="6" y="4" width="100" height="100" rx="28" fill="url(#tm-jameirah-bg)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Wavy Hair */}
          <circle cx="34" cy="40" r="10" fill="#4C1D95" />
          <circle cx="70" cy="40" r="10" fill="#4C1D95" />
          {/* Purple Coat */}
          <path d="M24 98 C24 76 34 68 52 68 C70 68 78 76 78 98 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.4" />
          <path d="M43 68 L52 82 L61 68 Z" fill="#F5F3FF" />
          {/* Face */}
          <circle cx="52" cy="47" r="19" fill="#F7D5B4" stroke="#4C1D95" strokeWidth="2.2" />
          <path d="M33 43 C34 25 70 25 71 43 C63 34 42 34 33 43 Z" fill="#4C1D95" />
          <circle cx="45" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="59" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="46" cy="47" r="0.9" fill="#FFFFFF" />
          <circle cx="60" cy="47" r="0.9" fill="#FFFFFF" />
          <ellipse cx="40" cy="52" rx="2.8" ry="1.4" fill="#C084FC" opacity="0.7" />
          <ellipse cx="64" cy="52" rx="2.8" ry="1.4" fill="#C084FC" opacity="0.7" />
          <path d="M48 54.5 Q52 58 56 54.5" fill="none" stroke="#5B21B6" strokeWidth="2" strokeLinecap="round" />
          {/* Chemistry Icon Held: Purple Benzene Hexagon Molecule */}
          <g transform="translate(74, 58)">
            <polygon points="15,2 27,9 27,23 15,30 3,23 3,9" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.6" />
            <circle cx="15" cy="16" r="6" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="15" cy="2" r="3" fill="#7C3AED" />
            <circle cx="27" cy="23" r="3" fill="#0D9488" />
          </g>
        </svg>
      );

    // 4. KRYZA in YELLOW holding a glowing golden Thermo Beaker
    case 'kryza':
      return (
        <svg width={size} height={size} viewBox="0 0 112 112" aria-hidden="true">
          <defs>
            <linearGradient id="tm-kryza-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="100" height="100" rx="28" fill="#FACC15" />
          <rect x="6" y="4" width="100" height="100" rx="28" fill="url(#tm-kryza-bg)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Ponytail & Hair */}
          <circle cx="69" cy="31" r="8" fill="#713F12" />
          <path d="M24 98 C24 76 34 68 52 68 C70 68 78 76 78 98 Z" fill="#EAB308" stroke="#A16207" strokeWidth="2.4" />
          <path d="M44 68 L52 80 L60 68 Z" fill="#FEFCE8" />
          {/* Face */}
          <circle cx="52" cy="47" r="19" fill="#FDE2C8" stroke="#854D0E" strokeWidth="2.2" />
          <path d="M33 44 C34 25 70 25 71 44 C64 35 41 35 33 44 Z" fill="#713F12" />
          <circle cx="45" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="59" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="46" cy="47" r="0.9" fill="#FFFFFF" />
          <circle cx="60" cy="47" r="0.9" fill="#FFFFFF" />
          <ellipse cx="40" cy="52" rx="2.8" ry="1.4" fill="#FB923C" opacity="0.65" />
          <ellipse cx="64" cy="52" rx="2.8" ry="1.4" fill="#FB923C" opacity="0.65" />
          <path d="M47.5 54 Q52 58.5 56.5 54" fill="none" stroke="#854D0E" strokeWidth="2.1" strokeLinecap="round" />
          {/* Chemistry Icon Held: Yellow Thermo Beaker */}
          <g transform="translate(75, 58)">
            <path d="M4 5 L2 2 L26 2 L24 6 L24 27 C24 29 22 31 20 31 L8 31 C6 31 4 29 4 27 Z" fill="#FFFFFF" stroke="#A16207" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M5 17 Q14 14 23 17 L23 27 C23 28.5 21.5 29.5 20 29.5 L8 29.5 C6.5 29.5 5 28.5 5 27 Z" fill="#F59E0B" />
            <circle cx="14" cy="11" r="2.3" fill="#FDE047" />
          </g>
        </svg>
      );

    // 5. KEZIAH in MAROON holding a precision maroon Pipette / Test Tube
    case 'keziah':
      return (
        <svg width={size} height={size} viewBox="0 0 112 112" aria-hidden="true">
          <defs>
            <linearGradient id="tm-keziah-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#FDA4AF" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="100" height="100" rx="28" fill="#BE123C" />
          <rect x="6" y="4" width="100" height="100" rx="28" fill="url(#tm-keziah-bg)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Hair Back */}
          <path d="M31 40 C28 58 29 72 35 76 L69 76 C75 72 76 58 73 40 Z" fill="#4C0519" />
          {/* Maroon Coat */}
          <path d="M24 98 C24 76 34 68 52 68 C70 68 78 76 78 98 Z" fill="#881337" stroke="#4C0519" strokeWidth="2.4" />
          <path d="M44 68 L52 82 L60 68 Z" fill="#FFF1F2" />
          {/* Face */}
          <circle cx="52" cy="47" r="19" fill="#F9D9BD" stroke="#4C0519" strokeWidth="2.2" />
          <path d="M33 43 C34 25 70 25 71 43 C62 34 42 34 33 43 Z" fill="#4C0519" />
          <circle cx="45" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="59" cy="48" r="2.4" fill="#1F2937" />
          <circle cx="46" cy="47" r="0.9" fill="#FFFFFF" />
          <circle cx="60" cy="47" r="0.9" fill="#FFFFFF" />
          <ellipse cx="40" cy="52" rx="2.8" ry="1.4" fill="#FB7185" opacity="0.65" />
          <ellipse cx="64" cy="52" rx="2.8" ry="1.4" fill="#FB7185" opacity="0.65" />
          <path d="M48 54 Q52 57.8 56 54" fill="none" stroke="#881337" strokeWidth="2" strokeLinecap="round" />
          {/* Chemistry Icon Held: Precision Maroon Burette/Pipette */}
          <g transform="translate(79, 50) rotate(12)">
            <path d="M5 8 C5 2 15 2 15 8 L15 12 L5 12 Z" fill="#881337" stroke="#4C0519" strokeWidth="1.8" />
            <path d="M7 12 L13 12 L12 33 L10 38 L8 33 Z" fill="#FFFFFF" stroke="#881337" strokeWidth="2" />
            <path d="M8 22 L12 22 L11.5 32 L10 36 L8.5 32 Z" fill="#BE123C" />
            <circle cx="10" cy="42" r="2.2" fill="#881337" />
          </g>
        </svg>
      );
  }
};
