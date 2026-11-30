import React, { useState } from 'react';
import {
  Atom,
  Box,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Dna,
  Droplets,
  Flame,
  FlaskConical,
  Hexagon,
  Lock,
  LockOpen,
  Radiation,
  Ruler,
  Scale,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';
import { COLLECTION_CATALOG } from '../data/collections';
import { CHEMISTRY_TOPICS, ChemistryTopic } from '../data/chemistryTopics';
import { useGame } from '../context/GameContext';
import { playClickPop } from '../utils/soundFx';
import { ChemText } from './ChemText';
import { LabAvatarSvg } from './LabAvatars';
import { QuizEngine, QuizQuestionItem } from './QuizEngine';

interface TopicsHomeProps {
  onNavigate: (tab: 'topics' | 'calculator' | 'daily' | 'studio') => void;
  onOpenCollections: () => void;
}

const TOPIC_GROUPS: { id: string; label: string; topicIds?: string[] }[] = [
  { id: 'all', label: 'All 13 Modules' },
  {
    id: 'foundations',
    label: 'Foundations (Mod 1–5)',
    topicIds: ['intro-safety', 'basic-concepts', 'atomic-structure', 'bonding-structure', 'stoichiometry'],
  },
  {
    id: 'physical',
    label: 'Physical & Equil (Mod 6–10)',
    topicIds: ['states-of-matter', 'thermochemistry', 'equilibrium', 'electrochemistry', 'acids-bases'],
  },
  {
    id: 'materials',
    label: 'Materials & Org (Mod 11–13)',
    topicIds: ['solid-state', 'nuclear-chemistry', 'organic-chemistry'],
  },
];

const ACCENT_THEME: Record<
  ChemistryTopic['accentColor'],
  { badge: string; iconBg: string; cardTint: string }
> = {
  sky: {
    badge: 'bg-sky-100 text-sky-900 border-sky-200',
    iconBg: 'bg-gradient-to-br from-sky-100 to-teal-100 border-sky-300 text-sky-700',
    cardTint: 'hover:border-sky-400',
  },
  coral: {
    badge: 'bg-orange-100 text-orange-900 border-orange-200',
    iconBg: 'bg-gradient-to-br from-orange-100 to-rose-100 border-orange-300 text-orange-700',
    cardTint: 'hover:border-orange-400',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    iconBg: 'bg-gradient-to-br from-emerald-100 to-teal-100 border-emerald-300 text-emerald-700',
    cardTint: 'hover:border-emerald-400',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    iconBg: 'bg-gradient-to-br from-amber-100 to-yellow-100 border-amber-300 text-amber-700',
    cardTint: 'hover:border-amber-400',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    iconBg: 'bg-gradient-to-br from-indigo-100 to-sky-100 border-indigo-300 text-indigo-700',
    cardTint: 'hover:border-indigo-400',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-900 border-rose-200',
    iconBg: 'bg-gradient-to-br from-rose-100 to-pink-100 border-rose-300 text-rose-700',
    cardTint: 'hover:border-rose-400',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-900 border-teal-200',
    iconBg: 'bg-gradient-to-br from-teal-100 to-emerald-100 border-teal-300 text-teal-700',
    cardTint: 'hover:border-teal-400',
  },
  lavender: {
    badge: 'bg-violet-100 text-violet-900 border-violet-200',
    iconBg: 'bg-gradient-to-br from-violet-100 to-pink-100 border-violet-300 text-violet-700',
    cardTint: 'hover:border-violet-400',
  },
  orange: {
    badge: 'bg-pink-100 text-pink-900 border-pink-200',
    iconBg: 'bg-gradient-to-br from-pink-100 to-amber-100 border-pink-300 text-pink-700',
    cardTint: 'hover:border-pink-400',
  },
};

function TopicIcon({ iconKey }: { iconKey: ChemistryTopic['iconKey'] }) {
  const cls = 'w-5 h-5';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'ruler':
      return <Ruler className={cls} />;
    case 'atom':
      return <Atom className={cls} />;
    case 'flask':
      return <FlaskConical className={cls} />;
    case 'wind':
      return <Wind className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'balance':
      return <Scale className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'droplet':
      return <Droplets className={cls} />;
    case 'cube':
      return <Box className={cls} />;
    case 'radiation':
      return <Radiation className={cls} />;
    case 'dna':
      return <Dna className={cls} />;
    case 'hexagon':
      return <Hexagon className={cls} />;
  }
}

