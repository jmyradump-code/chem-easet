import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  LockOpen,
  Star,
  XCircle,
} from 'lucide-react';
import { COLLECTION_CATALOG } from '../data/collections';
import { ChemistryQuestion } from '../data/chemistryTopics';
import { useGame } from '../context/GameContext';
import { playBulbIdeaFx, playClickPop, playErrorThud, playHintSpark, playLevelUnlock, playStarShineFx, playSuccessChime } from '../utils/soundFx';
import {
  BoosterDoubleStars3D,
  BoosterFiftyFifty3D,
  BoosterFormula3D,
  BoosterHint3D,
  BoosterShield3D,
} from './BoosterIcons3D';
import { CollectionIcon3D } from './CollectionIcons3D';
import { ChemText } from './ChemText';

export interface QuizQuestionItem {
  topicId?: string;
  topicTitle: string;
  question: ChemistryQuestion;
}

interface QuizEngineProps {
  title: string;
  subtitle: string;
  items: QuizQuestionItem[];
  onExit: () => void;
  onFinishRound: (
    correctCount: number,
    totalCount: number,
    doubleStarsActive: boolean
  ) => {
    passed?: boolean;
    newlyUnlockedLevel?: number | null;
    newlyUnlockedCards: string[];
    starsAwarded: number;
  };
}

