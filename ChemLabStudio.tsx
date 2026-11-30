import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  Beaker,
  CheckCircle2,
  Gamepad2,
  Gauge,
  Printer,
  RotateCcw,
  Scale,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { CHEMISTRY_TOPICS } from '../data/chemistryTopics';
import { R_GAS_J, R_GAS_L_ATM } from '../data/chemistryFormulas';
import { useGame } from '../context/GameContext';
import { playClickPop, playErrorThud, playSuccessChime } from '../utils/soundFx';
import { ChemText } from './ChemText';

type StudioTab = 'bonding' | 'titration' | 'gas-chamber' | 'stoichiometry' | 'report';
type BondingMode = 'builder' | 'challenge';
type AnalyteType = 'hcl' | 'ch3cooh' | 'nh3';
type IndicatorType = 'phenolphthalein' | 'bromothymol' | 'methyl-orange' | 'universal';

// ==================== BONDING & VSEPR DATA ====================

interface VseprSpec {
  key: string;
  steric: number;
  lonePairs: number;
  electronGeometry: string;
  molecularGeometry: string;
  hybridization: string;
  bondAngle: string;
  example: string;
  netPolar: 'Nonpolar (symmetric)' | 'Polar (net dipole)';
  summary: string;
}

const VSEPR_SPECS: VseprSpec[] = [
  {
    key: '2-0',
    steric: 2,
    lonePairs: 0,
    electronGeometry: 'Linear',
    molecularGeometry: 'Linear',
    hybridization: 'sp',
    bondAngle: '180°',
    example: 'CO_{2}, BeCl_{2}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Two bonding domains repel to opposite 180° sides so identical bond dipoles cancel.',
  },
  {
    key: '3-0',
    steric: 3,
    lonePairs: 0,
    electronGeometry: 'Trigonal Planar',
    molecularGeometry: 'Trigonal Planar',
    hybridization: 'sp^{2}',
    bondAngle: '120°',
    example: 'BF_{3}, SO_{3}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Three flat 120° domains sit in one plane; identical outer atoms cancel symmetrically.',
  },
  {
    key: '3-1',
    steric: 3,
    lonePairs: 1,
    electronGeometry: 'Trigonal Planar',
    molecularGeometry: 'Bent (V-shaped)',
    hybridization: 'sp^{2}',
    bondAngle: '< 120° (~119°)',
    example: 'SO_{2}, O_{3}',
    netPolar: 'Polar (net dipole)',
    summary: 'One lone pair compresses the bonding angle slightly below 120° and breaks symmetry.',
  },
  {
    key: '4-0',
    steric: 4,
    lonePairs: 0,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Tetrahedral',
    hybridization: 'sp^{3}',
    bondAngle: '109.5°',
    example: 'CH_{4}, CCl_{4}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Four symmetric 3D corners maximize separation at 109.5°.',
  },
  {
    key: '4-1',
    steric: 4,
    lonePairs: 1,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Trigonal Pyramidal',
    hybridization: 'sp^{3}',
    bondAngle: '~107°',
    example: 'NH_{3}, PCl_{3}',
    netPolar: 'Polar (net dipole)',
    summary: 'One top lone pair pushes the three basal bonds downward to ~107°, creating a strong dipole.',
  },
  {
    key: '4-2',
    steric: 4,
    lonePairs: 2,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Bent',
    hybridization: 'sp^{3}',
    bondAngle: '~104.5°',
    example: 'H_{2}O, OF_{2}',
    netPolar: 'Polar (net dipole)',
    summary: 'Two lone pairs exert extra repulsion, squeezing the H–O–H bond angle to 104.5°.',
  },
  {
    key: '5-0',
    steric: 5,
    lonePairs: 0,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'Trigonal Bipyramidal',
    hybridization: 'sp^{3}d',
    bondAngle: '90° & 120°',
    example: 'PCl_{5}, PF_{5}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Two axial bonds (180° apart) and three equatorial bonds (120° apart) balance evenly.',
  },
  {
    key: '5-1',
    steric: 5,
    lonePairs: 1,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'Seesaw',
    hybridization: 'sp^{3}d',
    bondAngle: '< 90°, < 120°',
    example: 'SF_{4}',
    netPolar: 'Polar (net dipole)',
    summary: 'The lone pair occupies an equatorial site to minimize 90° repulsions, yielding a seesaw shape.',
  },
  {
    key: '6-0',
    steric: 6,
    lonePairs: 0,
    electronGeometry: 'Octahedral',
    molecularGeometry: 'Octahedral',
    hybridization: 'sp^{3}d^{2}',
    bondAngle: '90°',
    example: 'SF_{6}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Six orthogonal vertices at 90° cancel every opposite bond dipole.',
  },
  {
    key: '6-2',
    steric: 6,
    lonePairs: 2,
    electronGeometry: 'Octahedral',
    molecularGeometry: 'Square Planar',
    hybridization: 'sp^{3}d^{2}',
    bondAngle: '90°',
    example: 'XeF_{4}',
    netPolar: 'Nonpolar (symmetric)',
    summary: 'Two lone pairs sit trans (180° apart), leaving four fluorines in a symmetric flat square.',
  },
];

interface MoleculePreset {
  id: string;
  formula: string;
  name: string;
  vseprKey: string;
  centralSymbol: string;
  ligandSymbol: string;
  centralColor: string;
  ligandColor: string;
}

const MOLECULE_PRESETS: MoleculePreset[] = [
  { id: 'co2', formula: 'CO_{2}', name: 'Carbon Dioxide', vseprKey: '2-0', centralSymbol: 'C', ligandSymbol: 'O', centralColor: '#334155', ligandColor: '#FB7185' },
  { id: 'bf3', formula: 'BF_{3}', name: 'Boron Trifluoride', vseprKey: '3-0', centralSymbol: 'B', ligandSymbol: 'F', centralColor: '#F59E0B', ligandColor: '#14B8A6' },
  { id: 'so2', formula: 'SO_{2}', name: 'Sulfur Dioxide', vseprKey: '3-1', centralSymbol: 'S', ligandSymbol: 'O', centralColor: '#EAB308', ligandColor: '#FB7185' },
  { id: 'ch4', formula: 'CH_{4}', name: 'Methane', vseprKey: '4-0', centralSymbol: 'C', ligandSymbol: 'H', centralColor: '#334155', ligandColor: '#0EA5E9' },
  { id: 'nh3', formula: 'NH_{3}', name: 'Ammonia', vseprKey: '4-1', centralSymbol: 'N', ligandSymbol: 'H', centralColor: '#6366F1', ligandColor: '#0EA5E9' },
  { id: 'h2o', formula: 'H_{2}O', name: 'Water', vseprKey: '4-2', centralSymbol: 'O', ligandSymbol: 'H', centralColor: '#F43F5E', ligandColor: '#0EA5E9' },
  { id: 'pcl5', formula: 'PCl_{5}', name: 'Phosphorus Pentachloride', vseprKey: '5-0', centralSymbol: 'P', ligandSymbol: 'Cl', centralColor: '#F97316', ligandColor: '#10B981' },
  { id: 'sf4', formula: 'SF_{4}', name: 'Sulfur Tetrafluoride', vseprKey: '5-1', centralSymbol: 'S', ligandSymbol: 'F', centralColor: '#EAB308', ligandColor: '#14B8A6' },
  { id: 'sf6', formula: 'SF_{6}', name: 'Sulfur Hexafluoride', vseprKey: '6-0', centralSymbol: 'S', ligandSymbol: 'F', centralColor: '#EAB308', ligandColor: '#14B8A6' },
  { id: 'xef4', formula: 'XeF_{4}', name: 'Xenon Tetrafluoride', vseprKey: '6-2', centralSymbol: 'Xe', ligandSymbol: 'F', centralColor: '#8B5CF6', ligandColor: '#14B8A6' },
];

