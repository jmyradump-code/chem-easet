import React, { useState } from 'react';
import {
  Award,
  Check,
  FlaskConical,
  Info,
  Palette,
  RotateCcw,
  Settings,
  Type,
  UserPen,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { COLLECTION_CATALOG } from '../data/collections';
import { AnswerFormatMode } from '../data/chemistryFormulas';
import { FontChoiceId, ThemePaletteId, useGame } from '../context/GameContext';
import { getSoundMuted, playClickPop, playLevelUnlock, playOpeningChime, setSoundMuted } from '../utils/soundFx';
import {
  BoosterDoubleStars3D,
  BoosterFiftyFifty3D,
  BoosterFormula3D,
  BoosterHeart3D,
  BoosterHint3D,
  BoosterShield3D,
} from './BoosterIcons3D';
import { CollectionIcon3D } from './CollectionIcons3D';
import {
  AvatarId,
  ChemEasetLogo,
  LAB_AVATARS,
  LabAvatarSvg,
  TEAM_MEMBERS,
  TeamMemberAvatar,
} from './LabAvatars';
import { ChemText } from './ChemText';

interface OpeningSplashProps {
  onEntered: () => void;
}

export const OpeningSplash: React.FC<OpeningSplashProps> = ({ onEntered }) => {
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    playOpeningChime();
    setTimeout(() => {
      onEntered();
    }, 280);
  };

  return (
    <div
      onClick={handleEnter}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleEnter();
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#0B3B3B] via-[#0F766E] to-[#0284C7] px-6 text-white cursor-pointer select-none transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="max-w-md w-full flex flex-col items-center text-center">
        <div className="relative mb-6 animate-float-slow">
          <div className="w-36 h-36 rounded-[32px] bg-white/15 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center shadow-2xl">
            <ChemEasetLogo size={108} />
          </div>
          <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#FB7185] border-2 border-white/70 animate-bubble" />
          <div className="absolute top-6 -left-3 w-5 h-5 rounded-full bg-[#FDE047] border-2 border-white/70 animate-bubble" />
          <div className="absolute -bottom-2 right-4 w-4 h-4 rounded-full bg-[#38BDF8] border border-white/70 animate-bubble" />
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
          ChemEaset
        </h1>
        <p className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-widest text-teal-200">
          Pronounced “Chemist”
        </p>
        <p className="mt-3 text-base sm:text-lg text-teal-50 leading-relaxed max-w-sm">
          Interactive Chemistry Solver, Derivation Pyramid, All-Unit Converter &amp; 3D Bonding Studio
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleEnter();
          }}
          className="ce-btn-3d mt-8 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-[#0F766E] font-bold text-base hover:bg-teal-50 cursor-pointer min-h-[50px]"
        >
          <FlaskConical className="w-5 h-5 text-[#FB7185]" />
          <span>Click to Open ChemEaset</span>
        </button>

        <p className="mt-4 text-xs text-teal-100/90">
          100% Offline Ready · Desktop, Pad &amp; Mobile
        </p>
      </div>
    </div>
  );
};

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (username: string, avatarId: AvatarId) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarId>('beaker-buddy');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed.length < 2) {
      setError('Please enter a chemist name (at least 2 characters).');
      return;
    }
    playLevelUnlock();
    onComplete(trimmed, selectedAvatar);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-2.5 sm:p-4">
      <div className="ce-card-3d w-full max-w-xl rounded-3xl p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <LabAvatarSvg id={selectedAvatar} size={50} className="shrink-0" />
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0F2A2A] leading-tight">Welcome to ChemEaset!</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-snug">
              Pick your cute 3D lab buddy and enter a username to begin Level 1 across all 13 modules.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-3.5 space-y-3">
          <div>
            <label htmlFor="chemist-username" className="block text-xs font-semibold text-[#0F2A2A] mb-1">
              Your Username
            </label>
            <input
              id="chemist-username"
              type="text"
              maxLength={24}
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. MarieCurie26"
              autoFocus
              className="w-full px-3.5 py-2 rounded-xl border-2 border-teal-200 bg-[#F4FAFA] text-sm text-[#0F2A2A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white transition-colors"
            />
            {error && <p className="mt-1 text-xs font-medium text-rose-600">{error}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-semibold text-[#0F2A2A]">
                Choose Your 3D Chemistry Avatar
              </span>
              <span className="text-[11px] font-medium text-[#0F766E] truncate">
                {LAB_AVATARS.find((a) => a.id === selectedAvatar)?.name}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {LAB_AVATARS.map((av) => {
                const active = selectedAvatar === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      playClickPop();
                      setSelectedAvatar(av.id);
                    }}
                    className={`ce-pop-hover flex flex-col items-center text-center p-1.5 sm:p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-[#0D9488] bg-teal-50 ring-2 ring-[#0D9488]/30 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/40'
                    }`}
                  >
                    <LabAvatarSvg id={av.id} size={42} />
                    <span className="mt-1 text-[10px] sm:text-[11px] font-semibold text-[#0F2A2A] leading-tight line-clamp-1">
                      {av.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="ce-btn-3d w-full py-2.5 sm:py-3 px-5 rounded-2xl bg-gradient-to-r from-[#0D9488] to-[#0EA5E9] hover:brightness-105 text-white font-bold text-sm sm:text-base cursor-pointer min-h-[44px]"
          >
            Enter ChemEaset Lab
          </button>
        </form>
      </div>
    </div>
  );
};

interface ProfileCollectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PALETTE_OPTIONS: { id: ThemePaletteId; label: string; swatches: string[] }[] = [
  { id: 'teal-coral', label: 'Teal & Coral (Default)', swatches: ['#0D9488', '#FB7185', '#F59E0B'] },
  { id: 'lagoon-sky', label: 'Lagoon & Sky Blue', swatches: ['#0284C7', '#14B8A6', '#38BDF8'] },
  { id: 'aqua-lavender', label: 'Aqua & Lavender', swatches: ['#0D9488', '#8B5CF6', '#EC4899'] },
  { id: 'mint-amber', label: 'Mint & Sunlit Amber', swatches: ['#059669', '#F59E0B', '#0EA5E9'] },
];

const FONT_OPTIONS: { id: FontChoiceId; label: string; sample: string }[] = [
  { id: 'poppins', label: 'Poppins Classic (Default)', sample: 'Clean geometric rounded sans' },
  { id: 'poppins-rounded', label: 'Poppins Airy Spacing', sample: 'Relaxed letter spacing for reading' },
  { id: 'mono-lab', label: 'Lab Notebook Mono', sample: 'Technical precision font' },
];

export const ProfileCollectionsModal: React.FC<ProfileCollectionsModalProps> = ({ isOpen, onClose }) => {
  const { state, updateProfile, updateSettings, buyStoreItem, unlockCardWithStars, resetProgress } = useGame();
  const [tab, setTab] = useState<'collections' | 'shop' | 'profile' | 'settings' | 'about'>('collections');
  const [editName, setEditName] = useState(state.username);
  const [editAvatar, setEditAvatar] = useState<AvatarId>(state.avatarId);
  const [muted, setMuted] = useState(getSoundMuted());
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    updateSettings({ soundEnabled: !next });
    if (!next) playClickPop();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (editName.trim().length < 2) return;
    playClickPop();
    updateProfile(editName, editAvatar);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="ce-card-3d w-full max-w-4xl rounded-3xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-teal-100 bg-gradient-to-r from-[#F0FDFA] via-[#FFF1F2]/60 to-[#EFF6FF]">
          <div className="flex items-center gap-3">
            <LabAvatarSvg id={state.avatarId} size={48} />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F2A2A]">{state.username || 'Chemist'}</h3>
              <p className="text-xs text-slate-600 tabular-nums">
                {state.stars} ★ Stars · {state.unlockedCards.length}/{COLLECTION_CATALOG.length} Cards · {state.dailyStreak}-Day Streak
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="ce-pop-hover p-2.5 rounded-xl border border-teal-200 bg-white text-[#0F766E] hover:bg-teal-50 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="ce-pop-hover p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Segmented Navigation Tabs — all 5 buttons visible immediately without scrolling */}
        <div className="px-4 sm:px-6 pt-3.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-1.5 p-1.5 bg-teal-50/90 rounded-2xl border border-teal-200/80 w-full">
            {[
              {
                id: 'collections' as const,
                label: 'Collections',
                icon: <Award className="w-3.5 h-3.5 shrink-0" />,
              },
              {
                id: 'shop' as const,
                label: 'Boosters',
                icon: <Zap className="w-3.5 h-3.5 shrink-0" />,
              },
              {
                id: 'profile' as const,
                label: 'Edit Profile',
                icon: <UserPen className="w-3.5 h-3.5 shrink-0" />,
              },
              {
                id: 'settings' as const,
                label: 'Settings',
                icon: <Settings className="w-3.5 h-3.5 shrink-0" />,
              },
              {
                id: 'about' as const,
                label: 'About Us',
                icon: <Users className="w-3.5 h-3.5 shrink-0" />,
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playClickPop();
                  if (item.id === 'profile') {
                    setEditName(state.username);
                    setEditAvatar(state.avatarId);
                  }
                  setTab(item.id);
                }}
                className={`ce-pop-hover flex-1 min-w-fit inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer min-h-[38px] ${
                  tab === item.id
                    ? 'bg-white text-[#0F766E] shadow-sm border border-teal-200/70'
                    : 'text-slate-600 hover:text-[#0F2A2A] hover:bg-white/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {tab === 'collections' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {COLLECTION_CATALOG.map((card) => {
                const unlocked = state.unlockedCards.includes(card.id);
                return (
                  <div
                    key={card.id}
                    className={`ce-pop-hover rounded-2xl border-2 p-4 transition-all ${
                      unlocked
                        ? 'border-teal-200 bg-white shadow-xs'
                        : 'border-slate-200 bg-slate-50/70 opacity-90'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <CollectionIcon3D id={card.id} unlocked={unlocked} size={52} />
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm text-[#0F2A2A] truncate">{card.title}</h4>
                          <p className="text-xs text-slate-500">
                            {card.category} · {card.rarity} · <ChemText text={card.symbol} />
                          </p>
                        </div>
                      </div>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Check className="w-3.5 h-3.5" /> Owned
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={state.stars < 20}
                          onClick={() => {
                            if (unlockCardWithStars(card.id, 20)) playLevelUnlock();
                          }}
                          className="ce-btn-3d px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-teal-50 text-[#0F766E] border border-teal-200 hover:bg-teal-100 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                        >
                          Unlock · 20 ★
                        </button>
                      )}
                    </div>
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                      <ChemText text={unlocked ? card.description : `How to earn: ${card.unlockHint}`} />
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'shop' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Redeem Stars earned from solving problems and Daily Puzzles to stock up on boosters and hearts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    key: 'heart' as const,
                    title: 'Full Heart Refill',
                    desc: 'Restore all 5 hearts immediately.',
                    cost: 15,
                    owned: `${state.hearts}/${state.maxHearts} Hearts`,
                    icon: <BoosterHeart3D size={32} />,
                  },
                  {
                    key: 'hint' as const,
                    title: 'Hint Pack (+2 Hints)',
                    desc: 'Get conceptual and formula nudges during quizzes.',
                    cost: 10,
                    owned: `${state.hints} Hints`,
                    icon: <BoosterHint3D size={32} />,
                  },
                  {
                    key: 'fiftyFifty' as const,
                    title: '50/50 Choice Filter',
                    desc: 'Eliminates 2 incorrect options or narrows numeric range.',
                    cost: 12,
                    owned: `${state.boosters.fiftyFifty} Owned`,
                    icon: <BoosterFiftyFifty3D size={32} />,
                  },
                  {
                    key: 'formulaReveal' as const,
                    title: 'Formula Reveal Booster',
                    desc: 'Displays the exact equation needed for the active problem.',
                    cost: 10,
                    owned: `${state.boosters.formulaReveal} Owned`,
                    icon: <BoosterFormula3D size={32} />,
                  },
                  {
                    key: 'heartShield' as const,
                    title: 'Heart Shield',
                    desc: 'Protects your heart on your next mistake.',
                    cost: 14,
                    owned: `${state.boosters.heartShield} Owned`,
                    icon: <BoosterShield3D size={32} />,
                  },
                  {
                    key: 'doubleStars' as const,
                    title: 'Double Stars Booster',
                    desc: 'Doubles Stars awarded at the end of a level.',
                    cost: 15,
                    owned: `${state.boosters.doubleStars} Owned`,
                    icon: <BoosterDoubleStars3D size={32} />,
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="ce-pop-hover rounded-2xl border-2 border-teal-100 bg-[#F4FAFA] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-teal-100 flex items-center justify-center shrink-0 shadow-xs">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-[#0F2A2A]">{item.title}</h4>
                        <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                        <p className="text-xs font-semibold text-[#0F766E] mt-1 tabular-nums">{item.owned}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={state.stars < item.cost || (item.key === 'heart' && state.hearts >= state.maxHearts)}
                      onClick={() => {
                        if (buyStoreItem(item.key, item.cost)) playClickPop();
                      }}
                      className="ce-btn-3d w-full py-2.5 px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[40px]"
                    >
                      Redeem for {item.cost} ★
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-[#0F2A2A] mb-1">Username</label>
                  <input
                    type="text"
                    maxLength={24}
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-teal-200 bg-[#F4FAFA] text-sm text-[#0F2A2A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#0F2A2A]">
                    Colorful 3D Chemistry Avatar
                  </span>
                  <span className="text-[11px] font-medium text-[#0F766E]">
                    {LAB_AVATARS.find((a) => a.id === editAvatar)?.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {LAB_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        playClickPop();
                        setEditAvatar(av.id);
                      }}
                      className={`ce-pop-hover flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
                        editAvatar === av.id
                          ? 'border-[#0D9488] bg-teal-50 ring-2 ring-[#0D9488]/30 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-teal-300'
                      }`}
                    >
                      <LabAvatarSvg id={av.id} size={40} />
                      <span className="mt-1 text-[10px] sm:text-[11px] font-semibold text-[#0F2A2A] leading-tight line-clamp-1">
                        {av.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New User / Reset Progress</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetProgress();
                        onClose();
                      }}
                      className="px-3 py-1.5 text-xs font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="ce-btn-3d px-5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold cursor-pointer min-h-[40px]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {tab === 'settings' && (
            <div className="space-y-6">
              {/* UI Color Theme Palette */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#0F2A2A] mb-2.5">
                  <Palette className="w-4 h-4 text-[#0D9488]" />
                  <span>UI Color Palette</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PALETTE_OPTIONS.map((p) => {
                    const active = state.settings.palette === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          playClickPop();
                          updateSettings({ palette: p.id });
                        }}
                        className={`ce-pop-hover flex items-center justify-between px-4 py-3 rounded-2xl border-2 text-left cursor-pointer ${
                          active
                            ? 'border-[#0D9488] bg-teal-50/70 ring-2 ring-[#0D9488]/20'
                            : 'border-slate-200 bg-white hover:border-teal-300'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-semibold text-[#0F2A2A]">{p.label}</span>
                        <div className="flex items-center gap-1.5">
                          {p.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="w-4 h-4 rounded-full border border-white shadow-xs"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Customization (Offline Bundled) */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#0F2A2A] mb-2.5">
                  <Type className="w-4 h-4 text-[#0EA5E9]" />
                  <span>Offline Font Family</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {FONT_OPTIONS.map((f) => {
                    const active = state.settings.fontChoice === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          playClickPop();
                          updateSettings({ fontChoice: f.id });
                        }}
                        className={`ce-pop-hover p-3.5 rounded-2xl border-2 text-left cursor-pointer ${
                          active
                            ? 'border-[#0D9488] bg-teal-50/70 ring-2 ring-[#0D9488]/20'
                            : 'border-slate-200 bg-white hover:border-teal-300'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-bold text-[#0F2A2A]">{f.label}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{f.sample}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Controls: 3D Depth, Cursor FX, Sound */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClickPop();
                    updateSettings({ ui3DDepth: !state.settings.ui3DDepth });
                  }}
                  className="ce-pop-hover rounded-2xl border-2 border-teal-200 bg-[#F4FAFA] p-3.5 text-left cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F2A2A]">3D Tactile Depth</div>
                  <div className="text-xs text-[#0F766E] font-semibold mt-1">
                    {state.settings.ui3DDepth ? 'Enabled (Cute 3D Bevels)' : 'Disabled (Flat Clean)'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickPop();
                    updateSettings({ cursorFx: !state.settings.cursorFx });
                  }}
                  className="ce-pop-hover rounded-2xl border-2 border-teal-200 bg-[#F4FAFA] p-3.5 text-left cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F2A2A]">Interactive Cursor &amp; Pop FX</div>
                  <div className="text-xs text-[#0F766E] font-semibold mt-1">
                    {state.settings.cursorFx ? 'Active (Orbital + Click Burst)' : 'Off (Standard Pointer)'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  className="ce-pop-hover rounded-2xl border-2 border-teal-200 bg-[#F4FAFA] p-3.5 text-left cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F2A2A]">Lab Sound FX</div>
                  <div className="text-xs text-[#0F766E] font-semibold mt-1">
                    {!muted ? 'On (Bubbles & Chimes)' : 'Muted'}
                  </div>
                </button>
              </div>

              {/* Default Calculator Answer Formatting */}
              <div className="rounded-2xl border-2 border-teal-100 bg-[#F4FAFA] p-4 space-y-3">
                <div className="text-xs font-bold text-[#0F2A2A]">
                  Default Calculator Answer Precision &amp; Rounding
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'auto', label: 'Auto Smart' },
                      { id: 'sigfigs', label: 'Significant Figures' },
                      { id: 'decimals', label: 'Round Off (Decimals)' },
                      { id: 'scientific', label: 'Scientific Notation' },
                      { id: 'exact', label: 'Exact Unrounded' },
                    ] as { id: AnswerFormatMode; label: string }[]
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playClickPop();
                        updateSettings({ defaultFormatMode: m.id });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        state.settings.defaultFormatMode === m.id
                          ? 'bg-[#0D9488] border-[#0D9488] text-white'
                          : 'bg-white border-teal-200 text-[#0F2A2A]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                {state.settings.defaultFormatMode !== 'auto' && state.settings.defaultFormatMode !== 'exact' && (
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#0F2A2A]">
                    <span>Digits / Places:</span>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={state.settings.defaultFormatDigits}
                      onChange={(e) => updateSettings({ defaultFormatDigits: Number(e.target.value) })}
                      className="accent-[#0D9488]"
                    />
                    <span className="font-mono text-[#0F766E]">{state.settings.defaultFormatDigits}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-gradient-to-r from-[#F0FDFA] via-[#FFF1F2]/70 to-[#EFF6FF] border-2 border-teal-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <ChemEasetLogo size={68} className="shrink-0" />
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                    <Info className="w-3.5 h-3.5" />
                    <span>About ChemEaset (“Chemist”)</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#0F2A2A] mt-0.5">
                    Built for Offline Interactive Chemistry Mastery
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    ChemEaset brings together every formula and derivation from Modules 1–13 (including Lab Safety, Basic Concepts, Atomic Structure, Bonding &amp; VSEPR, Stoichiometry, and Physical/Organic/Nuclear Chemistry), interactive derivation pyramids, all-unit conversions, and 3D lab games—crafted by our five creators.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#0F2A2A] mb-3">Meet the 5 Creators</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {TEAM_MEMBERS.map((member) => (
                    <div
                      key={member.id}
                      className="ce-pop-hover rounded-2xl border-2 p-4 flex items-center gap-3.5 shadow-xs"
                      style={{
                        backgroundColor: member.softHex,
                        borderColor: member.borderHex,
                      }}
                    >
                      <TeamMemberAvatar id={member.id} size={78} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h5
                            className="text-sm font-extrabold tracking-wide"
                            style={{ color: member.primaryHex }}
                          >
                            {member.name}
                          </h5>
                        </div>
                        <div className="text-[11px] font-semibold text-slate-700 mt-0.5">
                          {member.colorName} · {member.chemPropLabel}
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
