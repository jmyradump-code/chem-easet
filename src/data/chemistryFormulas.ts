// Offline chemistry formula, derivation pyramid, all-unit converter, and molar mass engine
// Covers all Modules 1–13 of Chem-101 including Bonding & Molecular Structure

export type FormulaCategory =
  | 'Basic Chemical Concepts'
  | 'Atomic Structure & Periodicity'
  | 'Bonding & Molecular Structure'
  | 'Chemical Reactions & Stoichiometry'
  | 'States of Matter & Gas Laws'
  | 'Thermochemistry & Energy'
  | 'Chemical Equilibrium'
  | 'Electrochemistry'
  | 'Acids & Bases'
  | 'Solid State Chemistry'
  | 'Nuclear Chemistry'
  | 'Organic Chemistry';

export type AnswerFormatMode = 'auto' | 'sigfigs' | 'decimals' | 'scientific' | 'exact';

export interface UnitOption {
  label: string;
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}

export interface FormulaVariable {
  key: string;
  symbol: string;
  name: string;
  defaultUnit: string;
  units?: UnitOption[];
  placeholder?: string;
}

export interface DerivationPyramid {
  topSymbol: string;
  topLabel: string;
  topKey?: string;
  bottomLeftSymbol: string;
  bottomLeftLabel: string;
  bottomLeftKey?: string;
  bottomRightSymbol: string;
  bottomRightLabel: string;
  bottomRightKey?: string;
  note: string;
}

export interface ChemistryFormula {
  id: string;
  name: string;
  category: FormulaCategory;
  equationDisplay: string;
  summary: string;
  constantsNote?: string;
  pyramid?: DerivationPyramid;
  variables: FormulaVariable[];
  derivations: Record<
    string,
    {
      targetEquation: string;
      steps: string[];
      solve: (baseInputs: Record<string, number>) => { value: number; substitution: string };
    }
  >;
}

// ============================================================================
// COMPREHENSIVE UNIT CONVERSIONS ACROSS ALL CHEMISTRY MEASUREMENTS
// ============================================================================

export const TEMP_UNITS: UnitOption[] = [
  { label: 'K', toBase: (v) => v, fromBase: (v) => v },
  { label: '°C', toBase: (v) => v + 273.15, fromBase: (v) => v - 273.15 },
  { label: '°F', toBase: (v) => ((v - 32) * 5) / 9 + 273.15, fromBase: (v) => ((v - 273.15) * 9) / 5 + 32 },
  { label: '°R', toBase: (v) => (v * 5) / 9, fromBase: (v) => (v * 9) / 5 },
];

export const TEMP_DELTA_UNITS: UnitOption[] = [
  { label: 'K (or °C)', toBase: (v) => v, fromBase: (v) => v },
  { label: '°F (delta)', toBase: (v) => (v * 5) / 9, fromBase: (v) => (v * 9) / 5 },
];

