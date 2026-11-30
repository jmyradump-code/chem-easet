import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Calculator,
  ChevronDown,
  Eraser,
  FlaskConical,
  Ruler,
  Search,
  SlidersHorizontal,
  Sparkles,
  Triangle,
} from 'lucide-react';
import {
  AnswerFormatMode,
  AVOGADRO,
  CHEMISTRY_FORMULAS,
  ChemistryFormula,
  formatAnswer,
  FormulaCategory,
  parseChemicalFormula,
  UNIVERSAL_CONVERTER_DIMENSIONS,
} from '../data/chemistryFormulas';
import { useGame } from '../context/GameContext';
import { playClickPop } from '../utils/soundFx';
import { ChemText } from './ChemText';

const CATEGORIES: ('All' | FormulaCategory)[] = [
  'All',
  'Basic Chemical Concepts',
  'Atomic Structure & Periodicity',
  'Bonding & Molecular Structure',
  'Chemical Reactions & Stoichiometry',
  'States of Matter & Gas Laws',
  'Thermochemistry & Energy',
  'Chemical Equilibrium',
  'Electrochemistry',
  'Acids & Bases',
  'Solid State Chemistry',
  'Nuclear Chemistry',
  'Organic Chemistry',
];

const CATEGORY_ACCENTS: Record<FormulaCategory, string> = {
  'Basic Chemical Concepts': 'border-cyan-300 bg-cyan-50/70 text-cyan-900',
  'Atomic Structure & Periodicity': 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
  'Bonding & Molecular Structure': 'border-pink-300 bg-pink-50/70 text-pink-900',
  'Chemical Reactions & Stoichiometry': 'border-fuchsia-300 bg-fuchsia-50/70 text-fuchsia-900',
  'States of Matter & Gas Laws': 'border-sky-300 bg-sky-50/70 text-sky-900',
  'Thermochemistry & Energy': 'border-orange-300 bg-orange-50/70 text-orange-900',
  'Chemical Equilibrium': 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
  Electrochemistry: 'border-amber-300 bg-amber-50/70 text-amber-900',
  'Acids & Bases': 'border-blue-300 bg-blue-50/70 text-blue-900',
  'Solid State Chemistry': 'border-rose-300 bg-rose-50/70 text-rose-900',
  'Nuclear Chemistry': 'border-teal-300 bg-teal-50/70 text-teal-900',
  'Organic Chemistry': 'border-violet-300 bg-violet-50/70 text-violet-900',
};