const PAULING_ELEMENTS: { symbol: string; name: string; chi: number; color: string }[] = [
  { symbol: 'Na', name: 'Sodium', chi: 0.93, color: '#8B5CF6' },
  { symbol: 'Mg', name: 'Magnesium', chi: 1.31, color: '#10B981' },
  { symbol: 'Al', name: 'Aluminum', chi: 1.61, color: '#64748B' },
  { symbol: 'H', name: 'Hydrogen', chi: 2.20, color: '#0EA5E9' },
  { symbol: 'P', name: 'Phosphorus', chi: 2.19, color: '#F97316' },
  { symbol: 'C', name: 'Carbon', chi: 2.55, color: '#334155' },
  { symbol: 'S', name: 'Sulfur', chi: 2.58, color: '#EAB308' },
  { symbol: 'Br', name: 'Bromine', chi: 2.96, color: '#B91C1C' },
  { symbol: 'N', name: 'Nitrogen', chi: 3.04, color: '#4F46E5' },
  { symbol: 'Cl', name: 'Chlorine', chi: 3.16, color: '#059669' },
  { symbol: 'O', name: 'Oxygen', chi: 3.44, color: '#F43F5E' },
  { symbol: 'F', name: 'Fluorine', chi: 3.98, color: '#0D9488' },
];