export const PRESSURE_ATM_UNITS: UnitOption[] = [
  { label: 'atm', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mmHg', toBase: (v) => v / 760, fromBase: (v) => v * 760 },
  { label: 'torr', toBase: (v) => v / 760, fromBase: (v) => v * 760 },
  { label: 'kPa', toBase: (v) => v / 101.325, fromBase: (v) => v * 101.325 },
  { label: 'Pa', toBase: (v) => v / 101325, fromBase: (v) => v * 101325 },
  { label: 'bar', toBase: (v) => v / 1.01325, fromBase: (v) => v * 1.01325 },
  { label: 'mbar', toBase: (v) => v / 1013.25, fromBase: (v) => v * 1013.25 },
  { label: 'psi', toBase: (v) => v / 14.6959, fromBase: (v) => v * 14.6959 },
];

export const VOL_L_UNITS: UnitOption[] = [
  { label: 'L', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mL', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'µL', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { label: 'cm³', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'dm³', toBase: (v) => v, fromBase: (v) => v },
  { label: 'm³', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
];

export const VOL_CM3_UNITS: UnitOption[] = [
  { label: 'cm³', toBase: (v) => v, fromBase: (v) => v },
  { label: 'm³', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { label: 'nm³', toBase: (v) => v * 1e-21, fromBase: (v) => v / 1e-21 },
  { label: 'pm³', toBase: (v) => v * 1e-30, fromBase: (v) => v / 1e-30 },
  { label: 'Å³', toBase: (v) => v * 1e-24, fromBase: (v) => v / 1e-24 },
];

export const MASS_G_UNITS: UnitOption[] = [
  { label: 'g', toBase: (v) => v, fromBase: (v) => v },
  { label: 'kg', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { label: 'mg', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'µg', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { label: 'lb', toBase: (v) => v * 453.59237, fromBase: (v) => v / 453.59237 },
  { label: 'oz', toBase: (v) => v * 28.34952, fromBase: (v) => v / 28.34952 },
  { label: 'u (amu)', toBase: (v) => v * 1.660539e-24, fromBase: (v) => v / 1.660539e-24 },
];

export const MASS_KG_UNITS: UnitOption[] = [
  { label: 'kg', toBase: (v) => v, fromBase: (v) => v },
  { label: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'u (amu)', toBase: (v) => v * 1.6605390666e-27, fromBase: (v) => v / 1.6605390666e-27 },
  { label: 'mg', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
];

export const MOL_UNITS: UnitOption[] = [
  { label: 'mol', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mmol', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'µmol', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { label: 'kmol', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
];

export const CONC_M_UNITS: UnitOption[] = [
  { label: 'M (mol/L)', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mM', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'µM', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { label: 'mol/m³', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
];

export const ENERGY_J_UNITS: UnitOption[] = [
  { label: 'J', toBase: (v) => v, fromBase: (v) => v },
  { label: 'kJ', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { label: 'MJ', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { label: 'TJ', toBase: (v) => v * 1e12, fromBase: (v) => v / 1e12 },
  { label: 'cal', toBase: (v) => v * 4.184, fromBase: (v) => v / 4.184 },
  { label: 'kcal', toBase: (v) => v * 4184, fromBase: (v) => v / 4184 },
  { label: 'L·atm', toBase: (v) => v * 101.325, fromBase: (v) => v / 101.325 },
  { label: 'eV', toBase: (v) => v * 1.602176634e-19, fromBase: (v) => v / 1.602176634e-19 },
  { label: 'MeV', toBase: (v) => v * 1.602176634e-13, fromBase: (v) => v / 1.602176634e-13 },
];

export const ENERGY_KJ_UNITS: UnitOption[] = [
  { label: 'kJ', toBase: (v) => v, fromBase: (v) => v },
  { label: 'J', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'kcal', toBase: (v) => v * 4.184, fromBase: (v) => v / 4.184 },
  { label: 'cal', toBase: (v) => v * 0.004184, fromBase: (v) => v / 0.004184 },
];

export const LENGTH_CM_UNITS: UnitOption[] = [
  { label: 'cm', toBase: (v) => v, fromBase: (v) => v },
  { label: 'pm', toBase: (v) => v * 1e-10, fromBase: (v) => v / 1e-10 },
  { label: 'Å', toBase: (v) => v * 1e-8, fromBase: (v) => v / 1e-8 },
  { label: 'nm', toBase: (v) => v * 1e-7, fromBase: (v) => v / 1e-7 },
  { label: 'µm', toBase: (v) => v * 1e-4, fromBase: (v) => v / 1e-4 },
  { label: 'mm', toBase: (v) => v * 0.1, fromBase: (v) => v * 10 },
  { label: 'm', toBase: (v) => v * 100, fromBase: (v) => v / 100 },
];

export const LENGTH_M_UNITS: UnitOption[] = [
  { label: 'm', toBase: (v) => v, fromBase: (v) => v },
  { label: 'pm', toBase: (v) => v * 1e-12, fromBase: (v) => v / 1e-12 },
  { label: 'Å', toBase: (v) => v * 1e-10, fromBase: (v) => v / 1e-10 },
  { label: 'nm', toBase: (v) => v * 1e-9, fromBase: (v) => v / 1e-9 },
  { label: 'cm', toBase: (v) => v * 0.01, fromBase: (v) => v * 100 },
];

export const TIME_S_UNITS: UnitOption[] = [
  { label: 's', toBase: (v) => v, fromBase: (v) => v },
  { label: 'min', toBase: (v) => v * 60, fromBase: (v) => v / 60 },
  { label: 'h', toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
  { label: 'days', toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
  { label: 'years', toBase: (v) => v * 31557600, fromBase: (v) => v / 31557600 },
];

export const VOLTAGE_UNITS: UnitOption[] = [
  { label: 'V', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mV', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
];

export const CHARGE_UNITS: UnitOption[] = [
  { label: 'C', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mC', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'kC', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { label: 'mol e⁻ (F)', toBase: (v) => v * 96485.3321, fromBase: (v) => v / 96485.3321 },
];

export const ACTIVITY_UNITS: UnitOption[] = [
  { label: 'Bq (s⁻¹)', toBase: (v) => v, fromBase: (v) => v },
  { label: 'kBq', toBase: (v) => v * 1e3, fromBase: (v) => v / 1e3 },
  { label: 'MBq', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { label: 'Ci', toBase: (v) => v * 3.7e10, fromBase: (v) => v / 3.7e10 },
];

export const DOSE_UNITS: UnitOption[] = [
  { label: 'Gy (J/kg)', toBase: (v) => v, fromBase: (v) => v },
  { label: 'mGy', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { label: 'rad', toBase: (v) => v * 0.01, fromBase: (v) => v * 100 },
];

export const DIPOLE_UNITS: UnitOption[] = [
  { label: 'D (Debye)', toBase: (v) => v, fromBase: (v) => v },
  { label: 'C·m', toBase: (v) => v / 3.33564e-30, fromBase: (v) => v * 3.33564e-30 },
];

export const DENSITY_G_L_UNITS: UnitOption[] = [
  { label: 'g/L', toBase: (v) => v, fromBase: (v) => v },
  { label: 'g/mL', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { label: 'kg/m³', toBase: (v) => v, fromBase: (v) => v },
];

export const DENSITY_G_CM3_UNITS: UnitOption[] = [
  { label: 'g/cm³', toBase: (v) => v, fromBase: (v) => v },
  { label: 'kg/m³', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
];

export interface UniversalDimension {
  id: string;
  label: string;
  units: UnitOption[];
}

export const UNIVERSAL_CONVERTER_DIMENSIONS: UniversalDimension[] = [
  { id: 'temperature', label: 'Temperature (K, °C, °F, °R)', units: TEMP_UNITS },
  { id: 'pressure', label: 'Pressure (atm, mmHg, torr, kPa, Pa, bar, psi)', units: PRESSURE_ATM_UNITS },
  { id: 'volume', label: 'Volume (L, mL, µL, cm³, dm³, m³)', units: VOL_L_UNITS },
  { id: 'mass', label: 'Mass (g, kg, mg, µg, lb, oz, u)', units: MASS_G_UNITS },
  { id: 'amount', label: 'Amount of Substance (mol, mmol, µmol, kmol)', units: MOL_UNITS },
  { id: 'concentration', label: 'Concentration / Molarity (M, mM, µM, mol/m³)', units: CONC_M_UNITS },
  { id: 'energy', label: 'Energy & Heat (J, kJ, MJ, TJ, cal, kcal, L·atm, eV, MeV)', units: ENERGY_J_UNITS },
  { id: 'length', label: 'Length & Lattice Spacing (m, cm, mm, µm, nm, pm, Å)', units: LENGTH_M_UNITS },
  { id: 'time', label: 'Time & Half-Life (s, min, h, days, years)', units: TIME_S_UNITS },
  { id: 'voltage', label: 'Electric Potential (V, mV)', units: VOLTAGE_UNITS },
  { id: 'charge', label: 'Electric Charge (C, mC, kC, Faraday)', units: CHARGE_UNITS },
  { id: 'activity', label: 'Nuclear Activity (Bq, kBq, MBq, Ci)', units: ACTIVITY_UNITS },
  { id: 'dose', label: 'Radiation Absorbed Dose (Gy, mGy, rad)', units: DOSE_UNITS },
  { id: 'dipole', label: 'Electric Dipole Moment (Debye, C·m)', units: DIPOLE_UNITS },
  { id: 'density', label: 'Density (g/cm³, g/L, kg/m³)', units: DENSITY_G_CM3_UNITS },
];

// Physical Constants from Modules 6–13
export const R_GAS_L_ATM = 0.082057; // L·atm / (mol·K)
export const R_GAS_J = 8.31446; // J / (mol·K)
export const AVOGADRO = 6.02214076e23; // mol⁻¹
export const SPEED_LIGHT = 2.99792458e8; // m/s
export const FARADAY = 96485.3321; // C / mol e⁻
export const E_CHARGE = 1.602176634e-19; // C

export function fmtNum(n: number): string {
  if (!Number.isFinite(n)) return 'Undefined';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e5 || abs < 1e-3) {
    return n.toExponential(4);
  }
  return Number(n.toPrecision(5)).toString();
}

export function formatAnswer(
  n: number,
  mode: AnswerFormatMode = 'auto',
  digits = 4
): string {
  if (!Number.isFinite(n)) return 'Undefined';
  if (n === 0) {
    if (mode === 'decimals') return (0).toFixed(Math.min(8, Math.max(0, digits)));
    return '0';
  }
  const clamped = Math.min(10, Math.max(0, digits));
  switch (mode) {
    case 'sigfigs': {
      const sig = Math.max(1, clamped);
      const rounded = Number(n.toPrecision(sig));
      if (Math.abs(rounded) >= 1e6 || (Math.abs(rounded) > 0 && Math.abs(rounded) < 1e-4)) {
        return rounded.toExponential(sig - 1);
      }
      return rounded.toPrecision(sig).replace(/\.?0+$/, (m) => (m.startsWith('.') && rounded.toPrecision(sig).includes('.') ? m : ''));
    }
    case 'decimals':
      return n.toFixed(Math.min(8, clamped));
    case 'scientific':
      return n.toExponential(Math.max(1, Math.min(8, clamped)));
    case 'exact':
      return String(n);
    case 'auto':
    default:
      return fmtNum(n);
  }
}

export const CHEMISTRY_FORMULAS: ChemistryFormula[] = [
  // =========================================================================
  // MODULE 2: BASIC CHEMICAL CONCEPTS (MATTER, MEASUREMENT, SIG FIGS & MOLES)
  // =========================================================================
  {
    id: 'density-matter',
    name: 'Density of Matter (ρ = m / V)',
    category: 'Basic Chemical Concepts',
    equationDisplay: 'ρ = m / V',
    summary: 'Intensive physical property relating sample mass (m) to occupied volume (V); includes g/cm³, mL, kg/m³, and lb/gal.',
    constantsNote: 'Water reference: ρ ≈ 1.00 g/mL (or 1.00 g/cm³) at room temperature',
    pyramid: {
      topSymbol: 'm',
      topLabel: 'Mass (g)',
      topKey: 'm',
      bottomLeftSymbol: 'ρ',
      bottomLeftLabel: 'Density (g/cm³)',
      bottomLeftKey: 'rho',
      bottomRightSymbol: 'V',
      bottomRightLabel: 'Volume (cm³)',
      bottomRightKey: 'V',
      note: 'Cover m to get ρ × V; cover ρ to get m / V; cover V to get m / ρ.',
    },
    variables: [
      { key: 'rho', symbol: 'ρ', name: 'Density', defaultUnit: 'g/cm³', units: DENSITY_G_CM3_UNITS, placeholder: '0.808' },
      { key: 'm', symbol: 'm', name: 'Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '80.8' },
      { key: 'V', symbol: 'V', name: 'Volume', defaultUnit: 'cm³', units: VOL_CM3_UNITS, placeholder: '100' },
    ],
    derivations: {
      rho: {
        targetEquation: 'ρ = m / V',
        steps: ['Divide sample mass m (g) by volume V (cm³ or mL).'],
        solve: ({ m, V }) => ({ value: m / V, substitution: `ρ = ${fmtNum(m)} / ${fmtNum(V)}` }),
      },
      m: {
        targetEquation: 'm = ρ × V',
        steps: ['Multiply density ρ by volume V.'],
        solve: ({ rho, V }) => ({ value: rho * V, substitution: `m = ${fmtNum(rho)} × ${fmtNum(V)}` }),
      },
      V: {
        targetEquation: 'V = m / ρ',
        steps: ['Divide mass m by density ρ.'],
        solve: ({ m, rho }) => ({ value: m / rho, substitution: `V = ${fmtNum(m)} / ${fmtNum(rho)}` }),
      },
    },
  },
  {
    id: 'percent-error-accuracy',
    name: 'Percent Error (Lab Accuracy)',
    category: 'Basic Chemical Concepts',
    equationDisplay: '% Error = |E - T| / T × 100%',
    summary: 'Quantifies accuracy by comparing an experimental measurement (E) against the accepted true value (T).',
    variables: [
      { key: 'pctErr', symbol: '% Error', name: 'Percent Error', defaultUnit: '%', placeholder: '1.5' },
      { key: 'E', symbol: 'E', name: 'Experimental Value', defaultUnit: 'units', placeholder: '9.85' },
      { key: 'T', symbol: 'T', name: 'True / Accepted Value', defaultUnit: 'units', placeholder: '10.0' },
    ],
    derivations: {
      pctErr: {
        targetEquation: '% Error = (|E - T| / T) × 100',
        steps: ['Find the absolute deviation |E − T|, divide by accepted value T, and multiply by 100%.'],
        solve: ({ E, T }) => ({ value: (Math.abs(E - T) / Math.abs(T)) * 100, substitution: `% Error = (|${fmtNum(E)} - ${fmtNum(T)}| / ${fmtNum(T)}) × 100` }),
      },
      E: {
        targetEquation: 'E = T × (1 ± % Error / 100)',
        steps: ['Compute upper experimental bound T × (1 + % Error / 100).'],
        solve: ({ T, pctErr }) => ({ value: T * (1 + pctErr / 100), substitution: `E = ${fmtNum(T)} × (1 + ${fmtNum(pctErr)}/100)` }),
      },
      T: {
        targetEquation: 'T = E / (1 + % Error / 100)',
        steps: ['Estimate true value from experimental reading assuming positive deviation.'],
        solve: ({ E, pctErr }) => ({ value: E / (1 + pctErr / 100), substitution: `T = ${fmtNum(E)} / (1 + ${fmtNum(pctErr)}/100)` }),
      },
    },
  },
  {
    id: 'temp-fahrenheit-celsius',
    name: 'Fahrenheit – Celsius Conversion',
    category: 'Basic Chemical Concepts',
    equationDisplay: 'T_{°F} = 1.8 T_{°C} + 32',
    summary: 'Converts laboratory temperatures between Fahrenheit (°F) and Celsius (°C).',
    variables: [
      { key: 'TF', symbol: 'T_{°F}', name: 'Fahrenheit Temperature', defaultUnit: '°F', placeholder: '98.6' },
      { key: 'TC', symbol: 'T_{°C}', name: 'Celsius Temperature', defaultUnit: '°C', placeholder: '37' },
    ],
    derivations: {
      TF: {
        targetEquation: 'T_{°F} = (9/5) T_{°C} + 32',
        steps: ['Multiply Celsius temperature by 1.8 (9/5) and add 32.'],
        solve: ({ TC }) => ({ value: 1.8 * TC + 32, substitution: `T_{°F} = 1.8(${fmtNum(TC)}) + 32` }),
      },
      TC: {
        targetEquation: 'T_{°C} = (T_{°F} - 32) / 1.8',
        steps: ['Subtract 32 from °F and divide by 1.8 (or multiply by 5/9).'],
        solve: ({ TF }) => ({ value: (TF - 32) / 1.8, substitution: `T_{°C} = (${fmtNum(TF)} - 32) / 1.8` }),
      },
    },
  },
  {
    id: 'avogadro-particles',
    name: "Avogadro's Number & Particle Count",
    category: 'Basic Chemical Concepts',
    equationDisplay: 'N = n × N_{A}',
    summary: 'Relates chemical amount in moles (n) to number of atoms, molecules, or formula units (N).',
    constantsNote: 'N_A = 6.02214 × 10²³ particles/mol',
    pyramid: {
      topSymbol: 'N',
      topLabel: 'Particles',
      topKey: 'N',
      bottomLeftSymbol: 'n',
      bottomLeftLabel: 'Moles (mol)',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'N_{A}',
      bottomRightLabel: '6.022×10²³',
      note: 'N = n × N_A  |  n = N / N_A',
    },
    variables: [
      { key: 'N', symbol: 'N', name: 'Particles (atoms/molecules)', defaultUnit: 'particles', placeholder: '1.204e24' },
      { key: 'n', symbol: 'n', name: 'Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '2.0' },
    ],
    derivations: {
      N: {
        targetEquation: 'N = n × 6.02214 × 10^{23}',
        steps: ['Multiply moles n by Avogadro’s number N_{A}.'],
        solve: ({ n }) => ({ value: n * AVOGADRO, substitution: `N = ${fmtNum(n)} × 6.02214e23` }),
      },
      n: {
        targetEquation: 'n = N / 6.02214 × 10^{23}',
        steps: ['Divide particle count N by Avogadro’s number N_{A}.'],
        solve: ({ N }) => ({ value: N / AVOGADRO, substitution: `n = ${fmtNum(N)} / 6.02214e23` }),
      },
    },
  },
  {
    id: 'mass-moles-molar-mass',
    name: 'Moles, Mass & Molar Mass',
    category: 'Basic Chemical Concepts',
    equationDisplay: 'n = m / MW',
    summary: 'Fundamental mole bridge converting between sample mass (m), molar mass (MW), and moles (n).',
    pyramid: {
      topSymbol: 'm',
      topLabel: 'Mass (g)',
      topKey: 'm',
      bottomLeftSymbol: 'n',
      bottomLeftLabel: 'Moles (mol)',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'MW',
      bottomRightLabel: 'Molar Mass (g/mol)',
      bottomRightKey: 'MW',
      note: 'm = n × MW  |  n = m / MW  |  MW = m / n',
    },
    variables: [
      { key: 'n', symbol: 'n', name: 'Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '1.61' },
      { key: 'm', symbol: 'm', name: 'Sample Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '6.46' },
      { key: 'MW', symbol: 'MW', name: 'Molar Mass', defaultUnit: 'g/mol', placeholder: '4.003' },
    ],
    derivations: {
      n: {
        targetEquation: 'n = m / MW',
        steps: ['Divide mass m (g) by molar mass MW (g/mol).'],
        solve: ({ m, MW }) => ({ value: m / MW, substitution: `n = ${fmtNum(m)} / ${fmtNum(MW)}` }),
      },
      m: {
        targetEquation: 'm = n × MW',
        steps: ['Multiply moles n by molar mass MW.'],
        solve: ({ n, MW }) => ({ value: n * MW, substitution: `m = ${fmtNum(n)} × ${fmtNum(MW)}` }),
      },
      MW: {
        targetEquation: 'MW = m / n',
        steps: ['Divide mass m by moles n.'],
        solve: ({ m, n }) => ({ value: m / n, substitution: `MW = ${fmtNum(m)} / ${fmtNum(n)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 3: ATOMIC STRUCTURE & PERIODICITY
  // =========================================================================
  {
    id: 'mass-number-nucleons',
    name: 'Atomic & Mass Number (Isotopes)',
    category: 'Atomic Structure & Periodicity',
    equationDisplay: 'A = Z + n^{0}',
    summary: 'Relates mass number (A), atomic number / protons (Z = p⁺), and neutrons (n⁰) in any nuclide.',
    variables: [
      { key: 'A', symbol: 'A', name: 'Mass Number (Nucleons)', defaultUnit: 'nucleons', placeholder: '197' },
      { key: 'Z', symbol: 'Z', name: 'Atomic Number (Protons)', defaultUnit: 'p⁺', placeholder: '79' },
      { key: 'N', symbol: 'n^{0}', name: 'Neutron Count', defaultUnit: 'n⁰', placeholder: '118' },
    ],
    derivations: {
      A: {
        targetEquation: 'A = Z + n^{0}',
        steps: ['Add proton count Z and neutron count n^{0}.'],
        solve: ({ Z, N }) => ({ value: Z + N, substitution: `A = ${Z} + ${N}` }),
      },
      Z: {
        targetEquation: 'Z = A - n^{0}',
        steps: ['Subtract neutron count n^{0} from mass number A.'],
        solve: ({ A, N }) => ({ value: A - N, substitution: `Z = ${A} - ${N}` }),
      },
      N: {
        targetEquation: 'n^{0} = A - Z',
        steps: ['Subtract atomic number Z from mass number A.'],
        solve: ({ A, Z }) => ({ value: A - Z, substitution: `n^{0} = ${A} - ${Z}` }),
      },
    },
  },
  {
    id: 'average-atomic-weight',
    name: 'Average Atomic Mass (2 Isotopes)',
    category: 'Atomic Structure & Periodicity',
    equationDisplay: 'M_{avg} = m_{1}f_{1} + m_{2}(1 - f_{1})',
    summary: 'Weighted-average atomic weight from two natural isotope masses and fractional abundances (f₁ + f₂ = 1).',
    variables: [
      { key: 'Mavg', symbol: 'M_{avg}', name: 'Average Atomic Weight', defaultUnit: 'amu', placeholder: '35.45' },
      { key: 'm1', symbol: 'm_{1}', name: 'Isotope 1 Mass', defaultUnit: 'amu', placeholder: '34.969' },
      { key: 'f1', symbol: 'f_{1}', name: 'Isotope 1 Fraction (0–1)', defaultUnit: 'fraction', placeholder: '0.7578' },
      { key: 'm2', symbol: 'm_{2}', name: 'Isotope 2 Mass', defaultUnit: 'amu', placeholder: '36.966' },
    ],
    derivations: {
      Mavg: {
        targetEquation: 'M_{avg} = m_{1}f_{1} + m_{2}(1 - f_{1})',
        steps: ['Multiply each isotope mass by its decimal abundance and sum: f_{2} = 1 − f_{1}.'],
        solve: ({ m1, f1, m2 }) => ({
          value: m1 * f1 + m2 * (1 - f1),
          substitution: `M_{avg} = (${fmtNum(m1)})(${fmtNum(f1)}) + (${fmtNum(m2)})(${fmtNum(1 - f1)})`,
        }),
      },
      f1: {
        targetEquation: 'f_{1} = (M_{avg} - m_{2}) / (m_{1} - m_{2})',
        steps: ['Expand M_{avg} = m_{1}f_{1} + m_{2} − m_{2}f_{1} and isolate f_{1}.'],
        solve: ({ Mavg, m1, m2 }) => ({
          value: (Mavg - m2) / (m1 - m2),
          substitution: `f_{1} = (${fmtNum(Mavg)} - ${fmtNum(m2)}) / (${fmtNum(m1)} - ${fmtNum(m2)})`,
        }),
      },
      m1: {
        targetEquation: 'm_{1} = (M_{avg} - m_{2}(1 - f_{1})) / f_{1}',
        steps: ['Subtract isotope 2 contribution and divide by f_{1}.'],
        solve: ({ Mavg, m2, f1 }) => ({
          value: (Mavg - m2 * (1 - f1)) / f1,
          substitution: `m_{1} = (${fmtNum(Mavg)} - ${fmtNum(m2)}(${fmtNum(1 - f1)})) / ${fmtNum(f1)}`,
        }),
      },
      m2: {
        targetEquation: 'm_{2} = (M_{avg} - m_{1}f_{1}) / (1 - f_{1})',
        steps: ['Subtract isotope 1 contribution and divide by f_{2} = 1 − f_{1}.'],
        solve: ({ Mavg, m1, f1 }) => ({
          value: (Mavg - m1 * f1) / (1 - f1),
          substitution: `m_{2} = (${fmtNum(Mavg)} - ${fmtNum(m1)}(${fmtNum(f1)})) / ${fmtNum(1 - f1)}`,
        }),
      },
    },
  },
  {
    id: 'shell-quantum-capacity',
    name: 'Shell Orbitals & Electron Capacity',
    category: 'Atomic Structure & Periodicity',
    equationDisplay: 'N_{orb} = n^{2},  e^{-}_{max} = 2n^{2}',
    summary: 'Determines total orbitals (n²) and maximum electrons (2n²) in principal energy shell n.',
    variables: [
      { key: 'emax', symbol: 'e^{-}_{max}', name: 'Max Electrons in Shell', defaultUnit: 'e⁻', placeholder: '18' },
      { key: 'n', symbol: 'n', name: 'Principal Quantum Number', defaultUnit: 'shell', placeholder: '3' },
    ],
    derivations: {
      emax: {
        targetEquation: 'e^{-}_{max} = 2n^{2}  (Orbitals = n^{2})',
        steps: ['Square principal quantum number n to get orbitals n², then multiply by 2 (Pauli spins).'],
        solve: ({ n }) => ({ value: 2 * n * n, substitution: `e^{-}_{max} = 2 × (${n})^{2}` }),
      },
      n: {
        targetEquation: 'n = √(e^{-}_{max} / 2)',
        steps: ['Divide max electrons by 2 to get n², then take the square root.'],
        solve: ({ emax }) => ({ value: Math.sqrt(emax / 2), substitution: `n = √(${emax} / 2)` }),
      },
    },
  },
  {
    id: 'subshell-orbitals-capacity',
    name: 'Subshell Orbitals & Electron Capacity',
    category: 'Atomic Structure & Periodicity',
    equationDisplay: 'Orbitals = 2l + 1,  e^{-} = 2(2l + 1)',
    summary: 'Computes number of m_l orbitals (2l+1) for azimuthal quantum number l (s=0, p=1, d=2, f=3).',
    variables: [
      { key: 'orb', symbol: 'N_{orb}', name: 'Orbitals in Subshell', defaultUnit: 'orbitals', placeholder: '5' },
      { key: 'l', symbol: 'l', name: 'Azimuthal Number (0=s, 1=p, 2=d, 3=f)', defaultUnit: 'l', placeholder: '2' },
    ],
    derivations: {
      orb: {
        targetEquation: 'N_{orb} = 2l + 1',
        steps: ['Since m_{l} spans −l to +l including 0, there are 2l + 1 orbitals (max 2(2l+1) electrons).'],
        solve: ({ l }) => ({ value: 2 * l + 1, substitution: `N_{orb} = 2(${l}) + 1` }),
      },
      l: {
        targetEquation: 'l = (N_{orb} - 1) / 2',
        steps: ['Subtract 1 from orbital count and divide by 2.'],
        solve: ({ orb }) => ({ value: (orb - 1) / 2, substitution: `l = (${orb} - 1) / 2` }),
      },
    },
  },
  {
    id: 'millikan-electron-mass',
    name: 'Millikan Electron Mass (e & e/m)',
    category: 'Atomic Structure & Periodicity',
    equationDisplay: 'm_{e} = e / (e/m)',
    summary: 'Combines Millikan’s electron charge (e) and Thomson’s charge-to-mass ratio (e/m) to compute electron mass.',
    constantsNote: 'e = 1.6022×10⁻¹⁹ C, e/m = 1.7588×10⁸ C/g → m_e = 9.1094×10⁻²⁸ g',
    pyramid: {
      topSymbol: 'e',
      topLabel: 'Charge (C)',
      topKey: 'e',
      bottomLeftSymbol: 'm_{e}',
      bottomLeftLabel: 'Mass (g)',
      bottomLeftKey: 'me',
      bottomRightSymbol: 'e/m',
      bottomRightLabel: 'Ratio (C/g)',
      bottomRightKey: 'ratio',
      note: 'm_e = e / (e/m)  |  e = m_e × (e/m)  |  (e/m) = e / m_e',
    },
    variables: [
      { key: 'me', symbol: 'm_{e}', name: 'Electron Mass', defaultUnit: 'g', placeholder: '9.1094e-28' },
      { key: 'e', symbol: 'e', name: 'Electron Charge', defaultUnit: 'C', placeholder: '1.6022e-19' },
      { key: 'ratio', symbol: 'e/m', name: 'Charge-to-Mass Ratio', defaultUnit: 'C/g', placeholder: '1.7588e8' },
    ],
    derivations: {
      me: {
        targetEquation: 'm_{e} = e / (e/m)',
        steps: ['Divide electron charge e (C) by Thomson charge-to-mass ratio (C/g).'],
        solve: ({ e, ratio }) => ({ value: e / ratio, substitution: `m_{e} = ${fmtNum(e)} / ${fmtNum(ratio)}` }),
      },
      e: {
        targetEquation: 'e = m_{e} × (e/m)',
        steps: ['Multiply electron mass by charge-to-mass ratio.'],
        solve: ({ me, ratio }) => ({ value: me * ratio, substitution: `e = ${fmtNum(me)} × ${fmtNum(ratio)}` }),
      },
      ratio: {
        targetEquation: 'e/m = e / m_{e}',
        steps: ['Divide electron charge by electron mass.'],
        solve: ({ e, me }) => ({ value: e / me, substitution: `e/m = ${fmtNum(e)} / ${fmtNum(me)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 5: CHEMICAL REACTIONS & STOICHIOMETRY
  // =========================================================================
  {
    id: 'stoichiometric-mole-ratio',
    name: 'Stoichiometric Mole Ratio (aA → bB)',
    category: 'Chemical Reactions & Stoichiometry',
    equationDisplay: 'n_{B} = n_{A} × (b / a)',
    summary: 'Converts moles of a reacted substance A (coeff a) to moles of product or second reactant B (coeff b).',
    variables: [
      { key: 'nB', symbol: 'n_{B}', name: 'Moles of Species B', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '4.0' },
      { key: 'nA', symbol: 'n_{A}', name: 'Moles of Species A', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '2.0' },
      { key: 'a', symbol: 'a', name: 'Balanced Coefficient of A', defaultUnit: 'coeff', placeholder: '1' },
      { key: 'b', symbol: 'b', name: 'Balanced Coefficient of B', defaultUnit: 'coeff', placeholder: '2' },
    ],
    derivations: {
      nB: {
        targetEquation: 'n_{B} = n_{A} × (b / a)',
        steps: ['Multiply known moles n_{A} by the balanced mole ratio b/a.'],
        solve: ({ nA, a, b }) => ({ value: (nA * b) / a, substitution: `n_{B} = ${fmtNum(nA)} × (${b} / ${a})` }),
      },
      nA: {
        targetEquation: 'n_{A} = n_{B} × (a / b)',
        steps: ['Multiply moles n_{B} by the inverse stoichiometric ratio a/b.'],
        solve: ({ nB, a, b }) => ({ value: (nB * a) / b, substitution: `n_{A} = ${fmtNum(nB)} × (${a} / ${b})` }),
      },
      b: {
        targetEquation: 'b = a × (n_{B} / n_{A})',
        steps: ['Isolate stoichiometric coefficient b.'],
        solve: ({ nA, nB, a }) => ({ value: (a * nB) / nA, substitution: `b = ${a} × (${fmtNum(nB)} / ${fmtNum(nA)})` }),
      },
      a: {
        targetEquation: 'a = b × (n_{A} / n_{B})',
        steps: ['Isolate stoichiometric coefficient a.'],
        solve: ({ nA, nB, b }) => ({ value: (b * nA) / nB, substitution: `a = ${b} × (${fmtNum(nA)} / ${fmtNum(nB)})` }),
      },
    },
  },
  {
    id: 'percent-yield',
    name: 'Reaction Percent Yield',
    category: 'Chemical Reactions & Stoichiometry',
    equationDisplay: '% Yield = (Actual / Theoretical) × 100%',
    summary: 'Measures experimental synthesis efficiency relative to the limiting-reagent theoretical yield.',
    pyramid: {
      topSymbol: 'Actual',
      topLabel: 'Actual Yield (g)',
      topKey: 'actual',
      bottomLeftSymbol: '% Yield/100',
      bottomLeftLabel: 'Fraction Yield',
      bottomLeftKey: 'pct',
      bottomRightSymbol: 'Theo',
      bottomRightLabel: 'Theoretical (g)',
      bottomRightKey: 'theo',
      note: 'Actual = (% Yield/100) × Theo  |  % Yield = (Actual / Theo) × 100',
    },
    variables: [
      { key: 'pct', symbol: '%Y', name: 'Percent Yield', defaultUnit: '%', placeholder: '85' },
      { key: 'actual', symbol: 'Y_{act}', name: 'Actual Yield', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '42.5' },
      { key: 'theo', symbol: 'Y_{theo}', name: 'Theoretical Yield', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '50.0' },
    ],
    derivations: {
      pct: {
        targetEquation: '% Yield = (Y_{act} / Y_{theo}) × 100',
        steps: ['Divide isolated actual product mass by theoretical maximum yield and multiply by 100.'],
        solve: ({ actual, theo }) => ({ value: (actual / theo) * 100, substitution: `% Yield = (${fmtNum(actual)} / ${fmtNum(theo)}) × 100` }),
      },
      actual: {
        targetEquation: 'Y_{act} = (% Yield / 100) × Y_{theo}',
        steps: ['Multiply fractional yield by theoretical yield.'],
        solve: ({ pct, theo }) => ({ value: (pct / 100) * theo, substitution: `Y_{act} = (${fmtNum(pct)}/100) × ${fmtNum(theo)}` }),
      },
      theo: {
        targetEquation: 'Y_{theo} = Y_{act} / (% Yield / 100)',
        steps: ['Divide actual yield by fractional yield (% Yield / 100).'],
        solve: ({ actual, pct }) => ({ value: actual / (pct / 100), substitution: `Y_{theo} = ${fmtNum(actual)} / (${fmtNum(pct)}/100)` }),
      },
    },
  },
  {
    id: 'atom-economy',
    name: 'Green Chemistry Atom Economy',
    category: 'Chemical Reactions & Stoichiometry',
    equationDisplay: '% AE = (MW_{desired} / Σ MW_{reactants}) × 100%',
    summary: 'Evaluates how much reactant mass is incorporated into the desired product.',
    variables: [
      { key: 'AE', symbol: '%AE', name: 'Atom Economy', defaultUnit: '%', placeholder: '100' },
      { key: 'MWd', symbol: 'MW_{des}', name: 'Desired Product Mass (× coeff)', defaultUnit: 'g/mol', placeholder: '98.08' },
      { key: 'MWr', symbol: 'ΣMW_{react}', name: 'Total Reactants Mass', defaultUnit: 'g/mol', placeholder: '98.08' },
    ],
    derivations: {
      AE: {
        targetEquation: '%AE = (MW_{des} / ΣMW_{react}) × 100',
        steps: ['Divide desired product stoichiometric mass by total reactant mass and multiply by 100.'],
        solve: ({ MWd, MWr }) => ({ value: (MWd / MWr) * 100, substitution: `%AE = (${fmtNum(MWd)} / ${fmtNum(MWr)}) × 100` }),
      },
      MWd: {
        targetEquation: 'MW_{des} = (%AE / 100) × ΣMW_{react}',
        steps: ['Multiply fractional atom economy by total reactant mass.'],
        solve: ({ AE, MWr }) => ({ value: (AE / 100) * MWr, substitution: `MW_{des} = (${fmtNum(AE)}/100) × ${fmtNum(MWr)}` }),
      },
      MWr: {
        targetEquation: 'ΣMW_{react} = MW_{des} / (%AE / 100)',
        steps: ['Divide desired product mass by fractional atom economy.'],
        solve: ({ MWd, AE }) => ({ value: MWd / (AE / 100), substitution: `ΣMW_{react} = ${fmtNum(MWd)} / (${fmtNum(AE)}/100)` }),
      },
    },
  },

  // =========================================================================
  // MODULE 6: STATES OF MATTER & GAS LAWS
  // =========================================================================
  {
    id: 'temp-kelvin',
    name: 'Kelvin – Celsius Conversion',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'T_{K} = T_{°C} + 273.15',
    summary: 'Converts between Celsius, Fahrenheit, Rankine, and absolute Kelvin temperature required by all gas laws.',
    variables: [
      { key: 'TK', symbol: 'T_{K}', name: 'Absolute Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '298.15' },
      { key: 'TC', symbol: 'T_{°C}', name: 'Celsius Temperature', defaultUnit: '°C', placeholder: '25' },
    ],
    derivations: {
      TK: {
        targetEquation: 'T_{K} = T_{°C} + 273.15',
        steps: ['Add 273.15 to the temperature in degrees Celsius to obtain Kelvin (K).'],
        solve: ({ TC }) => ({ value: TC + 273.15, substitution: `T_{K} = ${fmtNum(TC)} + 273.15` }),
      },
      TC: {
        targetEquation: 'T_{°C} = T_{K} - 273.15',
        steps: ['Subtract 273.15 from Kelvin temperature to convert back to °C.'],
        solve: ({ TK }) => ({ value: TK - 273.15, substitution: `T_{°C} = ${fmtNum(TK)} - 273.15` }),
      },
    },
  },
  {
    id: 'boyles-law',
    name: "Boyle's Law",
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'P_{1}V_{1} = P_{2}V_{2}',
    summary: 'At constant temperature and moles, gas pressure and volume vary inversely.',
    pyramid: {
      topSymbol: 'k = P_{1}V_{1}',
      topLabel: 'PV Constant',
      bottomLeftSymbol: 'P_{2}',
      bottomLeftLabel: 'Final Pressure',
      bottomLeftKey: 'P2',
      bottomRightSymbol: 'V_{2}',
      bottomRightLabel: 'Final Volume',
      bottomRightKey: 'V2',
      note: 'Cover P2 to get (P1·V1) / V2; cover V2 to get (P1·V1) / P2.',
    },
    variables: [
      { key: 'P2', symbol: 'P_{2}', name: 'Final Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '2.0' },
      { key: 'P1', symbol: 'P_{1}', name: 'Initial Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'V1', symbol: 'V_{1}', name: 'Initial Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '4.0' },
      { key: 'V2', symbol: 'V_{2}', name: 'Final Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '2.0' },
    ],
    derivations: {
      P2: {
        targetEquation: 'P_{2} = (P_{1} × V_{1}) / V_{2}',
        steps: ['Start with P_{1}V_{1} = P_{2}V_{2}', 'Divide both sides by V_{2}: P_{2} = (P_{1}V_{1}) / V_{2}'],
        solve: ({ P1, V1, V2 }) => ({ value: (P1 * V1) / V2, substitution: `P_{2} = (${fmtNum(P1)} × ${fmtNum(V1)}) / ${fmtNum(V2)}` }),
      },
      V2: {
        targetEquation: 'V_{2} = (P_{1} × V_{1}) / P_{2}',
        steps: ['Start with P_{1}V_{1} = P_{2}V_{2}', 'Divide both sides by P_{2}: V_{2} = (P_{1}V_{1}) / P_{2}'],
        solve: ({ P1, V1, P2 }) => ({ value: (P1 * V1) / P2, substitution: `V_{2} = (${fmtNum(P1)} × ${fmtNum(V1)}) / ${fmtNum(P2)}` }),
      },
      P1: {
        targetEquation: 'P_{1} = (P_{2} × V_{2}) / V_{1}',
        steps: ['Divide both sides of P_{1}V_{1} = P_{2}V_{2} by V_{1}.'],
        solve: ({ P2, V2, V1 }) => ({ value: (P2 * V2) / V1, substitution: `P_{1} = (${fmtNum(P2)} × ${fmtNum(V2)}) / ${fmtNum(V1)}` }),
      },
      V1: {
        targetEquation: 'V_{1} = (P_{2} × V_{2}) / P_{1}',
        steps: ['Divide both sides of P_{1}V_{1} = P_{2}V_{2} by P_{1}.'],
        solve: ({ P2, V2, P1 }) => ({ value: (P2 * V2) / P1, substitution: `V_{1} = (${fmtNum(P2)} × ${fmtNum(V2)}) / ${fmtNum(P1)}` }),
      },
    },
  },
  {
    id: 'charles-law',
    name: "Charles's Law",
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'V_{1} / T_{1} = V_{2} / T_{2}',
    summary: 'At constant pressure and moles, gas volume is directly proportional to Kelvin temperature.',
    pyramid: {
      topSymbol: 'V_{1}T_{2}',
      topLabel: 'Cross Product',
      bottomLeftSymbol: 'V_{2}',
      bottomLeftLabel: 'Final Volume',
      bottomLeftKey: 'V2',
      bottomRightSymbol: 'T_{1}',
      bottomRightLabel: 'Initial Temp (K)',
      bottomRightKey: 'T1',
      note: 'Cross-multiply: V1·T2 = V2·T1 → solve any corner by dividing by its partner.',
    },
    variables: [
      { key: 'V2', symbol: 'V_{2}', name: 'Final Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '3.0' },
      { key: 'V1', symbol: 'V_{1}', name: 'Initial Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '2.0' },
      { key: 'T1', symbol: 'T_{1}', name: 'Initial Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '300' },
      { key: 'T2', symbol: 'T_{2}', name: 'Final Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '450' },
    ],
    derivations: {
      V2: {
        targetEquation: 'V_{2} = (V_{1} × T_{2}) / T_{1}',
        steps: ['Start with V_{1}/T_{1} = V_{2}/T_{2}', 'Multiply both sides by T_{2}: V_{2} = (V_{1}T_{2}) / T_{1}'],
        solve: ({ V1, T1, T2 }) => ({ value: (V1 * T2) / T1, substitution: `V_{2} = (${fmtNum(V1)} × ${fmtNum(T2)}) / ${fmtNum(T1)}` }),
      },
      T2: {
        targetEquation: 'T_{2} = (V_{2} × T_{1}) / V_{1}',
        steps: ['Cross-multiply V_{1}T_{2} = V_{2}T_{1}', 'Divide by V_{1}: T_{2} = (V_{2}T_{1}) / V_{1}'],
        solve: ({ V1, T1, V2 }) => ({ value: (V2 * T1) / V1, substitution: `T_{2} = (${fmtNum(V2)} × ${fmtNum(T1)}) / ${fmtNum(V1)}` }),
      },
      V1: {
        targetEquation: 'V_{1} = (V_{2} × T_{1}) / T_{2}',
        steps: ['Multiply V_{2}/T_{2} by T_{1} to isolate V_{1}.'],
        solve: ({ V2, T1, T2 }) => ({ value: (V2 * T1) / T2, substitution: `V_{1} = (${fmtNum(V2)} × ${fmtNum(T1)}) / ${fmtNum(T2)}` }),
      },
      T1: {
        targetEquation: 'T_{1} = (V_{1} × T_{2}) / V_{2}',
        steps: ['Cross-multiply V_{1}T_{2} = V_{2}T_{1} and divide by V_{2}.'],
        solve: ({ V1, V2, T2 }) => ({ value: (V1 * T2) / V2, substitution: `T_{1} = (${fmtNum(V1)} × ${fmtNum(T2)}) / ${fmtNum(V2)}` }),
      },
    },
  },
  {
    id: 'gay-lussac-law',
    name: "Gay-Lussac's Law",
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'P_{1} / T_{1} = P_{2} / T_{2}',
    summary: 'At constant volume and moles, gas pressure is directly proportional to Kelvin temperature.',
    pyramid: {
      topSymbol: 'P_{1}T_{2}',
      topLabel: 'Cross Product',
      bottomLeftSymbol: 'P_{2}',
      bottomLeftLabel: 'Final Pressure',
      bottomLeftKey: 'P2',
      bottomRightSymbol: 'T_{1}',
      bottomRightLabel: 'Initial Temp (K)',
      bottomRightKey: 'T1',
      note: 'Cross-multiply P1·T2 = P2·T1 to isolate any pressure or Kelvin temperature.',
    },
    variables: [
      { key: 'P2', symbol: 'P_{2}', name: 'Final Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.5' },
      { key: 'P1', symbol: 'P_{1}', name: 'Initial Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'T1', symbol: 'T_{1}', name: 'Initial Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '300' },
      { key: 'T2', symbol: 'T_{2}', name: 'Final Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '450' },
    ],
    derivations: {
      P2: {
        targetEquation: 'P_{2} = (P_{1} × T_{2}) / T_{1}',
        steps: ['Multiply both sides of P_{1}/T_{1} = P_{2}/T_{2} by T_{2}.'],
        solve: ({ P1, T1, T2 }) => ({ value: (P1 * T2) / T1, substitution: `P_{2} = (${fmtNum(P1)} × ${fmtNum(T2)}) / ${fmtNum(T1)}` }),
      },
      T2: {
        targetEquation: 'T_{2} = (P_{2} × T_{1}) / P_{1}',
        steps: ['Cross-multiply P_{1}T_{2} = P_{2}T_{1} and divide by P_{1}.'],
        solve: ({ P1, T1, P2 }) => ({ value: (P2 * T1) / P1, substitution: `T_{2} = (${fmtNum(P2)} × ${fmtNum(T1)}) / ${fmtNum(P1)}` }),
      },
      P1: {
        targetEquation: 'P_{1} = (P_{2} × T_{1}) / T_{2}',
        steps: ['Multiply both sides by T_{1}.'],
        solve: ({ P2, T1, T2 }) => ({ value: (P2 * T1) / T2, substitution: `P_{1} = (${fmtNum(P2)} × ${fmtNum(T1)}) / ${fmtNum(T2)}` }),
      },
      T1: {
        targetEquation: 'T_{1} = (P_{1} × T_{2}) / P_{2}',
        steps: ['Cross-multiply P_{1}T_{2} = P_{2}T_{1} and divide by P_{2}.'],
        solve: ({ P1, P2, T2 }) => ({ value: (P1 * T2) / P2, substitution: `T_{1} = (${fmtNum(P1)} × ${fmtNum(T2)}) / ${fmtNum(P2)}` }),
      },
    },
  },
  {
    id: 'avogadro-gas-law',
    name: "Avogadro's Gas Law",
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'V_{1} / n_{1} = V_{2} / n_{2}',
    summary: 'At constant temperature and pressure, gas volume is directly proportional to moles of gas.',
    pyramid: {
      topSymbol: 'V_{1}n_{2}',
      topLabel: 'Cross Product',
      bottomLeftSymbol: 'V_{2}',
      bottomLeftLabel: 'Final Volume',
      bottomLeftKey: 'V2',
      bottomRightSymbol: 'n_{1}',
      bottomRightLabel: 'Initial Moles',
      bottomRightKey: 'n1',
      note: 'V1·n2 = V2·n1 → isolate any volume or mole amount cleanly.',
    },
    variables: [
      { key: 'V2', symbol: 'V_{2}', name: 'Final Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '44.8' },
      { key: 'V1', symbol: 'V_{1}', name: 'Initial Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '22.4' },
      { key: 'n1', symbol: 'n_{1}', name: 'Initial Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '1.0' },
      { key: 'n2', symbol: 'n_{2}', name: 'Final Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '2.0' },
    ],
    derivations: {
      V2: {
        targetEquation: 'V_{2} = (V_{1} × n_{2}) / n_{1}',
        steps: ['Multiply V_{1}/n_{1} = V_{2}/n_{2} by n_{2}.'],
        solve: ({ V1, n1, n2 }) => ({ value: (V1 * n2) / n1, substitution: `V_{2} = (${fmtNum(V1)} × ${fmtNum(n2)}) / ${fmtNum(n1)}` }),
      },
      n2: {
        targetEquation: 'n_{2} = (V_{2} × n_{1}) / V_{1}',
        steps: ['Cross-multiply V_{1}n_{2} = V_{2}n_{1} and divide by V_{1}.'],
        solve: ({ V1, n1, V2 }) => ({ value: (V2 * n1) / V1, substitution: `n_{2} = (${fmtNum(V2)} × ${fmtNum(n1)}) / ${fmtNum(V1)}` }),
      },
      V1: {
        targetEquation: 'V_{1} = (V_{2} × n_{1}) / n_{2}',
        steps: ['Multiply both sides by n_{1}.'],
        solve: ({ V2, n1, n2 }) => ({ value: (V2 * n1) / n2, substitution: `V_{1} = (${fmtNum(V2)} × ${fmtNum(n1)}) / ${fmtNum(n2)}` }),
      },
      n1: {
        targetEquation: 'n_{1} = (V_{1} × n_{2}) / V_{2}',
        steps: ['Cross-multiply and divide by V_{2}.'],
        solve: ({ V1, V2, n2 }) => ({ value: (V1 * n2) / V2, substitution: `n_{1} = (${fmtNum(V1)} × ${fmtNum(n2)}) / ${fmtNum(V2)}` }),
      },
    },
  },
  {
    id: 'combined-gas-law',
    name: 'General (Combined) Gas Law',
    category: 'States of Matter & Gas Laws',
    equationDisplay: '(P_{1}V_{1}) / T_{1} = (P_{2}V_{2}) / T_{2}',
    summary: 'Combines Boyle, Charles, and Gay-Lussac laws for fixed-mole gas state changes across P, V, and T.',
    variables: [
      { key: 'P2', symbol: 'P_{2}', name: 'Final Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.2' },
      { key: 'V2', symbol: 'V_{2}', name: 'Final Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '3.0' },
      { key: 'T2', symbol: 'T_{2}', name: 'Final Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '350' },
      { key: 'P1', symbol: 'P_{1}', name: 'Initial Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'V1', symbol: 'V_{1}', name: 'Initial Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '4.0' },
      { key: 'T1', symbol: 'T_{1}', name: 'Initial Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '300' },
    ],
    derivations: {
      P2: {
        targetEquation: 'P_{2} = (P_{1}V_{1}T_{2}) / (T_{1}V_{2})',
        steps: ['Cross-multiply P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}', 'Divide by V_{2}T_{1}.'],
        solve: ({ P1, V1, T1, V2, T2 }) => ({ value: (P1 * V1 * T2) / (T1 * V2), substitution: `P_{2} = (${fmtNum(P1)}×${fmtNum(V1)}×${fmtNum(T2)}) / (${fmtNum(T1)}×${fmtNum(V2)})` }),
      },
      V2: {
        targetEquation: 'V_{2} = (P_{1}V_{1}T_{2}) / (T_{1}P_{2})',
        steps: ['Cross-multiply P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}', 'Divide by P_{2}T_{1}.'],
        solve: ({ P1, V1, T1, P2, T2 }) => ({ value: (P1 * V1 * T2) / (T1 * P2), substitution: `V_{2} = (${fmtNum(P1)}×${fmtNum(V1)}×${fmtNum(T2)}) / (${fmtNum(T1)}×${fmtNum(P2)})` }),
      },
      T2: {
        targetEquation: 'T_{2} = (P_{2}V_{2}T_{1}) / (P_{1}V_{1})',
        steps: ['Cross-multiply P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}', 'Divide by P_{1}V_{1}.'],
        solve: ({ P1, V1, T1, P2, V2 }) => ({ value: (P2 * V2 * T1) / (P1 * V1), substitution: `T_{2} = (${fmtNum(P2)}×${fmtNum(V2)}×${fmtNum(T1)}) / (${fmtNum(P1)}×${fmtNum(V1)})` }),
      },
      P1: {
        targetEquation: 'P_{1} = (P_{2}V_{2}T_{1}) / (T_{2}V_{1})',
        steps: ['Isolate P_{1} from P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}.'],
        solve: ({ P2, V2, T1, T2, V1 }) => ({ value: (P2 * V2 * T1) / (T2 * V1), substitution: `P_{1} = (${fmtNum(P2)}×${fmtNum(V2)}×${fmtNum(T1)}) / (${fmtNum(T2)}×${fmtNum(V1)})` }),
      },
      V1: {
        targetEquation: 'V_{1} = (P_{2}V_{2}T_{1}) / (T_{2}P_{1})',
        steps: ['Isolate V_{1} from P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}.'],
        solve: ({ P2, V2, T1, T2, P1 }) => ({ value: (P2 * V2 * T1) / (T2 * P1), substitution: `V_{1} = (${fmtNum(P2)}×${fmtNum(V2)}×${fmtNum(T1)}) / (${fmtNum(T2)}×${fmtNum(P1)})` }),
      },
      T1: {
        targetEquation: 'T_{1} = (P_{1}V_{1}T_{2}) / (P_{2}V_{2})',
        steps: ['Isolate T_{1} from P_{1}V_{1}T_{2} = P_{2}V_{2}T_{1}.'],
        solve: ({ P1, V1, T2, P2, V2 }) => ({ value: (P1 * V1 * T2) / (P2 * V2), substitution: `T_{1} = (${fmtNum(P1)}×${fmtNum(V1)}×${fmtNum(T2)}) / (${fmtNum(P2)}×${fmtNum(V2)})` }),
      },
    },
  },
  {
    id: 'ideal-gas-law',
    name: 'Ideal Gas Law',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'PV = nRT',
    summary: 'Universal ideal gas equation of state relating pressure, volume, moles, and Kelvin temperature.',
    constantsNote: 'R = 0.08206 L·atm/(mol·K) = 62.4 L·mmHg/(mol·K) = 8.3145 L·kPa/(mol·K)',
    pyramid: {
      topSymbol: 'PV = nRT',
      topLabel: 'Energy Product',
      bottomLeftSymbol: 'P · V',
      bottomLeftLabel: 'Solve P or V',
      bottomLeftKey: 'P',
      bottomRightSymbol: 'n · R · T',
      bottomRightLabel: 'Solve n or T',
      bottomRightKey: 'n',
      note: 'Both sides equal the same energy product: cover any variable and divide the other side by the remaining factors.',
    },
    variables: [
      { key: 'P', symbol: 'P', name: 'Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'V', symbol: 'V', name: 'Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '22.4' },
      { key: 'n', symbol: 'n', name: 'Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '1.0' },
      { key: 'T', symbol: 'T', name: 'Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '273.15' },
    ],
    derivations: {
      P: {
        targetEquation: 'P = (nRT) / V',
        steps: ['Start with PV = nRT', 'Divide both sides by V: P = (nRT) / V'],
        solve: ({ V, n, T }) => ({ value: (n * R_GAS_L_ATM * T) / V, substitution: `P = (${fmtNum(n)}×0.08206×${fmtNum(T)}) / ${fmtNum(V)}` }),
      },
      V: {
        targetEquation: 'V = (nRT) / P',
        steps: ['Start with PV = nRT', 'Divide both sides by P: V = (nRT) / P'],
        solve: ({ P, n, T }) => ({ value: (n * R_GAS_L_ATM * T) / P, substitution: `V = (${fmtNum(n)}×0.08206×${fmtNum(T)}) / ${fmtNum(P)}` }),
      },
      n: {
        targetEquation: 'n = (PV) / (RT)',
        steps: ['Start with PV = nRT', 'Divide both sides by RT: n = (PV) / (RT)'],
        solve: ({ P, V, T }) => ({ value: (P * V) / (R_GAS_L_ATM * T), substitution: `n = (${fmtNum(P)}×${fmtNum(V)}) / (0.08206×${fmtNum(T)})` }),
      },
      T: {
        targetEquation: 'T = (PV) / (nR)',
        steps: ['Start with PV = nRT', 'Divide both sides by nR: T = (PV) / (nR)'],
        solve: ({ P, V, n }) => ({ value: (P * V) / (n * R_GAS_L_ATM), substitution: `T = (${fmtNum(P)}×${fmtNum(V)}) / (${fmtNum(n)}×0.08206)` }),
      },
    },
  },
  {
    id: 'gas-moles-mass',
    name: 'Moles & Molecular Weight (Module 6)',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'n = m / MW',
    summary: 'Converts between sample mass (m), molecular weight (MW), and moles (n) as used in Module 6 gas stoichiometry.',
    pyramid: {
      topSymbol: 'm',
      topLabel: 'Sample Mass',
      topKey: 'm',
      bottomLeftSymbol: 'n',
      bottomLeftLabel: 'Moles',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'MW',
      bottomRightLabel: 'Molar Mass',
      bottomRightKey: 'MW',
      note: 'm = n × MW  |  n = m / MW  |  MW = m / n',
    },
    variables: [
      { key: 'n', symbol: 'n', name: 'Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '2.0' },
      { key: 'm', symbol: 'm', name: 'Sample Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '64.0' },
      { key: 'MW', symbol: 'MW', name: 'Molecular Weight', defaultUnit: 'g/mol', placeholder: '32.0' },
    ],
    derivations: {
      n: {
        targetEquation: 'n = m / MW',
        steps: ['Divide sample mass m (g) by molecular weight MW (g/mol).'],
        solve: ({ m, MW }) => ({ value: m / MW, substitution: `n = ${fmtNum(m)} / ${fmtNum(MW)}` }),
      },
      m: {
        targetEquation: 'm = n × MW',
        steps: ['Multiply moles n by molecular weight MW.'],
        solve: ({ n, MW }) => ({ value: n * MW, substitution: `m = ${fmtNum(n)} × ${fmtNum(MW)}` }),
      },
      MW: {
        targetEquation: 'MW = m / n',
        steps: ['Divide sample mass m by moles n.'],
        solve: ({ m, n }) => ({ value: m / n, substitution: `MW = ${fmtNum(m)} / ${fmtNum(n)}` }),
      },
    },
  },
  {
    id: 'ideal-gas-mass-derived',
    name: 'Ideal Gas Mass & Molar Mass (Derived)',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'PV = (m / MW)RT',
    summary: 'Derived by substituting n = m / MW into PV = nRT to find gas mass or unknown gas molar mass directly.',
    constantsNote: 'Derived from PV = nRT and n = m / MW',
    variables: [
      { key: 'MW', symbol: 'MW', name: 'Molar Mass', defaultUnit: 'g/mol', placeholder: '44.01' },
      { key: 'm', symbol: 'm', name: 'Gas Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '8.8' },
      { key: 'P', symbol: 'P', name: 'Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'V', symbol: 'V', name: 'Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '4.9' },
      { key: 'T', symbol: 'T', name: 'Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '298.15' },
    ],
    derivations: {
      MW: {
        targetEquation: 'MW = (mRT) / (PV)',
        steps: ['Substitute n = m/MW into PV = nRT → PV = (mRT)/MW', 'Multiply by MW and divide by PV: MW = (mRT)/(PV)'],
        solve: ({ m, P, V, T }) => ({ value: (m * R_GAS_L_ATM * T) / (P * V), substitution: `MW = (${fmtNum(m)}×0.08206×${fmtNum(T)}) / (${fmtNum(P)}×${fmtNum(V)})` }),
      },
      m: {
        targetEquation: 'm = (P × V × MW) / (RT)',
        steps: ['Isolate m from PV = (m/MW)RT → m = (PV·MW)/(RT)'],
        solve: ({ MW, P, V, T }) => ({ value: (P * V * MW) / (R_GAS_L_ATM * T), substitution: `m = (${fmtNum(P)}×${fmtNum(V)}×${fmtNum(MW)}) / (0.08206×${fmtNum(T)})` }),
      },
      P: {
        targetEquation: 'P = (mRT) / (V × MW)',
        steps: ['Divide (m/MW)RT by V.'],
        solve: ({ m, MW, V, T }) => ({ value: (m * R_GAS_L_ATM * T) / (V * MW), substitution: `P = (${fmtNum(m)}×0.08206×${fmtNum(T)}) / (${fmtNum(V)}×${fmtNum(MW)})` }),
      },
      V: {
        targetEquation: 'V = (mRT) / (P × MW)',
        steps: ['Divide (m/MW)RT by P.'],
        solve: ({ m, MW, P, T }) => ({ value: (m * R_GAS_L_ATM * T) / (P * MW), substitution: `V = (${fmtNum(m)}×0.08206×${fmtNum(T)}) / (${fmtNum(P)}×${fmtNum(MW)})` }),
      },
      T: {
        targetEquation: 'T = (P × V × MW) / (mR)',
        steps: ['Isolate T from PV·MW = mRT.'],
        solve: ({ P, V, MW, m }) => ({ value: (P * V * MW) / (m * R_GAS_L_ATM), substitution: `T = (${fmtNum(P)}×${fmtNum(V)}×${fmtNum(MW)}) / (${fmtNum(m)}×0.08206)` }),
      },
    },
  },
  {
    id: 'gas-density',
    name: 'Gas Density & Molar Mass (Derived)',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'ρ = (P × MW) / (RT)',
    summary: 'Derived form linking gas density ρ (g/L) to pressure, molar mass, and Kelvin temperature.',
    pyramid: {
      topSymbol: 'P · MW',
      topLabel: 'Pressure × Molar Mass',
      bottomLeftSymbol: 'ρ',
      bottomLeftLabel: 'Gas Density',
      bottomLeftKey: 'rho',
      bottomRightSymbol: 'RT',
      bottomRightLabel: 'R × Temp',
      bottomRightKey: 'T',
      note: 'ρ·RT = P·MW → ρ = (P·MW)/(RT) and MW = (ρRT)/P',
    },
    variables: [
      { key: 'rho', symbol: 'ρ', name: 'Gas Density', defaultUnit: 'g/L', units: DENSITY_G_L_UNITS, placeholder: '1.96' },
      { key: 'P', symbol: 'P', name: 'Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'MW', symbol: 'MW', name: 'Molar Mass', defaultUnit: 'g/mol', placeholder: '44.01' },
      { key: 'T', symbol: 'T', name: 'Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '273.15' },
    ],
    derivations: {
      rho: {
        targetEquation: 'ρ = (P × MW) / (RT)',
        steps: ['From PV = (m/MW)RT, rearrange m/V = ρ = (P×MW)/(RT).'],
        solve: ({ P, MW, T }) => ({ value: (P * MW) / (R_GAS_L_ATM * T), substitution: `ρ = (${fmtNum(P)}×${fmtNum(MW)}) / (0.08206×${fmtNum(T)})` }),
      },
      MW: {
        targetEquation: 'MW = (ρRT) / P',
        steps: ['Multiply ρ = (P×MW)/(RT) by RT and divide by P.'],
        solve: ({ rho, P, T }) => ({ value: (rho * R_GAS_L_ATM * T) / P, substitution: `MW = (${fmtNum(rho)}×0.08206×${fmtNum(T)}) / ${fmtNum(P)}` }),
      },
      P: {
        targetEquation: 'P = (ρRT) / MW',
        steps: ['Multiply ρ by RT and divide by MW.'],
        solve: ({ rho, MW, T }) => ({ value: (rho * R_GAS_L_ATM * T) / MW, substitution: `P = (${fmtNum(rho)}×0.08206×${fmtNum(T)}) / ${fmtNum(MW)}` }),
      },
      T: {
        targetEquation: 'T = (P × MW) / (ρR)',
        steps: ['Solve ρRT = P·MW for T.'],
        solve: ({ rho, P, MW }) => ({ value: (P * MW) / (rho * R_GAS_L_ATM), substitution: `T = (${fmtNum(P)}×${fmtNum(MW)}) / (${fmtNum(rho)}×0.08206)` }),
      },
    },
  },
  {
    id: 'dalton-partial',
    name: "Dalton's Law of Partial Pressures",
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'P_{total} = P_{1} + P_{2} + P_{3}',
    summary: 'Total pressure of a non-reacting gas mixture equals the sum of the partial pressures of all components.',
    variables: [
      { key: 'Ptot', symbol: 'P_{total}', name: 'Total Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.5' },
      { key: 'P1', symbol: 'P_{1}', name: 'Gas 1 Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '0.6' },
      { key: 'P2', symbol: 'P_{2}', name: 'Gas 2 Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '0.5' },
      { key: 'P3', symbol: 'P_{3}', name: 'Gas 3 Pressure (0 if 2 gases)', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '0.4' },
    ],
    derivations: {
      Ptot: {
        targetEquation: 'P_{total} = P_{1} + P_{2} + P_{3}',
        steps: ['Convert all partial pressures to the same unit and sum them directly.'],
        solve: ({ P1, P2, P3 }) => ({ value: P1 + P2 + P3, substitution: `P_{total} = ${fmtNum(P1)} + ${fmtNum(P2)} + ${fmtNum(P3)}` }),
      },
      P1: {
        targetEquation: 'P_{1} = P_{total} - P_{2} - P_{3}',
        steps: ['Subtract known partial pressures P_{2} and P_{3} from P_{total}.'],
        solve: ({ Ptot, P2, P3 }) => ({ value: Ptot - P2 - P3, substitution: `P_{1} = ${fmtNum(Ptot)} - ${fmtNum(P2)} - ${fmtNum(P3)}` }),
      },
      P2: {
        targetEquation: 'P_{2} = P_{total} - P_{1} - P_{3}',
        steps: ['Subtract P_{1} and P_{3} from P_{total}.'],
        solve: ({ Ptot, P1, P3 }) => ({ value: Ptot - P1 - P3, substitution: `P_{2} = ${fmtNum(Ptot)} - ${fmtNum(P1)} - ${fmtNum(P3)}` }),
      },
      P3: {
        targetEquation: 'P_{3} = P_{total} - P_{1} - P_{2}',
        steps: ['Subtract P_{1} and P_{2} from P_{total}.'],
        solve: ({ Ptot, P1, P2 }) => ({ value: Ptot - P1 - P2, substitution: `P_{3} = ${fmtNum(Ptot)} - ${fmtNum(P1)} - ${fmtNum(P2)}` }),
      },
    },
  },
  {
    id: 'gas-over-water',
    name: 'Gas Collected Over Water',
    category: 'States of Matter & Gas Laws',
    equationDisplay: 'P_{gas} = P_{total} - P_{water}',
    summary: 'Applies Dalton’s law to subtract water vapor pressure from total wet-gas barometric pressure.',
    variables: [
      { key: 'Pgas', symbol: 'P_{gas}', name: 'Dry Gas Pressure', defaultUnit: 'mmHg', units: PRESSURE_ATM_UNITS, placeholder: '736.2' },
      { key: 'Ptot', symbol: 'P_{total}', name: 'Barometric Total Pressure', defaultUnit: 'mmHg', units: PRESSURE_ATM_UNITS, placeholder: '760' },
      { key: 'Pwater', symbol: 'P_{water}', name: 'Water Vapor Pressure', defaultUnit: 'mmHg', units: PRESSURE_ATM_UNITS, placeholder: '23.8' },
    ],
    derivations: {
      Pgas: {
        targetEquation: 'P_{gas} = P_{total} - P_{water}',
        steps: ['Subtract vapor pressure of H_{2}O at lab temperature from total pressure.'],
        solve: ({ Ptot, Pwater }) => ({ value: Ptot - Pwater, substitution: `P_{gas} = ${fmtNum(Ptot)} - ${fmtNum(Pwater)}` }),
      },
      Ptot: {
        targetEquation: 'P_{total} = P_{gas} + P_{water}',
        steps: ['Add dry gas pressure and water vapor pressure.'],
        solve: ({ Pgas, Pwater }) => ({ value: Pgas + Pwater, substitution: `P_{total} = ${fmtNum(Pgas)} + ${fmtNum(Pwater)}` }),
      },
      Pwater: {
        targetEquation: 'P_{water} = P_{total} - P_{gas}',
        steps: ['Subtract dry gas pressure from total pressure.'],
        solve: ({ Ptot, Pgas }) => ({ value: Ptot - Pgas, substitution: `P_{water} = ${fmtNum(Ptot)} - ${fmtNum(Pgas)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 7: THERMOCHEMISTRY & ENERGY
  // =========================================================================
  {
    id: 'first-law-thermo',
    name: 'First Law of Thermodynamics (Internal Energy)',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔU = q + w',
    summary: 'Total change in internal energy equals heat added to the system (q) plus work done on the system (w).',
    variables: [
      { key: 'dU', symbol: 'ΔU', name: 'Internal Energy Change', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '150' },
      { key: 'q', symbol: 'q', name: 'Heat Exchange', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '250' },
      { key: 'w', symbol: 'w', name: 'Work (+ on sys, - by sys)', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '-100' },
    ],
    derivations: {
      dU: {
        targetEquation: 'ΔU = q + w',
        steps: ['Sum q and w using IUPAC sign conventions (+ into system, − out of system).'],
        solve: ({ q, w }) => ({ value: q + w, substitution: `ΔU = ${fmtNum(q)} + (${fmtNum(w)})` }),
      },
      q: {
        targetEquation: 'q = ΔU - w',
        steps: ['Subtract work w from ΔU.'],
        solve: ({ dU, w }) => ({ value: dU - w, substitution: `q = ${fmtNum(dU)} - (${fmtNum(w)})` }),
      },
      w: {
        targetEquation: 'w = ΔU - q',
        steps: ['Subtract heat q from ΔU.'],
        solve: ({ dU, q }) => ({ value: dU - q, substitution: `w = ${fmtNum(dU)} - (${fmtNum(q)})` }),
      },
    },
  },
  {
    id: 'specific-heat',
    name: 'Specific Heat Equation',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'q = m × c × ΔT',
    summary: 'Calculates heat absorbed or released from mass, specific heat capacity c, and temperature change ΔT.',
    constantsNote: 'Water specific heat: c = 4.184 J/(g·°C)',
    pyramid: {
      topSymbol: 'q',
      topLabel: 'Heat Energy',
      topKey: 'q',
      bottomLeftSymbol: 'm · c',
      bottomLeftLabel: 'Mass × Spec. Heat',
      bottomLeftKey: 'm',
      bottomRightSymbol: 'ΔT',
      bottomRightLabel: 'Temp Change',
      bottomRightKey: 'dT',
      note: 'q = m·c·ΔT  |  ΔT = q / (m·c)  |  m = q / (c·ΔT)  |  c = q / (m·ΔT)',
    },
    variables: [
      { key: 'q', symbol: 'q', name: 'Heat Energy', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '4184' },
      { key: 'm', symbol: 'm', name: 'Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '100' },
      { key: 'c', symbol: 'c', name: 'Specific Heat Capacity', defaultUnit: 'J/(g·K)', placeholder: '4.184' },
      { key: 'dT', symbol: 'ΔT', name: 'Temperature Change (T_{f} - T_{i})', defaultUnit: 'K (or °C)', units: TEMP_DELTA_UNITS, placeholder: '10' },
    ],
    derivations: {
      q: {
        targetEquation: 'q = m × c × ΔT',
        steps: ['Multiply mass m, specific heat c, and temperature change ΔT.'],
        solve: ({ m, c, dT }) => ({ value: m * c * dT, substitution: `q = ${fmtNum(m)} × ${fmtNum(c)} × ${fmtNum(dT)}` }),
      },
      m: {
        targetEquation: 'm = q / (c × ΔT)',
        steps: ['Divide heat q by (c × ΔT).'],
        solve: ({ q, c, dT }) => ({ value: q / (c * dT), substitution: `m = ${fmtNum(q)} / (${fmtNum(c)} × ${fmtNum(dT)})` }),
      },
      c: {
        targetEquation: 'c = q / (m × ΔT)',
        steps: ['Divide heat q by (m × ΔT).'],
        solve: ({ q, m, dT }) => ({ value: q / (m * dT), substitution: `c = ${fmtNum(q)} / (${fmtNum(m)} × ${fmtNum(dT)})` }),
      },
      dT: {
        targetEquation: 'ΔT = q / (m × c)',
        steps: ['Divide heat q by (m × c).'],
        solve: ({ q, m, c }) => ({ value: q / (m * c), substitution: `ΔT = ${fmtNum(q)} / (${fmtNum(m)} × ${fmtNum(c)})` }),
      },
    },
  },
  {
    id: 'heat-capacity',
    name: 'Heat Capacity Transfer',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'q = C × ΔT',
    summary: 'Uses extensive heat capacity C (such as a bomb calorimeter constant in J/K or kJ/°C).',
    pyramid: {
      topSymbol: 'q',
      topLabel: 'Heat Energy',
      topKey: 'q',
      bottomLeftSymbol: 'C',
      bottomLeftLabel: 'Heat Capacity',
      bottomLeftKey: 'C',
      bottomRightSymbol: 'ΔT',
      bottomRightLabel: 'Temp Change',
      bottomRightKey: 'dT',
      note: 'q = C × ΔT  |  C = q / ΔT  |  ΔT = q / C',
    },
    variables: [
      { key: 'q', symbol: 'q', name: 'Heat Energy', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '12500' },
      { key: 'C', symbol: 'C', name: 'Heat Capacity', defaultUnit: 'J/K', placeholder: '2500' },
      { key: 'dT', symbol: 'ΔT', name: 'Temperature Change', defaultUnit: 'K (or °C)', units: TEMP_DELTA_UNITS, placeholder: '5.0' },
    ],
    derivations: {
      q: {
        targetEquation: 'q = C × ΔT',
        steps: ['Multiply calorimeter heat capacity C by ΔT.'],
        solve: ({ C, dT }) => ({ value: C * dT, substitution: `q = ${fmtNum(C)} × ${fmtNum(dT)}` }),
      },
      C: {
        targetEquation: 'C = q / ΔT',
        steps: ['Divide heat energy q by temperature change ΔT.'],
        solve: ({ q, dT }) => ({ value: q / dT, substitution: `C = ${fmtNum(q)} / ${fmtNum(dT)}` }),
      },
      dT: {
        targetEquation: 'ΔT = q / C',
        steps: ['Divide heat energy q by heat capacity C.'],
        solve: ({ q, C }) => ({ value: q / C, substitution: `ΔT = ${fmtNum(q)} / ${fmtNum(C)}` }),
      },
    },
  },
  {
    id: 'delta-temp',
    name: 'Temperature Change (ΔT)',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔT = T_{f} - T_{i}',
    summary: 'Calculates temperature change or solves for final/initial temperature in calorimetry problems.',
    variables: [
      { key: 'dT', symbol: 'ΔT', name: 'Temperature Change', defaultUnit: 'K (or °C)', placeholder: '12.5' },
      { key: 'Tf', symbol: 'T_{f}', name: 'Final Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '310.65' },
      { key: 'Ti', symbol: 'T_{i}', name: 'Initial Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '298.15' },
    ],
    derivations: {
      dT: {
        targetEquation: 'ΔT = T_{f} - T_{i}',
        steps: ['Subtract initial temperature T_{i} from final temperature T_{f}.'],
        solve: ({ Tf, Ti }) => ({ value: Tf - Ti, substitution: `ΔT = ${fmtNum(Tf)} - ${fmtNum(Ti)}` }),
      },
      Tf: {
        targetEquation: 'T_{f} = T_{i} + ΔT',
        steps: ['Add ΔT to initial temperature T_{i}.'],
        solve: ({ Ti, dT }) => ({ value: Ti + dT, substitution: `T_{f} = ${fmtNum(Ti)} + ${fmtNum(dT)}` }),
      },
      Ti: {
        targetEquation: 'T_{i} = T_{f} - ΔT',
        steps: ['Subtract ΔT from final temperature T_{f}.'],
        solve: ({ Tf, dT }) => ({ value: Tf - dT, substitution: `T_{i} = ${fmtNum(Tf)} - ${fmtNum(dT)}` }),
      },
    },
  },
  {
    id: 'pv-work',
    name: 'Pressure-Volume Work',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'w = -P_{ext} × ΔV',
    summary: 'Calculates expansion or compression work against constant external pressure with automatic L·atm → J conversion.',
    constantsNote: '1 L·atm = 101.325 J (Module 7 also uses 101.3 J)',
    pyramid: {
      topSymbol: '-w',
      topLabel: 'Negated Work',
      topKey: 'w',
      bottomLeftSymbol: 'P_{ext}',
      bottomLeftLabel: 'External Pressure',
      bottomLeftKey: 'P',
      bottomRightSymbol: 'ΔV',
      bottomRightLabel: 'Volume Change',
      bottomRightKey: 'dV',
      note: 'w = -P·ΔV  |  ΔV = -w / P  |  P = -w / ΔV',
    },
    variables: [
      { key: 'w', symbol: 'w', name: 'PV Work', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '-506.6' },
      { key: 'P', symbol: 'P_{ext}', name: 'External Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.0' },
      { key: 'dV', symbol: 'ΔV', name: 'Volume Change (V_{f} - V_{i})', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '5.0' },
    ],
    derivations: {
      w: {
        targetEquation: 'w = -P_{ext} × ΔV × 101.325 J/(L·atm)',
        steps: ['Compute w in L·atm as -P×ΔV', 'Multiply by 101.325 to express work in Joules (J).'],
        solve: ({ P, dV }) => ({ value: -P * dV * 101.325, substitution: `w = -(${fmtNum(P)}×${fmtNum(dV)}) × 101.325` }),
      },
      P: {
        targetEquation: 'P_{ext} = -w / (ΔV × 101.325)',
        steps: ['Convert work from J to L·atm by dividing by 101.325', 'Divide -w by ΔV.'],
        solve: ({ w, dV }) => ({ value: -w / (dV * 101.325), substitution: `P = -(${fmtNum(w)}) / (${fmtNum(dV)}×101.325)` }),
      },
      dV: {
        targetEquation: 'ΔV = -w / (P_{ext} × 101.325)',
        steps: ['Convert work to L·atm and divide by -P_{ext}.'],
        solve: ({ w, P }) => ({ value: -w / (P * 101.325), substitution: `ΔV = -(${fmtNum(w)}) / (${fmtNum(P)}×101.325)` }),
      },
    },
  },
  {
    id: 'calorimetry-balance',
    name: 'Calorimetry Heat Balance',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'q_{rxn} = -(q_{soln} + q_{cal})',
    summary: 'Conserves thermal energy inside a coffee-cup or bomb calorimeter: heat released by reaction equals heat absorbed by surroundings.',
    variables: [
      { key: 'qrxn', symbol: 'q_{rxn}', name: 'Reaction Heat', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '-8500' },
      { key: 'qsoln', symbol: 'q_{soln}', name: 'Solution Heat', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '7200' },
      { key: 'qcal', symbol: 'q_{cal}', name: 'Calorimeter Heat (0 if ignored)', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '1300' },
    ],
    derivations: {
      qrxn: {
        targetEquation: 'q_{rxn} = -(q_{soln} + q_{cal})',
        steps: ['Sum solution and calorimeter heat gains, then negate to obtain reaction heat.'],
        solve: ({ qsoln, qcal }) => ({ value: -(qsoln + qcal), substitution: `q_{rxn} = -(${fmtNum(qsoln)} + ${fmtNum(qcal)})` }),
      },
      qsoln: {
        targetEquation: 'q_{soln} = -q_{rxn} - q_{cal}',
        steps: ['Negate q_{rxn} and subtract q_{cal}.'],
        solve: ({ qrxn, qcal }) => ({ value: -qrxn - qcal, substitution: `q_{soln} = -(${fmtNum(qrxn)}) - ${fmtNum(qcal)}` }),
      },
      qcal: {
        targetEquation: 'q_{cal} = -q_{rxn} - q_{soln}',
        steps: ['Negate q_{rxn} and subtract q_{soln}.'],
        solve: ({ qrxn, qsoln }) => ({ value: -qrxn - qsoln, substitution: `q_{cal} = -(${fmtNum(qrxn)}) - ${fmtNum(qsoln)}` }),
      },
    },
  },
  {
    id: 'enthalpy-change',
    name: 'Enthalpy Change of Reaction',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔH = H_{products} - H_{reactants}',
    summary: 'Defines enthalpy change from product and reactant enthalpies (negative = exothermic, positive = endothermic).',
    variables: [
      { key: 'dH', symbol: 'ΔH', name: 'Enthalpy Change', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-890' },
      { key: 'Hp', symbol: 'H_{prod}', name: 'Products Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-1200' },
      { key: 'Hr', symbol: 'H_{react}', name: 'Reactants Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-310' },
    ],
    derivations: {
      dH: {
        targetEquation: 'ΔH = H_{prod} - H_{react}',
        steps: ['Subtract reactant enthalpy from product enthalpy.'],
        solve: ({ Hp, Hr }) => ({ value: Hp - Hr, substitution: `ΔH = ${fmtNum(Hp)} - (${fmtNum(Hr)})` }),
      },
      Hp: {
        targetEquation: 'H_{prod} = H_{react} + ΔH',
        steps: ['Add ΔH to H_{react}.'],
        solve: ({ Hr, dH }) => ({ value: Hr + dH, substitution: `H_{prod} = ${fmtNum(Hr)} + (${fmtNum(dH)})` }),
      },
      Hr: {
        targetEquation: 'H_{react} = H_{prod} - ΔH',
        steps: ['Subtract ΔH from H_{prod}.'],
        solve: ({ Hp, dH }) => ({ value: Hp - dH, substitution: `H_{react} = ${fmtNum(Hp)} - (${fmtNum(dH)})` }),
      },
    },
  },
  {
    id: 'thermo-scaling',
    name: 'Thermochemical Enthalpy Scaling',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔH_{total} = n × ΔH_{molar}',
    summary: 'Scales molar reaction enthalpy proportionally by moles reacted (extensive property of ΔH).',
    pyramid: {
      topSymbol: 'ΔH_{total}',
      topLabel: 'Total Heat',
      topKey: 'dHtot',
      bottomLeftSymbol: 'n',
      bottomLeftLabel: 'Moles Reacted',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'ΔH_{molar}',
      bottomRightLabel: 'Molar Enthalpy',
      bottomRightKey: 'dHm',
      note: 'ΔH_total = n × ΔH_molar  |  n = ΔH_total / ΔH_molar  |  ΔH_molar = ΔH_total / n',
    },
    variables: [
      { key: 'dHtot', symbol: 'ΔH_{total}', name: 'Total Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-1780' },
      { key: 'n', symbol: 'n', name: 'Moles Reacted', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '2.0' },
      { key: 'dHm', symbol: 'ΔH_{molar}', name: 'Molar Enthalpy (kJ/mol)', defaultUnit: 'kJ/mol', placeholder: '-890' },
    ],
    derivations: {
      dHtot: {
        targetEquation: 'ΔH_{total} = n × ΔH_{molar}',
        steps: ['Multiply moles reacted n by molar reaction enthalpy ΔH_{molar}.'],
        solve: ({ n, dHm }) => ({ value: n * dHm, substitution: `ΔH_{total} = ${fmtNum(n)} × (${fmtNum(dHm)})` }),
      },
      n: {
        targetEquation: 'n = ΔH_{total} / ΔH_{molar}',
        steps: ['Divide total enthalpy by molar enthalpy.'],
        solve: ({ dHtot, dHm }) => ({ value: dHtot / dHm, substitution: `n = ${fmtNum(dHtot)} / (${fmtNum(dHm)})` }),
      },
      dHm: {
        targetEquation: 'ΔH_{molar} = ΔH_{total} / n',
        steps: ['Divide total enthalpy by moles reacted n.'],
        solve: ({ dHtot, n }) => ({ value: dHtot / n, substitution: `ΔH_{molar} = ${fmtNum(dHtot)} / ${fmtNum(n)}` }),
      },
    },
  },
  {
    id: 'hess-law-sum',
    name: "Hess's Law Step Summation",
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔH_{net} = ΔH_{1} + ΔH_{2}',
    summary: 'Because enthalpy is a state function, summing multi-step reaction enthalpies yields the net reaction ΔH.',
    variables: [
      { key: 'dHnet', symbol: 'ΔH_{net}', name: 'Net Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-393.5' },
      { key: 'dH1', symbol: 'ΔH_{1}', name: 'Step 1 Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-110.5' },
      { key: 'dH2', symbol: 'ΔH_{2}', name: 'Step 2 Enthalpy', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-283.0' },
    ],
    derivations: {
      dHnet: {
        targetEquation: 'ΔH_{net} = ΔH_{1} + ΔH_{2}',
        steps: ['Add individual step enthalpies after flipping signs/multiplying coefficients as needed.'],
        solve: ({ dH1, dH2 }) => ({ value: dH1 + dH2, substitution: `ΔH_{net} = ${fmtNum(dH1)} + (${fmtNum(dH2)})` }),
      },
      dH1: {
        targetEquation: 'ΔH_{1} = ΔH_{net} - ΔH_{2}',
        steps: ['Subtract ΔH_{2} from ΔH_{net}.'],
        solve: ({ dHnet, dH2 }) => ({ value: dHnet - dH2, substitution: `ΔH_{1} = ${fmtNum(dHnet)} - (${fmtNum(dH2)})` }),
      },
      dH2: {
        targetEquation: 'ΔH_{2} = ΔH_{net} - ΔH_{1}',
        steps: ['Subtract ΔH_{1} from ΔH_{net}.'],
        solve: ({ dHnet, dH1 }) => ({ value: dHnet - dH1, substitution: `ΔH_{2} = ${fmtNum(dHnet)} - (${fmtNum(dH1)})` }),
      },
    },
  },
  {
    id: 'bond-energy-enthalpy',
    name: 'Bond Energy Enthalpy Estimate',
    category: 'Thermochemistry & Energy',
    equationDisplay: 'ΔH ≈ ΣE_{broken} - ΣE_{formed}',
    summary: 'Estimates reaction ΔH from total bond dissociation energies broken (reactants) minus formed (products).',
    variables: [
      { key: 'dH', symbol: 'ΔH', name: 'Estimated ΔH', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '-184' },
      { key: 'Ebrok', symbol: 'ΣE_{broken}', name: 'Bonds Broken (Reactants)', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '678' },
      { key: 'Eform', symbol: 'ΣE_{formed}', name: 'Bonds Formed (Products)', defaultUnit: 'kJ', units: ENERGY_KJ_UNITS, placeholder: '862' },
    ],
    derivations: {
      dH: {
        targetEquation: 'ΔH ≈ ΣE_{broken} - ΣE_{formed}',
        steps: ['Breaking bonds costs energy (+); forming bonds releases energy (−).'],
        solve: ({ Ebrok, Eform }) => ({ value: Ebrok - Eform, substitution: `ΔH = ${fmtNum(Ebrok)} - ${fmtNum(Eform)}` }),
      },
      Ebrok: {
        targetEquation: 'ΣE_{broken} = ΔH + ΣE_{formed}',
        steps: ['Add ΔH to energy of bonds formed.'],
        solve: ({ dH, Eform }) => ({ value: dH + Eform, substitution: `ΣE_{broken} = ${fmtNum(dH)} + ${fmtNum(Eform)}` }),
      },
      Eform: {
        targetEquation: 'ΣE_{formed} = ΣE_{broken} - ΔH',
        steps: ['Subtract ΔH from energy of bonds broken.'],
        solve: ({ Ebrok, dH }) => ({ value: Ebrok - dH, substitution: `ΣE_{formed} = ${fmtNum(Ebrok)} - (${fmtNum(dH)})` }),
      },
    },
  },

  // =========================================================================
  // MODULE 8: CHEMICAL EQUILIBRIUM
  // =========================================================================
  {
    id: 'eq-molar-conc',
    name: 'Equilibrium Molar Concentration',
    category: 'Chemical Equilibrium',
    equationDisplay: 'c = n / V',
    summary: 'Calculates molar concentration c (mol/L) from equilibrium moles and vessel volume (Module 8 Example 4).',
    pyramid: {
      topSymbol: 'n',
      topLabel: 'Moles',
      topKey: 'n',
      bottomLeftSymbol: 'c',
      bottomLeftLabel: 'Molarity [X]',
      bottomLeftKey: 'c',
      bottomRightSymbol: 'V',
      bottomRightLabel: 'Vessel Volume',
      bottomRightKey: 'V',
      note: 'n = c × V  |  c = n / V  |  V = n / c',
    },
    variables: [
      { key: 'c', symbol: 'c', name: 'Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.25' },
      { key: 'n', symbol: 'n', name: 'Moles', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '0.5' },
      { key: 'V', symbol: 'V', name: 'Container Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '2.0' },
    ],
    derivations: {
      c: {
        targetEquation: 'c = n / V',
        steps: ['Divide moles n by container volume V in liters.'],
        solve: ({ n, V }) => ({ value: n / V, substitution: `c = ${fmtNum(n)} / ${fmtNum(V)}` }),
      },
      n: {
        targetEquation: 'n = c × V',
        steps: ['Multiply concentration c by volume V.'],
        solve: ({ c, V }) => ({ value: c * V, substitution: `n = ${fmtNum(c)} × ${fmtNum(V)}` }),
      },
      V: {
        targetEquation: 'V = n / c',
        steps: ['Divide moles n by concentration c.'],
        solve: ({ n, c }) => ({ value: n / c, substitution: `V = ${fmtNum(n)} / ${fmtNum(c)}` }),
      },
    },
  },
  {
    id: 'kc-expression',
    name: 'Equilibrium Constant K_{c} (aA ⇌ cC)',
    category: 'Chemical Equilibrium',
    equationDisplay: 'K_{c} = [C]^{c} / [A]^{a}',
    summary: 'Computes reaction equilibrium constant K_{c} or equilibrium concentration for single/paired species with exponents.',
    variables: [
      { key: 'Kc', symbol: 'K_{c}', name: 'Equilibrium Constant', defaultUnit: 'unitless', placeholder: '4.0' },
      { key: 'C', symbol: '[C]', name: 'Product Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.4' },
      { key: 'cExp', symbol: 'c', name: 'Product Coefficient', defaultUnit: 'coef', placeholder: '2' },
      { key: 'A', symbol: '[A]', name: 'Reactant Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.2' },
      { key: 'aExp', symbol: 'a', name: 'Reactant Coefficient', defaultUnit: 'coef', placeholder: '2' },
    ],
    derivations: {
      Kc: {
        targetEquation: 'K_{c} = [C]^{c} / [A]^{a}',
        steps: ['Raise product concentration to coefficient c and divide by reactant concentration raised to a.'],
        solve: ({ C, cExp, A, aExp }) => ({ value: Math.pow(C, cExp) / Math.pow(A, aExp), substitution: `K_{c} = ${fmtNum(C)}^{${cExp}} / ${fmtNum(A)}^{${aExp}}` }),
      },
      C: {
        targetEquation: '[C] = (K_{c} × [A]^{a})^{1/c}',
        steps: ['Multiply K_{c} by [A]^{a}, then take the c-th root.'],
        solve: ({ Kc, cExp, A, aExp }) => ({ value: Math.pow(Kc * Math.pow(A, aExp), 1 / cExp), substitution: `[C] = (${fmtNum(Kc)} × ${fmtNum(A)}^{${aExp}})^{1/${cExp}}` }),
      },
      A: {
        targetEquation: '[A] = ([C]^{c} / K_{c})^{1/a}',
        steps: ['Divide [C]^{c} by K_{c}, then take the a-th root.'],
        solve: ({ Kc, C, cExp, aExp }) => ({ value: Math.pow(Math.pow(C, cExp) / Kc, 1 / aExp), substitution: `[A] = (${fmtNum(C)}^{${cExp}} / ${fmtNum(Kc)})^{1/${aExp}}` }),
      },
      cExp: {
        targetEquation: 'c = ln(K_{c}·[A]^{a}) / ln([C])',
        steps: ['Apply natural logarithm to isolate exponent c.'],
        solve: ({ Kc, C, A, aExp }) => ({ value: Math.log(Kc * Math.pow(A, aExp)) / Math.log(C), substitution: `c = ln(${fmtNum(Kc)}·${fmtNum(A)}^{${aExp}}) / ln(${fmtNum(C)})` }),
      },
      aExp: {
        targetEquation: 'a = ln([C]^{c} / K_{c}) / ln([A])',
        steps: ['Apply natural logarithm to isolate exponent a.'],
        solve: ({ Kc, C, cExp, A }) => ({ value: Math.log(Math.pow(C, cExp) / Kc) / Math.log(A), substitution: `a = ln(${fmtNum(C)}^{${cExp}}/${fmtNum(Kc)}) / ln(${fmtNum(A)})` }),
      },
    },
  },
  {
    id: 'kp-expression',
    name: 'Partial Pressure Constant K_{p} (aA ⇌ cC)',
    category: 'Chemical Equilibrium',
    equationDisplay: 'K_{p} = P_{C}^{c} / P_{A}^{a}',
    summary: 'Equilibrium constant expressed in partial pressures (atm or bar) raised to stoichiometric gas coefficients.',
    variables: [
      { key: 'Kp', symbol: 'K_{p}', name: 'Pressure Equilibrium Constant', defaultUnit: 'unitless', placeholder: '9.0' },
      { key: 'PC', symbol: 'P_{C}', name: 'Product Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '1.5' },
      { key: 'cExp', symbol: 'c', name: 'Product Coefficient', defaultUnit: 'coef', placeholder: '2' },
      { key: 'PA', symbol: 'P_{A}', name: 'Reactant Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '0.5' },
      { key: 'aExp', symbol: 'a', name: 'Reactant Coefficient', defaultUnit: 'coef', placeholder: '2' },
    ],
    derivations: {
      Kp: {
        targetEquation: 'K_{p} = P_{C}^{c} / P_{A}^{a}',
        steps: ['Raise P_{C} to power c and divide by P_{A} to power a.'],
        solve: ({ PC, cExp, PA, aExp }) => ({ value: Math.pow(PC, cExp) / Math.pow(PA, aExp), substitution: `K_{p} = ${fmtNum(PC)}^{${cExp}} / ${fmtNum(PA)}^{${aExp}}` }),
      },
      PC: {
        targetEquation: 'P_{C} = (K_{p} × P_{A}^{a})^{1/c}',
        steps: ['Multiply K_{p} by P_{A}^{a} and take the c-th root.'],
        solve: ({ Kp, cExp, PA, aExp }) => ({ value: Math.pow(Kp * Math.pow(PA, aExp), 1 / cExp), substitution: `P_{C} = (${fmtNum(Kp)}×${fmtNum(PA)}^{${aExp}})^{1/${cExp}}` }),
      },
      PA: {
        targetEquation: 'P_{A} = (P_{C}^{c} / K_{p})^{1/a}',
        steps: ['Divide P_{C}^{c} by K_{p} and take the a-th root.'],
        solve: ({ Kp, PC, cExp, aExp }) => ({ value: Math.pow(Math.pow(PC, cExp) / Kp, 1 / aExp), substitution: `P_{A} = (${fmtNum(PC)}^{${cExp}}/${fmtNum(Kp)})^{1/${aExp}}` }),
      },
      cExp: {
        targetEquation: 'c = ln(K_{p}·P_{A}^{a}) / ln(P_{C})',
        steps: ['Solve exponent via logarithm.'],
        solve: ({ Kp, PC, PA, aExp }) => ({ value: Math.log(Kp * Math.pow(PA, aExp)) / Math.log(PC), substitution: `c = ln(${fmtNum(Kp)}·${fmtNum(PA)}^{${aExp}})/ln(${fmtNum(PC)})` }),
      },
      aExp: {
        targetEquation: 'a = ln(P_{C}^{c} / K_{p}) / ln(P_{A})',
        steps: ['Solve exponent via logarithm.'],
        solve: ({ Kp, PC, cExp, PA }) => ({ value: Math.log(Math.pow(PC, cExp) / Kp) / Math.log(PA), substitution: `a = ln(${fmtNum(PC)}^{${cExp}}/${fmtNum(Kp)})/ln(${fmtNum(PA)})` }),
      },
    },
  },
  {
    id: 'kp-kc-relation',
    name: 'K_{p} & K_{c} Relationship',
    category: 'Chemical Equilibrium',
    equationDisplay: 'K_{p} = K_{c}(RT)^{Δn}',
    summary: 'Relates pressure and molarity equilibrium constants via Δn = (moles gas products) − (moles gas reactants).',
    constantsNote: 'R = 0.08206 L·atm/(mol·K)',
    pyramid: {
      topSymbol: 'K_{p}',
      topLabel: 'Pressure K',
      topKey: 'Kp',
      bottomLeftSymbol: 'K_{c}',
      bottomLeftLabel: 'Molarity K',
      bottomLeftKey: 'Kc',
      bottomRightSymbol: '(RT)^{Δn}',
      bottomRightLabel: 'Gas Factor',
      bottomRightKey: 'T',
      note: 'Kp = Kc·(RT)^{Δn}  |  Kc = Kp / (RT)^{Δn}',
    },
    variables: [
      { key: 'Kp', symbol: 'K_{p}', name: 'Pressure Constant', defaultUnit: 'unitless', placeholder: '0.49' },
      { key: 'Kc', symbol: 'K_{c}', name: 'Concentration Constant', defaultUnit: 'unitless', placeholder: '12.0' },
      { key: 'T', symbol: 'T', name: 'Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '298.15' },
      { key: 'dn', symbol: 'Δn', name: 'Δn (gas prod − gas react)', defaultUnit: 'mol', placeholder: '-1' },
    ],
    derivations: {
      Kp: {
        targetEquation: 'K_{p} = K_{c} × (0.08206 × T)^{Δn}',
        steps: ['Compute RT = 0.08206 × T', 'Raise RT to Δn and multiply by K_{c}.'],
        solve: ({ Kc, T, dn }) => ({ value: Kc * Math.pow(R_GAS_L_ATM * T, dn), substitution: `K_{p} = ${fmtNum(Kc)} × (0.08206×${fmtNum(T)})^{${dn}}` }),
      },
      Kc: {
        targetEquation: 'K_{c} = K_{p} / (0.08206 × T)^{Δn}',
        steps: ['Divide K_{p} by (RT)^{Δn}.'],
        solve: ({ Kp, T, dn }) => ({ value: Kp / Math.pow(R_GAS_L_ATM * T, dn), substitution: `K_{c} = ${fmtNum(Kp)} / (0.08206×${fmtNum(T)})^{${dn}}` }),
      },
      T: {
        targetEquation: 'T = (K_{p} / K_{c})^{1/Δn} / R',
        steps: ['Take the (1/Δn)-th root of K_{p}/K_{c}, then divide by R = 0.08206.'],
        solve: ({ Kp, Kc, dn }) => ({ value: Math.pow(Kp / Kc, 1 / dn) / R_GAS_L_ATM, substitution: `T = (${fmtNum(Kp)}/${fmtNum(Kc)})^{1/${dn}} / 0.08206` }),
      },
      dn: {
        targetEquation: 'Δn = ln(K_{p} / K_{c}) / ln(RT)',
        steps: ['Apply natural log to both sides: Δn = ln(K_{p}/K_{c}) / ln(RT).'],
        solve: ({ Kp, Kc, T }) => ({ value: Math.log(Kp / Kc) / Math.log(R_GAS_L_ATM * T), substitution: `Δn = ln(${fmtNum(Kp)}/${fmtNum(Kc)}) / ln(0.08206×${fmtNum(T)})` }),
      },
    },
  },
  {
    id: 'pressure-molarity-gas',
    name: 'Gas Pressure–Molarity Relation',
    category: 'Chemical Equilibrium',
    equationDisplay: 'P = c × R × T',
    summary: 'Module 8 relation converting gas molar concentration c = n/V directly into partial pressure P.',
    pyramid: {
      topSymbol: 'P',
      topLabel: 'Partial Pressure',
      topKey: 'P',
      bottomLeftSymbol: 'c',
      bottomLeftLabel: 'Molar Conc. (n/V)',
      bottomLeftKey: 'c',
      bottomRightSymbol: 'RT',
      bottomRightLabel: 'R × Temp',
      bottomRightKey: 'T',
      note: 'P = c·RT  |  c = P / (RT)  |  T = P / (cR)',
    },
    variables: [
      { key: 'P', symbol: 'P', name: 'Partial Pressure', defaultUnit: 'atm', units: PRESSURE_ATM_UNITS, placeholder: '2.45' },
      { key: 'c', symbol: 'c', name: 'Molarity (n/V)', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.10' },
      { key: 'T', symbol: 'T', name: 'Temperature', defaultUnit: 'K', units: TEMP_UNITS, placeholder: '298.15' },
    ],
    derivations: {
      P: {
        targetEquation: 'P = c × R × T',
        steps: ['Since PV = nRT and c = n/V, substitute n/V = c to get P = cRT.'],
        solve: ({ c, T }) => ({ value: c * R_GAS_L_ATM * T, substitution: `P = ${fmtNum(c)} × 0.08206 × ${fmtNum(T)}` }),
      },
      c: {
        targetEquation: 'c = P / (RT)',
        steps: ['Divide partial pressure P by R×T.'],
        solve: ({ P, T }) => ({ value: P / (R_GAS_L_ATM * T), substitution: `c = ${fmtNum(P)} / (0.08206 × ${fmtNum(T)})` }),
      },
      T: {
        targetEquation: 'T = P / (cR)',
        steps: ['Divide partial pressure P by c×R.'],
        solve: ({ P, c }) => ({ value: P / (c * R_GAS_L_ATM), substitution: `T = ${fmtNum(P)} / (${fmtNum(c)} × 0.08206)` }),
      },
    },
  },
  {
    id: 'reverse-scaled-k',
    name: 'Reversed / Scaled Reaction K',
    category: 'Chemical Equilibrium',
    equationDisplay: "K' = K^{m}",
    summary: 'Module 8 rule: reversing an equation inverts K (m = −1); multiplying coefficients by m raises K to power m.',
    variables: [
      { key: 'Knew', symbol: "K'", name: 'New Equilibrium Constant', defaultUnit: 'unitless', placeholder: '0.25' },
      { key: 'K', symbol: 'K', name: 'Original Constant', defaultUnit: 'unitless', placeholder: '4.0' },
      { key: 'm', symbol: 'm', name: 'Multiplier (−1 to reverse)', defaultUnit: 'factor', placeholder: '-1' },
    ],
    derivations: {
      Knew: {
        targetEquation: "K' = K^{m}",
        steps: ['Use m = −1 for reversed equation (K_{rev} = 1/K) or m = factor for scaled equations.'],
        solve: ({ K, m }) => ({ value: Math.pow(K, m), substitution: `K' = ${fmtNum(K)}^{${m}}` }),
      },
      K: {
        targetEquation: "K = (K')^{1/m}",
        steps: ['Raise new constant K\' to power 1/m.'],
        solve: ({ Knew, m }) => ({ value: Math.pow(Knew, 1 / m), substitution: `K = ${fmtNum(Knew)}^{1/${m}}` }),
      },
      m: {
        targetEquation: "m = ln(K') / ln(K)",
        steps: ['Take ratio of natural logarithms: ln(K\') / ln(K).'],
        solve: ({ Knew, K }) => ({ value: Math.log(Knew) / Math.log(K), substitution: `m = ln(${fmtNum(Knew)}) / ln(${fmtNum(K)})` }),
      },
    },
  },

  // =========================================================================
  // MODULE 9: ELECTROCHEMISTRY
  // =========================================================================
  {
    id: 'cell-potential',
    name: 'Standard Cell Potential (E°_{cell})',
    category: 'Electrochemistry',
    equationDisplay: 'E°_{cell} = E°_{cathode} - E°_{anode}',
    summary: 'Computes Galvanic/Electrolytic cell voltage from standard reduction potentials of cathode and anode.',
    variables: [
      { key: 'Ecell', symbol: 'E°_{cell}', name: 'Cell Potential', defaultUnit: 'V', units: VOLTAGE_UNITS, placeholder: '1.10' },
      { key: 'Ecath', symbol: 'E°_{cath}', name: 'Cathode Reduction Potential', defaultUnit: 'V', units: VOLTAGE_UNITS, placeholder: '0.34' },
      { key: 'Ean', symbol: 'E°_{an}', name: 'Anode Reduction Potential', defaultUnit: 'V', units: VOLTAGE_UNITS, placeholder: '-0.76' },
    ],
    derivations: {
      Ecell: {
        targetEquation: 'E°_{cell} = E°_{cathode} - E°_{anode}',
        steps: ['Subtract standard reduction potential of anode from standard reduction potential of cathode.'],
        solve: ({ Ecath, Ean }) => ({ value: Ecath - Ean, substitution: `E°_{cell} = ${fmtNum(Ecath)} - (${fmtNum(Ean)})` }),
      },
      Ecath: {
        targetEquation: 'E°_{cathode} = E°_{cell} + E°_{anode}',
        steps: ['Add anode reduction potential to E°_{cell}.'],
        solve: ({ Ecell, Ean }) => ({ value: Ecell + Ean, substitution: `E°_{cath} = ${fmtNum(Ecell)} + (${fmtNum(Ean)})` }),
      },
      Ean: {
        targetEquation: 'E°_{anode} = E°_{cathode} - E°_{cell}',
        steps: ['Subtract E°_{cell} from cathode reduction potential.'],
        solve: ({ Ecath, Ecell }) => ({ value: Ecath - Ecell, substitution: `E°_{an} = ${fmtNum(Ecath)} - (${fmtNum(Ecell)})` }),
      },
    },
  },
  {
    id: 'gibbs-electrochem',
    name: 'Cell Potential & Gibbs Free Energy',
    category: 'Electrochemistry',
    equationDisplay: 'ΔG° = -nFE°_{cell}',
    summary: 'Connects electrochemical voltage directly to thermodynamic spontaneity using Faraday constant F.',
    constantsNote: 'F = 96,485 C/mol e⁻',
    pyramid: {
      topSymbol: '-ΔG°',
      topLabel: 'Free Energy Release',
      topKey: 'dG',
      bottomLeftSymbol: 'n · F',
      bottomLeftLabel: 'Charge (mol×F)',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'E°_{cell}',
      bottomRightLabel: 'Cell Voltage',
      bottomRightKey: 'Ecell',
      note: 'ΔG° = -nFE°_cell  |  E°_cell = -ΔG°/(nF)  |  n = -ΔG°/(FE°_cell)',
    },
    variables: [
      { key: 'dG', symbol: 'ΔG°', name: 'Gibbs Free Energy', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '-212267' },
      { key: 'n', symbol: 'n', name: 'Electrons Transferred', defaultUnit: 'mol e⁻', placeholder: '2' },
      { key: 'Ecell', symbol: 'E°_{cell}', name: 'Standard Cell Potential', defaultUnit: 'V', units: VOLTAGE_UNITS, placeholder: '1.10' },
    ],
    derivations: {
      dG: {
        targetEquation: 'ΔG° = -n × F × E°_{cell}',
        steps: ['Multiply −n × 96,485 C/mol × E°_{cell} (V) to yield Joules (since 1 C·V = 1 J).'],
        solve: ({ n, Ecell }) => ({ value: -n * FARADAY * Ecell, substitution: `ΔG° = -${fmtNum(n)} × 96485 × ${fmtNum(Ecell)}` }),
      },
      Ecell: {
        targetEquation: 'E°_{cell} = -ΔG° / (nF)',
        steps: ['Divide −ΔG° (in J) by (n × 96,485).'],
        solve: ({ dG, n }) => ({ value: -dG / (n * FARADAY), substitution: `E°_{cell} = -(${fmtNum(dG)}) / (${fmtNum(n)}×96485)` }),
      },
      n: {
        targetEquation: 'n = -ΔG° / (F × E°_{cell})',
        steps: ['Divide −ΔG° by (F × E°_{cell}).'],
        solve: ({ dG, Ecell }) => ({ value: -dG / (FARADAY * Ecell), substitution: `n = -(${fmtNum(dG)}) / (96485×${fmtNum(Ecell)})` }),
      },
    },
  },
  {
    id: 'faraday-charge',
    name: 'Faraday Charge Transfer',
    category: 'Electrochemistry',
    equationDisplay: 'Q = n × F',
    summary: 'Relates total electric charge Q (Coulombs) passed in a cell to moles of electrons transferred.',
    pyramid: {
      topSymbol: 'Q',
      topLabel: 'Total Charge',
      topKey: 'Q',
      bottomLeftSymbol: 'n',
      bottomLeftLabel: 'Moles e⁻',
      bottomLeftKey: 'n',
      bottomRightSymbol: 'F',
      bottomRightLabel: '96,485 C/mol',
      note: 'Q = n × F  |  n = Q / F',
    },
    variables: [
      { key: 'Q', symbol: 'Q', name: 'Total Electric Charge', defaultUnit: 'C', units: CHARGE_UNITS, placeholder: '192970' },
      { key: 'n', symbol: 'n', name: 'Moles of Electrons', defaultUnit: 'mol e⁻', placeholder: '2' },
    ],
    derivations: {
      Q: {
        targetEquation: 'Q = n × 96,485 C/mol',
        steps: ['Multiply moles of electrons n by Faraday constant F = 96,485 C/mol.'],
        solve: ({ n }) => ({ value: n * FARADAY, substitution: `Q = ${fmtNum(n)} × 96485` }),
      },
      n: {
        targetEquation: 'n = Q / 96,485',
        steps: ['Divide charge Q (Coulombs) by F = 96,485 C/mol.'],
        solve: ({ Q }) => ({ value: Q / FARADAY, substitution: `n = ${fmtNum(Q)} / 96485` }),
      },
    },
  },

  // =========================================================================
  // MODULE 10: ACIDS & BASES
  // =========================================================================
  {
    id: 'kw-autoionization',
    name: 'Water Autoionization (K_{w})',
    category: 'Acids & Bases',
    equationDisplay: 'K_{w} = [H_{3}O^{+}][OH^{-}] = 1.0 × 10^{-14}',
    summary: 'At 25 °C, the ion-product constant of pure water fixes the inverse link between [H_{3}O^{+}] and [OH^{-}].',
    pyramid: {
      topSymbol: 'K_{w}',
      topLabel: '1.0 × 10⁻¹⁴',
      topKey: 'Kw',
      bottomLeftSymbol: '[H_{3}O^{+}]',
      bottomLeftLabel: 'Hydronium Ion',
      bottomLeftKey: 'H',
      bottomRightSymbol: '[OH^{-}]',
      bottomRightLabel: 'Hydroxide Ion',
      bottomRightKey: 'OH',
      note: '[H3O+] = Kw / [OH-]  |  [OH-] = Kw / [H3O+]',
    },
    variables: [
      { key: 'OH', symbol: '[OH^{-}]', name: 'Hydroxide Ion Conc.', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '1e-11' },
      { key: 'H', symbol: '[H_{3}O^{+}]', name: 'Hydronium Ion Conc.', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '1e-3' },
      { key: 'Kw', symbol: 'K_{w}', name: 'Water Ion Product', defaultUnit: 'M²', placeholder: '1e-14' },
    ],
    derivations: {
      OH: {
        targetEquation: '[OH^{-}] = K_{w} / [H_{3}O^{+}]',
        steps: ['Divide K_{w} (1.0 × 10^{-14} at 25 °C) by [H_{3}O^{+}].'],
        solve: ({ Kw, H }) => ({ value: Kw / H, substitution: `[OH^{-}] = ${fmtNum(Kw)} / ${fmtNum(H)}` }),
      },
      H: {
        targetEquation: '[H_{3}O^{+}] = K_{w} / [OH^{-}]',
        steps: ['Divide K_{w} by [OH^{-}].'],
        solve: ({ Kw, OH }) => ({ value: Kw / OH, substitution: `[H_{3}O^{+}] = ${fmtNum(Kw)} / ${fmtNum(OH)}` }),
      },
      Kw: {
        targetEquation: 'K_{w} = [H_{3}O^{+}] × [OH^{-}]',
        steps: ['Multiply [H_{3}O^{+}] by [OH^{-}].'],
        solve: ({ H, OH }) => ({ value: H * OH, substitution: `K_{w} = ${fmtNum(H)} × ${fmtNum(OH)}` }),
      },
    },
  },
  {
    id: 'ph-hydronium',
    name: 'pH & Hydronium Concentration',
    category: 'Acids & Bases',
    equationDisplay: 'pH = -log_{10}[H_{3}O^{+}]',
    summary: 'Logarithmic acidity scale and its inverse exponential derivation [H_{3}O^{+}] = 10^{-pH}.',
    variables: [
      { key: 'pH', symbol: 'pH', name: 'Solution pH', defaultUnit: 'pH', placeholder: '3.0' },
      { key: 'H', symbol: '[H_{3}O^{+}]', name: 'Hydronium Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.001' },
    ],
    derivations: {
      pH: {
        targetEquation: 'pH = -log_{10}[H_{3}O^{+}]',
        steps: ['Take base-10 logarithm of [H_{3}O^{+}] and negate.'],
        solve: ({ H }) => ({ value: -Math.log10(H), substitution: `pH = -log_{10}(${fmtNum(H)})` }),
      },
      H: {
        targetEquation: '[H_{3}O^{+}] = 10^{-pH}',
        steps: ['Multiply both sides by −1: log_{10}[H_{3}O^{+}] = -pH', 'Raise 10 to both sides: [H_{3}O^{+}] = 10^{-pH}'],
        solve: ({ pH }) => ({ value: Math.pow(10, -pH), substitution: `[H_{3}O^{+}] = 10^{-(${fmtNum(pH)})}` }),
      },
    },
  },
  {
    id: 'poh-hydroxide',
    name: 'pOH & Hydroxide Concentration',
    category: 'Acids & Bases',
    equationDisplay: 'pOH = -log_{10}[OH^{-}]',
    summary: 'Logarithmic basicity scale and its inverse derivation [OH^{-}] = 10^{-pOH}.',
    variables: [
      { key: 'pOH', symbol: 'pOH', name: 'Solution pOH', defaultUnit: 'pOH', placeholder: '2.0' },
      { key: 'OH', symbol: '[OH^{-}]', name: 'Hydroxide Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.01' },
    ],
    derivations: {
      pOH: {
        targetEquation: 'pOH = -log_{10}[OH^{-}]',
        steps: ['Take base-10 logarithm of [OH^{-}] and negate.'],
        solve: ({ OH }) => ({ value: -Math.log10(OH), substitution: `pOH = -log_{10}(${fmtNum(OH)})` }),
      },
      OH: {
        targetEquation: '[OH^{-}] = 10^{-pOH}',
        steps: ['Raise 10 to the power of −pOH.'],
        solve: ({ pOH }) => ({ value: Math.pow(10, -pOH), substitution: `[OH^{-}] = 10^{-(${fmtNum(pOH)})}` }),
      },
    },
  },
  {
    id: 'ph-poh-sum',
    name: 'pH + pOH = 14.00',
    category: 'Acids & Bases',
    equationDisplay: 'pH + pOH = pK_{w}',
    summary: 'Derived by taking −log_{10} of K_{w} = [H_{3}O^{+}][OH^{-}]; at 25 °C, pK_{w} = 14.00.',
    variables: [
      { key: 'pH', symbol: 'pH', name: 'Solution pH', defaultUnit: 'pH', placeholder: '11.0' },
      { key: 'pOH', symbol: 'pOH', name: 'Solution pOH', defaultUnit: 'pOH', placeholder: '3.0' },
      { key: 'pKw', symbol: 'pK_{w}', name: 'pKw (14.00 at 25 °C)', defaultUnit: 'units', placeholder: '14' },
    ],
    derivations: {
      pH: {
        targetEquation: 'pH = pK_{w} - pOH',
        steps: ['Subtract pOH from pK_{w} (typically 14.00).'],
        solve: ({ pOH, pKw }) => ({ value: pKw - pOH, substitution: `pH = ${fmtNum(pKw)} - ${fmtNum(pOH)}` }),
      },
      pOH: {
        targetEquation: 'pOH = pK_{w} - pH',
        steps: ['Subtract pH from pK_{w}.'],
        solve: ({ pH, pKw }) => ({ value: pKw - pH, substitution: `pOH = ${fmtNum(pKw)} - ${fmtNum(pH)}` }),
      },
      pKw: {
        targetEquation: 'pK_{w} = pH + pOH',
        steps: ['Sum pH and pOH.'],
        solve: ({ pH, pOH }) => ({ value: pH + pOH, substitution: `pK_{w} = ${fmtNum(pH)} + ${fmtNum(pOH)}` }),
      },
    },
  },
  {
    id: 'solution-moles-mv',
    name: 'Solution Molarity & Moles (n = MV)',
    category: 'Acids & Bases',
    equationDisplay: 'n = M × V',
    summary: 'Relates solute moles, solution molarity M, and solution volume V in acid–base titrations (Module 10).',
    pyramid: {
      topSymbol: 'n',
      topLabel: 'Moles Solute',
      topKey: 'n',
      bottomLeftSymbol: 'M',
      bottomLeftLabel: 'Molarity (mol/L)',
      bottomLeftKey: 'M',
      bottomRightSymbol: 'V',
      bottomRightLabel: 'Volume (L)',
      bottomRightKey: 'V',
      note: 'n = M × V  |  M = n / V  |  V = n / M',
    },
    variables: [
      { key: 'n', symbol: 'n', name: 'Moles of Solute', defaultUnit: 'mol', units: MOL_UNITS, placeholder: '0.025' },
      { key: 'M', symbol: 'M', name: 'Molarity', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.10' },
      { key: 'V', symbol: 'V', name: 'Solution Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '0.25' },
    ],
    derivations: {
      n: {
        targetEquation: 'n = M × V',
        steps: ['Multiply molarity M (mol/L) by volume V (L).'],
        solve: ({ M, V }) => ({ value: M * V, substitution: `n = ${fmtNum(M)} × ${fmtNum(V)}` }),
      },
      M: {
        targetEquation: 'M = n / V',
        steps: ['Divide moles n by volume V (in L).'],
        solve: ({ n, V }) => ({ value: n / V, substitution: `M = ${fmtNum(n)} / ${fmtNum(V)}` }),
      },
      V: {
        targetEquation: 'V = n / M',
        steps: ['Divide moles n by molarity M.'],
        solve: ({ n, M }) => ({ value: n / M, substitution: `V = ${fmtNum(n)} / ${fmtNum(M)}` }),
      },
    },
  },
  {
    id: 'dilution-c1v1',
    name: 'Dilution & 1:1 Titration Formula',
    category: 'Acids & Bases',
    equationDisplay: 'C_{1}V_{1} = C_{2}V_{2}',
    summary: 'Conserves moles during solution dilution or 1:1 strong acid–strong base equivalence point titrations.',
    pyramid: {
      topSymbol: 'n = C_{1}V_{1}',
      topLabel: 'Conserved Moles',
      bottomLeftSymbol: 'C_{2}',
      bottomLeftLabel: 'Final Molarity',
      bottomLeftKey: 'C2',
      bottomRightSymbol: 'V_{2}',
      bottomRightLabel: 'Final Volume',
      bottomRightKey: 'V2',
      note: 'C2 = (C1·V1)/V2  |  V2 = (C1·V1)/C2',
    },
    variables: [
      { key: 'C2', symbol: 'C_{2}', name: 'Final Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.25' },
      { key: 'C1', symbol: 'C_{1}', name: 'Initial Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '1.0' },
      { key: 'V1', symbol: 'V_{1}', name: 'Initial Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '0.025' },
      { key: 'V2', symbol: 'V_{2}', name: 'Final Volume', defaultUnit: 'L', units: VOL_L_UNITS, placeholder: '0.10' },
    ],
    derivations: {
      C2: {
        targetEquation: 'C_{2} = (C_{1}V_{1}) / V_{2}',
        steps: ['Divide initial moles C_{1}V_{1} by final volume V_{2}.'],
        solve: ({ C1, V1, V2 }) => ({ value: (C1 * V1) / V2, substitution: `C_{2} = (${fmtNum(C1)}×${fmtNum(V1)}) / ${fmtNum(V2)}` }),
      },
      V2: {
        targetEquation: 'V_{2} = (C_{1}V_{1}) / C_{2}',
        steps: ['Divide initial moles C_{1}V_{1} by target concentration C_{2}.'],
        solve: ({ C1, V1, C2 }) => ({ value: (C1 * V1) / C2, substitution: `V_{2} = (${fmtNum(C1)}×${fmtNum(V1)}) / ${fmtNum(C2)}` }),
      },
      C1: {
        targetEquation: 'C_{1} = (C_{2}V_{2}) / V_{1}',
        steps: ['Divide final moles C_{2}V_{2} by initial volume V_{1}.'],
        solve: ({ C2, V2, V1 }) => ({ value: (C2 * V2) / V1, substitution: `C_{1} = (${fmtNum(C2)}×${fmtNum(V2)}) / ${fmtNum(V1)}` }),
      },
      V1: {
        targetEquation: 'V_{1} = (C_{2}V_{2}) / C_{1}',
        steps: ['Divide final moles C_{2}V_{2} by stock concentration C_{1}.'],
        solve: ({ C2, V2, C1 }) => ({ value: (C2 * V2) / C1, substitution: `V_{1} = (${fmtNum(C2)}×${fmtNum(V2)}) / ${fmtNum(C1)}` }),
      },
    },
  },
  {
    id: 'weak-acid-ka',
    name: 'Weak Acid Ionization (K_{a})',
    category: 'Acids & Bases',
    equationDisplay: 'K_{a} = x^{2} / (C - x)',
    summary: 'Exact ICE-table equilibrium solver for weak acid HA: solves x = [H_{3}O^{+}] via quadratic without approximation error.',
    variables: [
      { key: 'x', symbol: 'x', name: 'Equilibrium [H_{3}O^{+}]', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.00134' },
      { key: 'Ka', symbol: 'K_{a}', name: 'Acid Dissociation Constant', defaultUnit: 'M', placeholder: '1.8e-5' },
      { key: 'C', symbol: 'C', name: 'Initial Acid Molarity', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.10' },
    ],
    derivations: {
      x: {
        targetEquation: 'x = (-K_{a} + √(K_{a}^{2} + 4K_{a}C)) / 2',
        steps: ['Rearrange K_{a} = x^{2}/(C − x) into quadratic x^{2} + K_{a}x − K_{a}C = 0', 'Take the positive physical root.'],
        solve: ({ Ka, C }) => ({ value: (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / 2, substitution: `x = (-${fmtNum(Ka)} + √(${fmtNum(Ka)}² + 4×${fmtNum(Ka)}×${fmtNum(C)})) / 2` }),
      },
      Ka: {
        targetEquation: 'K_{a} = x^{2} / (C - x)',
        steps: ['Square x = [H_{3}O^{+}] and divide by un-ionized acid (C − x).'],
        solve: ({ x, C }) => ({ value: (x * x) / (C - x), substitution: `K_{a} = ${fmtNum(x)}² / (${fmtNum(C)} - ${fmtNum(x)})` }),
      },
      C: {
        targetEquation: 'C = x + x^{2} / K_{a}',
        steps: ['Multiply K_{a}(C − x) = x^{2} → C − x = x^{2}/K_{a} → C = x + x^{2}/K_{a}.'],
        solve: ({ Ka, x }) => ({ value: x + (x * x) / Ka, substitution: `C = ${fmtNum(x)} + ${fmtNum(x)}² / ${fmtNum(Ka)}` }),
      },
    },
  },
  {
    id: 'percent-ionization',
    name: 'Percent Ionization',
    category: 'Acids & Bases',
    equationDisplay: '%_{ion} = (x / C) × 100',
    summary: 'Measures fraction of weak acid or weak base ionized at equilibrium.',
    pyramid: {
      topSymbol: 'x × 100',
      topLabel: 'Ionized × 100',
      bottomLeftSymbol: '%_{ion}',
      bottomLeftLabel: '% Ionization',
      bottomLeftKey: 'pct',
      bottomRightSymbol: 'C',
      bottomRightLabel: 'Initial Molarity',
      bottomRightKey: 'C',
      note: '%_ion = (x/C)×100  |  x = (%_ion × C)/100  |  C = (x × 100)/%_ion',
    },
    variables: [
      { key: 'pct', symbol: '%_{ion}', name: 'Percent Ionization', defaultUnit: '%', placeholder: '1.34' },
      { key: 'x', symbol: 'x', name: 'Ionized Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.00134' },
      { key: 'C', symbol: 'C', name: 'Initial Concentration', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.10' },
    ],
    derivations: {
      pct: {
        targetEquation: '%_{ion} = (x / C) × 100',
        steps: ['Divide equilibrium ionized concentration x by initial molarity C and multiply by 100.'],
        solve: ({ x, C }) => ({ value: (x / C) * 100, substitution: `%_{ion} = (${fmtNum(x)} / ${fmtNum(C)}) × 100` }),
      },
      x: {
        targetEquation: 'x = (%_{ion} / 100) × C',
        steps: ['Convert percentage to decimal and multiply by initial concentration C.'],
        solve: ({ pct, C }) => ({ value: (pct / 100) * C, substitution: `x = (${fmtNum(pct)} / 100) × ${fmtNum(C)}` }),
      },
      C: {
        targetEquation: 'C = (x × 100) / %_{ion}',
        steps: ['Divide (x × 100) by percent ionization.'],
        solve: ({ pct, x }) => ({ value: (x * 100) / pct, substitution: `C = (${fmtNum(x)} × 100) / ${fmtNum(pct)}` }),
      },
    },
  },
  {
    id: 'weak-base-kb',
    name: 'Weak Base Ionization (K_{b})',
    category: 'Acids & Bases',
    equationDisplay: 'K_{b} = x^{2} / (C - x)',
    summary: 'Exact ICE-table equilibrium solver for weak base B + H_{2}O ⇌ BH^{+} + OH^{-} where x = [OH^{-}].',
    variables: [
      { key: 'x', symbol: 'x', name: 'Equilibrium [OH^{-}]', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.00134' },
      { key: 'Kb', symbol: 'K_{b}', name: 'Base Dissociation Constant', defaultUnit: 'M', placeholder: '1.8e-5' },
      { key: 'C', symbol: 'C', name: 'Initial Base Molarity', defaultUnit: 'M (mol/L)', units: CONC_M_UNITS, placeholder: '0.10' },
    ],
    derivations: {
      x: {
        targetEquation: 'x = (-K_{b} + √(K_{b}^{2} + 4K_{b}C)) / 2',
        steps: ['Solve quadratic x^{2} + K_{b}x − K_{b}C = 0 for x = [OH^{-}].'],
        solve: ({ Kb, C }) => ({ value: (-Kb + Math.sqrt(Kb * Kb + 4 * Kb * C)) / 2, substitution: `x = (-${fmtNum(Kb)} + √(${fmtNum(Kb)}² + 4×${fmtNum(Kb)}×${fmtNum(C)})) / 2` }),
      },
      Kb: {
        targetEquation: 'K_{b} = x^{2} / (C - x)',
        steps: ['Square [OH^{-}] and divide by (C − x).'],
        solve: ({ x, C }) => ({ value: (x * x) / (C - x), substitution: `K_{b} = ${fmtNum(x)}² / (${fmtNum(C)} - ${fmtNum(x)})` }),
      },
      C: {
        targetEquation: 'C = x + x^{2} / K_{b}',
        steps: ['Isolate initial molarity C.'],
        solve: ({ Kb, x }) => ({ value: x + (x * x) / Kb, substitution: `C = ${fmtNum(x)} + ${fmtNum(x)}² / ${fmtNum(Kb)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 11: SOLID STATE CHEMISTRY
  // =========================================================================
  {
    id: 'cubic-cell-volume',
    name: 'Cubic Unit Cell Volume',
    category: 'Solid State Chemistry',
    equationDisplay: 'V = a^{3}',
    summary: 'Computes cubic unit cell volume from edge length a (supporting pm, Å, nm, cm, m).',
    variables: [
      { key: 'V', symbol: 'V', name: 'Unit Cell Volume', defaultUnit: 'cm³', units: VOL_CM3_UNITS, placeholder: '4.096e-23' },
      { key: 'a', symbol: 'a', name: 'Unit Cell Edge Length', defaultUnit: 'cm', units: LENGTH_CM_UNITS, placeholder: '3.45e-8' },
    ],
    derivations: {
      V: {
        targetEquation: 'V = a^{3}',
        steps: ['Cube the edge length a (in cm for density calculations).'],
        solve: ({ a }) => ({ value: Math.pow(a, 3), substitution: `V = (${fmtNum(a)})^{3}` }),
      },
      a: {
        targetEquation: 'a = V^{1/3}',
        steps: ['Take the cube root of unit cell volume V.'],
        solve: ({ V }) => ({ value: Math.cbrt(V), substitution: `a = (${fmtNum(V)})^{1/3}` }),
      },
    },
  },
  {
    id: 'unit-cell-z',
    name: 'Particles per Unit Cell (z)',
    category: 'Solid State Chemistry',
    equationDisplay: 'z = N_{c}(1/8) + N_{e}(1/4) + N_{f}(1/2) + N_{i}',
    summary: 'Module 11 sharing rules: corners share 1/8, edges share 1/4, faces share 1/2, interior contributes 1.',
    variables: [
      { key: 'z', symbol: 'z', name: 'Net Particles per Cell', defaultUnit: 'atoms', placeholder: '4' },
      { key: 'Nc', symbol: 'N_{c}', name: 'Corner Particles', defaultUnit: 'count', placeholder: '8' },
      { key: 'Ne', symbol: 'N_{e}', name: 'Edge Particles', defaultUnit: 'count', placeholder: '0' },
      { key: 'Nf', symbol: 'N_{f}', name: 'Face Particles', defaultUnit: 'count', placeholder: '6' },
      { key: 'Ni', symbol: 'N_{i}', name: 'Interior Particles', defaultUnit: 'count', placeholder: '0' },
    ],
    derivations: {
      z: {
        targetEquation: 'z = N_{c}/8 + N_{e}/4 + N_{f}/2 + N_{i}',
        steps: ['Weight each position by its unit-cell sharing fraction and sum.'],
        solve: ({ Nc, Ne, Nf, Ni }) => ({ value: Nc / 8 + Ne / 4 + Nf / 2 + Ni, substitution: `z = ${Nc}/8 + ${Ne}/4 + ${Nf}/2 + ${Ni}` }),
      },
      Ni: {
        targetEquation: 'N_{i} = z - (N_{c}/8 + N_{e}/4 + N_{f}/2)',
        steps: ['Subtract corner, edge, and face contributions from z.'],
        solve: ({ z, Nc, Ne, Nf }) => ({ value: z - (Nc / 8 + Ne / 4 + Nf / 2), substitution: `N_{i} = ${z} - (${Nc}/8 + ${Ne}/4 + ${Nf}/2)` }),
      },
      Nf: {
        targetEquation: 'N_{f} = 2 × (z - N_{c}/8 - N_{e}/4 - N_{i})',
        steps: ['Isolate N_{f}/2 and multiply by 2.'],
        solve: ({ z, Nc, Ne, Ni }) => ({ value: 2 * (z - Nc / 8 - Ne / 4 - Ni), substitution: `N_{f} = 2×(${z} - ${Nc}/8 - ${Ne}/4 - ${Ni})` }),
      },
      Ne: {
        targetEquation: 'N_{e} = 4 × (z - N_{c}/8 - N_{f}/2 - N_{i})',
        steps: ['Isolate N_{e}/4 and multiply by 4.'],
        solve: ({ z, Nc, Nf, Ni }) => ({ value: 4 * (z - Nc / 8 - Nf / 2 - Ni), substitution: `N_{e} = 4×(${z} - ${Nc}/8 - ${Nf}/2 - ${Ni})` }),
      },
      Nc: {
        targetEquation: 'N_{c} = 8 × (z - N_{e}/4 - N_{f}/2 - N_{i})',
        steps: ['Isolate N_{c}/8 and multiply by 8.'],
        solve: ({ z, Ne, Nf, Ni }) => ({ value: 8 * (z - Ne / 4 - Nf / 2 - Ni), substitution: `N_{c} = 8×(${z} - ${Ne}/4 - ${Nf}/2 - ${Ni})` }),
      },
    },
  },
  {
    id: 'sc-edge-radius',
    name: 'Simple Cubic (SC) Edge–Radius',
    category: 'Solid State Chemistry',
    equationDisplay: 'a = 2r',
    summary: 'In Simple Cubic cells (z = 1, 52% packing, CN = 6), adjacent atoms touch directly along the cube edge.',
    pyramid: {
      topSymbol: 'a',
      topLabel: 'Edge Length',
      topKey: 'a',
      bottomLeftSymbol: '2',
      bottomLeftLabel: 'Touching Spheres',
      bottomRightSymbol: 'r',
      bottomRightLabel: 'Atomic Radius',
      bottomRightKey: 'r',
      note: 'a = 2r  |  r = a / 2',
    },
    variables: [
      { key: 'a', symbol: 'a', name: 'Edge Length', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '300' },
      { key: 'r', symbol: 'r', name: 'Atomic Radius', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '150' },
    ],
    derivations: {
      a: {
        targetEquation: 'a = 2r',
        steps: ['Two atomic radii span one SC cube edge: a = 2r.'],
        solve: ({ r }) => ({ value: 2 * r, substitution: `a = 2 × ${fmtNum(r)}` }),
      },
      r: {
        targetEquation: 'r = a / 2',
        steps: ['Divide cube edge length a by 2.'],
        solve: ({ a }) => ({ value: a / 2, substitution: `r = ${fmtNum(a)} / 2` }),
      },
    },
  },
  {
    id: 'bcc-edge-radius',
    name: 'Body-Centered Cubic (BCC) Edge–Radius',
    category: 'Solid State Chemistry',
    equationDisplay: '√3 · a = 4r',
    summary: 'In BCC cells (z = 2, 68% packing, CN = 8), atoms touch along the cube body diagonal (length √3·a = 4r).',
    variables: [
      { key: 'a', symbol: 'a', name: 'Edge Length', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '286.6' },
      { key: 'r', symbol: 'r', name: 'Atomic Radius', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '124.1' },
    ],
    derivations: {
      a: {
        targetEquation: 'a = (4r) / √3',
        steps: ['Body diagonal √3·a equals 4 atomic radii', 'Divide by √3: a = 4r / √3.'],
        solve: ({ r }) => ({ value: (4 * r) / Math.sqrt(3), substitution: `a = (4 × ${fmtNum(r)}) / √3` }),
      },
      r: {
        targetEquation: 'r = (√3 × a) / 4',
        steps: ['Multiply edge a by √3 and divide by 4.'],
        solve: ({ a }) => ({ value: (Math.sqrt(3) * a) / 4, substitution: `r = (√3 × ${fmtNum(a)}) / 4` }),
      },
    },
  },
  {
    id: 'fcc-edge-radius',
    name: 'Face-Centered Cubic (FCC) Edge–Radius',
    category: 'Solid State Chemistry',
    equationDisplay: '√2 · a = 4r',
    summary: 'In FCC cells (z = 4, 74% packing, CN = 12), atoms touch along the face diagonal (length √2·a = 4r).',
    variables: [
      { key: 'a', symbol: 'a', name: 'Edge Length', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '407.8' },
      { key: 'r', symbol: 'r', name: 'Atomic Radius', defaultUnit: 'pm', units: LENGTH_CM_UNITS, placeholder: '144.2' },
    ],
    derivations: {
      a: {
        targetEquation: 'a = 2√2 · r',
        steps: ['Face diagonal √2·a = 4r', 'Divide by √2: a = 4r/√2 = 2√2·r.'],
        solve: ({ r }) => ({ value: 2 * Math.SQRT2 * r, substitution: `a = 2√2 × ${fmtNum(r)}` }),
      },
      r: {
        targetEquation: 'r = (√2 × a) / 4',
        steps: ['Multiply edge a by √2 and divide by 4.'],
        solve: ({ a }) => ({ value: (Math.SQRT2 * a) / 4, substitution: `r = (√2 × ${fmtNum(a)}) / 4` }),
      },
    },
  },
  {
    id: 'cubic-density',
    name: 'Cubic Unit Cell Density',
    category: 'Solid State Chemistry',
    equationDisplay: 'ρ = (z × M) / (N_{A} × a^{3})',
    summary: 'Connects crystal density ρ, formula units z per cell, molar mass M, Avogadro constant, and edge length a.',
    constantsNote: 'N_{A} = 6.02214 × 10²³ mol⁻¹ (1 pm = 10⁻¹⁰ cm, 1 Å = 10⁻⁸ cm)',
    pyramid: {
      topSymbol: 'z · M',
      topLabel: 'Molar Mass per Cell',
      bottomLeftSymbol: 'ρ',
      bottomLeftLabel: 'Crystal Density',
      bottomLeftKey: 'rho',
      bottomRightSymbol: 'N_{A}a^{3}',
      bottomRightLabel: 'Molar Cell Vol',
      bottomRightKey: 'a',
      note: 'ρ·(N_A·a³) = z·M  |  ρ = (zM)/(N_A a³)  |  M = (ρ N_A a³)/z',
    },
    variables: [
      { key: 'rho', symbol: 'ρ', name: 'Crystal Density', defaultUnit: 'g/cm³', units: DENSITY_G_CM3_UNITS, placeholder: '10.5' },
      { key: 'z', symbol: 'z', name: 'Atoms per Cell (SC=1, BCC=2, FCC=4)', defaultUnit: 'atoms', placeholder: '4' },
      { key: 'M', symbol: 'M', name: 'Molar Mass', defaultUnit: 'g/mol', placeholder: '107.87' },
      { key: 'a', symbol: 'a', name: 'Unit Cell Edge Length', defaultUnit: 'cm', units: LENGTH_CM_UNITS, placeholder: '4.09e-8' },
    ],
    derivations: {
      rho: {
        targetEquation: 'ρ = (z × M) / (N_{A} × a^{3})',
        steps: ['Compute cell mass zM/N_{A}', 'Divide by cell volume a^{3} (cm³).'],
        solve: ({ z, M, a }) => ({ value: (z * M) / (AVOGADRO * Math.pow(a, 3)), substitution: `ρ = (${z}×${fmtNum(M)}) / (6.022e23 × ${fmtNum(a)}³)` }),
      },
      M: {
        targetEquation: 'M = (ρ × N_{A} × a^{3}) / z',
        steps: ['Multiply ρ × N_{A} × a^{3} and divide by z.'],
        solve: ({ rho, z, a }) => ({ value: (rho * AVOGADRO * Math.pow(a, 3)) / z, substitution: `M = (${fmtNum(rho)}×6.022e23×${fmtNum(a)}³) / ${z}` }),
      },
      z: {
        targetEquation: 'z = (ρ × N_{A} × a^{3}) / M',
        steps: ['Identify lattice type (SC=1, BCC=2, FCC=4) by solving for z.'],
        solve: ({ rho, M, a }) => ({ value: (rho * AVOGADRO * Math.pow(a, 3)) / M, substitution: `z = (${fmtNum(rho)}×6.022e23×${fmtNum(a)}³) / ${fmtNum(M)}` }),
      },
      a: {
        targetEquation: 'a = ((z × M) / (ρ × N_{A}))^{1/3}',
        steps: ['Solve a^{3} = (zM)/(ρN_{A})', 'Take cube root to find edge length a.'],
        solve: ({ rho, z, M }) => ({ value: Math.cbrt((z * M) / (rho * AVOGADRO)), substitution: `a = ((${z}×${fmtNum(M)}) / (${fmtNum(rho)}×6.022e23))^{1/3}` }),
      },
    },
  },
  {
    id: 'unit-cell-mass',
    name: 'Mass of One Unit Cell (Derived)',
    category: 'Solid State Chemistry',
    equationDisplay: 'm_{cell} = (z × M) / N_{A}',
    summary: 'Derived mass of a single crystalline unit cell containing z formula units or atoms.',
    pyramid: {
      topSymbol: 'z · M',
      topLabel: 'Cell Molar Mass',
      bottomLeftSymbol: 'm_{cell}',
      bottomLeftLabel: 'Cell Mass',
      bottomLeftKey: 'mcell',
      bottomRightSymbol: 'N_{A}',
      bottomRightLabel: '6.022×10²³',
      note: 'm_cell = (z·M)/N_A  |  M = (m_cell·N_A)/z  |  z = (m_cell·N_A)/M',
    },
    variables: [
      { key: 'mcell', symbol: 'm_{cell}', name: 'Mass of 1 Unit Cell', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '3.88e-22' },
      { key: 'z', symbol: 'z', name: 'Formula Units per Cell', defaultUnit: 'units', placeholder: '4' },
      { key: 'M', symbol: 'M', name: 'Molar Mass', defaultUnit: 'g/mol', placeholder: '58.44' },
    ],
    derivations: {
      mcell: {
        targetEquation: 'm_{cell} = (z × M) / N_{A}',
        steps: ['Multiply formula units z by molar mass M and divide by Avogadro number.'],
        solve: ({ z, M }) => ({ value: (z * M) / AVOGADRO, substitution: `m_{cell} = (${z} × ${fmtNum(M)}) / 6.022e23` }),
      },
      M: {
        targetEquation: 'M = (m_{cell} × N_{A}) / z',
        steps: ['Multiply single cell mass by Avogadro constant and divide by z.'],
        solve: ({ mcell, z }) => ({ value: (mcell * AVOGADRO) / z, substitution: `M = (${fmtNum(mcell)} × 6.022e23) / ${z}` }),
      },
      z: {
        targetEquation: 'z = (m_{cell} × N_{A}) / M',
        steps: ['Multiply single cell mass by Avogadro constant and divide by M.'],
        solve: ({ mcell, M }) => ({ value: (mcell * AVOGADRO) / M, substitution: `z = (${fmtNum(mcell)} × 6.022e23) / ${fmtNum(M)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 12: NUCLEAR CHEMISTRY
  // =========================================================================
  {
    id: 'nuclide-nucleons',
    name: 'Nuclide Mass & Neutron Number',
    category: 'Nuclear Chemistry',
    equationDisplay: 'A = Z + N',
    summary: 'Relates nuclear mass number A (nucleons) to atomic number Z (protons) and neutron count N.',
    variables: [
      { key: 'N', symbol: 'N', name: 'Neutron Count', defaultUnit: 'neutrons', placeholder: '146' },
      { key: 'A', symbol: 'A', name: 'Mass Number', defaultUnit: 'nucleons', placeholder: '238' },
      { key: 'Z', symbol: 'Z', name: 'Atomic Number (Protons)', defaultUnit: 'protons', placeholder: '92' },
    ],
    derivations: {
      N: {
        targetEquation: 'N = A - Z',
        steps: ['Subtract proton count Z from total nucleon mass number A.'],
        solve: ({ A, Z }) => ({ value: A - Z, substitution: `N = ${A} - ${Z}` }),
      },
      A: {
        targetEquation: 'A = Z + N',
        steps: ['Sum protons Z and neutrons N.'],
        solve: ({ Z, N }) => ({ value: Z + N, substitution: `A = ${Z} + ${N}` }),
      },
      Z: {
        targetEquation: 'Z = A - N',
        steps: ['Subtract neutrons N from mass number A.'],
        solve: ({ A, N }) => ({ value: A - N, substitution: `Z = ${A} - ${N}` }),
      },
    },
  },
  {
    id: 'binding-energy-mc2',
    name: 'Mass–Energy Equivalence & Binding Energy',
    category: 'Nuclear Chemistry',
    equationDisplay: 'E = Δm × c^{2}',
    summary: 'Converts nuclear mass defect Δm (kg or amu) into nuclear binding energy (J, MeV, TJ).',
    constantsNote: 'c = 2.9979 × 10⁸ m/s  |  1 u·c² = 931.5 MeV',
    pyramid: {
      topSymbol: 'E',
      topLabel: 'Binding Energy',
      topKey: 'E',
      bottomLeftSymbol: 'Δm',
      bottomLeftLabel: 'Mass Defect',
      bottomLeftKey: 'dm',
      bottomRightSymbol: 'c^{2}',
      bottomRightLabel: '8.988×10¹⁶ m²/s²',
      note: 'E = Δm·c²  |  Δm = E / c²',
    },
    variables: [
      { key: 'E', symbol: 'E', name: 'Binding / Released Energy', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '1.798e12' },
      { key: 'dm', symbol: 'Δm', name: 'Mass Defect', defaultUnit: 'kg', units: MASS_KG_UNITS, placeholder: '2e-5' },
    ],
    derivations: {
      E: {
        targetEquation: 'E = Δm × c^{2}',
        steps: ['Multiply mass defect Δm (kg) by c² = (2.9979×10⁸ m/s)².'],
        solve: ({ dm }) => ({ value: dm * SPEED_LIGHT * SPEED_LIGHT, substitution: `E = ${fmtNum(dm)} × (2.9979×10⁸)²` }),
      },
      dm: {
        targetEquation: 'Δm = E / c^{2}',
        steps: ['Divide energy E (J) by c².'],
        solve: ({ E }) => ({ value: E / (SPEED_LIGHT * SPEED_LIGHT), substitution: `Δm = ${fmtNum(E)} / (2.9979×10⁸)²` }),
      },
    },
  },
  {
    id: 'binding-per-nucleon',
    name: 'Binding Energy per Nucleon (Derived)',
    category: 'Nuclear Chemistry',
    equationDisplay: 'E_{nuc} = E_{bind} / A',
    summary: 'Measures nuclear stability per nucleon (peaks near Fe-56 at ~8.8 MeV/nucleon).',
    pyramid: {
      topSymbol: 'E_{bind}',
      topLabel: 'Total Binding Energy',
      topKey: 'Etot',
      bottomLeftSymbol: 'E_{nuc}',
      bottomLeftLabel: 'Energy / Nucleon',
      bottomLeftKey: 'Enuc',
      bottomRightSymbol: 'A',
      bottomRightLabel: 'Mass Number',
      bottomRightKey: 'A',
      note: 'E_bind = E_nuc × A  |  E_nuc = E_bind / A  |  A = E_bind / E_nuc',
    },
    variables: [
      { key: 'Enuc', symbol: 'E_{nuc}', name: 'Binding Energy per Nucleon', defaultUnit: 'MeV/nucleon', placeholder: '8.79' },
      { key: 'Etot', symbol: 'E_{bind}', name: 'Total Binding Energy (MeV)', defaultUnit: 'MeV', placeholder: '492.3' },
      { key: 'A', symbol: 'A', name: 'Mass Number (Nucleons)', defaultUnit: 'nucleons', placeholder: '56' },
    ],
    derivations: {
      Enuc: {
        targetEquation: 'E_{nuc} = E_{bind} / A',
        steps: ['Divide total binding energy by mass number A.'],
        solve: ({ Etot, A }) => ({ value: Etot / A, substitution: `E_{nuc} = ${fmtNum(Etot)} / ${A}` }),
      },
      Etot: {
        targetEquation: 'E_{bind} = E_{nuc} × A',
        steps: ['Multiply binding energy per nucleon by mass number A.'],
        solve: ({ Enuc, A }) => ({ value: Enuc * A, substitution: `E_{bind} = ${fmtNum(Enuc)} × ${A}` }),
      },
      A: {
        targetEquation: 'A = E_{bind} / E_{nuc}',
        steps: ['Divide total binding energy by energy per nucleon.'],
        solve: ({ Etot, Enuc }) => ({ value: Etot / Enuc, substitution: `A = ${fmtNum(Etot)} / ${fmtNum(Enuc)}` }),
      },
    },
  },
  {
    id: 'half-life-lambda',
    name: 'Half-Life & Decay Constant',
    category: 'Nuclear Chemistry',
    equationDisplay: 't_{1/2} = ln(2) / λ',
    summary: 'Relates first-order nuclear decay constant λ to half-life t_{1/2} (ln 2 ≈ 0.69315).',
    pyramid: {
      topSymbol: 'ln(2) ≈ 0.6931',
      topLabel: 'First-Order Log',
      bottomLeftSymbol: 't_{1/2}',
      bottomLeftLabel: 'Half-Life',
      bottomLeftKey: 'thalf',
      bottomRightSymbol: 'λ',
      bottomRightLabel: 'Decay Constant',
      bottomRightKey: 'lam',
      note: 't_{1/2} = 0.69315 / λ  |  λ = 0.69315 / t_{1/2}',
    },
    variables: [
      { key: 'thalf', symbol: 't_{1/2}', name: 'Half-Life', defaultUnit: 's', units: TIME_S_UNITS, placeholder: '693.15' },
      { key: 'lam', symbol: 'λ', name: 'Decay Constant (s⁻¹)', defaultUnit: 's⁻¹', placeholder: '0.001' },
    ],
    derivations: {
      thalf: {
        targetEquation: 't_{1/2} = ln(2) / λ',
        steps: ['Divide ln(2) ≈ 0.69315 by decay constant λ (in s⁻¹).'],
        solve: ({ lam }) => ({ value: Math.LN2 / lam, substitution: `t_{1/2} = 0.69315 / ${fmtNum(lam)}` }),
      },
      lam: {
        targetEquation: 'λ = ln(2) / t_{1/2}',
        steps: ['Divide ln(2) ≈ 0.69315 by half-life t_{1/2}.'],
        solve: ({ thalf }) => ({ value: Math.LN2 / thalf, substitution: `λ = 0.69315 / ${fmtNum(thalf)}` }),
      },
    },
  },
  {
    id: 'exponential-decay',
    name: 'First-Order Radioactive Decay Law',
    category: 'Nuclear Chemistry',
    equationDisplay: 'N = N_{0} e^{-λt}',
    summary: 'Tracks remaining radioactive nuclei or mass over continuous elapsed time t.',
    variables: [
      { key: 'N', symbol: 'N', name: 'Remaining Amount', defaultUnit: 'g (or nuclei)', placeholder: '12.5' },
      { key: 'N0', symbol: 'N_{0}', name: 'Initial Amount', defaultUnit: 'g (or nuclei)', placeholder: '100' },
      { key: 'lam', symbol: 'λ', name: 'Decay Constant (s⁻¹)', defaultUnit: 's⁻¹', placeholder: '0.001' },
      { key: 't', symbol: 't', name: 'Elapsed Time', defaultUnit: 's', units: TIME_S_UNITS, placeholder: '2079.4' },
    ],
    derivations: {
      N: {
        targetEquation: 'N = N_{0} × e^{-λt}',
        steps: ['Multiply N_{0} by e^{-λt}.'],
        solve: ({ N0, lam, t }) => ({ value: N0 * Math.exp(-lam * t), substitution: `N = ${fmtNum(N0)} × e^{-(${fmtNum(lam)}×${fmtNum(t)})}` }),
      },
      N0: {
        targetEquation: 'N_{0} = N × e^{λt}',
        steps: ['Multiply remaining amount N by e^{+λt}.'],
        solve: ({ N, lam, t }) => ({ value: N * Math.exp(lam * t), substitution: `N_{0} = ${fmtNum(N)} × e^{${fmtNum(lam)}×${fmtNum(t)}}` }),
      },
      t: {
        targetEquation: 't = ln(N_{0} / N) / λ',
        steps: ['Take natural log of N_{0}/N and divide by λ.'],
        solve: ({ N, N0, lam }) => ({ value: Math.log(N0 / N) / lam, substitution: `t = ln(${fmtNum(N0)}/${fmtNum(N)}) / ${fmtNum(lam)}` }),
      },
      lam: {
        targetEquation: 'λ = ln(N_{0} / N) / t',
        steps: ['Take natural log of N_{0}/N and divide by elapsed time t.'],
        solve: ({ N, N0, t }) => ({ value: Math.log(N0 / N) / t, substitution: `λ = ln(${fmtNum(N0)}/${fmtNum(N)}) / ${fmtNum(t)}` }),
      },
    },
  },
  {
    id: 'discrete-half-life',
    name: 'Half-Life Mass & Radiocarbon Formula',
    category: 'Nuclear Chemistry',
    equationDisplay: 'm = m_{0} × (1/2)^{t / t_{1/2}}',
    summary: 'Solves remaining mass, initial mass, age t, or half-life directly without computing λ first.',
    variables: [
      { key: 'm', symbol: 'm', name: 'Remaining Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '10' },
      { key: 'm0', symbol: 'm_{0}', name: 'Initial Mass', defaultUnit: 'g', units: MASS_G_UNITS, placeholder: '80' },
      { key: 't', symbol: 't', name: 'Elapsed Time', defaultUnit: 'days', units: TIME_S_UNITS, placeholder: '24' },
      { key: 'thalf', symbol: 't_{1/2}', name: 'Half-Life', defaultUnit: 'days', units: TIME_S_UNITS, placeholder: '8' },
    ],
    derivations: {
      m: {
        targetEquation: 'm = m_{0} × 0.5^{t / t_{1/2}}',
        steps: ['Divide elapsed time t by half-life t_{1/2}', 'Multiply m_{0} by 0.5 raised to that power.'],
        solve: ({ m0, t, thalf }) => ({ value: m0 * Math.pow(0.5, t / thalf), substitution: `m = ${fmtNum(m0)} × 0.5^{${fmtNum(t)}/${fmtNum(thalf)}}` }),
      },
      m0: {
        targetEquation: 'm_{0} = m × 2^{t / t_{1/2}}',
        steps: ['Multiply remaining mass m by 2^{t / t_{1/2}}.'],
        solve: ({ m, t, thalf }) => ({ value: m * Math.pow(2, t / thalf), substitution: `m_{0} = ${fmtNum(m)} × 2^{${fmtNum(t)}/${fmtNum(thalf)}}` }),
      },
      t: {
        targetEquation: 't = t_{1/2} × log_{2}(m_{0} / m)',
        steps: ['Find number of half-lives via ln(m_{0}/m)/ln(2)', 'Multiply by half-life t_{1/2}.'],
        solve: ({ m, m0, thalf }) => ({ value: thalf * (Math.log(m0 / m) / Math.LN2), substitution: `t = ${fmtNum(thalf)} × ln(${fmtNum(m0)}/${fmtNum(m)}) / ln(2)` }),
      },
      thalf: {
        targetEquation: 't_{1/2} = t / log_{2}(m_{0} / m)',
        steps: ['Divide elapsed time t by number of half-lives elapsed.'],
        solve: ({ m, m0, t }) => ({ value: t / (Math.log(m0 / m) / Math.LN2), substitution: `t_{1/2} = ${fmtNum(t)} / (ln(${fmtNum(m0)}/${fmtNum(m)})/ln(2))` }),
      },
    },
  },
  {
    id: 'radioactive-activity',
    name: 'Radioactive Decay Activity',
    category: 'Nuclear Chemistry',
    equationDisplay: 'A = λ × N',
    summary: 'Computes disintegration rate (Becquerels = decays/s) from decay constant λ and radioactive atom count N.',
    pyramid: {
      topSymbol: 'A',
      topLabel: 'Activity (Bq)',
      topKey: 'A',
      bottomLeftSymbol: 'λ',
      bottomLeftLabel: 'Decay Constant',
      bottomLeftKey: 'lam',
      bottomRightSymbol: 'N',
      bottomRightLabel: 'Active Nuclei',
      bottomRightKey: 'N',
      note: 'A = λ × N  |  λ = A / N  |  N = A / λ',
    },
    variables: [
      { key: 'A', symbol: 'A', name: 'Activity', defaultUnit: 'Bq (s⁻¹)', units: ACTIVITY_UNITS, placeholder: '1e6' },
      { key: 'lam', symbol: 'λ', name: 'Decay Constant (s⁻¹)', defaultUnit: 's⁻¹', placeholder: '1e-6' },
      { key: 'N', symbol: 'N', name: 'Radioactive Nuclei', defaultUnit: 'nuclei', placeholder: '1e12' },
    ],
    derivations: {
      A: {
        targetEquation: 'A = λ × N',
        steps: ['Multiply decay constant λ (s⁻¹) by number of undecayed nuclei N.'],
        solve: ({ lam, N }) => ({ value: lam * N, substitution: `A = ${fmtNum(lam)} × ${fmtNum(N)}` }),
      },
      lam: {
        targetEquation: 'λ = A / N',
        steps: ['Divide activity A (Bq) by nuclei count N.'],
        solve: ({ A, N }) => ({ value: A / N, substitution: `λ = ${fmtNum(A)} / ${fmtNum(N)}` }),
      },
      N: {
        targetEquation: 'N = A / λ',
        steps: ['Divide activity A by decay constant λ.'],
        solve: ({ A, lam }) => ({ value: A / lam, substitution: `N = ${fmtNum(A)} / ${fmtNum(lam)}` }),
      },
    },
  },
  {
    id: 'absorbed-dose',
    name: 'Absorbed Radiation Dose',
    category: 'Nuclear Chemistry',
    equationDisplay: 'D = E_{abs} / m',
    summary: 'Measures ionizing radiation energy deposited per kilogram of tissue/matter (1 Gray = 1 J/kg = 100 rad).',
    pyramid: {
      topSymbol: 'E_{abs}',
      topLabel: 'Absorbed Energy',
      topKey: 'E',
      bottomLeftSymbol: 'D',
      bottomLeftLabel: 'Dose (Gy)',
      bottomLeftKey: 'D',
      bottomRightSymbol: 'm',
      bottomRightLabel: 'Tissue Mass (kg)',
      bottomRightKey: 'm',
      note: 'D = E / m  |  E = D × m  |  m = E / D',
    },
    variables: [
      { key: 'D', symbol: 'D', name: 'Absorbed Dose', defaultUnit: 'Gy (J/kg)', units: DOSE_UNITS, placeholder: '2.5' },
      { key: 'E', symbol: 'E_{abs}', name: 'Absorbed Energy', defaultUnit: 'J', units: ENERGY_J_UNITS, placeholder: '150' },
      { key: 'm', symbol: 'm', name: 'Sample / Tissue Mass', defaultUnit: 'kg', units: MASS_KG_UNITS, placeholder: '60' },
    ],
    derivations: {
      D: {
        targetEquation: 'D = E_{abs} / m',
        steps: ['Divide absorbed radiation energy (J) by sample mass (kg).'],
        solve: ({ E, m }) => ({ value: E / m, substitution: `D = ${fmtNum(E)} / ${fmtNum(m)}` }),
      },
      E: {
        targetEquation: 'E_{abs} = D × m',
        steps: ['Multiply absorbed dose (Gy) by mass (kg).'],
        solve: ({ D, m }) => ({ value: D * m, substitution: `E_{abs} = ${fmtNum(D)} × ${fmtNum(m)}` }),
      },
      m: {
        targetEquation: 'm = E_{abs} / D',
        steps: ['Divide absorbed energy by dose D.'],
        solve: ({ E, D }) => ({ value: E / D, substitution: `m = ${fmtNum(E)} / ${fmtNum(D)}` }),
      },
    },
  },

  // =========================================================================
  // MODULE 13: ORGANIC CHEMISTRY
  // =========================================================================
  {
    id: 'hydrocarbon-series',
    name: 'Open-Chain & Cyclic Hydrocarbon Formula',
    category: 'Organic Chemistry',
    equationDisplay: 'H = 2C + 2 - 2u',
    summary: 'Module 13 homologous series: Alkane (u = 0: C_{n}H_{2n+2}), Alkene/Cycloalkane (u = 1: C_{n}H_{2n}), Alkyne (u = 2: C_{n}H_{2n-2}).',
    variables: [
      { key: 'H', symbol: 'H', name: 'Hydrogen Atoms', defaultUnit: 'atoms', placeholder: '14' },
      { key: 'C', symbol: 'C', name: 'Carbon Atoms', defaultUnit: 'atoms', placeholder: '6' },
      { key: 'u', symbol: 'u', name: 'Unsaturation (0=Alkane, 1=Alkene, 2=Alkyne)', defaultUnit: 'degree', placeholder: '0' },
    ],
    derivations: {
      H: {
        targetEquation: 'H = 2C + 2 - 2u',
        steps: ['Use u = 0 for alkanes, u = 1 for alkenes/cycloalkanes, u = 2 for alkynes.'],
        solve: ({ C, u }) => ({ value: 2 * C + 2 - 2 * u, substitution: `H = 2(${C}) + 2 - 2(${u})` }),
      },
      C: {
        targetEquation: 'C = (H - 2 + 2u) / 2',
        steps: ['Rearrange H = 2C + 2 − 2u to isolate carbon count C.'],
        solve: ({ H, u }) => ({ value: (H - 2 + 2 * u) / 2, substitution: `C = (${H} - 2 + 2(${u})) / 2` }),
      },
      u: {
        targetEquation: 'u = (2C + 2 - H) / 2',
        steps: ['Compute unsaturation degree from C and H counts.'],
        solve: ({ C, H }) => ({ value: (2 * C + 2 - H) / 2, substitution: `u = (2(${C}) + 2 - ${H}) / 2` }),
      },
    },
  },
  {
    id: 'ihd-unsaturation',
    name: 'Index of Hydrogen Deficiency (IHD)',
    category: 'Organic Chemistry',
    equationDisplay: 'IHD = (2C + 2 + N - X - H) / 2',
    summary: 'Counts total rings + π bonds in organic formulas containing C, H, N, O, and halogens X (F, Cl, Br, I).',
    variables: [
      { key: 'IHD', symbol: 'IHD', name: 'Rings + π Bonds', defaultUnit: 'IHD', placeholder: '4' },
      { key: 'C', symbol: 'C', name: 'Carbon Atoms', defaultUnit: 'atoms', placeholder: '6' },
      { key: 'H', symbol: 'H', name: 'Hydrogen Atoms', defaultUnit: 'atoms', placeholder: '6' },
      { key: 'N', symbol: 'N', name: 'Nitrogen Atoms', defaultUnit: 'atoms', placeholder: '0' },
      { key: 'X', symbol: 'X', name: 'Halogen Atoms (F,Cl,Br,I)', defaultUnit: 'atoms', placeholder: '0' },
    ],
    derivations: {
      IHD: {
        targetEquation: 'IHD = (2C + 2 + N - X - H) / 2',
        steps: ['Note: Oxygen/Sulfur do not alter valence count; each N adds +1 H capacity, each halogen X removes 1.'],
        solve: ({ C, H, N, X }) => ({ value: (2 * C + 2 + N - X - H) / 2, substitution: `IHD = (2(${C}) + 2 + ${N} - ${X} - ${H}) / 2` }),
      },
      H: {
        targetEquation: 'H = 2C + 2 + N - X - 2(IHD)',
        steps: ['Multiply IHD by 2 and rearrange to find missing Hydrogens H.'],
        solve: ({ IHD, C, N, X }) => ({ value: 2 * C + 2 + N - X - 2 * IHD, substitution: `H = 2(${C}) + 2 + ${N} - ${X} - 2(${IHD})` }),
      },
      C: {
        targetEquation: 'C = (2(IHD) - 2 - N + X + H) / 2',
        steps: ['Isolate C from 2·IHD = 2C + 2 + N − X − H.'],
        solve: ({ IHD, H, N, X }) => ({ value: (2 * IHD - 2 - N + X + H) / 2, substitution: `C = (2(${IHD}) - 2 - ${N} + ${X} + ${H}) / 2` }),
      },
      N: {
        targetEquation: 'N = 2(IHD) - 2C - 2 + X + H',
        steps: ['Isolate nitrogen count N.'],
        solve: ({ IHD, C, H, X }) => ({ value: 2 * IHD - 2 * C - 2 + X + H, substitution: `N = 2(${IHD}) - 2(${C}) - 2 + ${X} + ${H}` }),
      },
      X: {
        targetEquation: 'X = 2C + 2 + N - H - 2(IHD)',
        steps: ['Isolate halogen count X.'],
        solve: ({ IHD, C, H, N }) => ({ value: 2 * C + 2 + N - H - 2 * IHD, substitution: `X = 2(${C}) + 2 + ${N} - ${H} - 2(${IHD})` }),
      },
    },
  },

  // =========================================================================
  // EXPLICIT ADDITION: BONDING & MOLECULAR STRUCTURE
  // =========================================================================
  {
    id: 'formal-charge',
    name: 'Lewis Formal Charge',
    category: 'Bonding & Molecular Structure',
    equationDisplay: 'FC = V - N - B/2',
    summary: 'Evaluates resonance stability in Lewis structures from valence electrons (V), lone-pair electrons (N), and bonding electrons (B).',
    variables: [
      { key: 'FC', symbol: 'FC', name: 'Formal Charge', defaultUnit: 'e⁻', placeholder: '0' },
      { key: 'V', symbol: 'V', name: 'Valence Electrons (Free Atom)', defaultUnit: 'e⁻', placeholder: '6' },
      { key: 'N', symbol: 'N', name: 'Nonbonding (Lone Pair) e⁻', defaultUnit: 'e⁻', placeholder: '4' },
      { key: 'B', symbol: 'B', name: 'Bonding Electrons (2 per bond)', defaultUnit: 'e⁻', placeholder: '4' },
    ],
    derivations: {
      FC: {
        targetEquation: 'FC = V - N - (B / 2)',
        steps: ['Subtract all lone-pair electrons N and half of shared bonding electrons B from valence count V.'],
        solve: ({ V, N, B }) => ({ value: V - N - B / 2, substitution: `FC = ${V} - ${N} - (${B}/2)` }),
      },
      V: {
        targetEquation: 'V = FC + N + (B / 2)',
        steps: ['Add N + B/2 back to formal charge FC.'],
        solve: ({ FC, N, B }) => ({ value: FC + N + B / 2, substitution: `V = ${FC} + ${N} + (${B}/2)` }),
      },
      N: {
        targetEquation: 'N = V - FC - (B / 2)',
        steps: ['Isolate nonbonding electrons N.'],
        solve: ({ FC, V, B }) => ({ value: V - FC - B / 2, substitution: `N = ${V} - (${FC}) - (${B}/2)` }),
      },
      B: {
        targetEquation: 'B = 2 × (V - N - FC)',
        steps: ['Isolate B/2 and multiply by 2.'],
        solve: ({ FC, V, N }) => ({ value: 2 * (V - N - FC), substitution: `B = 2 × (${V} - ${N} - (${FC}))` }),
      },
    },
  },
  {
    id: 'mo-bond-order',
    name: 'Molecular Orbital Bond Order',
    category: 'Bonding & Molecular Structure',
    equationDisplay: 'BO = (n_{b} - n_{a}) / 2',
    summary: 'Determines bond multiplicity and stability from bonding (n_{b}) and antibonding (n_{a}) MO electrons.',
    variables: [
      { key: 'BO', symbol: 'BO', name: 'Bond Order', defaultUnit: 'bonds', placeholder: '2' },
      { key: 'nb', symbol: 'n_{b}', name: 'Bonding Electrons', defaultUnit: 'e⁻', placeholder: '8' },
      { key: 'na', symbol: 'n_{a}', name: 'Antibonding Electrons', defaultUnit: 'e⁻', placeholder: '4' },
    ],
    derivations: {
      BO: {
        targetEquation: 'BO = (n_{b} - n_{a}) / 2',
        steps: ['Subtract antibonding electrons from bonding electrons and divide by 2.'],
        solve: ({ nb, na }) => ({ value: (nb - na) / 2, substitution: `BO = (${nb} - ${na}) / 2` }),
      },
      nb: {
        targetEquation: 'n_{b} = 2(BO) + n_{a}',
        steps: ['Multiply bond order by 2 and add n_{a}.'],
        solve: ({ BO, na }) => ({ value: 2 * BO + na, substitution: `n_{b} = 2(${BO}) + ${na}` }),
      },
      na: {
        targetEquation: 'n_{a} = n_{b} - 2(BO)',
        steps: ['Subtract 2 × BO from n_{b}.'],
        solve: ({ BO, nb }) => ({ value: nb - 2 * BO, substitution: `n_{a} = ${nb} - 2(${BO})` }),
      },
    },
  },
  {
    id: 'electronegativity-diff',
    name: 'Electronegativity Difference (Δχ)',
    category: 'Bonding & Molecular Structure',
    equationDisplay: 'Δχ = |χ_{A} - χ_{B}|',
    summary: 'Classifies chemical bonds: < 0.4 nonpolar covalent, 0.4–1.7 polar covalent, > 1.7 predominantly ionic.',
    variables: [
      { key: 'dX', symbol: 'Δχ', name: 'Electronegativity Difference', defaultUnit: 'Pauling', placeholder: '1.24' },
      { key: 'XA', symbol: 'χ_{A}', name: 'More Electronegative Atom', defaultUnit: 'Pauling', placeholder: '3.44' },
      { key: 'XB', symbol: 'χ_{B}', name: 'Less Electronegative Atom', defaultUnit: 'Pauling', placeholder: '2.20' },
    ],
    derivations: {
      dX: {
        targetEquation: 'Δχ = |χ_{A} - χ_{B}|',
        steps: ['Take the absolute difference between Pauling electronegativities.'],
        solve: ({ XA, XB }) => ({ value: Math.abs(XA - XB), substitution: `Δχ = |${fmtNum(XA)} - ${fmtNum(XB)}|` }),
      },
      XA: {
        targetEquation: 'χ_{A} = χ_{B} + Δχ',
        steps: ['Add Δχ to the smaller Pauling value χ_{B}.'],
        solve: ({ XB, dX }) => ({ value: XB + dX, substitution: `χ_{A} = ${fmtNum(XB)} + ${fmtNum(dX)}` }),
      },
      XB: {
        targetEquation: 'χ_{B} = χ_{A} - Δχ',
        steps: ['Subtract Δχ from the larger Pauling value χ_{A}.'],
        solve: ({ XA, dX }) => ({ value: XA - dX, substitution: `χ_{B} = ${fmtNum(XA)} - ${fmtNum(dX)}` }),
      },
    },
  },
  {
    id: 'dipole-moment',
    name: 'Electric Dipole Moment',
    category: 'Bonding & Molecular Structure',
    equationDisplay: 'μ = Q × r',
    summary: 'Quantifies polar bond separation charge Q over bond distance r (1 Debye = 3.3356 × 10⁻³⁰ C·m).',
    constantsNote: '1 D = 3.33564 × 10⁻³⁰ C·m',
    pyramid: {
      topSymbol: 'μ',
      topLabel: 'Dipole Moment',
      topKey: 'mu',
      bottomLeftSymbol: 'Q',
      bottomLeftLabel: 'Partial Charge',
      bottomLeftKey: 'Q',
      bottomRightSymbol: 'r',
      bottomRightLabel: 'Bond Distance',
      bottomRightKey: 'r',
      note: 'μ = Q × r  |  Q = μ / r  |  r = μ / Q',
    },
    variables: [
      { key: 'mu', symbol: 'μ', name: 'Dipole Moment', defaultUnit: 'D (Debye)', units: DIPOLE_UNITS, placeholder: '1.08' },
      { key: 'Q', symbol: 'Q', name: 'Partial Charge', defaultUnit: 'C', units: CHARGE_UNITS, placeholder: '2.83e-20' },
      { key: 'r', symbol: 'r', name: 'Separation Distance', defaultUnit: 'm', units: LENGTH_M_UNITS, placeholder: '1.27e-10' },
    ],
    derivations: {
      mu: {
        targetEquation: 'μ = (Q × r) / (3.33564 × 10^{-30})',
        steps: ['Multiply partial charge Q (C) by bond length r (m)', 'Divide by 3.33564×10⁻³⁰ to convert C·m into Debye (D).'],
        solve: ({ Q, r }) => ({ value: (Q * r) / 3.33564e-30, substitution: `μ = (${fmtNum(Q)}×${fmtNum(r)}) / 3.33564e-30` }),
      },
      Q: {
        targetEquation: 'Q = μ(C·m) / r',
        steps: ['Convert μ from Debye to C·m, then divide by separation r.'],
        solve: ({ mu, r }) => ({ value: (mu * 3.33564e-30) / r, substitution: `Q = (${fmtNum(mu)}×3.33564e-30) / ${fmtNum(r)}` }),
      },
      r: {
        targetEquation: 'r = μ(C·m) / Q',
        steps: ['Convert μ from Debye to C·m, then divide by partial charge Q.'],
        solve: ({ mu, Q }) => ({ value: (mu * 3.33564e-30) / Q, substitution: `r = (${fmtNum(mu)}×3.33564e-30) / ${fmtNum(Q)}` }),
      },
    },
  },
];

// Periodic Table Atomic Weights for offline Chemical Formula Molar Mass Parser
export const ATOMIC_MASSES: Record<string, { name: string; mass: number }> = {
  H: { name: 'Hydrogen', mass: 1.008 },
  He: { name: 'Helium', mass: 4.0026 },
  Li: { name: 'Lithium', mass: 6.94 },
  Be: { name: 'Beryllium', mass: 9.0122 },
  B: { name: 'Boron', mass: 10.81 },
  C: { name: 'Carbon', mass: 12.011 },
  N: { name: 'Nitrogen', mass: 14.007 },
  O: { name: 'Oxygen', mass: 15.999 },
  F: { name: 'Fluorine', mass: 18.998 },
  Ne: { name: 'Neon', mass: 20.18 },
  Na: { name: 'Sodium', mass: 22.99 },
  Mg: { name: 'Magnesium', mass: 24.305 },
  Al: { name: 'Aluminum', mass: 26.982 },
  Si: { name: 'Silicon', mass: 28.085 },
  P: { name: 'Phosphorus', mass: 30.974 },
  S: { name: 'Sulfur', mass: 32.06 },
  Cl: { name: 'Chlorine', mass: 35.45 },
  Ar: { name: 'Argon', mass: 39.948 },
  K: { name: 'Potassium', mass: 39.098 },
  Ca: { name: 'Calcium', mass: 40.078 },
  Sc: { name: 'Scandium', mass: 44.956 },
  Ti: { name: 'Titanium', mass: 47.867 },
  V: { name: 'Vanadium', mass: 50.942 },
  Cr: { name: 'Chromium', mass: 51.996 },
  Mn: { name: 'Manganese', mass: 54.938 },
  Fe: { name: 'Iron', mass: 55.845 },
  Co: { name: 'Cobalt', mass: 58.933 },
  Ni: { name: 'Nickel', mass: 58.693 },
  Cu: { name: 'Copper', mass: 63.546 },
  Zn: { name: 'Zinc', mass: 65.38 },
  Ga: { name: 'Gallium', mass: 69.723 },
  Ge: { name: 'Germanium', mass: 72.63 },
  As: { name: 'Arsenic', mass: 74.922 },
  Se: { name: 'Selenium', mass: 78.971 },
  Br: { name: 'Bromine', mass: 79.904 },
  Kr: { name: 'Krypton', mass: 83.798 },
  Rb: { name: 'Rubidium', mass: 85.468 },
  Sr: { name: 'Strontium', mass: 87.62 },
  Y: { name: 'Yttrium', mass: 88.906 },
  Zr: { name: 'Zirconium', mass: 91.224 },
  Mo: { name: 'Molybdenum', mass: 95.95 },
  Ru: { name: 'Ruthenium', mass: 101.07 },
  Rh: { name: 'Rhodium', mass: 102.91 },
  Pd: { name: 'Palladium', mass: 106.42 },
  Ag: { name: 'Silver', mass: 107.87 },
  Cd: { name: 'Cadmium', mass: 112.41 },
  In: { name: 'Indium', mass: 114.82 },
  Sn: { name: 'Tin', mass: 118.71 },
  Sb: { name: 'Antimony', mass: 121.76 },
  Te: { name: 'Tellurium', mass: 127.6 },
  I: { name: 'Iodine', mass: 126.9 },
  Xe: { name: 'Xenon', mass: 131.29 },
  Cs: { name: 'Cesium', mass: 132.91 },
  Ba: { name: 'Barium', mass: 137.33 },
  La: { name: 'Lanthanum', mass: 138.91 },
  Ce: { name: 'Cerium', mass: 140.12 },
  Pt: { name: 'Platinum', mass: 195.08 },
  Au: { name: 'Gold', mass: 196.97 },
  Hg: { name: 'Mercury', mass: 200.59 },
  Tl: { name: 'Thallium', mass: 204.38 },
  Pb: { name: 'Lead', mass: 207.2 },
  Bi: { name: 'Bismuth', mass: 208.98 },
  U: { name: 'Uranium', mass: 238.03 },
};

export interface MolarMassResult {
  totalMass: number;
  breakdown: { symbol: string; name: string; count: number; atomicMass: number; subtotal: number; percent: number }[];
}

export function parseChemicalFormula(formulaInput: string): { ok: true; data: MolarMassResult } | { ok: false; error: string } {
  const cleaned = formulaInput.trim().replace(/\s+/g, '');
  if (!cleaned) {
    return { ok: false, error: 'Enter a chemical formula such as H2SO4, Ca(OH)2, or C6H12O6.' };
  }

  const segments = cleaned.split(/[·.*]/);
  const totals: Record<string, number> = {};

  for (const seg of segments) {
    if (!seg) return { ok: false, error: 'Invalid hydrate separator syntax.' };
    let idx = 0;
    let leadingCoeff = 1;
    const coeffMatch = seg.match(/^\d+/);
    if (coeffMatch) {
      leadingCoeff = parseInt(coeffMatch[0], 10);
      idx = coeffMatch[0].length;
    }

    const stack: Record<string, number>[] = [{}];
    while (idx < seg.length) {
      const ch = seg[idx];
      if (ch === '(' || ch === '[') {
        stack.push({});
        idx++;
      } else if (ch === ')' || ch === ']') {
        if (stack.length <= 1) return { ok: false, error: 'Unmatched closing parenthesis.' };
        idx++;
        const numMatch = seg.slice(idx).match(/^\d+/);
        const mult = numMatch ? parseInt(numMatch[0], 10) : 1;
        if (numMatch) idx += numMatch[0].length;
        const popped = stack.pop()!;
        const top = stack[stack.length - 1];
        for (const [el, cnt] of Object.entries(popped)) {
          top[el] = (top[el] || 0) + cnt * mult;
        }
      } else if (/[A-Z]/.test(ch)) {
        const symMatch = seg.slice(idx).match(/^[A-Z][a-z]?/);
        const sym = symMatch![0];
        if (!ATOMIC_MASSES[sym]) {
          return { ok: false, error: `Unknown element symbol "${sym}". Check capitalization (e.g., Na, Cl, Fe).` };
        }
        idx += sym.length;
        const numMatch = seg.slice(idx).match(/^\d+/);
        const count = numMatch ? parseInt(numMatch[0], 10) : 1;
        if (numMatch) idx += numMatch[0].length;
        const top = stack[stack.length - 1];
        top[sym] = (top[sym] || 0) + count;
      } else {
        return { ok: false, error: `Unexpected character "${ch}" in formula.` };
      }
    }

    if (stack.length !== 1) return { ok: false, error: 'Unclosed parenthesis in formula.' };
    for (const [el, cnt] of Object.entries(stack[0])) {
      totals[el] = (totals[el] || 0) + cnt * leadingCoeff;
    }
  }

  let totalMass = 0;
  for (const [el, cnt] of Object.entries(totals)) {
    totalMass += ATOMIC_MASSES[el].mass * cnt;
  }

  if (totalMass <= 0) {
    return { ok: false, error: 'No elements recognized.' };
  }

  const breakdown = Object.entries(totals).map(([symbol, count]) => {
    const info = ATOMIC_MASSES[symbol];
    const subtotal = info.mass * count;
    return {
      symbol,
      name: info.name,
      count,
      atomicMass: info.mass,
      subtotal,
      percent: (subtotal / totalMass) * 100,
    };
  });

  return { ok: true, data: { totalMass, breakdown } };
}
