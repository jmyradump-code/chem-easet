import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Flame, Gift, Heart, Lightbulb, Play, Shuffle, Sparkles, Star } from 'lucide-react';
import { getDailyPuzzleQuestions } from '../data/chemistryTopics';
import { useGame } from '../context/GameContext';
import { playClickPop } from '../utils/soundFx';
import { QuizEngine, QuizQuestionItem } from './QuizEngine';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DailyPuzzle: React.FC<{ onOpenShop: () => void }> = ({ onOpenShop }) => {
  const { state, completeDailyPuzzle } = useGame();
  const todayStr = getTodayDateString();
  const alreadyCompletedToday = state.dailyCompletedDates.includes(todayStr);

  const [playingMode, setPlayingMode] = useState<'daily' | 'practice' | null>(null);
  const [practiceSalt, setPracticeSalt] = useState(1);

  const dailyQuestions: QuizQuestionItem[] = useMemo(() => {
    return getDailyPuzzleQuestions(todayStr, 0).map((item) => ({
      topicTitle: item.topicTitle,
      question: item.question,
    }));
  }, [todayStr]);

  const practiceQuestions: QuizQuestionItem[] = useMemo(() => {
    return getDailyPuzzleQuestions(todayStr, practiceSalt).map((item) => ({
      topicTitle: item.topicTitle,
      question: item.question,
    }));
  }, [todayStr, practiceSalt]);

  if (playingMode) {
    const items = playingMode === 'daily' ? dailyQuestions : practiceQuestions;
    return (
      <QuizEngine
        title={playingMode === 'daily' ? `Daily Puzzle · ${todayStr}` : 'Bonus Random Gauntlet'}
        subtitle="5 Mixed-Module Chemistry & Bonding Challenges"
        items={items}
        onExit={() => setPlayingMode(null)}
        onFinishRound={(correct, total, doubleStarsActive) => {
          const acc = Math.round((correct / total) * 100);
          const res = completeDailyPuzzle(todayStr, acc);
          return {
            passed: true,
            starsAwarded: doubleStarsActive ? res.starsAwarded * 2 : res.starsAwarded,
            newlyUnlockedCards: res.newlyUnlockedCards,
          };
        }}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Main Daily Puzzle Banner */}
      <section className="ce-card-3d rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#F0FDFA] to-[#FFF1F2]/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
              <CalendarDays className="w-4 h-4 text-[#FB7185]" />
              <span>Daily Lab Challenge · {todayStr} · Offline Seeded</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2A2A] tracking-tight">
              Daily Chemistry Gauntlet
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Solve 5 randomized problem-solving and conceptual challenges drawn across Modules 6–13 and Bonding &amp; Molecular Structure. Earn bonus Stars, Hints, Boosters, and exclusive Collection Cards.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                playClickPop();
                setPlayingMode('daily');
              }}
              className="ce-btn-3d inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0D9488] to-[#0EA5E9] text-white font-semibold text-sm sm:text-base cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              {alreadyCompletedToday ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Replay Today’s Puzzle</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Start Daily Puzzle</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playClickPop();
                setPracticeSalt((s) => s + 1);
                setPlayingMode('practice');
              }}
              className="ce-btn-3d inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border-2 border-teal-200 bg-white hover:bg-teal-50 text-[#0F766E] font-semibold text-sm cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4 text-[#FB7185]" />
              <span>New Random Set</span>
            </button>
          </div>
        </div>

        {/* Daily Metrics & Chest Rewards */}
        <div className="mt-7 pt-6 border-t border-teal-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-amber-600 shrink-0 shadow-2xs">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-600">Current Daily Streak</div>
              <div className="text-lg font-bold text-[#0F2A2A] tabular-nums">
                {state.dailyStreak} {state.dailyStreak === 1 ? 'Day' : 'Days'}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-teal-200 flex items-center justify-center text-[#0D9488] shrink-0 shadow-2xs">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-600">Daily Completion Chest</div>
              <div className="text-sm font-bold text-[#0F2A2A]">
                {alreadyCompletedToday ? 'Claimed Today (+5 ★ replay)' : '+25 ★ · +2 Hints · +2 Boosters'}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-rose-200 flex items-center justify-center text-rose-600 shrink-0 shadow-2xs">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div>
              <div className="text-xs text-slate-600">Active Lab Resources</div>
              <div className="text-sm font-bold text-[#0F2A2A] tabular-nums">
                {state.hearts}/{state.maxHearts} Hearts · {state.hints} Hints
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview of Today's 5 Topic Domains + Booster Supply */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 ce-card-3d rounded-3xl p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[#0F2A2A]">Today’s 5-Stage Lineup</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mixed conceptual, practical lab, and quantitative solver problems
          </p>
          <div className="mt-4 divide-y divide-teal-50">
            {dailyQuestions.map((item, i) => (
              <div key={item.question.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-100 to-sky-100 border border-teal-200 text-xs font-mono font-bold text-[#0F766E] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0F2A2A] truncate">{item.topicTitle}</div>
                    <div className="text-xs text-slate-500">
                      {item.question.kind} · {item.question.type === 'numeric' ? 'Numeric Solver' : 'Multiple Choice'}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#0F766E] shrink-0">Ready</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 ce-card-3d rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#0F2A2A]">Your Lab Toolkit</h2>
            <p className="text-xs text-slate-500 mt-0.5">Available during Daily Puzzles and Module Levels</p>
            <div className="mt-4 grid grid-cols-2 gap-3 tabular-nums">
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-600" /> Hints
                </div>
                <div className="mt-1 text-lg font-bold text-[#0F2A2A]">{state.hints}</div>
              </div>
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" /> 50/50 Filter
                </div>
                <div className="mt-1 text-lg font-bold text-[#0F2A2A]">{state.boosters.fiftyFifty}</div>
              </div>
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Star className="w-3.5 h-3.5 text-amber-500" /> 2× Stars
                </div>
                <div className="mt-1 text-lg font-bold text-[#0F2A2A]">{state.boosters.doubleStars}</div>
              </div>
              <div className="rounded-2xl bg-[#F4FAFA] border border-teal-100 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> Formula / Shield
                </div>
                <div className="mt-1 text-lg font-bold text-[#0F2A2A]">
                  {state.boosters.formulaReveal} / {state.boosters.heartShield}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickPop();
              onOpenShop();
            }}
            className="ce-btn-3d mt-5 w-full py-3 px-4 rounded-2xl border-2 border-teal-200 bg-teal-50 hover:bg-teal-100 text-[#0F766E] font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            Restock Boosters &amp; View Collections ({state.stars} ★)
          </button>
        </div>
      </div>
    </div>
  );
};
