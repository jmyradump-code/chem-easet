import React from 'react';

interface CollectionIcon3DProps {
  id: string;
  unlocked?: boolean;
  size?: number;
  className?: string;
}

/**
 * Cute 3D-shaded SVG artwork for every item in COLLECTION_CATALOG.
 * Pure visual icons (no text labels inside the icon tile).
 */
export const CollectionIcon3D: React.FC<CollectionIcon3DProps> = ({
  id,
  unlocked = true,
  size = 52,
  className = '',
}) => {
  const renderArt = () => {
    switch (id) {
      // 1. Hydrogen — Cute twin-atom H2 cloud bubble buddy
      case 'el-hydrogen':
        return (
          <>
            <defs>
              <radialGradient id="col-h-a" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#CCFBF1" />
                <stop offset="55%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#0F766E" />
              </radialGradient>
              <radialGradient id="col-h-b" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="60%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </radialGradient>
            </defs>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#CCFBF1" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="2" />
            <circle cx="24" cy="32" r="13" fill="url(#col-h-a)" stroke="#0F766E" strokeWidth="2" />
            <circle cx="40" cy="30" r="12" fill="url(#col-h-b)" stroke="#0369A1" strokeWidth="2" />
            <ellipse cx="19" cy="25" rx="3.2" ry="2" transform="rotate(-25 19 25)" fill="#FFF" opacity="0.7" />
            <ellipse cx="36" cy="24" rx="2.8" ry="1.8" transform="rotate(-25 36 24)" fill="#FFF" opacity="0.7" />
            <circle cx="21" cy="32" r="1.7" fill="#0F2A2A" />
            <circle cx="27" cy="32" r="1.7" fill="#0F2A2A" />
            <path d="M22.5 35.5Q24 37.5 25.5 35.5" stroke="#0F2A2A" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="37" cy="30" r="1.5" fill="#0F2A2A" />
            <circle cx="43" cy="30" r="1.5" fill="#0F2A2A" />
            <path d="M38.5 33.2Q40 35 41.5 33.2" stroke="#0F2A2A" strokeWidth="1.6" strokeLinecap="round" />
          </>
        );

      // 2. Isothermal Piston — Cute 3D cylinder with bouncing gas orbs
      case 'gear-piston':
        return (
          <>
            <defs>
              <linearGradient id="col-pis-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="100%" stopColor="#7DD3FC" />
              </linearGradient>
            </defs>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#BAE6FD" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
            <rect x="18" y="21" width="28" height="29" rx="6" fill="url(#col-pis-g)" stroke="#0369A1" strokeWidth="2.2" />
            <rect x="30" y="9" width="4" height="14" rx="2" fill="#64748B" />
            <rect x="23" y="8" width="18" height="4.5" rx="2.2" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
            <rect x="19" y="22" width="26" height="5" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
            <circle cx="26" cy="36" r="3" fill="#FB7185" />
            <circle cx="38" cy="34" r="2.6" fill="#F59E0B" />
            <circle cx="32" cy="43" r="2.8" fill="#14B8A6" />
            <path d="M22 29V46" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          </>
        );

      // 3. Bomb Calorimeter — Cute insulated chamber with thermometer & mini flame
      case 'gear-calorimeter':
        return (
          <>
            <defs>
              <linearGradient id="col-cal-b" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDA4AF" />
                <stop offset="100%" stopColor="#E11D48" />
              </linearGradient>
            </defs>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FECDD3" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
            <rect x="16" y="19" width="32" height="31" rx="8" fill="url(#col-cal-b)" stroke="#9F1239" strokeWidth="2.2" />
            <rect x="14" y="15" width="36" height="7" rx="3.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            {/* Thermometer */}
            <rect x="41" y="7" width="4.5" height="17" rx="2.2" fill="#FFF" stroke="#475569" strokeWidth="1.5" />
            <circle cx="43.2" cy="23" r="3.5" fill="#F59E0B" stroke="#9A3412" strokeWidth="1.4" />
            {/* Cute Flame Emblem + Eyes */}
            <path d="M32 27C35 31 37 33.5 37 37C37 40 34.8 42.5 32 42.5C29.2 42.5 27 40 27 37C27 33.5 29 31 32 27Z" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="24" cy="33" r="1.8" fill="#FFF" />
            <circle cx="40" cy="33" r="1.8" fill="#FFF" />
          </>
        );

      // 4. Dynamic Balance — Cute emerald equilibrium scale with dual flasks
      case 'disc-lechatelier':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#A7F3D0" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
            <path d="M32 13V47M22 47H42" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
            <path d="M15 20H49" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="32" cy="19.5" r="3.5" fill="#F59E0B" stroke="#065F46" strokeWidth="1.6" />
            {/* Left Pan & Orb */}
            <path d="M17 21L13 33H21L17 21Z" stroke="#059669" strokeWidth="1.6" fill="none" />
            <circle cx="17" cy="35" r="5.5" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
            {/* Right Pan & Orb */}
            <path d="M47 21L43 33H51L47 21Z" stroke="#059669" strokeWidth="1.6" fill="none" />
            <circle cx="47" cy="35" r="5.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <circle cx="15.5" cy="33.5" r="1.3" fill="#FFF" />
            <circle cx="45.5" cy="33.5" r="1.3" fill="#FFF" />
          </>
        );

      // 5. Copper — Cute 3D shiny bronze-copper battery/cathode nugget
      case 'el-copper':
        return (
          <>
            <defs>
              <linearGradient id="col-cu" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FED7AA" />
                <stop offset="50%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
            </defs>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FED7AA" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
            <rect x="18" y="15" width="28" height="34" rx="8" fill="url(#col-cu)" stroke="#7C2D12" strokeWidth="2.2" />
            <rect x="26" y="10" width="12" height="6" rx="2.5" fill="#FACC15" stroke="#9A3412" strokeWidth="1.6" />
            <path d="M34 23L27 33H33L30 42L38 31H32L34 23Z" fill="#FEF08A" stroke="#7C2D12" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M22 20V42" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
          </>
        );

      // 6. Precision Burette — Cute glass column with pink endpoint drop
      case 'gear-burette':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#BAE6FD" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
            <rect x="27" y="9" width="10" height="29" rx="3" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <rect x="28.5" y="19" width="7" height="18" fill="#FB7185" opacity="0.85" />
            <line x1="28" y1="15" x2="32" y2="15" stroke="#0369A1" strokeWidth="1.4" />
            <line x1="28" y1="22" x2="32" y2="22" stroke="#0369A1" strokeWidth="1.4" />
            <line x1="28" y1="29" x2="32" y2="29" stroke="#0369A1" strokeWidth="1.4" />
            {/* Stopcock Valve */}
            <rect x="23" y="37" width="18" height="4.5" rx="2.2" fill="#0D9488" stroke="#0F2A2A" strokeWidth="1.4" />
            <path d="M30 41.5H34L32.8 46H31.2Z" fill="#0369A1" />
            {/* Cute Falling Drop */}
            <path d="M32 47C32 47 36 51 36 53C36 55.2 34.2 56.5 32 56.5C29.8 56.5 28 55.2 28 53C28 51 32 47 32 47Z" fill="#FB7185" stroke="#BE123C" strokeWidth="1.4" />
          </>
        );

      // 7. Gold — Cute 3D Golden FCC Crystal Cube
      case 'el-gold':
        return (
          <>
            <defs>
              <linearGradient id="col-au" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="55%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FDE68A" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="2" />
            {/* 3D Isometric Cube */}
            <polygon points="32,12 49,21 32,30 15,21" fill="#FEF08A" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="15,21 32,30 32,49 15,40" fill="url(#col-au)" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="49,21 32,30 32,49 49,40" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            {/* FCC Lattice Nodes */}
            <circle cx="32" cy="12" r="2.6" fill="#FFF" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="15" cy="21" r="2.6" fill="#FFF" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="49" cy="21" r="2.6" fill="#FFF" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="32" cy="30" r="2.8" fill="#FFF" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="23.5" cy="35" r="2.4" fill="#FEF9C3" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="40.5" cy="35" r="2.4" fill="#FEF9C3" stroke="#B45309" strokeWidth="1.2" />
          </>
        );

      // 8. Uranium — Cute glowing emerald-teal atomic trefoil orb
      case 'el-uranium':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#A7F3D0" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#ECFDF5" stroke="#34D399" strokeWidth="2" />
            <circle cx="32" cy="30" r="18" fill="#059669" stroke="#064E3B" strokeWidth="2.2" />
            <path d="M32 30L24 17A14 14 0 0 1 40 17Z" fill="#A7F3D0" />
            <path d="M32 30L46 32A14 14 0 0 1 38 43Z" fill="#A7F3D0" />
            <path d="M32 30L26 43A14 14 0 0 1 18 32Z" fill="#A7F3D0" />
            <circle cx="32" cy="30" r="5" fill="#FACC15" stroke="#064E3B" strokeWidth="2" />
            <circle cx="24" cy="14" r="2.2" fill="#6EE7B7" />
            <circle cx="49" cy="43" r="2.2" fill="#6EE7B7" />
          </>
        );

      // 9. Aromatic Ring — Cute 3D Benzene Hexagon with glowing delocalized ring
      case 'disc-benzene':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#DDD6FE" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="2" />
            <polygon
              points="32,11 48,20.5 48,39.5 32,49 16,39.5 16,20.5"
              fill="#EDE9FE"
              stroke="#7C3AED"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="30" r="9.5" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="2.5" strokeDasharray="4 2.5" />
            <circle cx="32" cy="11" r="2.7" fill="#EC4899" />
            <circle cx="48" cy="20.5" r="2.7" fill="#38BDF8" />
            <circle cx="48" cy="39.5" r="2.7" fill="#EC4899" />
            <circle cx="32" cy="49" r="2.7" fill="#38BDF8" />
            <circle cx="16" cy="39.5" r="2.7" fill="#EC4899" />
            <circle cx="16" cy="20.5" r="2.7" fill="#38BDF8" />
          </>
        );

      // 10. Splash Goggles & Hood — Cute 3D safety goggles
      case 'gear-goggles':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#99F6E4" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="2" />
            <path d="M10 27H16M48 27H54" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M14 23C14 19 18 17 24 17H40C46 17 50 19 50 23V35C50 40 46 43 41 43C36 43 34.5 37 32 37C29.5 37 28 43 23 43C18 43 14 40 14 35V23Z"
              fill="#FFFFFF"
              stroke="#0F766E"
              strokeWidth="2.5"
            />
            <rect x="17" y="21" width="12" height="16" rx="5" fill="#38BDF8" opacity="0.82" />
            <rect x="35" y="21" width="12" height="16" rx="5" fill="#2DD4BF" opacity="0.82" />
            <path d="M19 25L23 22M37 25L41 22" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="23" cy="29" r="1.5" fill="#0F2A2A" />
            <circle cx="41" cy="29" r="1.5" fill="#0F2A2A" />
          </>
        );

      // 11. Analytical Balance — Cute 3D lab scale with miniature flask
      case 'disc-si-scale':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#BAE6FD" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
            <rect x="12" y="36" width="40" height="14" rx="5" fill="#0284C7" stroke="#075985" strokeWidth="2" />
            <rect x="20" y="40" width="24" height="6" rx="2" fill="#BAE6FD" />
            <rect x="17" y="32" width="30" height="4" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
            <path d="M29 14H35V20L40 29C40.7 30.2 39.8 32 38.3 32H25.7C24.2 32 23.3 30.2 24 29L29 20V14Z" fill="#2DD4BF" stroke="#0F766E" strokeWidth="1.8" />
            <circle cx="32" cy="11" r="2" fill="#FB7185" />
          </>
        );

      // 12. Schrödinger Orbital — Cute 3D quantum orbital lobes + glowing core
      case 'disc-quantum':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#C7D2FE" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="2" />
            <ellipse cx="32" cy="18" rx="7.5" ry="10.5" fill="#818CF8" stroke="#4338CA" strokeWidth="2" />
            <ellipse cx="32" cy="42" rx="7.5" ry="10.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
            <ellipse cx="32" cy="30" rx="19" ry="6.5" fill="none" stroke="#F472B6" strokeWidth="2.2" transform="rotate(-22 32 30)" />
            <circle cx="32" cy="30" r="4.5" fill="#FACC15" stroke="#4338CA" strokeWidth="1.8" />
            <circle cx="17" cy="23" r="2.8" fill="#EC4899" stroke="#FFF" strokeWidth="1" />
          </>
        );

      // 13. Tetrahedral Core — Cute 3D VSEPR tetrahedral molecule
      case 'el-sodium':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FED7AA" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
            <line x1="32" y1="31" x2="32" y2="14" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="32" y1="31" x2="17" y2="41" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="32" y1="31" x2="47" y2="41" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="32" y1="31" x2="35" y2="47" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="32" cy="13" r="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <circle cx="16" cy="41" r="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <circle cx="48" cy="41" r="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <circle cx="35" cy="47" r="4.3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.6" />
            <circle cx="32" cy="31" r="8" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
            <circle cx="29.5" cy="30" r="1.5" fill="#FFF" />
            <circle cx="34.5" cy="30" r="1.5" fill="#FFF" />
          </>
        );

      // 14. Limiting Yield Flask — Cute round-bottom flask with bubbly yield stars
      case 'disc-stoich':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FBCFE8" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FDF2F8" stroke="#F9A8D4" strokeWidth="2" />
            <rect x="27" y="10" width="10" height="12" rx="2" fill="#FFF" stroke="#BE185D" strokeWidth="2" />
            <circle cx="32" cy="35" r="15" fill="#FFF" stroke="#BE185D" strokeWidth="2.2" />
            <path d="M18.5 36Q25 32 32 36Q39 40 45.5 36A14 14 0 0 1 18.5 36Z" fill="#EC4899" />
            <circle cx="27" cy="38" r="1.7" fill="#FFF" />
            <circle cx="37" cy="38" r="1.7" fill="#FFF" />
            <path d="M29.5 41.5Q32 43.5 34.5 41.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="23" cy="14" r="2.6" fill="#FACC15" />
            <circle cx="42" cy="17" r="2.2" fill="#38BDF8" />
          </>
        );

      // 15. Oxygen — Cute twin-bond O=O diatomic smiling pair
      case 'el-oxygen':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#99F6E4" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0FDFA" stroke="#2DD4BF" strokeWidth="2" />
            <line x1="23" y1="27" x2="41" y2="27" stroke="#0F766E" strokeWidth="2.6" />
            <line x1="23" y1="33" x2="41" y2="33" stroke="#0F766E" strokeWidth="2.6" />
            <circle cx="21" cy="30" r="10.5" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
            <circle cx="43" cy="30" r="10.5" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
            <ellipse cx="17.5" cy="24" rx="2.6" ry="1.5" transform="rotate(-25 17.5 24)" fill="#FFF" opacity="0.65" />
            <ellipse cx="39.5" cy="24" rx="2.6" ry="1.5" transform="rotate(-25 39.5 24)" fill="#FFF" opacity="0.65" />
            <circle cx="19" cy="30" r="1.4" fill="#FFF" />
            <circle cx="23" cy="30" r="1.4" fill="#FFF" />
            <circle cx="41" cy="30" r="1.4" fill="#FFF" />
            <circle cx="45" cy="30" r="1.4" fill="#FFF" />
          </>
        );

      // 16. Avogadro Constant — Cute 3D volumetric flask overflowing with golden mole sparkles
      case 'disc-avogadro':
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#99F6E4" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2" />
            <rect x="28" y="10" width="8" height="17" rx="2" fill="#FFF" stroke="#0F766E" strokeWidth="2" />
            <circle cx="32" cy="38" r="13" fill="#0D9488" stroke="#0F766E" strokeWidth="2.2" />
            <ellipse cx="26.5" cy="32" rx="3.2" ry="2" transform="rotate(-30 26.5 32)" fill="#FFF" opacity="0.6" />
            <circle cx="19" cy="16" r="2.8" fill="#FACC15" />
            <circle cx="45" cy="16" r="2.8" fill="#FB7185" />
            <circle cx="47" cy="26" r="2.2" fill="#38BDF8" />
            <circle cx="28" cy="38" r="1.8" fill="#FFF" />
            <circle cx="36" cy="38" r="1.8" fill="#FFF" />
            <path d="M30 41.5Q32 43.5 34 41.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" />
          </>
        );

      // 17. Lab Streak Trophy — Cute 3D Golden Trophy Cup with Star
      case 'disc-streak':
      default:
        return (
          <>
            <rect x="4" y="6" width="56" height="54" rx="16" fill="#FDE68A" />
            <rect x="4" y="3" width="56" height="54" rx="16" fill="#FFFBEB" stroke="#FBBF24" strokeWidth="2" />
            <path d="M18 16H46V27C46 35 40 40 32 40C24 40 18 35 18 27V16Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
            <path d="M18 19H12C12 26 15 29 19 29" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M46 19H52C52 26 49 29 45 29" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="29" y="40" width="6" height="6" fill="#D97706" />
            <rect x="22" y="45" width="20" height="5.5" rx="2.5" fill="#F59E0B" stroke="#9A3412" strokeWidth="1.8" />
            <path d="M32 21L34.1 25.4L39 26.1L35.5 29.5L36.3 34.4L32 32.1L27.7 34.4L28.5 29.5L25 26.1L29.9 25.4Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.4" />
          </>
        );
    }
  };

  return (
    <div
      className={`relative shrink-0 inline-flex items-center justify-center ${
        unlocked ? '' : 'grayscale opacity-65'
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        {renderArt()}
      </svg>
      {!unlocked && (
        <span
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-700 border-2 border-white flex items-center justify-center shadow-xs"
          aria-hidden="true"
        >
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <rect x="3" y="7" width="10" height="7" rx="2" fill="#FFF" />
            <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      )}
    </div>
  );
};