interface BondingChallengeRound {
  id: string;
  presetId: string;
  badge: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const BONDING_CHALLENGE_ROUNDS: BondingChallengeRound[] = [
  {
    id: 'bc-1',
    presetId: 'nh3',
    badge: 'VSEPR Geometry',
    prompt: 'Ammonia (NH_{3}) has 3 bonding pairs and 1 lone pair on nitrogen. What is its molecular geometry and bond angle?',
    options: [
      'Trigonal Pyramidal, ~107°',
      'Trigonal Planar, 120°',
      'Tetrahedral, 109.5°',
      'Bent, 104.5°',
    ],
    correctIndex: 0,
    explanation: 'Four electron domains give a tetrahedral electron geometry (sp^{3}), and 1 lone pair compresses the three N–H bonds into a Trigonal Pyramid at ~107°.',
  },
  {
    id: 'bc-2',
    presetId: 'co2',
    badge: 'Molecular Polarity',
    prompt: 'Each C=O bond in CO_{2} is strongly polar (Δχ = 0.89). Why is CO_{2} a nonpolar molecule overall?',
    options: [
      'Its 180° linear symmetry causes the two equal C=O bond dipoles to cancel',
      'Oxygen and carbon share zero valence electrons',
      'CO_{2} has sp^{3} bent hybridization',
      'Double bonds cannot carry partial charges',
    ],
    correctIndex: 0,
    explanation: 'In linear (sp) geometry, two equal bond vectors pointing 180° apart sum to a net dipole moment of zero.',
  },
  {
    id: 'bc-3',
    presetId: 'h2o',
    badge: 'Hybridization & Lone Pairs',
    prompt: 'Why is the H–O–H angle in water (104.5°) smaller than the ideal tetrahedral angle (109.5°)?',
    options: [
      'Two lone pairs on oxygen exert stronger repulsion than bonding pairs',
      'Hydrogen atoms attract each other covalently',
      'Oxygen uses sp^{2} hybridization in H_{2}O',
      'Water has steric number 2',
    ],
    correctIndex: 0,
    explanation: 'Lone-pair–lone-pair and lone-pair–bonding-pair repulsions occupy wider angular space, squeezing the bonding angle from 109.5° down to 104.5°.',
  },
  {
    id: 'bc-4',
    presetId: 'xef4',
    badge: 'Expanded Octet',
    prompt: 'XeF_{4} has 4 bonding pairs and 2 lone pairs (steric number 6). What is its molecular geometry?',
    options: [
      'Square Planar (90°)',
      'Tetrahedral (109.5°)',
      'Seesaw (< 120°)',
      'Octahedral (90°)',
    ],
    correctIndex: 0,
    explanation: 'With sp^{3}d^{2} octahedral electron geometry, the 2 lone pairs sit 180° apart (trans), leaving four F atoms in a Square Planar ring.',
  },
  {
    id: 'bc-5',
    presetId: 'bf3',
    badge: 'Hybridization',
    prompt: 'What is the central boron hybridization and electron geometry in BF_{3}?',
    options: [
      'sp^{2} · Trigonal Planar (120°)',
      'sp^{3} · Trigonal Pyramidal (107°)',
      'sp · Linear (180°)',
      'sp^{3}d · T-shaped (90°)',
    ],
    correctIndex: 0,
    explanation: 'Boron forms 3 sigma bonds with 0 lone pairs (3 electron domains), giving sp^{2} hybridization and a flat 120° Trigonal Planar shape.',
  },
  {
    id: 'bc-6',
    presetId: 'sf4',
    badge: 'Steric Number 5',
    prompt: 'In SF_{4} (4 bonds, 1 lone pair), where does the single lone pair sit to minimize 90° repulsion?',
    options: [
      'In an equatorial position (forming a Seesaw shape)',
      'In an axial position (forming a Trigonal Pyramid)',
      'Outside the valence shell as a π bond',
      'Between two fluorines at 180°',
    ],
    correctIndex: 0,
    explanation: 'An equatorial site has only two 90° neighbors instead of three, minimizing repulsion and producing a Seesaw molecular geometry.',
  },
  {
    id: 'bc-7',
    presetId: 'so2',
    badge: 'Formal Charge & Shape',
    prompt: 'For SO_{2} (bent, ~119°), what is the Pauling electronegativity difference Δχ between S (2.58) and O (3.44), and what bond type does it form?',
    options: [
      'Δχ = 0.86 · Polar Covalent',
      'Δχ = 0.12 · Nonpolar Covalent',
      'Δχ = 2.15 · Ionic',
      'Δχ = 0.00 · Metallic',
    ],
    correctIndex: 0,
    explanation: 'Δχ = |3.44 − 2.58| = 0.86, which falls squarely in the Polar Covalent range (0.4 ≤ Δχ < 1.7), and because SO_{2} is bent, it has a net molecular dipole.',
  },
  {
    id: 'bc-8',
    presetId: 'pcl5',
    badge: 'MO Bond Order & Symmetry',
    prompt: 'Consider O_{2} (10 bonding electrons n_{b}, 6 antibonding electrons n_{a}) vs PCl_{5}. What is the MO bond order of O_{2} using BO = (n_{b} − n_{a}) / 2?',
    options: ['2.0 (Double bond)', '1.0 (Single bond)', '2.5', '3.0 (Triple bond)'],
    correctIndex: 0,
    explanation: 'BO = (10 − 6) / 2 = 2.0, explaining oxygen’s double bond while having two unpaired π* electrons (paramagnetic)!',
  },
];

// 3D-shaded Molecule SVG renderer supporting every VSEPR key
const Molecule3DSVG: React.FC<{
  vseprKey: string;
  centralSymbol: string;
  ligandSymbol: string;
  centralColor: string;
  ligandColor: string;
}> = ({ vseprKey, centralSymbol, ligandSymbol, centralColor, ligandColor }) => {
  type NodePos = { x: number; y: number; depth: 'front' | 'back' | 'plane'; isLone?: boolean };

  const layoutMap: Record<string, NodePos[]> = {
    '2-0': [
      { x: 56, y: 110, depth: 'plane' },
      { x: 244, y: 110, depth: 'plane' },
    ],
    '3-0': [
      { x: 150, y: 36, depth: 'plane' },
      { x: 76, y: 162, depth: 'plane' },
      { x: 224, y: 162, depth: 'plane' },
    ],
    '3-1': [
      { x: 150, y: 42, depth: 'plane', isLone: true },
      { x: 78, y: 158, depth: 'plane' },
      { x: 222, y: 158, depth: 'plane' },
    ],
    '4-0': [
      { x: 150, y: 34, depth: 'plane' },
      { x: 72, y: 150, depth: 'front' },
      { x: 228, y: 148, depth: 'front' },
      { x: 194, y: 78, depth: 'back' },
    ],
    '4-1': [
      { x: 150, y: 40, depth: 'plane', isLone: true },
      { x: 74, y: 156, depth: 'front' },
      { x: 226, y: 156, depth: 'front' },
      { x: 192, y: 120, depth: 'back' },
    ],
    '4-2': [
      { x: 112, y: 48, depth: 'plane', isLone: true },
      { x: 188, y: 48, depth: 'back', isLone: true },
      { x: 80, y: 158, depth: 'front' },
      { x: 220, y: 158, depth: 'front' },
    ],
    '5-0': [
      { x: 150, y: 26, depth: 'plane' },
      { x: 150, y: 194, depth: 'plane' },
      { x: 64, y: 112, depth: 'front' },
      { x: 234, y: 116, depth: 'front' },
      { x: 204, y: 82, depth: 'back' },
    ],
    '5-1': [
      { x: 150, y: 26, depth: 'plane' },
      { x: 150, y: 194, depth: 'plane' },
      { x: 72, y: 112, depth: 'plane', isLone: true },
      { x: 232, y: 128, depth: 'front' },
      { x: 204, y: 80, depth: 'back' },
    ],
    '6-0': [
      { x: 150, y: 24, depth: 'plane' },
      { x: 150, y: 196, depth: 'plane' },
      { x: 74, y: 128, depth: 'front' },
      { x: 226, y: 128, depth: 'front' },
      { x: 96, y: 84, depth: 'back' },
      { x: 204, y: 84, depth: 'back' },
    ],
    '6-2': [
      { x: 150, y: 32, depth: 'plane', isLone: true },
      { x: 150, y: 188, depth: 'plane', isLone: true },
      { x: 72, y: 126, depth: 'front' },
      { x: 228, y: 126, depth: 'front' },
      { x: 98, y: 86, depth: 'back' },
      { x: 202, y: 86, depth: 'back' },
    ],
  };

  const cx = 150;
  const cy = 110;
  const nodes = layoutMap[vseprKey] || layoutMap['4-0'];

  const backNodes = nodes.filter((n) => n.depth === 'back');
  const planeNodes = nodes.filter((n) => n.depth === 'plane');
  const frontNodes = nodes.filter((n) => n.depth === 'front');

  const renderNode = (n: NodePos, idx: number) => {
    const r = n.depth === 'front' ? 21 : n.depth === 'back' ? 16 : 19;
    const dx = n.x - cx;
    const dy = n.y - cy;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

    if (n.isLone) {
      return (
        <g key={`lp-${idx}`} opacity={n.depth === 'back' ? 0.65 : 0.92}>
          <g transform={`translate(${(cx + n.x) / 2}, ${(cy + n.y) / 2}) rotate(${angle})`}>
            <ellipse cx="0" cy="-8" rx="18" ry="26" fill="url(#mol-lp-grad)" stroke="#8B5CF6" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="-5" cy="-14" r="3.4" fill="#6D28D9" />
            <circle cx="5" cy="-14" r="3.4" fill="#6D28D9" />
          </g>
        </g>
      );
    }

    return (
      <g key={`lig-${idx}`}>
        {/* 3D Bond Stick */}
        <line
          x1={cx}
          y1={cy}
          x2={n.x}
          y2={n.y}
          stroke={n.depth === 'back' ? '#94A3B8' : '#0F766E'}
          strokeWidth={n.depth === 'front' ? 7 : n.depth === 'back' ? 4.5 : 6}
          strokeDasharray={n.depth === 'back' ? '6 4' : undefined}
          strokeLinecap="round"
        />
        <line
          x1={cx}
          y1={cy}
          x2={n.x}
          y2={n.y}
          stroke="#CCFBF1"
          strokeWidth={1.6}
          strokeOpacity={n.depth === 'back' ? 0.35 : 0.7}
          strokeLinecap="round"
        />
        {/* 3D Ligand Sphere */}
        <circle cx={n.x} cy={n.y + 3} r={r} fill="#0F2A2A" opacity="0.14" />
        <circle cx={n.x} cy={n.y} r={r} fill={ligandColor} stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx={n.x - r * 0.32} cy={n.y - r * 0.34} r={r * 0.32} fill="#FFFFFF" opacity="0.48" />
        <text
          x={n.x}
          y={n.y + 4.5}
          textAnchor="middle"
          fontSize={r > 18 ? '13' : '11'}
          fontWeight="700"
          fill="#FFFFFF"
        >
          {ligandSymbol}
        </text>
      </g>
    );
  };

  return (
    <svg viewBox="0 0 300 220" className="w-full h-56 select-none" aria-label="3D molecular geometry diagram">
      <defs>
        <radialGradient id="mol-lp-grad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.65" />
        </radialGradient>
        <radialGradient id="mol-stage-bg" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAF7F5" />
        </radialGradient>
      </defs>
      <rect x="4" y="4" width="292" height="212" rx="18" fill="url(#mol-stage-bg)" />
      <ellipse cx="150" cy="202" rx="76" ry="9" fill="#0F766E" opacity="0.1" />

      {/* Back bonds/atoms */}
      {backNodes.map((n, i) => renderNode(n, i))}

      {/* Plane bonds/atoms */}
      {planeNodes.map((n, i) => renderNode(n, i + 10))}

      {/* Central Atom 3D Sphere */}
      <circle cx={cx} cy={cy + 4} r="27" fill="#0F2A2A" opacity="0.16" />
      <circle cx={cx} cy={cy} r="27" fill={centralColor} stroke="#FFFFFF" strokeWidth="3" />
      <circle cx={cx - 9} cy={cy - 9} r="8.5" fill="#FFFFFF" opacity="0.42" />
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">
        {centralSymbol}
      </text>

      {/* Front wedge bonds/atoms */}
      {frontNodes.map((n, i) => renderNode(n, i + 20))}
    </svg>
  );
};

// ==================== TITRATION SOLVER ====================

function computeTitrationPH(
  analyte: AnalyteType,
  cAnalyte: number,
  vAnalyteMl: number,
  cTitrant: number,
  vTitrantMl: number
): number {
  const va = vAnalyteMl / 1000;
  const vb = vTitrantMl / 1000;
  const vTot = va + vb;
  const nA = cAnalyte * va;
  const nB = cTitrant * vb;
  const Kw = 1e-14;

  if (analyte === 'hcl') {
    const diff = nA - nB;
    if (Math.abs(diff) < 1e-11) return 7.0;
    if (diff > 0) {
      const h = diff / vTot;
      return Math.max(0, Math.min(14, -Math.log10(h)));
    }
    const oh = -diff / vTot;
    return Math.max(0, Math.min(14, 14 + Math.log10(oh)));
  }

  if (analyte === 'ch3cooh') {
    const Ka = 1.75e-5;
    if (vb === 0) {
      const h = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * cAnalyte)) / 2;
      return -Math.log10(h);
    }
    if (nB < nA - 1e-9) {
      const cAcidLeft = (nA - nB) / vTot;
      const cSalt = nB / vTot;
      const bCoef = Ka + cSalt;
      const h = (-bCoef + Math.sqrt(bCoef * bCoef + 4 * Ka * cAcidLeft)) / 2;
      return Math.max(0, Math.min(14, -Math.log10(h)));
    }
    if (Math.abs(nB - nA) <= 1e-9) {
      const Kb = Kw / Ka;
      const cSalt = nA / vTot;
      const oh = (-Kb + Math.sqrt(Kb * Kb + 4 * Kb * cSalt)) / 2;
      return Math.max(0, Math.min(14, 14 + Math.log10(oh)));
    }
    const oh = (nB - nA) / vTot;
    return Math.max(0, Math.min(14, 14 + Math.log10(oh)));
  }

  const Kb = 1.76e-5;
  if (vb === 0) {
    const oh = (-Kb + Math.sqrt(Kb * Kb + 4 * Kb * cAnalyte)) / 2;
    return 14 + Math.log10(oh);
  }
  if (nB < nA - 1e-9) {
    const cBaseLeft = (nA - nB) / vTot;
    const cSalt = nB / vTot;
    const bCoef = Kb + cSalt;
    const oh = (-bCoef + Math.sqrt(bCoef * bCoef + 4 * Kb * cBaseLeft)) / 2;
    return Math.max(0, Math.min(14, 14 + Math.log10(oh)));
  }
  if (Math.abs(nB - nA) <= 1e-9) {
    const Ka = Kw / Kb;
    const cSalt = nA / vTot;
    const h = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * cSalt)) / 2;
    return Math.max(0, Math.min(14, -Math.log10(h)));
  }
  const h = (nB - nA) / vTot;
  return Math.max(0, Math.min(14, -Math.log10(h)));
}

