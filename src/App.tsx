import React, { useEffect, useState } from 'react';
import { BookOpen, Calculator, CalendarDays, FlaskConical, Heart, Lightbulb, Sparkles, Star } from 'lucide-react';
import { ChemLabStudio } from './components/ChemLabStudio';
import { DailyPuzzle } from './components/DailyPuzzle';
import { FormulaCalculator } from './components/FormulaCalculator';
import { InteractiveCursorFX } from './components/InteractiveCursorFX';
import { ChemEasetLogo, LabAvatarSvg } from './components/LabAvatars';
import { OnboardingModal, OpeningSplash, ProfileCollectionsModal } from './components/OpeningAndOnboarding';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallBanner';
import { TopicsHome } from './components/TopicsHome';
import { GameProvider, useGame } from './context/GameContext';
import { playBulbIdeaFx, playClickPop, playHeartbeatFx, playStarShineFx } from './utils/soundFx';

type AppTab = 'topics' | 'calculator' | 'daily' | 'studio';
type StatKey = 'hearts' | 'stars' | 'hints';

const MainShell: React.FC = () => {
  const { state, completeOnboarding } = useGame();
  const [enteredSplash, setEnteredSplash] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('topics');
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [statAnimTick, setStatAnimTick] = useState<Record<StatKey, number>>({ hearts: 0, stars: 0, hints: 0 });
  const [statPopup, setStatPopup] = useState<StatKey | null>(null);

  useEffect(() => {
    if (!statPopup) return;
    const t = setTimeout(() => setStatPopup(null), 3200);
    return () => clearTimeout(t);
  }, [statPopup, statAnimTick]);

  const handleTapStat = (key: StatKey) => {
    if (key === 'hearts') playHeartbeatFx();
    else if (key === 'stars') playStarShineFx();
    else playBulbIdeaFx();
    setStatAnimTick((prev) => ({ ...prev, [key]: prev[key] + 1 }));
    setStatPopup((prev) => (prev === key ? null : key));
  };

  const navItems: { id: AppTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'topics', label: 'Topics', shortLabel: 'Topics', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'calculator', label: 'Calculator', shortLabel: 'Formulas', icon: <Calculator className="w-4 h-4" /> },
    { id: 'daily', label: 'Daily Puzzle', shortLabel: 'Daily', icon: <CalendarDays className="w-4 h-4" /> },
    { id: 'studio', label: 'Lab Studio', shortLabel: 'Lab Studio', icon: <FlaskConical className="w-4 h-4" /> },
  ];

  if (!enteredSplash) {
    return (
      <>
        <InteractiveCursorFX enabled={state.settings.cursorFx} />
        <OpeningSplash onEntered={() => setEnteredSplash(true)} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ce-bg)] text-[#0F2A2A] pb-16 md:pb-0 transition-colors duration-200">
      <InteractiveCursorFX enabled={state.settings.cursorFx} />

      {/* New User Avatar & Username Onboarding Popup */}
      <OnboardingModal isOpen={!state.isOnboarded} onComplete={completeOnboarding} />

      {/* Collections, Booster Shop, Edit Profile, Settings & About Us Modal */}
      <ProfileCollectionsModal isOpen={collectionsOpen} onClose={() => setCollectionsOpen(false)} />

      {/* Top Bar (Strict 3-Zone Contract: Brand — 4 Nav Links — 1 Primary Action) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b-2 border-[var(--ce-border)]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line ChemEaset C-Logo + Wordmark */}
          <button
            type="button"
            onClick={() => {
              playClickPop();
              setActiveTab('topics');
            }}
            className="ce-pop-hover inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-[var(--ce-primary-dark)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChemEasetLogo size={34} />
            <span>ChemEaset</span>
          </button>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClickPop();
                    setActiveTab(item.id);
                  }}
                  className={`ce-pop-hover py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[var(--ce-primary)] text-[var(--ce-primary-dark)]'
                      : 'border-transparent text-slate-600 hover:text-[#0F2A2A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Profile, Settings, About Us & Collections Trigger) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                playClickPop();
                setCollectionsOpen(true);
              }}
              className="ce-pop-hover inline-flex items-center gap-2.5 px-3 py-1.5 rounded-2xl border-2 border-[var(--ce-border)] bg-[var(--ce-bg)] hover:bg-[var(--ce-primary-soft)]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <LabAvatarSvg id={state.avatarId} size={28} />
              <span className="text-xs sm:text-sm font-bold text-[#0F2A2A] max-w-[110px] truncate">
                {state.username || 'Chemist'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Utility Strip (Animated Hearts, Stars, Hints with Sound FX + PWA Install) */}
      <div className="relative bg-[var(--ce-bg-alt)] border-b border-[var(--ce-border)]/60 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[#0F2A2A]">
            <button
              type="button"
              onClick={() => handleTapStat('hearts')}
              className="ce-pop-hover inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/85 border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer shadow-2xs"
              aria-label="Hearts status"
            >
              <Heart
                key={`heart-anim-${statAnimTick.hearts}`}
                className={`w-4 h-4 fill-rose-500 text-rose-600 ${
                  statAnimTick.hearts > 0 ? 'animate-heartbeat-pop' : ''
                }`}
              />
              <span>
                {state.hearts}/{state.maxHearts} Hearts
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleTapStat('stars')}
              className="ce-pop-hover inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/85 border border-amber-200 text-amber-600 hover:bg-amber-50 cursor-pointer shadow-2xs"
              aria-label="Stars status"
            >
              <Star
                key={`star-anim-${statAnimTick.stars}`}
                className={`w-4 h-4 fill-amber-400 text-amber-500 ${
                  statAnimTick.stars > 0 ? 'animate-star-shine' : ''
                }`}
              />
              <span>{state.stars} Stars</span>
            </button>

            <button
              type="button"
              onClick={() => handleTapStat('hints')}
              className="ce-pop-hover inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/85 border border-teal-200 text-[var(--ce-primary-dark)] hover:bg-teal-50 cursor-pointer shadow-2xs"
              aria-label="Hints status"
            >
              <Lightbulb
                key={`hint-anim-${statAnimTick.hints}`}
                className={`w-4 h-4 text-amber-500 fill-amber-200 ${
                  statAnimTick.hints > 0 ? 'animate-bulb-idea' : ''
                }`}
              />
              <span>{state.hints} Hints</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <PWAInstallButton />
          </div>
        </div>

        {statPopup && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2 animate-slide-down">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border-2 border-[var(--ce-border)] shadow-sm text-xs text-[#0F2A2A]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--ce-primary)] shrink-0" />
              {statPopup === 'hearts' && (
                <span>
                  Hearts keep your lab streak safe! Restores 1 every 10 min ({state.hearts}/{state.maxHearts} ready).
                </span>
              )}
              {statPopup === 'stars' && (
                <span>
                  Earn Stars by passing module levels and Daily Puzzles — redeem them for Boosters &amp; Cards!
                </span>
              )}
              {statPopup === 'hints' && (
                <span>
                  Tap the 3D Idea Bulb during any level to reveal a step-by-step clue ({state.hints} left).
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  playClickPop();
                  setStatPopup(null);
                  setCollectionsOpen(true);
                }}
                className="font-bold text-[var(--ce-primary-dark)] underline cursor-pointer"
              >
                Open Boosters Shop
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'topics' && (
          <TopicsHome
            onNavigate={(tab) => setActiveTab(tab)}
            onOpenCollections={() => setCollectionsOpen(true)}
          />
        )}
        {activeTab === 'calculator' && <FormulaCalculator />}
        {activeTab === 'daily' && <DailyPuzzle onOpenShop={() => setCollectionsOpen(true)} />}
        {activeTab === 'studio' && <ChemLabStudio />}
      </main>

      {/* Mobile / Pad Bottom Navigation Bar (<= 15% viewport height, >= 44px touch targets) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-[var(--ce-border)]/70 px-2 py-1.5 grid grid-cols-4 gap-1 no-print"
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClickPop();
                setActiveTab(item.id);
              }}
              className={`ce-pop-hover flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer min-h-[44px] ${
                active ? 'bg-[var(--ce-primary-soft)] text-[var(--ce-primary-dark)]' : 'text-slate-600'
              }`}
            >
              {item.icon}
              <span className="mt-0.5 whitespace-nowrap">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <MainShell />
    </GameProvider>
  );
}