export const FormulaCalculator: React.FC = () => {
  const { state } = useGame();
  const [mode, setMode] = useState<'formulas' | 'unit-converter' | 'molar-mass'>('formulas');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FormulaCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFormulaId, setActiveFormulaId] = useState<string | null>(CHEMISTRY_FORMULAS[0].id);

  // Target variable, inputs & units
  const [targetVar, setTargetVar] = useState<string>(CHEMISTRY_FORMULAS[0].variables[0].key);
  const [rawInputs, setRawInputs] = useState<Record<string, string>>({});
  const [selectedUnits, setSelectedUnits] = useState<Record<string, string>>({});
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Answer formatting controls (Sig Figs, Round Off, Scientific, Auto, Exact)
  const [formatMode, setFormatMode] = useState<AnswerFormatMode>(state.settings.defaultFormatMode);
  const [formatDigits, setFormatDigits] = useState<number>(state.settings.defaultFormatDigits);

  useEffect(() => {
    setFormatMode(state.settings.defaultFormatMode);
    setFormatDigits(state.settings.defaultFormatDigits);
  }, [state.settings.defaultFormatMode, state.settings.defaultFormatDigits]);

  // Universal Unit Converter state
  const [convDimId, setConvDimId] = useState<string>(UNIVERSAL_CONVERTER_DIMENSIONS[0].id);
  const [convValue, setConvValue] = useState<string>('25');
  const [convFromUnit, setConvFromUnit] = useState<string>(UNIVERSAL_CONVERTER_DIMENSIONS[0].units[1].label);

  // Molar Mass parser state
  const [chemFormula, setChemFormula] = useState('H2SO4');
  const [sampleGrams, setSampleGrams] = useState('98.08');

  const filteredFormulas = useMemo(() => {
    return CHEMISTRY_FORMULAS.filter((f) => {
      const catMatch = selectedCategory === 'All' || f.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.equationDisplay.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const activeFormula: ChemistryFormula | null =
    CHEMISTRY_FORMULAS.find((f) => f.id === activeFormulaId) || null;

  const handleToggleFormula = (f: ChemistryFormula) => {
    playClickPop();
    if (activeFormulaId === f.id) {
      setActiveFormulaId(null);
      return;
    }
    setActiveFormulaId(f.id);
    setTargetVar(f.variables[0].key);
    setRawInputs({});
    const unitDefaults: Record<string, string> = {};
    for (const v of f.variables) {
      unitDefaults[v.key] = v.defaultUnit;
    }
    setSelectedUnits(unitDefaults);

    requestAnimationFrame(() => {
      cardRefs.current[f.id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleLoadSample = (f: ChemistryFormula) => {
    playClickPop();
    const samples: Record<string, string> = {};
    for (const v of f.variables) {
      if (v.key === targetVar) continue;
      const ph = v.placeholder || '';
      const numMatch = ph.match(/-?\d+(\.\d+)?(e[+-]?\d+)?/i);
      samples[v.key] = numMatch ? numMatch[0] : '1';
    }
    setRawInputs(samples);
  };

  const handleClear = () => {
    playClickPop();
    setRawInputs({});
  };

  const solvedResult = useMemo(() => {
    if (!activeFormula) return null;
    const derivation = activeFormula.derivations[targetVar];
    if (!derivation) return null;

    const baseInputs: Record<string, number> = {};
    for (const v of activeFormula.variables) {
      if (v.key === targetVar) continue;
      const raw = rawInputs[v.key];
      if (raw === undefined || raw.trim() === '') return null;
      const parsed = Number(raw);
      if (!Number.isFinite(parsed)) return null;

      const unitLabel = selectedUnits[v.key] || v.defaultUnit;
      const unitObj = v.units?.find((u) => u.label === unitLabel);
      baseInputs[v.key] = unitObj ? unitObj.toBase(parsed) : parsed;
    }

    try {
      const { value: baseVal, substitution } = derivation.solve(baseInputs);
      const targetVarDef = activeFormula.variables.find((v) => v.key === targetVar);
      const targetUnitLabel = selectedUnits[targetVar] || targetVarDef?.defaultUnit || '';
      const targetUnitObj = targetVarDef?.units?.find((u) => u.label === targetUnitLabel);
      const displayVal = targetUnitObj ? targetUnitObj.fromBase(baseVal) : baseVal;

      return {
        displayVal,
        baseVal,
        unit: targetUnitLabel,
        substitution,
      };
    } catch {
      return null;
    }
  }, [activeFormula, targetVar, rawInputs, selectedUnits]);

  // Universal Converter computation
  const activeDim =
    UNIVERSAL_CONVERTER_DIMENSIONS.find((d) => d.id === convDimId) || UNIVERSAL_CONVERTER_DIMENSIONS[0];
  const convResults = useMemo(() => {
    const num = Number(convValue);
    if (!Number.isFinite(num) || convValue.trim() === '') return null;
    const fromObj = activeDim.units.find((u) => u.label === convFromUnit) || activeDim.units[0];
    const baseVal = fromObj.toBase(num);
    return activeDim.units.map((u) => ({
      label: u.label,
      value: u.fromBase(baseVal),
    }));
  }, [activeDim, convFromUnit, convValue]);

  const molarMassParsed = useMemo(() => parseChemicalFormula(chemFormula), [chemFormula]);
  const numericGrams = parseFloat(sampleGrams);
  const computedMoles =
    molarMassParsed.ok && Number.isFinite(numericGrams) && numericGrams >= 0
      ? numericGrams / molarMassParsed.data.totalMass
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2A2A] tracking-tight">
            Chemistry Formula, Pyramid &amp; Unit Solver
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tap any formula below to slide open its calculator &amp; derivation pyramid right beneath it—covering Modules 1–13, all-unit conversions, and precision rounding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/90 rounded-2xl border-2 border-teal-200 shadow-xs self-start lg:self-auto">
          <button
            type="button"
            onClick={() => {
              playClickPop();
              setMode('formulas');
            }}
            className={`ce-pop-hover inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer min-h-[40px] ${
              mode === 'formulas' ? 'bg-[#0D9488] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F2A2A]'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Formula &amp; Pyramid</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClickPop();
              setMode('unit-converter');
            }}
            className={`ce-pop-hover inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer min-h-[40px] ${
              mode === 'unit-converter' ? 'bg-[#0EA5E9] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F2A2A]'
            }`}
          >
            <Ruler className="w-4 h-4" />
            <span>All-Units Converter</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClickPop();
              setMode('molar-mass');
            }}
            className={`ce-pop-hover inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer min-h-[40px] ${
              mode === 'molar-mass' ? 'bg-[#8B5CF6] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F2A2A]'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Molar Mass Parser</span>
          </button>
        </div>
      </div>

      {/* Answer Precision & Rounding Bar (Shared across Calculator & Unit Converter) */}
      <div className="ce-card-3d rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] mr-1">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Answer Format:</span>
          </span>
          {(
            [
              { id: 'auto', label: 'Auto Smart' },
              { id: 'sigfigs', label: 'Significant Figures' },
              { id: 'decimals', label: 'Round Off (Decimals)' },
              { id: 'scientific', label: 'Scientific (×10ⁿ)' },
              { id: 'exact', label: 'Exact Unrounded' },
            ] as { id: AnswerFormatMode; label: string }[]
          ).map((fmt) => (
            <button
              key={fmt.id}
              type="button"
              onClick={() => {
                playClickPop();
                setFormatMode(fmt.id);
              }}
              className={`ce-pop-hover px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer min-h-[34px] ${
                formatMode === fmt.id
                  ? 'bg-[#0D9488] border-[#0D9488] text-white shadow-xs'
                  : 'bg-[#F4FAFA] border-teal-200 text-[#0F2A2A] hover:bg-teal-50'
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        {formatMode !== 'auto' && formatMode !== 'exact' && (
          <div className="flex items-center gap-2.5 bg-teal-50/80 border border-teal-200 rounded-xl px-3 py-1.5">
            <span className="text-xs font-semibold text-[#0F2A2A]">
              {formatMode === 'sigfigs'
                ? 'Sig Figs:'
                : formatMode === 'decimals'
                ? 'Decimal Places:'
                : 'Precision Digits:'}
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setFormatDigits(d);
                  }}
                  className={`w-7 h-7 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                    formatDigits === d
                      ? 'bg-[#FB7185] text-white shadow-xs'
                      : 'bg-white text-[#0F2A2A] border border-teal-200 hover:bg-teal-100'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {mode === 'formulas' && (
        <>
          {/* Search & Module Categories */}
          <div className="ce-card-3d rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any Module 1–13 formula (e.g. Density, Avogadro, Orbitals, Ideal Gas, Percent Yield, Hess, Kc, pH, FCC, Half-Life, IHD)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-teal-200 bg-[#F4FAFA] text-sm text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setSelectedCategory(cat);
                  }}
                  className={`ce-pop-hover px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap min-h-[36px] ${
                    selectedCategory === cat
                      ? 'bg-[#0D9488] border-[#0D9488] text-white shadow-xs'
                      : 'bg-[#F4FAFA] border-teal-200/80 text-slate-700 hover:bg-teal-50 hover:border-teal-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Inline Slide-Down Accordion Formula Deck (Calculator slides open directly beneath clicked button!) */}
          <div className="space-y-3">
            {filteredFormulas.length === 0 ? (
              <div className="ce-card-3d rounded-2xl p-6 text-center text-sm text-slate-500">
                No formulas matched your search. Try another keyword or select “All”.
              </div>
            ) : (
              filteredFormulas.map((f) => {
                const isOpen = activeFormulaId === f.id;
                const activeDerivation = f.derivations[targetVar] || Object.values(f.derivations)[0];
                const targetVarDef = f.variables.find((v) => v.key === targetVar);

                return (
                  <div
                    key={f.id}
                    ref={(el) => {
                      cardRefs.current[f.id] = el;
                    }}
                    className={`rounded-3xl border-2 transition-all overflow-hidden ${
                      isOpen
                        ? 'ce-card-3d border-[#0D9488] bg-white ring-2 ring-[#0D9488]/15'
                        : 'bg-white border-teal-200/75 hover:border-teal-400 shadow-2xs'
                    }`}
                  >
                    {/* Clickable Formula Header Button */}
                    <button
                      type="button"
                      onClick={() => handleToggleFormula(f)}
                      aria-expanded={isOpen}
                      className={`w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isOpen
                          ? 'bg-gradient-to-r from-[#F0FDFA] via-white to-[#EFF6FF] border-b border-teal-100'
                          : 'hover:bg-teal-50/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                              CATEGORY_ACCENTS[f.category]
                            }`}
                          >
                            {f.category}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {isOpen ? 'Calculator Open' : 'Click to slide open calculator'}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[#0F2A2A] mt-1">
                          <ChemText text={f.name} />
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-sm text-slate-600 line-clamp-2">
                          <ChemText text={f.summary} />
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#0F766E] bg-white px-3 py-1.5 rounded-xl border-2 border-teal-200 shadow-2xs">
                          <ChemText text={f.equationDisplay} />
                        </span>
                        <span
                          className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 bg-[#0D9488] border-[#0D9488] text-white'
                              : 'bg-[#F4FAFA] border-teal-200 text-[#0F766E]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </div>
                    </button>

                    {/* Slide-Down Calculator Drawer Directly Under Clicked Formula */}
                    {isOpen && (
                      <div className="p-4 sm:p-6 space-y-5 animate-slide-down bg-white">
                        {f.constantsNote && (
                          <p className="font-mono text-xs text-slate-600 bg-[#F4FAFA] px-3.5 py-2 rounded-xl border border-teal-100">
                            <ChemText text={f.constantsNote} />
                          </p>
                        )}

                        {/* INTERACTIVE DERIVATION PYRAMID */}
                        {f.pyramid && (
                          <div className="rounded-2xl bg-gradient-to-br from-[#F0FDFA] via-[#FFF1F2]/50 to-[#EFF6FF] border-2 border-teal-200 p-4 sm:p-5">
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                                <Triangle className="w-4 h-4 text-[#FB7185]" />
                                <span>Interactive Derivation Pyramid (Tap Any Section to Derive!)</span>
                              </span>
                            </div>

                            <div className="flex flex-col items-center max-w-sm mx-auto space-y-2">
                              <button
                                type="button"
                                disabled={!f.pyramid.topKey}
                                onClick={() => {
                                  if (f.pyramid?.topKey) {
                                    playClickPop();
                                    setTargetVar(f.pyramid.topKey);
                                  }
                                }}
                                className={`ce-pop-hover w-44 py-3 px-4 rounded-t-[48px] rounded-b-xl border-2 text-center transition-all ${
                                  f.pyramid.topKey
                                    ? targetVar === f.pyramid.topKey
                                      ? 'bg-[#FB7185] border-[#E11D48] text-white shadow-md scale-[1.03] cursor-pointer'
                                      : 'bg-white border-teal-300 text-[#0F2A2A] hover:border-[#FB7185] cursor-pointer'
                                    : 'bg-teal-50 border-teal-200 text-[#0F766E] cursor-default'
                                }`}
                              >
                                <div className="font-mono text-base font-extrabold">
                                  <ChemText text={f.pyramid.topSymbol} />
                                </div>
                                <div className="text-[11px] font-medium opacity-85">{f.pyramid.topLabel}</div>
                              </button>

                              <div className="text-[11px] font-mono font-bold text-slate-500">
                                ──── ÷ (Top divided by Bottom) ────
                              </div>

                              <div className="grid grid-cols-2 gap-2 w-full">
                                <button
                                  type="button"
                                  disabled={!f.pyramid.bottomLeftKey}
                                  onClick={() => {
                                    if (f.pyramid?.bottomLeftKey) {
                                      playClickPop();
                                      setTargetVar(f.pyramid.bottomLeftKey);
                                    }
                                  }}
                                  className={`ce-pop-hover py-3 px-3 rounded-xl border-2 text-center transition-all ${
                                    f.pyramid.bottomLeftKey
                                      ? targetVar === f.pyramid.bottomLeftKey
                                        ? 'bg-[#0D9488] border-[#0F766E] text-white shadow-md scale-[1.03] cursor-pointer'
                                        : 'bg-white border-teal-300 text-[#0F2A2A] hover:border-[#0D9488] cursor-pointer'
                                      : 'bg-teal-50 border-teal-200 text-[#0F766E] cursor-default'
                                  }`}
                                >
                                  <div className="font-mono text-base font-extrabold">
                                    <ChemText text={f.pyramid.bottomLeftSymbol} />
                                  </div>
                                  <div className="text-[11px] font-medium opacity-85">
                                    {f.pyramid.bottomLeftLabel}
                                  </div>
                                </button>

                                <button
                                  type="button"
                                  disabled={!f.pyramid.bottomRightKey}
                                  onClick={() => {
                                    if (f.pyramid?.bottomRightKey) {
                                      playClickPop();
                                      setTargetVar(f.pyramid.bottomRightKey);
                                    }
                                  }}
                                  className={`ce-pop-hover py-3 px-3 rounded-xl border-2 text-center transition-all ${
                                    f.pyramid.bottomRightKey
                                      ? targetVar === f.pyramid.bottomRightKey
                                        ? 'bg-[#0EA5E9] border-[#0284C7] text-white shadow-md scale-[1.03] cursor-pointer'
                                        : 'bg-white border-teal-300 text-[#0F2A2A] hover:border-[#0EA5E9] cursor-pointer'
                                      : 'bg-teal-50 border-teal-200 text-[#0F766E] cursor-default'
                                  }`}
                                >
                                  <div className="font-mono text-base font-extrabold">
                                    <ChemText text={f.pyramid.bottomRightSymbol} />
                                  </div>
                                  <div className="text-[11px] font-medium opacity-85">
                                    {f.pyramid.bottomRightLabel}
                                  </div>
                                </button>
                              </div>
                            </div>
                            <p className="mt-3 text-center text-xs text-slate-600 font-medium">
                              <ChemText text={f.pyramid.note} />
                            </p>
                          </div>
                        )}

                        {/* 1. Choose Which Missing Value to Solve For */}
                        <div>
                          <label className="block text-xs font-bold text-[#0F2A2A] uppercase tracking-wider mb-2">
                            1. Choose Which Missing Value to Solve For
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {f.variables.map((v) => {
                              const selected = targetVar === v.key;
                              return (
                                <button
                                  key={v.key}
                                  type="button"
                                  onClick={() => {
                                    playClickPop();
                                    setTargetVar(v.key);
                                  }}
                                  className={`ce-pop-hover px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] whitespace-nowrap ${
                                    selected
                                      ? 'bg-[#0D9488] border-[#0D9488] text-white shadow-sm'
                                      : 'bg-[#F4FAFA] border-teal-200 text-[#0F2A2A] hover:bg-teal-50 hover:border-[#0D9488]'
                                  }`}
                                >
                                  Solve for <span className="font-mono"><ChemText text={v.symbol} /></span> ({v.name})
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 2. Algebraic Derivation Steps */}
                        <div className="rounded-2xl bg-[#F4FAFA] border-2 border-teal-200/80 p-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                              2. Derived Equation for <ChemText text={targetVarDef?.symbol || ''} />
                            </span>
                            <span className="font-mono text-sm sm:text-base font-bold text-[#0F2A2A]">
                              <ChemText text={activeDerivation.targetEquation} />
                            </span>
                          </div>
                          <ol className="space-y-1 text-xs sm:text-sm text-slate-700 list-decimal list-inside">
                            {activeDerivation.steps.map((step, i) => (
                              <li key={i} className="leading-relaxed">
                                <ChemText text={step} />
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* 3. Known Variables Inputs + Live Solved Answer */}
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#0F2A2A] uppercase tracking-wider">
                              3. Enter Known Values (Auto-Solves Live)
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleLoadSample(f)}
                                className="ce-pop-hover inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer min-h-[34px]"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                                <span>Sample Values</span>
                              </button>
                              <button
                                type="button"
                                onClick={handleClear}
                                className="ce-pop-hover inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer min-h-[34px]"
                              >
                                <Eraser className="w-3.5 h-3.5" />
                                <span>Clear</span>
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                            {f.variables.map((v) => {
                              const isTarget = v.key === targetVar;
                              const unitVal = selectedUnits[v.key] || v.defaultUnit;

                              if (isTarget) {
                                return (
                                  <div
                                    key={v.key}
                                    className="sm:col-span-2 lg:col-span-3 rounded-2xl border-2 border-[#0D9488] bg-gradient-to-r from-teal-50 via-white to-sky-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                                  >
                                    <div>
                                      <div className="text-xs font-bold text-[#0F766E]">
                                        Target Solved: {v.name} (<ChemText text={v.symbol} />)
                                      </div>
                                      <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#0F2A2A] tabular-nums">
                                        {solvedResult
                                          ? `${formatAnswer(solvedResult.displayVal, formatMode, formatDigits)} ${solvedResult.unit}`
                                          : 'Enter known values below'}
                                      </div>
                                      {solvedResult && (
                                        <div className="mt-1 font-mono text-xs text-slate-600">
                                          Substitution: <ChemText text={solvedResult.substitution} />
                                        </div>
                                      )}
                                    </div>

                                    {v.units && v.units.length > 1 && (
                                      <div className="shrink-0">
                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                          Output Unit
                                        </label>
                                        <select
                                          value={unitVal}
                                          onChange={(e) =>
                                            setSelectedUnits((prev) => ({ ...prev, [v.key]: e.target.value }))
                                          }
                                          className="px-3 py-2 rounded-xl border-2 border-teal-300 bg-white font-mono text-xs font-semibold text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] min-h-[40px]"
                                        >
                                          {v.units.map((u) => (
                                            <option key={u.label} value={u.label}>
                                              {u.label}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    )}
                                  </div>
                                );
                              }

                              return (
                                <div key={v.key} className="rounded-2xl border-2 border-slate-200 bg-[#F4FAFA] p-3.5">
                                  <label
                                    htmlFor={`var-input-${f.id}-${v.key}`}
                                    className="flex items-center justify-between text-xs font-semibold text-[#0F2A2A] mb-2"
                                  >
                                    <span>
                                      <ChemText text={v.name} /> (
                                      <span className="font-mono text-[#0F766E]">
                                        <ChemText text={v.symbol} />
                                      </span>
                                      )
                                    </span>
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      id={`var-input-${f.id}-${v.key}`}
                                      type="number"
                                      step="any"
                                      value={rawInputs[v.key] ?? ''}
                                      onChange={(e) =>
                                        setRawInputs((prev) => ({ ...prev, [v.key]: e.target.value }))
                                      }
                                      placeholder={v.placeholder || 'Value'}
                                      className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border-2 border-teal-200 bg-white font-mono text-sm text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] tabular-nums"
                                    />
                                    {v.units && v.units.length > 1 ? (
                                      <select
                                        value={unitVal}
                                        onChange={(e) =>
                                          setSelectedUnits((prev) => ({ ...prev, [v.key]: e.target.value }))
                                        }
                                        className="px-2.5 py-2.5 rounded-xl border-2 border-teal-200 bg-white font-mono text-xs font-semibold text-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] min-h-[42px]"
                                      >
                                        {v.units.map((u) => (
                                          <option key={u.label} value={u.label}>
                                            {u.label}
                                          </option>
                                        ))}
                                      </select>
                                    ) : (
                                      <span className="px-2.5 py-2.5 rounded-xl border border-slate-200 bg-white font-mono text-xs text-slate-600 whitespace-nowrap">
                                        {v.defaultUnit}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {mode === 'unit-converter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Measurement Category Selector */}
          <div className="lg:col-span-4 ce-card-3d rounded-3xl p-5 space-y-2">
            <h2 className="text-lg font-bold text-[#0F2A2A] mb-2">All Measurement Dimensions</h2>
            {UNIVERSAL_CONVERTER_DIMENSIONS.map((dim) => {
              const active = dim.id === convDimId;
              return (
                <button
                  key={dim.id}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setConvDimId(dim.id);
                    setConvFromUnit(dim.units[0].label);
                  }}
                  className={`ce-pop-hover w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0EA5E9] border-[#0284C7] text-white shadow-xs'
                      : 'bg-[#F4FAFA] border-teal-100 text-[#0F2A2A] hover:border-sky-300'
                  }`}
                >
                  {dim.label}
                </button>
              );
            })}
          </div>

          {/* Right: Live All-Units Matrix */}
          <div className="lg:col-span-8 ce-card-3d rounded-3xl p-5 sm:p-7 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#0F2A2A]">{activeDim.label}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Enter any value and source unit to convert instantly across every chemistry measurement unit offline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1.5">Input Value</label>
                <input
                  type="number"
                  step="any"
                  value={convValue}
                  onChange={(e) => setConvValue(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-sky-200 bg-[#F4FAFA] font-mono text-lg font-bold text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:bg-white tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2A2A] mb-1.5">From Unit</label>
                <select
                  value={convFromUnit}
                  onChange={(e) => setConvFromUnit(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border-2 border-sky-200 bg-white font-mono text-sm font-bold text-[#0369A1] min-h-[52px]"
                >
                  {activeDim.units.map((u) => (
                    <option key={u.label} value={u.label}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {convResults ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {convResults.map((row) => {
                  const isSource = row.label === convFromUnit;
                  return (
                    <div
                      key={row.label}
                      className={`rounded-2xl border-2 p-3.5 tabular-nums ${
                        isSource
                          ? 'bg-sky-50 border-[#0EA5E9] shadow-xs'
                          : 'bg-[#F4FAFA] border-teal-100'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-500">{row.label}</div>
                      <div className="mt-1 font-mono text-lg font-extrabold text-[#0F2A2A] break-all">
                        {formatAnswer(row.value, formatMode, formatDigits)}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Enter a valid numeric measurement above.</p>
            )}
          </div>
        </div>
      )}

      {mode === 'molar-mass' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 ce-card-3d rounded-3xl p-5 sm:p-7 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#0F2A2A]">Chemical Formula Molar Mass Parser</h2>
              <p className="text-sm text-slate-600 mt-1">
                Supports parentheses, subscripts, and hydrates (e.g.{' '}
                <span className="font-mono"><ChemText text="CuSO4.5H2O" /></span>,{' '}
                <span className="font-mono"><ChemText text="Ca(OH)2" /></span>,{' '}
                <span className="font-mono"><ChemText text="Fe2(SO4)3" /></span>).
              </p>
            </div>

            <div>
              <label htmlFor="molar-formula-input" className="block text-xs font-semibold text-[#0F2A2A] mb-1.5">
                Enter Chemical Formula
              </label>
              <input
                id="molar-formula-input"
                type="text"
                value={chemFormula}
                onChange={(e) => setChemFormula(e.target.value)}
                placeholder="e.g. H2SO4 or Ca(NO3)2"
                className="w-full px-4 py-3 rounded-xl border-2 border-teal-200 bg-[#F4FAFA] font-mono text-base font-semibold text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['H2O', 'H2SO4', 'NaOH', 'Ca(OH)2', 'C6H12O6', 'KMnO4', 'CuSO4.5H2O', 'Fe2(SO4)3'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setChemFormula(preset);
                  }}
                  className="ce-pop-hover px-3 py-1.5 rounded-xl border border-teal-200 bg-teal-50/70 hover:bg-teal-100 font-mono text-xs font-semibold text-[#0F766E] cursor-pointer min-h-[34px]"
                >
                  <ChemText text={preset} />
                </button>
              ))}
            </div>

            {molarMassParsed.ok ? (
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                    Total Molar Mass
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#0F2A2A] tabular-nums">
                    {formatAnswer(molarMassParsed.data.totalMass, formatMode, formatDigits)} g/mol
                  </span>
                </div>

                <div className="pt-3 border-t border-teal-200/70">
                  <label htmlFor="grams-convert" className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2A2A] mb-1.5">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>Mass to Moles &amp; Particles Converter (g)</span>
                  </label>
                  <input
                    id="grams-convert"
                    type="number"
                    step="any"
                    value={sampleGrams}
                    onChange={(e) => setSampleGrams(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-teal-200 bg-white font-mono text-sm text-[#0F2A2A] tabular-nums"
                  />
                  {computedMoles !== null && (
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
                      <div className="rounded-xl bg-white border border-teal-100 p-2.5">
                        <div className="font-sans text-slate-500">Moles (n)</div>
                        <div className="font-bold text-sm text-[#0F766E] mt-0.5">
                          {formatAnswer(computedMoles, formatMode, formatDigits)} mol
                        </div>
                      </div>
                      <div className="rounded-xl bg-white border border-teal-100 p-2.5">
                        <div className="font-sans text-slate-500">Formula Units</div>
                        <div className="font-bold text-sm text-[#0F2A2A] mt-0.5">
                          {formatAnswer(computedMoles * AVOGADRO, formatMode, formatDigits)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800">
                {molarMassParsed.error}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 ce-card-3d rounded-3xl p-5 sm:p-7">
            <h3 className="text-lg font-bold text-[#0F2A2A]">Elemental Mass Composition</h3>
            <p className="text-xs text-slate-500 mt-0.5">Exact IUPAC atomic weights and mass percentages</p>

            {molarMassParsed.ok ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-teal-100 text-xs text-slate-500">
                      <th className="py-2.5 pr-3 font-semibold">Element</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Atoms</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Subtotal (g/mol)</th>
                      <th className="py-2.5 pl-3 font-semibold text-right">% Mass</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {molarMassParsed.data.breakdown.map((row) => (
                      <tr key={row.symbol}>
                        <td className="py-3 pr-3 font-medium text-[#0F2A2A]">
                          <span className="font-mono font-bold text-[#0F766E] mr-1.5">{row.symbol}</span>
                          <span className="text-xs text-slate-500">{row.name}</span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono">{row.count}</td>
                        <td className="py-3 px-3 text-right font-mono">{row.subtotal.toFixed(3)}</td>
                        <td className="py-3 pl-3 text-right font-mono font-semibold text-[#0F766E]">
                          {row.percent.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">Enter a valid chemical formula to see its elemental breakdown.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