export const TopicsHome: React.FC<TopicsHomeProps> = ({ onNavigate, onOpenCollections }) => {
  const { state, completeTopicLevel } = useGame();
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [activeSession, setActiveSession] = useState<{
    topic: ChemistryTopic;
    levelNumber: number;
  } | null>(null);

  if (activeSession) {
    const levelObj = activeSession.topic.levels.find((l) => l.levelNumber === activeSession.levelNumber)!;
    const quizItems: QuizQuestionItem[] = levelObj.questions.map((q) => ({
      topicId: activeSession.topic.id,
      topicTitle: activeSession.topic.shortTitle,
      question: q,
    }));

    return (
      <QuizEngine
        title={activeSession.topic.title}
        subtitle={levelObj.title}
        items={quizItems}
        onExit={() => setActiveSession(null)}
        onFinishRound={(correct, total, doubleStarsActive) => {
          const accuracyPct = Math.round((correct / total) * 100);
          return completeTopicLevel(
            activeSession.topic.id,
            activeSession.levelNumber,
            accuracyPct,
            doubleStarsActive ? 2 : 1
          );
        }}
      />
    );
  }

  const activeGroup = TOPIC_GROUPS.find((g) => g.id === groupFilter);
  const visibleTopics = activeGroup?.topicIds
    ? CHEMISTRY_TOPICS.filter((t) => activeGroup.topicIds!.includes(t.id))
    : CHEMISTRY_TOPICS;

  const totalCompletedLevels = Object.keys(state.completedLevels).length;
  const totalLevelsCount = CHEMISTRY_TOPICS.reduce((acc, t) => acc + t.levels.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Welcome Hero Strip */}
      <section className="ce-card-3d rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-white via-[#F0FDFA] to-[#EFF6FF]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-4">
            <LabAvatarSvg id={state.avatarId} size={68} className="shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">
                Welcome back, {state.username || 'Chemist'} · ChemEaset Offline Ready
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2A2A] tracking-tight text-balance mt-0.5">
                Modules 1–13 Curriculum Level Map
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 tabular-nums">
                {totalCompletedLevels}/{totalLevelsCount} Levels Cleared · {state.unlockedCards.length}/{COLLECTION_CATALOG.length} Cards · {state.stars} ★ Stars
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playClickPop();
                onNavigate('daily');
              }}
              className="ce-btn-3d inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#0D9488] to-[#0EA5E9] text-white text-sm font-semibold cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Daily Puzzle</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClickPop();
                onNavigate('calculator');
              }}
              className="ce-btn-3d inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-teal-200 bg-white hover:bg-teal-50 text-[#0F766E] text-sm font-semibold cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-[#FB7185]" />
              <span>Formula &amp; Pyramid Solver</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClickPop();
                onOpenCollections();
              }}
              className="ce-btn-3d inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-amber-200 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-sm font-semibold cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Collections &amp; Shop</span>
            </button>
          </div>
        </div>
      </section>

      {/* Topic Category Filter Bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/90 rounded-2xl border-2 border-teal-200/80 shadow-xs">
          {TOPIC_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                playClickPop();
                setGroupFilter(g.id);
              }}
              className={`ce-pop-hover px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap min-h-[38px] ${
                groupFilter === g.id
                  ? 'bg-[#0D9488] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2A2A]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-600 font-medium">
          Level 1 is open on every module · Score ≥ 60% to unlock Levels 2 &amp; 3
        </span>
      </div>

      {/* 9 Module + Bonding Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleTopics.map((topic) => {
          const unlockedMax = state.unlockedLevelByTopic[topic.id] || 1;
          const completedInTopic = topic.levels.filter(
            (l) => !!state.completedLevels[`${topic.id}:${l.levelNumber}`]
          ).length;
          const theme = ACCENT_THEME[topic.accentColor];

          return (
            <article
              key={topic.id}
              className={`ce-card-3d rounded-3xl p-5 flex flex-col justify-between ${theme.cardTint}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center shrink-0 shadow-2xs ${theme.iconBg}`}>
                      <TopicIcon iconKey={topic.iconKey} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${theme.badge}`}>
                          {topic.moduleTag}
                        </span>
                        <span>· {completedInTopic}/{topic.levels.length} Cleared</span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0F2A2A] leading-snug mt-1">
                        {topic.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <ChemText text={topic.subtitle} />
                </p>
              </div>

              {/* Level Unlocking Buttons */}
              <div className="mt-5 pt-4 border-t border-teal-100 space-y-2">
                {topic.levels.map((lvl) => {
                  const isUnlocked = lvl.levelNumber <= unlockedMax;
                  const completion = state.completedLevels[`${topic.id}:${lvl.levelNumber}`];

                  return (
                    <button
                      key={lvl.levelNumber}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => {
                        playClickPop();
                        setActiveSession({ topic, levelNumber: lvl.levelNumber });
                      }}
                      className={`ce-pop-hover w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border-2 text-left transition-all min-h-[46px] ${
                        isUnlocked
                          ? completion
                            ? 'border-emerald-300 bg-emerald-50/60 hover:bg-emerald-50 text-[#0F2A2A] cursor-pointer'
                            : 'border-teal-200 bg-[#F4FAFA] hover:bg-teal-50 hover:border-[#0D9488] text-[#0F2A2A] cursor-pointer'
                          : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {!isUnlocked ? (
                          <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : completion ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <LockOpen className="w-4 h-4 text-[#0D9488] shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-semibold truncate">
                          <ChemText text={lvl.title} />
                        </span>
                      </div>

                      <span className="text-xs font-mono font-semibold shrink-0 tabular-nums">
                        {!isUnlocked
                          ? 'Locked'
                          : completion
                          ? `${completion.bestAccuracy}%`
                          : `${lvl.questions.length} Qs`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
