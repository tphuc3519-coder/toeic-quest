import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  Cloud,
  CloudOff,
  Lock,
  LogOut,
  RotateCcw,
  Save,
  Settings,
  Sparkles,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { NavSection, ReviewQuestionItem } from '../types';
import { ACHIEVEMENT_DEFINITIONS, AVATAR_OPTIONS } from '../data/gamificationData';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { VOCABULARY_WORDS } from '../data/vocabData';
import { useAppState } from '../context/AppStateContext';
import { UserAvatar } from '../components/ui/UserAvatar';
import { addDaysToDateKey, getLevelInfo, getLocalDateKey } from '../utils/scoring';
import {
  getCurrentSupabaseUser,
  isSupabaseConfigured,
  loadStateFromCloud,
  signInWithEmail,
  signOutSupabase,
  signUpWithEmail,
  syncStateToCloud,
} from '../services/supabase';
import { audioEngine } from '../utils/audioEngine';

interface ProfilePageProps {
  initialSubTab?: string | null;
  onNavigate: (section: NavSection, opts?: { lessonId?: string }) => void;
}

type ProfileTab = 'profile' | 'analytics' | 'review' | 'achievements';

export const ProfilePage: React.FC<ProfilePageProps> = ({ initialSubTab, onNavigate }) => {
  const {
    state,
    updateProfile,
    setThemeMode,
    getAchievementProgress,
    resolveReviewQuestion,
    replaceFullState,
    resetDemoProgress,
    pushToast,
  } = useAppState();

  const [tab, setTab] = useState<ProfileTab>(
    initialSubTab === 'analytics' || initialSubTab === 'review' || initialSubTab === 'achievements'
      ? initialSubTab
      : 'profile'
  );

  // Profile form state
  const [username, setUsername] = useState(state.profile.username);
  const [targetScore, setTargetScore] = useState(state.profile.toeicTargetScore);
  const [dailyGoal, setDailyGoal] = useState(state.profile.dailyGoalMinutes);

  // Supabase auth state
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [cloudUserEmail, setCloudUserEmail] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Analytics timeframe
  const [chartWindow, setChartWindow] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  // Interactive Review Retry Runner
  const [retryingItem, setRetryingItem] = useState<ReviewQuestionItem | null>(null);
  const [retrySelected, setRetrySelected] = useState<number | null>(null);

  useEffect(() => {
    if (
      initialSubTab === 'analytics' ||
      initialSubTab === 'review' ||
      initialSubTab === 'achievements' ||
      initialSubTab === 'profile'
    ) {
      setTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    void getCurrentSupabaseUser().then((u) => setCloudUserEmail(u?.email ?? null));
  }, []);

  const levelInfo = getLevelInfo(state.profile.totalXp);
  const overallAccuracy =
    state.stats.totalQuestionsAnswered > 0
      ? Math.round((state.stats.totalCorrectAnswers / state.stats.totalQuestionsAnswered) * 100)
      : 0;
  const listeningAcc =
    state.stats.listeningAnswered > 0
      ? Math.round((state.stats.listeningCorrect / state.stats.listeningAnswered) * 100)
      : 0;
  const readingAcc =
    state.stats.readingAnswered > 0
      ? Math.round((state.stats.readingCorrect / state.stats.readingAnswered) * 100)
      : 0;
  const grammarAcc =
    state.stats.grammarAnswered > 0
      ? Math.round((state.stats.grammarCorrect / state.stats.grammarAnswered) * 100)
      : 0;

  // Build activity bars for last 7 days / 4 weeks / 6 months
  const activitySeries = useMemo(() => {
    const today = getLocalDateKey();
    if (chartWindow === 'daily') {
      return Array.from({ length: 7 }, (_, i) => {
        const key = addDaysToDateKey(today, i - 6);
        const log = state.dailyLogs[key];
        return {
          label: key.slice(5),
          xp: log?.xpEarned ?? 0,
          questions: log?.questionsAnswered ?? 0,
          minutes: log?.studyMinutes ?? 0,
        };
      });
    }
    if (chartWindow === 'weekly') {
      return Array.from({ length: 4 }, (_, w) => {
        let xp = 0;
        let questions = 0;
        let minutes = 0;
        const endOffset = -(3 - w) * 7;
        for (let d = 0; d < 7; d++) {
          const k = addDaysToDateKey(today, endOffset - d);
          const log = state.dailyLogs[k];
          if (log) {
            xp += log.xpEarned;
            questions += log.questionsAnswered;
            minutes += log.studyMinutes;
          }
        }
        return { label: `Wk ${w + 1}`, xp, questions, minutes };
      });
    }
    // Monthly (last 6 months aggregated from dailyLogs)
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const dt = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const ym = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      let xp = 0;
      let questions = 0;
      let minutes = 0;
      Object.values(state.dailyLogs).forEach((log) => {
        if (log.date.startsWith(ym)) {
          xp += log.xpEarned;
          questions += log.questionsAnswered;
          minutes += log.studyMinutes;
        }
      });
      return { label: ym.slice(2), xp, questions, minutes };
    });
  }, [chartWindow, state.dailyLogs]);

  const maxBarXp = Math.max(50, ...activitySeries.map((s) => s.xp));

  // Weak topics detection
  const weakTopics = useMemo(() => {
    return Object.entries(state.stats.topicAccuracy)
      .filter(([, v]) => v.answered >= 1)
      .map(([topic, v]) => ({
        topic,
        answered: v.answered,
        accuracy: Math.round((v.correct / v.answered) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 5);
  }, [state.stats.topicAccuracy]);

  const pendingReviews = useMemo(
    () =>
      Object.values(state.reviewQuestions)
        .filter((r) => !r.resolved)
        .sort((a, b) => b.wrongCount - a.wrongCount),
    [state.reviewQuestions]
  );

  const difficultVocab = useMemo(
    () =>
      VOCABULARY_WORDS.filter((w) => {
        const p = state.vocabProgress[w.id];
        return p && (p.isDifficult || p.wrongCount > 0);
      }),
    [state.vocabProgress]
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      username: username.trim() || 'Learner',
      toeicTargetScore: Math.max(300, Math.min(990, targetScore)),
      dailyGoalMinutes: Math.max(5, Math.min(180, dailyGoal)),
    });
    pushToast('Profile Updated', 'Your settings have been saved.', 'emerald');
  };

  const handleCloudAction = async (action: 'signin' | 'signup' | 'push' | 'pull' | 'signout') => {
    if (action === 'signin') {
      const res = await signInWithEmail(authEmail, authPassword);
      if (res.error) setSyncMessage(res.error);
      else {
        setCloudUserEmail(res.user?.email ?? null);
        setSyncMessage('Signed in to Supabase!');
      }
    } else if (action === 'signup') {
      const res = await signUpWithEmail(authEmail, authPassword, state.profile.username);
      if (res.error) setSyncMessage(res.error);
      else {
        setCloudUserEmail(res.user?.email ?? null);
        setSyncMessage('Account created! Check email confirmation if required.');
      }
    } else if (action === 'push') {
      const res = await syncStateToCloud(state);
      setSyncMessage(res.message);
    } else if (action === 'pull') {
      const remote = await loadStateFromCloud();
      if (remote) {
        replaceFullState(remote);
        setSyncMessage('Loaded cloud progress from Supabase.');
      } else {
        setSyncMessage('No cloud snapshot found for this account yet.');
      }
    } else if (action === 'signout') {
      await signOutSupabase();
      setCloudUserEmail(null);
      setSyncMessage('Signed out. Local Demo Mode continues safely.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Profile Banner & Sub-Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <UserAvatar
              avatarId={state.profile.avatarId}
              frameId={state.profile.frameId}
              accessoryId={state.profile.accessoryId}
              username={state.profile.username}
              size="xl"
            />
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {state.profile.username}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>Level {levelInfo.level}</span>
                <span>·</span>
                <span>{state.profile.totalXp} XP</span>
                <span>·</span>
                <span>{state.profile.coins} Coins</span>
                <span>·</span>
                <span>{state.profile.currentStreak}-Day Streak</span>
              </div>
              <div className="mt-2 text-xs text-indigo-600 dark:text-indigo-400">
                TOEIC Target: <strong>{state.profile.toeicTargetScore}</strong> · Daily Goal:{' '}
                <strong>{state.profile.dailyGoalMinutes} min/day</strong>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'profile', label: 'Profile & Sync', icon: Settings },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                { id: 'review', label: `Review Center (${pendingReviews.length})`, icon: RotateCcw },
                { id: 'achievements', label: `Achievements (${state.unlockedAchievementIds.length}/${ACHIEVEMENT_DEFINITIONS.length})`, icon: Award },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    tab === t.id
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* TAB 1: PROFILE CUSTOMIZATION & SUPABASE SYNC                     */}
      {/* ================================================================ */}
      {tab === 'profile' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Customize Profile & Study Goals
            </h2>

            <div>
              <label className="text-xs font-semibold text-slate-500">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500">Choose Avatar Style</label>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => updateProfile({ avatarId: av.id })}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      state.profile.avatarId === av.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <span className={`h-5 w-5 rounded-full bg-gradient-to-br ${av.gradient}`} />
                    {av.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500">TOEIC Target Score</label>
                <input
                  type="number"
                  min={300}
                  max={990}
                  step={5}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">Daily Study Goal (min)</label>
                <input
                  type="number"
                  min={5}
                  max={180}
                  step={5}
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500">Appearance Mode</label>
              <div className="mt-2 flex gap-2">
                {(['dark', 'light'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setThemeMode(m)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize ${
                      state.profile.themeMode === m
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {m} Mode
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-500"
            >
              <Save className="h-4 w-4" /> Save Profile Changes
            </button>
          </form>

          {/* Supabase Auth & Cloud Sync Card */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isSupabaseConfigured ? (
                  <Cloud className="h-5 w-5 text-teal-500" />
                ) : (
                  <CloudOff className="h-5 w-5 text-amber-500" />
                )}
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Account & Cloud Synchronization
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {isSupabaseConfigured ? 'Supabase Ready' : 'Local Demo Mode'}
              </span>
            </div>

            {!isSupabaseConfigured ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <p className="font-semibold text-amber-600 dark:text-amber-400">
                  Running in Instant Local Demo Mode
                </p>
                <p className="mt-1">
                  All XP, coins, mastered lessons, vocabulary SRS schedules, mock tests, and review queues persist automatically in your browser’s LocalStorage.
                </p>
                <p className="mt-2">
                  To enable multi-device cloud authentication and live leaderboards, add <code className="rounded bg-slate-200 px-1 dark:bg-slate-800">VITE_SUPABASE_URL</code> and <code className="rounded bg-slate-200 px-1 dark:bg-slate-800">VITE_SUPABASE_ANON_KEY</code> to <code className="rounded bg-slate-200 px-1 dark:bg-slate-800">.env</code> and run <code className="rounded bg-slate-200 px-1 dark:bg-slate-800">supabase/schema.sql</code>.
                </p>
              </div>
            ) : cloudUserEmail ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-teal-500/10 p-3 text-xs font-semibold text-teal-700 dark:text-teal-300">
                  Signed in as {cloudUserEmail}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCloudAction('push')}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Sync to Cloud
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCloudAction('pull')}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    Load from Cloud
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCloudAction('signout')}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 px-4 py-2 text-xs font-semibold text-rose-500"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCloudAction('signin')}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCloudAction('signup')}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            )}

            {syncMessage && (
              <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {syncMessage}
              </div>
            )}

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all local demo progress to Level 1?')) {
                    resetDemoProgress();
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/5 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-500/15 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" /> Reset Local Demo Progress
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 2: STATISTICS & LEARNING ANALYTICS                           */}
      {/* ================================================================ */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: 'Total Study Time', val: `${state.stats.totalStudyMinutes} min` },
              { label: 'Questions Answered', val: state.stats.totalQuestionsAnswered.toString() },
              { label: 'Overall Accuracy', val: `${overallAccuracy}%` },
              { label: 'Vocab Learned', val: `${Object.keys(state.vocabProgress).length}/${VOCABULARY_WORDS.length}` },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
                <div className="text-xs text-slate-500">{k.label}</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                  {k.val}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Activity Bar Chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-500" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    XP & Study Activity Chart
                  </h3>
                </div>
                <div className="flex gap-1">
                  {(['daily', 'weekly', 'monthly'] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setChartWindow(w)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
                        chartWindow === w
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex h-52 items-end justify-between gap-3">
                {activitySeries.map((pt) => {
                  const hPct = Math.max(6, Math.round((pt.xp / maxBarXp) * 100));
                  return (
                    <div key={pt.label} className="flex flex-1 flex-col items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                        {pt.xp}
                      </span>
                      <div className="flex h-36 w-full items-end rounded-xl bg-slate-100 p-1 dark:bg-slate-950/60">
                        <div
                          className="w-full rounded-lg bg-gradient-to-t from-indigo-600 to-teal-400 transition-all duration-500"
                          style={{ height: `${hPct}%` }}
                          title={`${pt.xp} XP · ${pt.questions} Qs · ${pt.minutes}m`}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">{pt.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Skill Breakdown + Weak Topics */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Skill Accuracy Breakdown
                </h3>
                <div className="mt-3 space-y-3 text-xs">
                  {[
                    { label: 'Listening Accuracy', val: listeningAcc, color: 'bg-sky-500' },
                    { label: 'Reading Accuracy', val: readingAcc, color: 'bg-emerald-500' },
                    { label: 'Grammar Accuracy', val: grammarAcc, color: 'bg-indigo-500' },
                    {
                      label: 'Grammar Lessons Mastered',
                      val: Math.round((state.masteredLessonIds.length / ALL_GRAMMAR_LESSONS.length) * 100),
                      color: 'bg-teal-500',
                    },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="mb-1 flex justify-between">
                        <span className="text-slate-600 dark:text-slate-300">{row.label}</span>
                        <span className="font-mono font-bold">{row.val}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Weak Topics & Recommended Lessons
                </h3>
                {weakTopics.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">
                    Answer a few questions to automatically detect weak grammar & TOEIC topics.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {weakTopics.map((wt) => (
                      <div
                        key={wt.topic}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{wt.topic}</div>
                          <div className="text-[11px] text-slate-500">{wt.answered} answered</div>
                        </div>
                        <span
                          className={`font-mono font-bold ${
                            wt.accuracy < 70 ? 'text-rose-500' : 'text-emerald-500'
                          }`}
                        >
                          {wt.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 3: PERSONAL REVIEW CENTER                                    */}
      {/* ================================================================ */}
      {tab === 'review' && (
        <div className="space-y-6">
          {/* Interactive Retry Modal / Card */}
          {retryingItem && (
            <div className="rounded-2xl border border-indigo-500/50 bg-white p-6 shadow-md dark:bg-slate-900">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-indigo-500">
                  RETRY REVIEW · {retryingItem.topicTag}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRetryingItem(null);
                    setRetrySelected(null);
                  }}
                  className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Close
                </button>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                {retryingItem.prompt}
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {retryingItem.options.map((opt, idx) => {
                  const isCorrect = idx === retryingItem.correctIndex;
                  let cls = 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60';
                  if (retrySelected !== null) {
                    if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15';
                    else if (retrySelected === idx) cls = 'border-rose-500 bg-rose-500/15';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={retrySelected !== null}
                      onClick={() => {
                        setRetrySelected(idx);
                        audioEngine.playSoundEffect(isCorrect ? 'correct' : 'wrong');
                        if (isCorrect) {
                          resolveReviewQuestion(retryingItem.questionId);
                          pushToast('Review Mastered!', 'Removed from active mistake queue.', 'emerald');
                        }
                      }}
                      className={`rounded-xl border p-3.5 text-left text-sm font-medium ${cls}`}
                    >
                      ({['A', 'B', 'C', 'D'][idx]}) {opt}
                    </button>
                  );
                })}
              </div>
              {retrySelected !== null && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/70">
                  <p className="font-semibold text-emerald-500">
                    Answer: ({['A', 'B', 'C', 'D'][retryingItem.correctIndex]}) {retryingItem.options[retryingItem.correctIndex]}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{retryingItem.explanationVi}</p>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Missed & Marked Questions */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Incorrect & Marked Questions ({pendingReviews.length})
                </h2>
              </div>

              {pendingReviews.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
                  Your mistake queue is spotless! Any incorrect or bookmarked question from Grammar, Listening, Reading, or Mock Tests will appear here automatically.
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {pendingReviews.map((item) => (
                    <div
                      key={item.questionId}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {item.source.toUpperCase()} {item.part ? `Part ${item.part}` : ''} · {item.topicTag}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            item.reason === 'incorrect'
                              ? 'bg-rose-500/15 text-rose-500'
                              : 'bg-amber-500/15 text-amber-500'
                          }`}
                        >
                          {item.reason === 'incorrect' ? `Missed ${item.wrongCount}x` : 'Marked'}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                        {item.prompt}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setRetryingItem(item);
                            setRetrySelected(null);
                          }}
                          className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                        >
                          Retry Question
                        </button>
                        <button
                          type="button"
                          onClick={() => resolveReviewQuestion(item.questionId)}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                        >
                          Mark Resolved
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Difficult Vocabulary */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Difficult Vocabulary ({difficultVocab.length})
                </h2>
              </div>
              {difficultVocab.length === 0 ? (
                <p className="mt-3 text-xs text-slate-500">
                  No difficult words flagged yet. Words missed in Vocab Quizzes or flagged in Vocabulary Studio appear here.
                </p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {difficultVocab.map((w) => (
                    <div key={w.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="font-bold text-slate-900 dark:text-white">{w.word}</div>
                      <div className="text-teal-600 dark:text-teal-400">{w.meaningVi}</div>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => onNavigate('vocabulary')}
                className="mt-4 w-full rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                Practice Difficult Words
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 4: ACHIEVEMENTS GALLERY                                      */}
      {/* ================================================================ */}
      {tab === 'achievements' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENT_DEFINITIONS.map((ach) => {
            const unlocked = state.unlockedAchievementIds.includes(ach.id);
            const prog = getAchievementProgress(ach.id);
            const pct = Math.min(100, Math.round((prog / ach.target) * 100));
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition ${
                  unlocked
                    ? 'border-emerald-500/40 bg-emerald-500/5'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      unlocked
                        ? 'bg-emerald-500/20 text-emerald-500'
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                    }`}
                  >
                    {unlocked ? <Sparkles className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                  </div>
                  <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                    +{ach.xpReward} XP · +{ach.coinReward}c
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {ach.description}
                </p>
                <div className="mt-4">
                  <div className="mb-1 flex justify-between font-mono text-[11px] text-slate-500">
                    <span>{unlocked ? 'Unlocked' : 'Progress'}</span>
                    <span>
                      {Math.min(prog, ach.target)} / {ach.target}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${unlocked ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                      style={{ width: `${unlocked ? 100 : pct}%` }}
                    />
                  </div>
                </div>
                {unlocked && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Earned
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
