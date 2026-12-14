import React, { useState } from 'react';
import {
  BookOpen,
  Cloud,
  Coins,
  FileCheck2,
  Flame,
  Gamepad2,
  GraduationCap,
  Headphones,
  Home,
  LogOut,
  Menu,
  Moon,
  Radio,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Trophy,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { NavSection } from '../../types';
import { useAppState } from '../../context/AppStateContext';
import { useAuth } from '../../context/AuthContext';
import { getLevelInfo, getLocalDateKey } from '../../utils/scoring';
import { audioEngine } from '../../utils/audioEngine';
import { UserAvatar } from '../ui/UserAvatar';

export const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'grammar', label: 'Grammar World', icon: GraduationCap },
  { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
  { id: 'listening', label: 'TOEIC Listening', icon: Headphones },
  { id: 'audio-hub', label: 'Stories & Music', icon: Radio },
  { id: 'reading', label: 'Reading', icon: ScrollText },
  { id: 'mock-test', label: 'TOEIC Test', icon: FileCheck2 },
  { id: 'mini-games', label: 'Mini Games', icon: Gamepad2 },
  { id: 'quests', label: 'Daily Quests', icon: Target },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'profile', label: 'Profile', icon: User },
];

interface AppShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  hideChrome?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeSection,
  onNavigate,
  hideChrome = false,
  children,
}) => {
  const { state, setThemeMode, getQuestCurrent } = useAppState();
  const { isAdmin, isSupabaseReady, cloudSyncStatus, logout, triggerManualSync } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(() => audioEngine.isSfxEnabled());

  const todayKey = getLocalDateKey();
  const todayAudioMin = Math.floor((state.audioHub?.dailySecondsByDate?.[todayKey] ?? 0) / 60);

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    audioEngine.setSfxEnabled(next);
  };

  const visibleNavItems = isAdmin
    ? [...NAV_ITEMS, { id: 'admin' as NavSection, label: 'Admin Control', icon: ShieldCheck }]
    : NAV_ITEMS;

  const { profile } = state;
  const levelInfo = getLevelInfo(profile.totalXp);

  // Count claimable quests for subtle badge
  const claimableCount = [
    'daily-grammar-10',
    'daily-vocab-15',
    'daily-part2',
    'daily-part5',
    'daily-minigames-3',
    'daily-study-20',
    'daily-accuracy-80',
  ].filter((id) => {
    const q = getQuestCurrent(id);
    const targets: Record<string, number> = {
      'daily-grammar-10': 10,
      'daily-vocab-15': 15,
      'daily-part2': 1,
      'daily-part5': 1,
      'daily-minigames-3': 3,
      'daily-study-20': 20,
      'daily-accuracy-80': 1,
    };
    return !q.claimed && q.current >= (targets[id] ?? 1);
  }).length;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar (Compact Sleek) */}
      {!hideChrome && (
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800/80 dark:bg-slate-900/85 lg:flex">
          {/* Brand */}
          <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800/80">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-500 to-teal-400 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                TOEIC QUEST
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Gamified English Hub
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 py-2.5">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              const isAdminNav = item.id === 'admin';
              const isAudioHub = item.id === 'audio-hub';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold transition-all ${
                    active
                      ? isAdminNav
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-sm'
                        : isAudioHub
                          ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white shadow-sm'
                          : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                      : isAdminNav
                        ? 'border border-teal-500/25 bg-teal-500/5 text-teal-700 hover:bg-teal-500/15 dark:text-teal-300'
                        : 'text-slate-600 hover:translate-x-0.5 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${active ? 'text-white' : isAdminNav ? 'text-teal-500' : isAudioHub ? 'text-pink-500' : 'text-slate-400'}`} />
                    {item.label}
                  </span>
                  {item.id === 'quests' && claimableCount > 0 && (
                    <span className="rounded-full bg-amber-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                      {claimableCount}
                    </span>
                  )}
                  {isAudioHub && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                        active
                          ? 'bg-white/20 text-white'
                          : todayAudioMin >= 30
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                            : 'bg-pink-500/15 text-pink-600 dark:text-pink-300'
                      }`}
                    >
                      {todayAudioMin}/30m
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom Player Card */}
          <div className="space-y-2 border-t border-slate-200 p-4 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left transition hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <UserAvatar
                avatarId={profile.avatarId}
                frameId={profile.frameId}
                accessoryId={profile.accessoryId}
                username={profile.username}
                googleAvatarUrl={profile.googleAvatarUrl}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {profile.username}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                    Lv.{levelInfo.level}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>{levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP</span>
                  <span>{profile.coins} c</span>
                </div>
              </div>
            </button>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Header */}
        {!hideChrome && (
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/90 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2 lg:hidden">
                <Sparkles className="h-4 w-4 text-indigo-500" />
                <span className="text-sm font-extrabold tracking-tight">TOEIC QUEST</span>
              </div>
              <div className="hidden items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 lg:flex">
                {visibleNavItems.find((n) => n.id === activeSection)?.label}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {isSupabaseReady && (
                <button
                  type="button"
                  onClick={() => triggerManualSync()}
                  title="Đồng bộ tiến độ lên Cloud"
                  className="hidden items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400 md:inline-flex"
                >
                  <Cloud className={`h-3.5 w-3.5 ${cloudSyncStatus === 'syncing' ? 'animate-pulse' : ''}`} />
                  {cloudSyncStatus === 'syncing' ? 'Đang lưu...' : 'Cloud OK'}
                </button>
              )}
              <div
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-orange-600 dark:text-orange-400"
                title="Daily Study Streak"
              >
                <Flame className="h-3.5 w-3.5" />
                {profile.currentStreak}d
              </div>
              <div
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400"
                title="Coins"
              >
                <Coins className="h-3.5 w-3.5" />
                {profile.coins}
              </div>
              <div
                className="hidden items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300 sm:inline-flex"
                title="Total Experience Points"
              >
                Lv.{levelInfo.level} · {profile.totalXp} XP
              </div>
              <button
                type="button"
                onClick={toggleSfx}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                  sfxOn
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-400 dark:border-slate-800'
                }`}
                title={sfxOn ? 'Tắt hiệu ứng âm thanh vui nhộn' : 'Bật hiệu ứng âm thanh vui nhộn'}
              >
                {sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setThemeMode(profile.themeMode === 'dark' ? 'light' : 'dark')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                title="Toggle light/dark theme"
              >
                {profile.themeMode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => logout()}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2 text-xs font-semibold text-slate-600 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-500 dark:border-slate-800 dark:text-slate-300"
                title="Đăng xuất Google"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Thoát</span>
              </button>
            </div>
          </header>
        )}

        {/* Page Body (never unmounts when hideChrome toggles) */}
        <main
          className={
            hideChrome
              ? 'w-full flex-1'
              : 'mx-auto w-full max-w-7xl flex-1 px-4 py-4 pb-24 sm:px-6 lg:px-7 lg:pb-8'
          }
        >
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {!hideChrome && mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2 font-extrabold">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                TOEIC QUEST
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Quick Bottom Nav */}
      {!hideChrome && (
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 lg:hidden">
          {(['home', 'grammar', 'audio-hub', 'mock-test', 'mini-games'] as NavSection[]).map((id) => {
            const item = NAV_ITEMS.find((n) => n.id === id)!;
            const Icon = item.icon;
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center gap-0.5 px-2 text-[10px] font-medium ${
                  active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