export const QuizEngine: React.FC<QuizEngineProps> = ({ title, subtitle, items, onExit, onFinishRound }) => {
  const { state, loseHeart, refillHeartsWithStars, useHint, consumeBooster, recordQuestionResult } = useGame();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const [hintShown, setHintShown] = useState(false);
  const [formulaShown, setFormulaShown] = useState(false);
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [rangeHintShown, setRangeHintShown] = useState(false);
  const [shieldActive, setShieldActive] = useState(false);
  const [doubleStarsActive, setDoubleStarsActive] = useState(false);

  const [summary, setSummary] = useState<{
    correctCount: number;
    totalCount: number;
    passed?: boolean;
    newlyUnlockedLevel?: number | null;
    newlyUnlockedCards: string[];
    starsAwarded: number;
  } | null>(null);

  const activeItem = items[currentIdx];
  const q = activeItem?.question;

  const resetQuestionState = () => {
    setSelectedMcq(null);
    setNumericInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setHintShown(false);
    setFormulaShown(false);
    setEliminatedIndices([]);
    setRangeHintShown(false);
  };

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    if (useHint()) {
      playBulbIdeaFx();
      setHintShown(true);
    }
  };

  const handleFiftyFifty = () => {
    if (submitted || !q) return;
    if (q.type === 'mcq' && q.options && eliminatedIndices.length === 0) {
      if (!consumeBooster('fiftyFifty')) return;
      playHintSpark();
      const wrongIndices = q.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== q.correctIndex);
      setEliminatedIndices(wrongIndices.slice(0, 2));
    } else if (q.type === 'numeric' && !rangeHintShown) {
      if (!consumeBooster('fiftyFifty')) return;
      playHintSpark();
      setRangeHintShown(true);
    }
  };

  const handleFormulaBooster = () => {
    if (submitted || formulaShown) return;
    if (consumeBooster('formulaReveal')) {
      playHintSpark();
      setFormulaShown(true);
    }
  };

  const handleHeartShield = () => {
    if (submitted || shieldActive) return;
    if (consumeBooster('heartShield')) {
      playHintSpark();
      setShieldActive(true);
    }
  };

  const handleDoubleStars = () => {
    if (doubleStarsActive) return;
    if (consumeBooster('doubleStars')) {
      playStarShineFx();
      setDoubleStarsActive(true);
    }
  };

  const handleSubmitAnswer = () => {
    if (!q || submitted) return;
    let ok = false;

    if (q.type === 'mcq') {
      if (selectedMcq === null) return;
      ok = selectedMcq === q.correctIndex;
    } else {
      const parsed = parseFloat(numericInput.replace(/,/g, '').trim());
      if (Number.isNaN(parsed) || q.numericAnswer === undefined) return;
      const tol = q.tolerance ?? 0.025;
      const target = q.numericAnswer;
      if (target === 0) {
        ok = Math.abs(parsed) < 0.02;
      } else {
        ok = Math.abs(parsed - target) <= Math.abs(target) * tol;
      }
    }

    setSubmitted(true);
    setIsCorrect(ok);
    if (activeItem.topicId) {
      recordQuestionResult(activeItem.topicId, ok);
    }

    if (ok) {
      playSuccessChime();
      setCorrectCount((c) => c + 1);
    } else {
      if (shieldActive) {
        setShieldActive(false);
        playHintSpark();
      } else {
        playErrorThud();
        loseHeart();
      }
    }
  };

  const handleNext = () => {
    playClickPop();
    if (currentIdx + 1 < items.length) {
      setCurrentIdx((i) => i + 1);
      resetQuestionState();
    } else {
      const result = onFinishRound(correctCount, items.length, doubleStarsActive);
      if (result.passed !== false) playLevelUnlock();
      setSummary({
        correctCount,
        totalCount: items.length,
        ...result,
      });
    }
  };

  if (summary) {
    const accuracy = Math.round((summary.correctCount / summary.totalCount) * 100);
    const unlockedCardObjects = summary.newlyUnlockedCards
      .map((id) => COLLECTION_CATALOG.find((c) => c.id === id))
      .filter(Boolean);

    return (
      <div className="max-w-2xl mx-auto py-8 px-4">
        <div className="ce-card-3d rounded-3xl p-6 sm:p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-sky-100 border-2 border-teal-200 text-[#0D9488] flex items-center justify-center mx-auto shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-[#0F2A2A]">
            {summary.passed === false ? 'Keep Practicing!' : 'Round Complete!'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {title} · <ChemText text={subtitle} />
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-[#F4FAFA] border border-teal-200 p-3">
              <div className="text-xs text-slate-500">Accuracy</div>
              <div className="mt-1 text-xl font-bold text-[#0F766E] tabular-nums">{accuracy}%</div>
            </div>
            <div className="rounded-2xl bg-[#F4FAFA] border border-teal-200 p-3">
              <div className="text-xs text-slate-500">Score</div>
              <div className="mt-1 text-xl font-bold text-[#0F2A2A] tabular-nums">
                {summary.correctCount}/{summary.totalCount}
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
              <div className="text-xs text-amber-800">Stars Earned</div>
              <div className="mt-1 text-xl font-bold text-amber-600 tabular-nums">+{summary.starsAwarded} ★</div>
            </div>
          </div>

          {summary.newlyUnlockedLevel && (
            <div className="mt-5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 flex items-center justify-center gap-2.5 text-emerald-900">
              <LockOpen className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-sm font-semibold">
                Level {summary.newlyUnlockedLevel} Unlocked in {title}!
              </span>
            </div>
          )}

          {summary.passed === false && (
            <p className="mt-4 text-xs text-slate-600">
              Score at least 60% accuracy to unlock the next level. Use hints or the Formula Calculator to review!
            </p>
          )}

          {unlockedCardObjects.length > 0 && (
            <div className="mt-5 text-left">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                New Collection Cards Unlocked
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {unlockedCardObjects.map((card) => (
                  <div
                    key={card!.id}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-teal-200 bg-teal-50/50"
                  >
                    <CollectionIcon3D id={card!.id} unlocked={true} size={44} />
                    <div>
                      <div className="text-sm font-semibold text-[#0F2A2A]">{card!.title}</div>
                      <div className="text-xs text-slate-600">
                        {card!.category} · {card!.rarity} · <ChemText text={card!.symbol} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                playClickPop();
                onExit();
              }}
              className="ce-btn-3d px-6 py-3 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-sm cursor-pointer min-h-[44px]"
            >
              Return to Overview
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6 px-3 sm:px-4">
      {/* Top Quiz HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            playClickPop();
            onExit();
          }}
          className="ce-pop-hover inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-teal-200 bg-white text-sm font-semibold text-[#0F2A2A] hover:bg-teal-50 cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
          {activeItem.topicTitle} · Question {currentIdx + 1} of {items.length}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-sm font-semibold text-rose-600 tabular-nums" title="Hearts remaining">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-600" />
            <span>{state.hearts}/{state.maxHearts}</span>
          </div>
          {state.hearts === 0 && (
            <button
              type="button"
              disabled={state.stars < 15}
              onClick={() => {
                if (refillHeartsWithStars()) playHintSpark();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 disabled:opacity-45 cursor-pointer"
            >
              Refill (15 ★)
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 rounded-full bg-teal-100 overflow-hidden mb-5">
        <div
          className="h-full bg-gradient-to-r from-[#0D9488] to-[#0EA5E9] transition-all duration-300"
          style={{ width: `${((currentIdx + (submitted ? 1 : 0)) / items.length) * 100}%` }}
        />
      </div>

      {/* Main Question Card */}
      <div className="ce-card-3d rounded-3xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
          <span>
            {q.kind} · {q.type === 'numeric' ? 'Quantitative Solver' : 'Conceptual & Applied'}
          </span>
          {doubleStarsActive && (
            <span className="font-semibold text-amber-600 inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-500" /> 2× Stars Active
            </span>
          )}
        </div>

        <h2 className="text-lg sm:text-xl font-semibold text-[#0F2A2A] leading-relaxed">
          <ChemText text={q.prompt} />
        </h2>

        {/* Cute 3D Icon-Only Booster & Hint Bar */}
        {!submitted && (
          <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-teal-100">
            {[
              {
                key: 'hint',
                tooltip: 'Idea Hint',
                disabled: hintShown || state.hints <= 0,
                active: hintShown,
                badge: state.hints,
                onClick: handleUseHint,
                border: 'border-amber-200 bg-amber-50/80 hover:bg-amber-100/90',
                badgeBg: 'bg-amber-500 text-white',
                icon: <BoosterHint3D size={34} />,
              },
              {
                key: 'fifty',
                tooltip: q.type === 'mcq' ? '50/50 Choice Split' : 'Range Narrower',
                disabled:
                  state.boosters.fiftyFifty <= 0 ||
                  (q.type === 'mcq' ? eliminatedIndices.length > 0 : rangeHintShown),
                active: q.type === 'mcq' ? eliminatedIndices.length > 0 : rangeHintShown,
                badge: state.boosters.fiftyFifty,
                onClick: handleFiftyFifty,
                border: 'border-teal-200 bg-teal-50/80 hover:bg-teal-100/90',
                badgeBg: 'bg-[#0D9488] text-white',
                icon: <BoosterFiftyFifty3D size={34} />,
              },
              {
                key: 'formula',
                tooltip: 'Reveal Equation',
                disabled: formulaShown || state.boosters.formulaReveal <= 0,
                active: formulaShown,
                badge: state.boosters.formulaReveal,
                onClick: handleFormulaBooster,
                border: 'border-sky-200 bg-sky-50/80 hover:bg-sky-100/90',
                badgeBg: 'bg-[#0284C7] text-white',
                icon: <BoosterFormula3D size={34} />,
              },
              {
                key: 'shield',
                tooltip: shieldActive ? 'Heart Shield Active' : 'Heart Shield',
                disabled: shieldActive || state.boosters.heartShield <= 0,
                active: shieldActive,
                badge: shieldActive ? '✓' : state.boosters.heartShield,
                onClick: handleHeartShield,
                border: 'border-violet-200 bg-violet-50/80 hover:bg-violet-100/90',
                badgeBg: shieldActive ? 'bg-emerald-600 text-white' : 'bg-violet-600 text-white',
                icon: <BoosterShield3D size={34} />,
              },
              {
                key: 'double',
                tooltip: doubleStarsActive ? '2× Stars Active' : 'Double Stars',
                disabled: doubleStarsActive || state.boosters.doubleStars <= 0,
                active: doubleStarsActive,
                badge: doubleStarsActive ? '✓' : state.boosters.doubleStars,
                onClick: handleDoubleStars,
                border: 'border-orange-200 bg-orange-50/80 hover:bg-orange-100/90',
                badgeBg: doubleStarsActive ? 'bg-emerald-600 text-white' : 'bg-orange-500 text-white',
                icon: <BoosterDoubleStars3D size={34} />,
              },
            ].map((b) => (
              <button
                key={b.key}
                type="button"
                disabled={b.disabled}
                onClick={b.onClick}
                title={b.tooltip}
                aria-label={`${b.tooltip} (${b.badge})`}
                className={`group relative ce-btn-3d inline-flex items-center justify-center w-13 h-13 rounded-2xl border-2 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  b.active ? 'ring-2 ring-emerald-400 scale-105' : ''
                } ${b.border}`}
              >
                {b.icon}
                <span
                  className={`absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full text-[11px] font-bold tabular-nums flex items-center justify-center border-2 border-white shadow-xs ${b.badgeBg}`}
                >
                  {b.badge}
                </span>
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-lg bg-[#0F2A2A] text-white text-[10px] font-semibold whitespace-nowrap shadow-md z-20">
                  {b.tooltip}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Active Hints / Formula Reveal */}
        {(hintShown || formulaShown || rangeHintShown) && (
          <div className="mt-4 space-y-2">
            {hintShown && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs sm:text-sm text-amber-950">
                <span className="font-semibold">Hint: </span>
                <ChemText text={q.hint} />
              </div>
            )}
            {formulaShown && (
              <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-xs sm:text-sm text-[#0F2A2A] font-mono">
                <span className="font-sans font-semibold text-[#0F766E]">Formula: </span>
                <ChemText text={q.formulaUsed} />
              </div>
            )}
            {rangeHintShown && q.numericAnswer !== undefined && (
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3 text-xs sm:text-sm text-sky-950 tabular-nums">
                <span className="font-semibold">Range Guide: </span>
                Target lies between{' '}
                <span className="font-mono font-semibold">
                  {(q.numericAnswer * 0.75).toPrecision(3)}
                </span>{' '}
                and{' '}
                <span className="font-mono font-semibold">
                  {(q.numericAnswer * 1.25).toPrecision(3)}
                </span>{' '}
                <ChemText text={q.numericUnit || ''} />
              </div>
            )}
          </div>
        )}

        {/* Answer Input Area */}
        <div className="mt-6">
          {q.type === 'mcq' && q.options ? (
            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isEliminated = eliminatedIndices.includes(idx);
                const isSelected = selectedMcq === idx;
                const isRightOption = idx === q.correctIndex;

                let btnStyle = 'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 text-[#0F2A2A]';
                if (submitted) {
                  if (isRightOption) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  } else if (isSelected && !isRightOption) {
                    btnStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else {
                    btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                  }
                } else if (isSelected) {
                  btnStyle = 'border-[#0D9488] bg-teal-50 ring-2 ring-[#0D9488]/25 text-[#0F2A2A]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted || isEliminated}
                    onClick={() => {
                      playClickPop();
                      setSelectedMcq(idx);
                    }}
                    className={`ce-pop-hover w-full text-left px-4 py-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default min-h-[48px] ${btnStyle} ${
                      isEliminated ? 'opacity-30 line-through' : ''
                    }`}
                  >
                    <span className="text-sm sm:text-base font-medium leading-snug">
                      <ChemText text={opt} />
                    </span>
                    {submitted && isRightOption && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {submitted && isSelected && !isRightOption && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F4FAFA] border-2 border-teal-200 p-4">
              <label htmlFor="numeric-answer-box" className="block text-xs font-semibold text-[#0F766E] mb-2">
                Enter Calculated Numeric Answer
              </label>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <input
                  id="numeric-answer-box"
                  type="number"
                  step="any"
                  disabled={submitted}
                  value={numericInput}
                  onChange={(e) => setNumericInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !submitted) handleSubmitAnswer();
                  }}
                  placeholder="Type numeric value..."
                  className="flex-1 min-w-[180px] px-4 py-3 rounded-xl border-2 border-teal-200 bg-white font-mono text-base text-[#0F2A2A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] tabular-nums"
                />
                {q.numericUnit && (
                  <span className="px-3.5 py-3 rounded-xl bg-white border-2 border-teal-200 font-mono text-sm font-semibold text-[#0F766E] whitespace-nowrap">
                    <ChemText text={q.numericUnit} />
                  </span>
                )}
              </div>
              {submitted && (
                <p className="mt-2.5 text-sm font-semibold text-[#0F2A2A] font-mono tabular-nums">
                  Accepted Answer: {q.numericAnswer} <ChemText text={q.numericUnit || ''} />
                </p>
              )}
            </div>
          )}
        </div>

        {/* Submission / Worked Solution */}
        {!submitted ? (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              disabled={q.type === 'mcq' ? selectedMcq === null : numericInput.trim() === ''}
              onClick={handleSubmitAnswer}
              className="ce-btn-3d w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-sm sm:text-base disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[46px]"
            >
              Check Solution
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 rounded-2xl border-2 p-4 sm:p-5 ${
              isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-rose-50/80 border-rose-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
                <span className={`font-bold text-sm sm:text-base ${isCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>
                  {isCorrect ? 'Correct Solution!' : 'Not Quite — Review the Derivation'}
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                <ChemText text={q.formulaUsed} />
              </span>
            </div>
            <p className="mt-2.5 text-sm text-slate-800 leading-relaxed">
              <ChemText text={q.explanation} />
            </p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="ce-btn-3d inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-sm cursor-pointer min-h-[44px]"
              >
                <span>{currentIdx + 1 < items.length ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