function getIndicatorColor(indicator: IndicatorType, pH: number): { hex: string; label: string } {
  switch (indicator) {
    case 'phenolphthalein':
      if (pH < 8.2) return { hex: '#E0F7FA', label: 'Colorless (Acidic/Neutral)' };
      if (pH < 9.8) return { hex: '#F9A8D4', label: 'Faint Endpoint Pink' };
      return { hex: '#DB2777', label: 'Deep Magenta (Basic)' };
    case 'bromothymol':
      if (pH < 6.0) return { hex: '#FACC15', label: 'Yellow (Acidic)' };
      if (pH <= 7.6) return { hex: '#14B8A6', label: 'Teal-Green (Neutral Zone)' };
      return { hex: '#0284C7', label: 'Cobalt Blue (Basic)' };
    case 'methyl-orange':
      if (pH < 3.1) return { hex: '#EF4444', label: 'Crimson Red (Strong Acid)' };
      if (pH <= 4.4) return { hex: '#F97316', label: 'Orange Transition' };
      return { hex: '#FACC15', label: 'Golden Yellow' };
    case 'universal':
      if (pH < 3) return { hex: '#EF4444', label: 'Red (Strong Acid)' };
      if (pH < 5.5) return { hex: '#F59E0B', label: 'Orange-Amber (Weak Acid)' };
      if (pH < 6.7) return { hex: '#EAB308', label: 'Yellow-Green' };
      if (pH <= 7.4) return { hex: '#10B981', label: 'Emerald Neutral' };
      if (pH < 9.5) return { hex: '#0D9488', label: 'Teal (Weak Base)' };
      if (pH < 11.5) return { hex: '#2563EB', label: 'Indigo Blue' };
      return { hex: '#7C3AED', label: 'Violet (Strong Base)' };
  }
}

interface StoichPreset {
  id: string;
  name: string;
  equation: string;
  r1Name: string;
  r1Coef: number;
  r1MolarMass: number;
  r2Name: string;
  r2Coef: number;
  r2MolarMass: number;
  pName: string;
  pCoef: number;
  pMolarMass: number;
}

const STOICH_PRESETS: StoichPreset[] = [
  {
    id: 'haber',
    name: 'Haber Ammonia Equilibrium',
    equation: 'N_{2} + 3H_{2} ⇌ 2NH_{3}',
    r1Name: 'N_{2}',
    r1Coef: 1,
    r1MolarMass: 28.014,
    r2Name: 'H_{2}',
    r2Coef: 3,
    r2MolarMass: 2.016,
    pName: 'NH_{3}',
    pCoef: 2,
    pMolarMass: 17.031,
  },
  {
    id: 'propane',
    name: 'Propane Combustion Thermochemistry',
    equation: 'C_{3}H_{8} + 5O_{2} → 3CO_{2} + 4H_{2}O',
    r1Name: 'C_{3}H_{8}',
    r1Coef: 1,
    r1MolarMass: 44.097,
    r2Name: 'O_{2}',
    r2Coef: 5,
    r2MolarMass: 31.998,
    pName: 'CO_{2}',
    pCoef: 3,
    pMolarMass: 44.009,
  },
  {
    id: 'thermite',
    name: 'Thermite Redox Reduction',
    equation: 'Fe_{2}O_{3} + 2Al → 2Fe + Al_{2}O_{3}',
    r1Name: 'Fe_{2}O_{3}',
    r1Coef: 1,
    r1MolarMass: 159.69,
    r2Name: 'Al',
    r2Coef: 2,
    r2MolarMass: 26.982,
    pName: 'Fe',
    pCoef: 2,
    pMolarMass: 55.845,
  },
  {
    id: 'agcl',
    name: 'Silver Chloride Precipitation',
    equation: 'AgNO_{3} + NaCl → AgCl + NaNO_{3}',
    r1Name: 'AgNO_{3}',
    r1Coef: 1,
    r1MolarMass: 169.87,
    r2Name: 'NaCl',
    r2Coef: 1,
    r2MolarMass: 58.44,
    pName: 'AgCl',
    pCoef: 1,
    pMolarMass: 143.32,
  },
];

// ==================== MAIN COMPONENT ====================

export const ChemLabStudio: React.FC = () => {
  const { state, recordQuestionResult } = useGame();
  const [activeTab, setActiveTab] = useState<StudioTab>('bonding');

  // --- Bonding & Molecular Structure Game State ---
  const [bondingMode, setBondingMode] = useState<BondingMode>('builder');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('nh3');
  const [customVseprKey, setCustomVseprKey] = useState<string>('4-1');
  const [atomASymbol, setAtomASymbol] = useState<string>('H');
  const [atomBSymbol, setAtomBSymbol] = useState<string>('O');

  // Challenge game state
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [submittedRound, setSubmittedRound] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  const activePreset = MOLECULE_PRESETS.find((m) => m.id === selectedPresetId) || MOLECULE_PRESETS[0];
  const activeVsepr = VSEPR_SPECS.find((v) => v.key === customVseprKey) || VSEPR_SPECS[4];

  const atomA = PAULING_ELEMENTS.find((e) => e.symbol === atomASymbol) || PAULING_ELEMENTS[3];
  const atomB = PAULING_ELEMENTS.find((e) => e.symbol === atomBSymbol) || PAULING_ELEMENTS[10];
  const deltaChi = Math.abs(atomA.chi - atomB.chi);
  const bondClassification =
    deltaChi < 0.4
      ? { label: 'Nonpolar Covalent', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300' }
      : deltaChi < 1.7
      ? { label: 'Polar Covalent', badgeClass: 'bg-sky-100 text-sky-800 border-sky-300' }
      : { label: 'Ionic Transfer', badgeClass: 'bg-rose-100 text-rose-800 border-rose-300' };

  const activeRound = BONDING_CHALLENGE_ROUNDS[roundIdx];
  const roundPreset = MOLECULE_PRESETS.find((m) => m.id === activeRound.presetId) || MOLECULE_PRESETS[0];

  const handleSelectPreset = (preset: MoleculePreset) => {
    playClickPop();
    setSelectedPresetId(preset.id);
    setCustomVseprKey(preset.vseprKey);
  };

  const handleAnswerChallenge = (optIdx: number) => {
    if (submittedRound) return;
    setSelectedOpt(optIdx);
    setSubmittedRound(true);
    const isCorrect = optIdx === activeRound.correctIndex;
    recordQuestionResult('bonding-structure', isCorrect);
    if (isCorrect) {
      playSuccessChime();
      setGameScore((s) => s + 1);
      setGameStreak((st) => st + 1);
    } else {
      playErrorThud();
      setGameStreak(0);
    }
  };

  const handleNextChallenge = () => {
    playClickPop();
    if (roundIdx + 1 >= BONDING_CHALLENGE_ROUNDS.length) {
      setGameCompleted(true);
    } else {
      setRoundIdx((i) => i + 1);
      setSelectedOpt(null);
      setSubmittedRound(false);
    }
  };

  const handleRestartChallenge = () => {
    playClickPop();
    setRoundIdx(0);
    setSelectedOpt(null);
    setSubmittedRound(false);
    setGameScore(0);
    setGameStreak(0);
    setGameCompleted(false);
  };

  // --- Titration Lab State ---
  const [analyte, setAnalyte] = useState<AnalyteType>('ch3cooh');
  const [cAnalyte, setCAnalyte] = useState(0.10);
  const [vAnalyte, setVAnalyte] = useState(25);
  const [cTitrant, setCTitrant] = useState(0.10);
  const [vAdded, setVAdded] = useState(0);
  const [indicator, setIndicator] = useState<IndicatorType>('phenolphthalein');

  const currentPH = useMemo(
    () => computeTitrationPH(analyte, cAnalyte, vAnalyte, cTitrant, vAdded),
    [analyte, cAnalyte, vAnalyte, cTitrant, vAdded]
  );

  const eqVolume = (cAnalyte * vAnalyte) / cTitrant;
  const eqPH = useMemo(
    () => computeTitrationPH(analyte, cAnalyte, vAnalyte, cTitrant, eqVolume),
    [analyte, cAnalyte, vAnalyte, cTitrant, eqVolume]
  );

  const indicatorStyle = getIndicatorColor(indicator, currentPH);

  const curvePoints = useMemo(() => {
    const pts: { v: number; pH: number }[] = [];
    for (let v = 0; v <= 50; v += 0.5) {
      pts.push({ v, pH: computeTitrationPH(analyte, cAnalyte, vAnalyte, cTitrant, v) });
    }
    return pts;
  }, [analyte, cAnalyte, vAnalyte, cTitrant]);

  // --- Gas Piston Chamber State ---
  const [gasTemp, setGasTemp] = useState(300);
  const [gasVol, setGasVol] = useState(5.0);
  const [gasMoles, setGasMoles] = useState(1.0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const gasPressure = (gasMoles * R_GAS_L_ATM * gasTemp) / gasVol;
  const urmsN2 = Math.sqrt((3 * R_GAS_J * gasTemp) / 0.028014);
  const avgKE = 1.5 * R_GAS_J * gasTemp;

  useEffect(() => {
    if (activeTab !== 'gas-chamber') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.round(gasMoles * 18);
    const particles = Array.from({ length: count }, () => ({
      x: 20 + Math.random() * 260,
      y: 60 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      r: 4,
    }));

    let animId = 0;
    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const chamberMaxH = h - 30;
      const chamberH = Math.max(48, (gasVol / 10) * chamberMaxH);
      const topY = h - 12 - chamberH;

      ctx.fillStyle = '#F0FDFA';
      ctx.fillRect(16, topY, w - 32, chamberH);
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 3;
      ctx.strokeRect(16, 12, w - 32, h - 24);

      ctx.fillStyle = '#0F766E';
      ctx.fillRect(16, topY - 12, w - 32, 12);
      ctx.fillStyle = '#115E59';
      ctx.fillRect(w / 2 - 8, 12, 16, Math.max(0, topY - 24));

      const speedScale = Math.sqrt(gasTemp / 300) * 2.2;

      for (const p of particles) {
        p.x += p.vx * speedScale;
        p.y += p.vy * speedScale;

        if (p.x < 22) {
          p.x = 22;
          p.vx = Math.abs(p.vx);
        } else if (p.x > w - 22) {
          p.x = w - 22;
          p.vx = -Math.abs(p.vx);
        }

        if (p.y < topY + 6) {
          p.y = topY + 6;
          p.vy = Math.abs(p.vy);
        } else if (p.y > h - 18) {
          p.y = h - 18;
          p.vy = -Math.abs(p.vy);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = gasTemp > 500 ? '#FB7185' : '#0D9488';
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [activeTab, gasTemp, gasVol, gasMoles]);

  // --- Reaction Yield Workbench State ---
  const [stoichId, setStoichId] = useState(STOICH_PRESETS[0].id);
  const [massR1, setMassR1] = useState('28');
  const [massR2, setMassR2] = useState('8');

  const activeStoich = STOICH_PRESETS.find((s) => s.id === stoichId) || STOICH_PRESETS[0];
  const stoichCalc = useMemo(() => {
    const m1 = Math.max(0, parseFloat(massR1) || 0);
    const m2 = Math.max(0, parseFloat(massR2) || 0);
    const n1 = m1 / activeStoich.r1MolarMass;
    const n2 = m2 / activeStoich.r2MolarMass;

    const batches1 = n1 / activeStoich.r1Coef;
    const batches2 = n2 / activeStoich.r2Coef;

    const limiting = batches1 <= batches2 ? activeStoich.r1Name : activeStoich.r2Name;
    const batchesUsed = Math.min(batches1, batches2);

    const excessLeftGrams =
      batches1 <= batches2
        ? (n2 - batchesUsed * activeStoich.r2Coef) * activeStoich.r2MolarMass
        : (n1 - batchesUsed * activeStoich.r1Coef) * activeStoich.r1MolarMass;

    const excessName = batches1 <= batches2 ? activeStoich.r2Name : activeStoich.r1Name;
    const yieldGrams = batchesUsed * activeStoich.pCoef * activeStoich.pMolarMass;

    const totalReactantFormulaMass =
      activeStoich.r1Coef * activeStoich.r1MolarMass + activeStoich.r2Coef * activeStoich.r2MolarMass;
    const desiredFormulaMass = activeStoich.pCoef * activeStoich.pMolarMass;
    const atomEconomy = (desiredFormulaMass / totalReactantFormulaMass) * 100;

    return { n1, n2, limiting, excessName, excessLeftGrams, yieldGrams, atomEconomy };
  }, [activeStoich, massR1, massR2]);

  // --- Mastery Analytics (Strictly 9 Active Modules) ---
  const masteryRows = useMemo(() => {
    return CHEMISTRY_TOPICS.map((t) => {
      const stat = state.topicStats[t.id] || { attempted: 0, correct: 0 };
      const cleared = t.levels.filter((l) => !!state.completedLevels[`${t.id}:${l.levelNumber}`]).length;
      const accuracy = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : null;
      return {
        id: t.id,
        moduleTag: t.moduleTag,
        title: t.title,
        cleared,
        totalLevels: t.levels.length,
        attempted: stat.attempted,
        accuracy,
      };
    });
  }, [state.topicStats, state.completedLevels]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Studio Header & Workbench Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2A2A] tracking-tight">
            ChemEaset Virtual Lab &amp; Bonding Studio
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Build 3D VSEPR molecules, play bonding challenges, run live titrations, simulate kinetic gases, and export module reports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-2xl border-2 border-[var(--ce-border)] shadow-xs self-start">
          {[
            { id: 'bonding' as const, label: 'Bonding & VSEPR Game', icon: <Atom className="w-4 h-4 text-violet-600" /> },
            { id: 'titration' as const, label: 'Titration Lab', icon: <Beaker className="w-4 h-4 text-rose-500" /> },
            { id: 'gas-chamber' as const, label: 'Gas Piston', icon: <Gauge className="w-4 h-4 text-sky-500" /> },
            { id: 'stoichiometry' as const, label: 'Reaction Yield', icon: <Scale className="w-4 h-4 text-amber-500" /> },
            { id: 'report' as const, label: 'Mastery Report', icon: <TrendingUp className="w-4 h-4 text-emerald-600" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playClickPop();
                setActiveTab(tab.id);
              }}
              className={`ce-pop-hover inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap min-h-[40px] ${
                activeTab === tab.id
                  ? 'bg-[var(--ce-primary)] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2A2A] hover:bg-teal-50/70'
              }`}
            >
              {React.cloneElement(tab.icon, {
                className: `w-4 h-4 ${activeTab === tab.id ? 'text-white' : ''}`,
              })}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 1. BONDING & MOLECULAR STRUCTURE INTERACTIVE GAME */}
      {activeTab === 'bonding' && (
        <div className="space-y-5">
          {/* Sub-mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 ce-card-3d rounded-2xl p-4 bg-gradient-to-r from-white via-[#F4FAFA] to-violet-50/60">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-teal-500 text-white flex items-center justify-center shadow-sm">
                <Atom className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0F2A2A]">
                  Bonding &amp; Molecular Structure Interactive Studio
                </h2>
                <p className="text-xs text-slate-600">
                  Explore 3D VSEPR geometries, Pauling bond polarity (Δχ), hybridization, and test your speed in Challenge Mode.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickPop();
                  setBondingMode('builder');
                }}
                className={`ce-btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer min-h-[40px] ${
                  bondingMode === 'builder'
                    ? 'bg-[var(--ce-primary)] text-white'
                    : 'bg-white text-[#0F2A2A] border border-teal-200'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>3D VSEPR &amp; Polarity Lab</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickPop();
                  setBondingMode('challenge');
                }}
                className={`ce-btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer min-h-[40px] ${
                  bondingMode === 'challenge'
                    ? 'bg-gradient-to-r from-violet-600 to-rose-500 text-white'
                    : 'bg-white text-[#0F2A2A] border border-violet-200'
                }`}
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Bonding Challenge Game</span>
              </button>
            </div>
          </div>

          {bondingMode === 'builder' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left 7 cols: 3D Geometry Canvas + Molecule Preset Buttons */}
              <div className="lg:col-span-7 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-violet-100 text-violet-700">
                      3D VSEPR Visualizer
                    </span>
                    <h3 className="text-xl font-bold text-[#0F2A2A] mt-1">
                      {activeVsepr.molecularGeometry} · <ChemText text={activePreset.formula} /> ({activePreset.name})
                    </h3>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-[11px] text-slate-500">Ideal Bond Angle</div>
                    <div className="text-xl font-bold text-[var(--ce-primary)]">{activeVsepr.bondAngle}</div>
                  </div>
                </div>

                {/* Molecule Preset Selector */}
                <div>
                  <div className="text-xs font-semibold text-slate-600 mb-2">Pick a Real Molecule Preset:</div>
                  <div className="flex flex-wrap gap-2">
                    {MOLECULE_PRESETS.map((preset) => {
                      const active = selectedPresetId === preset.id && customVseprKey === preset.vseprKey;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectPreset(preset)}
                          className={`ce-pop-hover px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer min-h-[36px] ${
                            active
                              ? 'bg-[#0D9488] border-[#0D9488] text-white shadow-xs'
                              : 'bg-[#F4FAFA] border-teal-200 text-[#0F2A2A] hover:bg-teal-50'
                          }`}
                        >
                          <ChemText text={preset.formula} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3D SVG Canvas */}
                <div className="rounded-2xl border border-teal-100 bg-[#F4FAFA] p-3">
                  <Molecule3DSVG
                    vseprKey={activeVsepr.key}
                    centralSymbol={activePreset.centralSymbol}
                    ligandSymbol={activePreset.ligandSymbol}
                    centralColor={activePreset.centralColor}
                    ligandColor={activePreset.ligandColor}
                  />
                </div>

                {/* Readout Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Electron Domains</div>
                    <div className="text-sm font-bold text-[#0F2A2A] mt-0.5">
                      {activeVsepr.steric} ({activeVsepr.steric - activeVsepr.lonePairs} BP, {activeVsepr.lonePairs} LP)
                    </div>
                  </div>
                  <div className="rounded-2xl bg-violet-50 border border-violet-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Hybridization</div>
                    <div className="text-sm font-bold text-violet-700 mt-0.5 font-mono">
                      <ChemText text={activeVsepr.hybridization} />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Electron Geometry</div>
                    <div className="text-sm font-bold text-sky-800 mt-0.5">{activeVsepr.electronGeometry}</div>
                  </div>
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Net Polarity</div>
                    <div className="text-xs font-bold text-amber-800 mt-1">{activeVsepr.netPolar}</div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-teal-100 p-3.5 text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-[#0F766E]">Structural Insight: </span>
                  <ChemText text={activeVsepr.summary} /> Examples: <ChemText text={activeVsepr.example} />
                </div>
              </div>

              {/* Right 5 cols: Custom Domain Switcher + Pauling Delta-Chi Tester */}
              <div className="lg:col-span-5 space-y-5">
                {/* Custom VSEPR Geometry Selector */}
                <div className="ce-card-3d rounded-3xl p-5 space-y-3">
                  <h3 className="text-base font-bold text-[#0F2A2A]">Explore All VSEPR Shapes</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {VSEPR_SPECS.map((spec) => (
                      <button
                        key={spec.key}
                        type="button"
                        onClick={() => {
                          playClickPop();
                          setCustomVseprKey(spec.key);
                          const match = MOLECULE_PRESETS.find((m) => m.vseprKey === spec.key);
                          if (match) setSelectedPresetId(match.id);
                        }}
                        className={`ce-pop-hover text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer ${
                          customVseprKey === spec.key
                            ? 'bg-teal-50 border-[#0D9488] ring-2 ring-[#0D9488]/20'
                            : 'bg-[#F4FAFA] border-teal-100 hover:bg-teal-50/50'
                        }`}
                      >
                        <div className="font-bold text-[#0F2A2A] truncate">{spec.molecularGeometry}</div>
                        <div className="text-[11px] text-slate-500">
                          {spec.steric} domains · {spec.lonePairs} LP · <ChemText text={spec.hybridization} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pauling Bond Polarity Tester */}
                <div className="ce-card-3d rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F2A2A]">Pauling Bond Polarity (Δχ) Tester</h3>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${bondClassification.badgeClass}`}>
                      {bondClassification.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Atom A</label>
                      <select
                        value={atomASymbol}
                        onChange={(e) => {
                          playClickPop();
                          setAtomASymbol(e.target.value);
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-teal-200 bg-[#F4FAFA] text-xs font-semibold text-[#0F2A2A] min-h-[40px]"
                      >
                        {PAULING_ELEMENTS.map((el) => (
                          <option key={el.symbol} value={el.symbol}>
                            {el.symbol} — {el.name} (χ = {el.chi.toFixed(2)})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Atom B</label>
                      <select
                        value={atomBSymbol}
                        onChange={(e) => {
                          playClickPop();
                          setAtomBSymbol(e.target.value);
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-teal-200 bg-[#F4FAFA] text-xs font-semibold text-[#0F2A2A] min-h-[40px]"
                      >
                        {PAULING_ELEMENTS.map((el) => (
                          <option key={el.symbol} value={el.symbol}>
                            {el.symbol} — {el.name} (χ = {el.chi.toFixed(2)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Animated Bond Dipole Diagram */}
                  <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md border-2 border-white"
                          style={{ backgroundColor: atomA.color }}
                        >
                          {atomA.symbol}
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-600 mt-1">
                          {deltaChi >= 0.4 ? (atomA.chi < atomB.chi ? 'δ⁺' : atomA.chi > atomB.chi ? 'δ⁻' : 'neutral') : 'neutral'}
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col items-center">
                        <div className="text-xs font-mono font-bold text-[#0F766E] tabular-nums">
                          Δχ = {deltaChi.toFixed(2)}
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden my-1.5">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.min(100, (deltaChi / 3.1) * 100)}%`,
                              background:
                                deltaChi < 0.4 ? '#10B981' : deltaChi < 1.7 ? '#0EA5E9' : '#FB7185',
                            }}
                          />
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500">
                          {deltaChi < 0.01
                            ? 'Equal electron sharing'
                            : atomA.chi < atomB.chi
                            ? `Dipole shifts → ${atomB.symbol}`
                            : `Dipole shifts ← ${atomA.symbol}`}
                        </div>
                      </div>

                      <div className="flex flex-col items-center">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md border-2 border-white"
                          style={{ backgroundColor: atomB.color }}
                        >
                          {atomB.symbol}
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-600 mt-1">
                          {deltaChi >= 0.4 ? (atomB.chi < atomA.chi ? 'δ⁺' : atomB.chi > atomA.chi ? 'δ⁻' : 'neutral') : 'neutral'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* BONDING CHALLENGE GAME */
            <div className="ce-card-3d rounded-3xl p-5 sm:p-7">
              {gameCompleted ? (
                <div className="text-center max-w-lg mx-auto py-6 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-teal-400 to-violet-500 text-white flex items-center justify-center shadow-lg">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F2A2A]">Bonding Arena Cleared!</h3>
                  <p className="text-sm text-slate-600">
                    You scored <span className="font-bold text-[#0F766E]">{gameScore}/{BONDING_CHALLENGE_ROUNDS.length}</span> on VSEPR shapes, polarity, hybridization, and MO bond order!
                  </p>
                  <button
                    type="button"
                    onClick={handleRestartChallenge}
                    className="ce-btn-3d inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[var(--ce-primary)] text-white font-bold text-sm cursor-pointer min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Again</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="px-2.5 py-1 rounded-lg bg-violet-100 text-violet-700">{activeRound.badge}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        Round {roundIdx + 1}/{BONDING_CHALLENGE_ROUNDS.length} · Score {gameScore} · Streak {gameStreak}
                      </span>
                    </div>
                    <div className="rounded-2xl border border-teal-100 bg-[#F4FAFA] p-3">
                      <Molecule3DSVG
                        vseprKey={roundPreset.vseprKey}
                        centralSymbol={roundPreset.centralSymbol}
                        ligandSymbol={roundPreset.ligandSymbol}
                        centralColor={roundPreset.centralColor}
                        ligandColor={roundPreset.ligandColor}
                      />
                      <div className="text-center text-xs font-bold text-[#0F766E] mt-1">
                        Target Molecule: <ChemText text={roundPreset.formula} /> ({roundPreset.name})
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F2A2A] leading-snug">
                      <ChemText text={activeRound.prompt} />
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeRound.options.map((opt, idx) => {
                        const isPicked = selectedOpt === idx;
                        const isRight = idx === activeRound.correctIndex;
                        let styleClass =
                          'bg-[#F4FAFA] border-teal-200 text-[#0F2A2A] hover:bg-teal-50';
                        if (submittedRound) {
                          if (isRight) {
                            styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200';
                          } else if (isPicked) {
                            styleClass = 'bg-rose-50 border-rose-500 text-rose-900';
                          } else {
                            styleClass = 'bg-slate-50 border-slate-200 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={submittedRound}
                            onClick={() => handleAnswerChallenge(idx)}
                            className={`ce-pop-hover text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-start gap-2.5 min-h-[54px] ${styleClass}`}
                          >
                            <span className="shrink-0 w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#0F766E]">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="flex-1 leading-snug">
                              <ChemText text={opt} />
                            </span>
                            {submittedRound && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                            {submittedRound && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>

                    {submittedRound && (
                      <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <span className="font-bold text-[#0F766E]">Explanation: </span>
                          <ChemText text={activeRound.explanation} />
                        </p>
                        <button
                          type="button"
                          onClick={handleNextChallenge}
                          className="ce-btn-3d shrink-0 px-5 py-2.5 rounded-xl bg-[var(--ce-primary)] text-white text-xs sm:text-sm font-bold cursor-pointer min-h-[42px]"
                        >
                          {roundIdx + 1 >= BONDING_CHALLENGE_ROUNDS.length ? 'Finish Challenge' : 'Next Molecule →'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. LIVE ACID-BASE TITRATION LAB */}
      {activeTab === 'titration' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#0F2A2A]">Live Burette &amp; pH Curve (Module 10)</h2>
                <p className="text-xs text-slate-500">
                  Equivalence Point at <span className="font-mono font-semibold text-[#0F766E]">{eqVolume.toFixed(1)} mL</span> ·
                  pH <span className="font-mono font-semibold">{eqPH.toFixed(2)}</span>
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <div className="text-xs text-slate-500">Live pH Meter</div>
                <div className="text-2xl font-bold text-[#0F766E]">{currentPH.toFixed(2)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-5 rounded-2xl bg-[#F4FAFA] border border-teal-100 p-4 flex flex-col items-center">
                <svg viewBox="0 0 180 250" className="w-40 h-56" aria-label="Titration apparatus">
                  <rect x="81" y="10" width="18" height="92" rx="3" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
                  <rect
                    x="83"
                    y={14 + (vAdded / 50) * 76}
                    width="14"
                    height={Math.max(4, 84 - (vAdded / 50) * 76)}
                    fill="#99F6E4"
                  />
                  <rect x="74" y="96" width="32" height="6" rx="2" fill="#0F766E" />
                  <path d="M87 102 L93 102 L90 116 Z" fill="#0F766E" />
                  {vAdded > 0 && <circle cx="90" cy="126" r="3" fill="#14B8A6" />}

                  <path
                    d="M76 132 L76 154 L44 218 C40 227 46 236 56 236 L124 236 C134 236 140 227 136 218 L104 154 L104 132 Z"
                    fill="#FFFFFF"
                    stroke="#0F766E"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M58 192 Q90 186 122 192 L134 218 C137 224 132 233 124 233 L56 233 C48 233 43 224 46 218 Z"
                    fill={indicatorStyle.hex}
                    style={{ transition: 'fill 220ms ease' }}
                  />
                </svg>
                <div className="mt-2 text-center">
                  <div className="text-xs font-semibold text-[#0F2A2A]">{indicatorStyle.label}</div>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                    Added: {vAdded.toFixed(1)} mL · Total: {(vAnalyte + vAdded).toFixed(1)} mL
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <svg viewBox="0 0 320 220" className="w-full h-56" aria-label="Titration pH curve">
                  <line x1="40" y1="16" x2="40" y2="188" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="40" y1="188" x2="302" y2="188" stroke="#64748B" strokeWidth="1.5" />
                  {[0, 4, 7, 10, 14].map((phTick) => {
                    const y = 188 - (phTick / 14) * 168;
                    return (
                      <g key={phTick}>
                        <line x1="36" y1={y} x2="302" y2={y} stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />
                        <text x="32" y={y + 4} textAnchor="end" fontSize="10" fill="#475569">
                          {phTick}
                        </text>
                      </g>
                    );
                  })}
                  {[0, 10, 20, 30, 40, 50].map((vTick) => {
                    const x = 40 + (vTick / 50) * 260;
                    return (
                      <text key={vTick} x={x} y="204" textAnchor="middle" fontSize="10" fill="#475569">
                        {vTick}
                      </text>
                    );
                  })}
                  <text x="170" y="217" textAnchor="middle" fontSize="10" fill="#0F766E" fontWeight="600">
                    Titrant Added (mL)
                  </text>

                  {eqVolume <= 50 && (
                    <line
                      x1={40 + (eqVolume / 50) * 260}
                      y1="16"
                      x2={40 + (eqVolume / 50) * 260}
                      y2="188"
                      stroke="#F59E0B"
                      strokeDasharray="4 3"
                      strokeWidth="1.5"
                    />
                  )}

                  <path
                    d={curvePoints
                      .map((pt, i) => {
                        const x = 40 + (pt.v / 50) * 260;
                        const y = 188 - (pt.pH / 14) * 168;
                        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.6"
                  />

                  <circle
                    cx={40 + (vAdded / 50) * 260}
                    cy={188 - (currentPH / 14) * 168}
                    r="5.5"
                    fill="#E11D48"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F2A2A]">Experiment Controls</h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1.5">Analyte in Flask</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'hcl' as const, label: 'HCl (Strong)' },
                    { id: 'ch3cooh' as const, label: 'CH_{3}COOH' },
                    { id: 'nh3' as const, label: 'NH_{3} (Weak)' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playClickPop();
                        setAnalyte(opt.id);
                      }}
                      className={`ce-pop-hover py-2 px-2 rounded-xl border text-xs font-semibold cursor-pointer min-h-[38px] ${
                        analyte === opt.id
                          ? 'bg-[#0D9488] border-[#0D9488] text-white'
                          : 'bg-[#F4FAFA] border-teal-200 text-[#0F2A2A]'
                      }`}
                    >
                      <ChemText text={opt.label} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1.5">Colorimetric Indicator</label>
                <select
                  value={indicator}
                  onChange={(e) => setIndicator(e.target.value as IndicatorType)}
                  className="w-full px-3 py-2.5 rounded-xl border border-teal-200 bg-[#F4FAFA] text-sm font-medium text-[#0F2A2A] min-h-[42px]"
                >
                  <option value="phenolphthalein">Phenolphthalein (pH 8.2 – 9.8)</option>
                  <option value="bromothymol">Bromothymol Blue (pH 6.0 – 7.6)</option>
                  <option value="methyl-orange">Methyl Orange (pH 3.1 – 4.4)</option>
                  <option value="universal">Universal Full-Spectrum Indicator</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1 tabular-nums">
                    <span>Analyte Molarity</span>
                    <span className="font-mono font-semibold text-[#0F766E]">{cAnalyte.toFixed(2)} M</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.30"
                    step="0.01"
                    value={cAnalyte}
                    onChange={(e) => setCAnalyte(parseFloat(e.target.value))}
                    className="w-full accent-[#0D9488]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1 tabular-nums">
                    <span>Titrant Molarity</span>
                    <span className="font-mono font-semibold text-[#0F766E]">{cTitrant.toFixed(2)} M</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.30"
                    step="0.01"
                    value={cTitrant}
                    onChange={(e) => setCTitrant(parseFloat(e.target.value))}
                    className="w-full accent-[#0D9488]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-teal-100">
                <div className="flex justify-between text-xs font-semibold text-[#0F2A2A] mb-1.5 tabular-nums">
                  <span>Burette Stopcock ({analyte === 'nh3' ? 'HCl Titrant' : 'NaOH Titrant'})</span>
                  <span className="font-mono text-[#0F766E]">{vAdded.toFixed(1)} mL / 50.0 mL</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="0.1"
                  value={vAdded}
                  onChange={(e) => setVAdded(parseFloat(e.target.value))}
                  className="w-full accent-[#0D9488]"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {[0.1, 0.5, 2.0, 5.0].map((inc) => (
                    <button
                      key={inc}
                      type="button"
                      onClick={() => {
                        playClickPop();
                        setVAdded((v) => Math.min(50, Math.round((v + inc) * 10) / 10));
                      }}
                      className="ce-pop-hover px-3 py-2 rounded-xl bg-teal-50 border border-teal-200 text-xs font-mono font-semibold text-[#0F766E] hover:bg-teal-100 cursor-pointer min-h-[38px]"
                    >
                      +{inc} mL
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      playClickPop();
                      setVAdded(0);
                      setVAnalyte(25);
                    }}
                    className="ce-pop-hover inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer min-h-[38px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. KINETIC MOLECULAR GAS CHAMBER */}
      {activeTab === 'gas-chamber' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 ce-card-3d rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2A2A]">Kinetic Gas Piston Simulator (Module 6)</h2>
                <p className="text-xs text-slate-500">Live Maxwell-Boltzmann particle velocity &amp; wall collision pressure</p>
              </div>
              <div className="font-mono text-right tabular-nums">
                <div className="text-xs text-slate-500">Cylinder Pressure (P = nRT/V)</div>
                <div className="text-2xl font-bold text-[#0F766E]">{gasPressure.toFixed(2)} atm</div>
              </div>
            </div>

            <div className="flex justify-center bg-[#F4FAFA] rounded-2xl border border-teal-100 p-4">
              <canvas ref={canvasRef} width={360} height={260} className="max-w-full rounded-xl bg-white" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center font-mono tabular-nums">
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="font-sans text-xs text-slate-500">Pressure</div>
                <div className="text-base font-bold text-[#0F2A2A] mt-0.5">{gasPressure.toFixed(2)} atm</div>
              </div>
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="font-sans text-xs text-slate-500">
                  <ChemText text="u_{rms} (N_{2})" />
                </div>
                <div className="text-base font-bold text-[#0F766E] mt-0.5">{urmsN2.toFixed(0)} m/s</div>
              </div>
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="font-sans text-xs text-slate-500">Avg Molar KE</div>
                <div className="text-base font-bold text-[#0F2A2A] mt-0.5">{(avgKE / 1000).toFixed(2)} kJ/mol</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F2A2A]">Chamber State Variables</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2A2A] mb-1.5 tabular-nums">
                  <span>Temperature (T)</span>
                  <span className="font-mono text-[#0F766E]">{gasTemp} K ({(gasTemp - 273.15).toFixed(0)} °C)</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="800"
                  step="10"
                  value={gasTemp}
                  onChange={(e) => setGasTemp(Number(e.target.value))}
                  className="w-full accent-[#0D9488]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2A2A] mb-1.5 tabular-nums">
                  <span>Piston Volume (V)</span>
                  <span className="font-mono text-[#0F766E]">{gasVol.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="10.0"
                  step="0.2"
                  value={gasVol}
                  onChange={(e) => setGasVol(Number(e.target.value))}
                  className="w-full accent-[#0D9488]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2A2A] mb-1.5 tabular-nums">
                  <span>Gas Amount (n)</span>
                  <span className="font-mono text-[#0F766E]">{gasMoles.toFixed(1)} mol</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={gasMoles}
                  onChange={(e) => setGasMoles(Number(e.target.value))}
                  className="w-full accent-[#0D9488]"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-[#0F766E]">Conceptual Insight: </span>
              Raising Temperature speeds up particle velocity (particles shift rose above 500 K) and increases collision force; shrinking Volume increases collision frequency per wall area.
            </div>
          </div>
        </div>
      )}

      {/* 4. REACTION YIELD & EQUILIBRIUM WORKBENCH */}
      {activeTab === 'stoichiometry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F2A2A]">Reaction &amp; Reactant Masses</h2>
            <div className="space-y-2">
              {STOICH_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setStoichId(p.id);
                  }}
                  className={`ce-pop-hover w-full text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer ${
                    stoichId === p.id
                      ? 'bg-teal-50 border-[#0D9488] ring-2 ring-[#0D9488]/20'
                      : 'bg-[#F4FAFA] border-teal-200/70 hover:bg-teal-50/40'
                  }`}
                >
                  <div className="text-sm font-bold text-[#0F2A2A]">{p.name}</div>
                  <div className="font-mono text-xs text-[#0F766E] mt-0.5">
                    <ChemText text={p.equation} />
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1">
                  Mass of <ChemText text={activeStoich.r1Name} /> (g)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={massR1}
                  onChange={(e) => setMassR1(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-teal-200 bg-[#F4FAFA] font-mono text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1">
                  Mass of <ChemText text={activeStoich.r2Name} /> (g)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={massR2}
                  onChange={(e) => setMassR2(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-teal-200 bg-[#F4FAFA] font-mono text-sm tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 ce-card-3d rounded-3xl p-5 sm:p-6 space-y-5">
            <div>
              <div className="text-xs font-medium text-[#0F766E]">Reaction Yield &amp; Conservation</div>
              <h3 className="text-xl font-bold text-[#0F2A2A] font-mono mt-0.5">
                <ChemText text={activeStoich.equation} />
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 tabular-nums">
              <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
                <div className="text-xs text-slate-600">Limiting Reagent</div>
                <div className="text-xl font-bold font-mono text-[#0F766E] mt-1">
                  <ChemText text={stoichCalc.limiting} />
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  <ChemText text={activeStoich.r1Name} />: {stoichCalc.n1.toFixed(3)} mol ·{' '}
                  <ChemText text={activeStoich.r2Name} />: {stoichCalc.n2.toFixed(3)} mol
                </div>
              </div>

              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-4">
                <div className="text-xs text-slate-600">
                  Theoretical Yield (<ChemText text={activeStoich.pName} />)
                </div>
                <div className="text-xl font-bold font-mono text-[#0F2A2A] mt-1">
                  {stoichCalc.yieldGrams.toFixed(2)} g
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Excess <ChemText text={stoichCalc.excessName} /> left: {stoichCalc.excessLeftGrams.toFixed(2)} g
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-teal-100 bg-[#F4FAFA] p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0F2A2A] mb-2">
                <span>Green Chemistry Atom Economy</span>
                <span className="font-mono text-[#0F766E] tabular-nums">{stoichCalc.atomEconomy.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-teal-100 overflow-hidden">
                <div
                  className="h-full bg-[#0D9488] transition-all duration-300"
                  style={{ width: `${Math.min(100, stoichCalc.atomEconomy)}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-600">
                Fraction of total reactant mass incorporated into desired product <ChemText text={activeStoich.pName} />.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 5. PROFESSOR'S CURRICULUM MASTERY & DIAGNOSTIC REPORT (9 MODULES) */}
      {activeTab === 'report' && (
        <div className="ce-card-3d rounded-3xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-teal-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-[#0F2A2A]">
                Student Diagnostic Mastery Report · {state.username || 'Chemist'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
                {Object.keys(state.completedLevels).length} Levels Cleared · {state.stars} Stars · {state.dailyStreak}-Day Streak
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print ce-btn-3d inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--ce-primary)] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[42px]"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Export Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {masteryRows.map((row) => (
              <div key={row.id} className="rounded-2xl border border-teal-100 bg-[#F4FAFA] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">{row.moduleTag}</span>
                  <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {row.cleared}/{row.totalLevels} Levels
                  </span>
                </div>
                <div className="text-sm font-bold text-[#0F2A2A]">{row.title}</div>
                <div className="w-full h-2 rounded-full bg-teal-100 overflow-hidden">
                  <div
                    className="h-full bg-[#0D9488]"
                    style={{ width: `${(row.cleared / row.totalLevels) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                  <span>Attempted: {row.attempted}</span>
                  <span>Accuracy: {row.accuracy !== null ? `${row.accuracy}%` : 'Not started'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
