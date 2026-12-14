import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Coins,
  Flame,
  Gamepad2,
  Gift,
  GraduationCap,
  Headphones,
  Play,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { NavSection } from '../types';
import { useAppState } from '../context/AppStateContext';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { VOCABULARY_WORDS } from '../data/vocabData';
import { BOSS_DEFINITIONS, DAILY_LOGIN_REWARDS, QUEST_DEFINITIONS, SHOP_ITEMS } from '../data/gamificationData';
import { calculateOverallEstimatedToeic, getLevelInfo, getLocalDateKey } from '../utils/scoring';
import { UserAvatar } from '../components/ui/UserAvatar';

interface HomeDashboardProps {
  onNavigate: (section: NavSection, opts?: { lessonId?: string; subTab?: string }) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ onNavigate }) => {
  const { state, claimDailyLoginReward, claimQuestReward, getQuestCurrent } = useAppState();
  const { profile, stats, masteredLessonIds, vocabProgress, reviewQuestions, recentActivity, dailyLogs } = state;

  const today = getLocalDateKey();
  const todayLog = dailyLogs[today];
  const todayMinutes = todayLog?.studyMinutes ?? 0;
  const levelInfo = getLevelInfo(profile.totalXp);

  const latestFull = state.testAttempts.find((a) => a.mode === 'full');
  const toeicEst = calculateOverallEstimatedToeic({
    latestFullTestTotal: latestFull?.estimatedTotalScore,
    listeningAnswered: stats.listeningAnswered,
    listeningCorrect: stats.listeningCorrect,
    readingAnswered: stats.readingAnswered,
    readingCorrect: stats.readingCorrect,
    grammarAnswered: stats.grammarAnswered,
    grammarCorrect: stats.grammarCorrect,
  });

  const listeningAcc =
    stats.listeningAnswered > 0 ? Math.round((stats.listeningCorrect / stats.listeningAnswered) * 100) : 0;
  const readingAcc =
    stats.readingAnswered > 0 ? Math.round((stats.readingCorrect / stats.readingAnswered) * 100) : 0;
  const grammarMasteryPct = Math.round((masteredLessonIds.length / Math.max(1, ALL_GRAMMAR_LESSONS.length)) * 100);
  const vocabLearnedCount = Object.keys(vocabProgress).length;
  const vocabProgressPct = Math.round((vocabLearnedCount / Math.max(1, VOCABULARY_WORDS.length)) * 100);

  const overallCompletionPct = Math.min(
    100,
    Math.round(
      grammarMasteryPct * 0.4 +
        vocabProgressPct * 0.25 +
        Math.min(100, stats.listeningAnswered * 2) * 0.175 +
        Math.min(100, stats.readingAnswered * 2) * 0.175
    )
  );

  const pendingReviews = Object.values(reviewQuestions).filter((r) => !r.resolved).length;
  const loginClaimedToday = profile.lastLoginRewardDate === today;
  const activeLoginReward = DAILY_LOGIN_REWARDS[(profile.loginRewardDay - 1) % 7];

  const nextGrammarLesson =
    ALL_GRAMMAR_LESSONS.find((l) => !masteredLessonIds.includes(l.id)) ?? ALL_GRAMMAR_LESSONS[0];

  // Smart recommendation
  const recommended = (() => {
    if (pendingReviews >= 3) {
      return {
        title: `Review ${pendingReviews} Missed Questions`,
        subtitle: 'Turn weak spots into guaranteed TOEIC points in your Review Center.',
        cta: 'Open Review Center',
        action: () => onNavigate('profile', { subTab: 'review' }),
      };
    }
    if (masteredLessonIds.length < 3) {
      return {
        title: `Grammar World: ${nextGrammarLesson.title}`,
        subtitle: `${nextGrammarLesson.titleVi} — ${nextGrammarLesson.summaryVi}`,
        cta: 'Start Lesson',
        action: () => onNavigate('grammar', { lessonId: nextGrammarLesson.id }),
      };
    }
    if (stats.listeningAnswered < stats.readingAnswered) {
      return {
        title: 'Boost Listening Accuracy (Part 2 & 3)',
        subtitle: 'Train with multi-speaker TOEIC audio dialogues and question-response drills.',
        cta: 'Practice Listening',
        action: () => onNavigate('listening'),
      };
    }
    return {
      title: 'Take a TOEIC Diagnostic or Full Mock Test',
      subtitle: 'Benchmark your calibrated Listening & Reading score estimate across all 7 Parts.',
      cta: 'Launch TOEIC Test',
      action: () => onNavigate('mock-test'),
    };
  })();

  const equippedBadge = SHOP_ITEMS.find((s) => s.id === profile.badgeId);
  const dailyQuests = QUEST_DEFINITIONS.filter((q) => q.period === 'daily').slice(0, 4);
  const nextBoss =
    BOSS_DEFINITIONS.find((b) => !state.defeatedBossIds.includes(b.id)) ?? BOSS_DEFINITIONS[0];

  const handleContinueLearning = () => {
    if (state.lastLessonId && !masteredLessonIds.includes(state.lastLessonId)) {
      onNavigate('grammar', { lessonId: state.lastLessonId });
      return;
    }
    onNavigate('grammar', { lessonId: nextGrammarLesson.id });
  };

  return (
    <div className="space-y-6">
      {/* Hero Profile + Continue Learning Card */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <UserAvatar
              avatarId={profile.avatarId}
              frameId={profile.frameId}
              accessoryId={profile.accessoryId}
              username={profile.username}
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  Welcome back, {profile.username}
                </h1>
                <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300">
                  Lv.{levelInfo.level}
                </span>
                {equippedBadge && (
                  <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-xs font-semibold text-teal-600 dark:text-teal-300">
                    {equippedBadge.previewValue}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Target Score:{' '}
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-200">
                  {profile.toeicTargetScore}
                </span>{' '}
                · Overall Mastery:{' '}
                <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                  {overallCompletionPct}%
                </span>
              </p>

              {/* XP Progress Bar */}
              <div className="mt-3 max-w-md">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    Level {levelInfo.level} Progress
                  </span>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                    {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP ({profile.totalXp} total)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all duration-500"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!loginClaimedToday && (
              <button
                type="button"
                onClick={claimDailyLoginReward}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
              >
                <Gift className="h-4 w-4" />
                Claim Day {activeLoginReward.day} (+{activeLoginReward.coins}c)
              </button>
            )}
            <button
              type="button"
              onClick={handleContinueLearning}
              className="inline-flex items-center gap-2.5 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
            >
              <Play className="h-4 w-4 fill-current" />
              CONTINUE LEARNING
            </button>
          </div>
        </div>
      </section>

      {/* Top KPI Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Est. TOEIC Score</span>
            <TrendingUp className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            {toeicEst.total}
            <span className="ml-1 text-xs font-normal text-slate-500">/990</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            L:{toeicEst.listening} · R:{toeicEst.reading} (Est.)
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Daily Streak</span>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            {profile.currentStreak}
            <span className="ml-1 text-xs font-normal text-slate-500">days</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {profile.streakFreezes} streak freeze{profile.streakFreezes === 1 ? '' : 's'} ready
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Daily Study Time</span>
            <Clock className="h-4 w-4 text-teal-500" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            {todayMinutes}
            <span className="ml-1 text-xs font-normal text-slate-500">/ {profile.dailyGoalMinutes}m</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-teal-500"
              style={{ width: `${Math.min(100, Math.round((todayMinutes / Math.max(1, profile.dailyGoalMinutes)) * 100))}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Quest Coins</span>
            <Coins className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            {profile.coins}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quests', { subTab: 'shop' })}
            className="mt-1 text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Open Reward Shop →
          </button>
        </div>

        <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75 lg:col-span-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Review Queue</span>
            <RotateCcw className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            {pendingReviews}
            <span className="ml-1 text-xs font-normal text-slate-500">items</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile', { subTab: 'review' })}
            className="mt-1 text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
          >
            Review Mistakes →
          </button>
        </div>
      </section>

      {/* Skill Mastery Pillars */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Grammar Mastery',
            value: `${masteredLessonIds.length}/${ALL_GRAMMAR_LESSONS.length}`,
            pct: grammarMasteryPct,
            sub: `${stats.grammarAnswered} questions answered`,
            icon: GraduationCap,
            bar: 'bg-indigo-500',
            section: 'grammar' as NavSection,
          },
          {
            label: 'Vocabulary Progress',
            value: `${vocabLearnedCount}/${VOCABULARY_WORDS.length}`,
            pct: vocabProgressPct,
            sub: `${Object.values(vocabProgress).filter((v) => v.status === 'mastered').length} mastered`,
            icon: BookOpen,
            bar: 'bg-teal-500',
            section: 'vocabulary' as NavSection,
          },
          {
            label: 'Listening Performance',
            value: stats.listeningAnswered > 0 ? `${listeningAcc}%` : '—',
            pct: listeningAcc,
            sub: `${stats.listeningCorrect}/${stats.listeningAnswered} correct`,
            icon: Headphones,
            bar: 'bg-sky-500',
            section: 'listening' as NavSection,
          },
          {
            label: 'Reading Performance',
            value: stats.readingAnswered > 0 ? `${readingAcc}%` : '—',
            pct: readingAcc,
            sub: `${stats.readingCorrect}/${stats.readingAnswered} correct`,
            icon: ScrollText,
            bar: 'bg-emerald-500',
            section: 'reading' as NavSection,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.section)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-slate-400 transition group-hover:text-indigo-500" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {card.value}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{card.sub}</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${card.bar} transition-all duration-500`}
                  style={{ width: `${Math.min(100, card.pct)}%` }}
                />
              </div>
            </button>
          );
        })}
      </section>

      {/* Main 2-Column Workspace: Daily Missions + Recommendations & Challenges */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Daily Missions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-indigo-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Daily Missions</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quests')}
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              View All Quests →
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {dailyQuests.map((q) => {
              const prog = getQuestCurrent(q.id);
              const pct = Math.min(100, Math.round((prog.current / q.target) * 100));
              const canClaim = prog.current >= q.target && !prog.claimed;
              return (
                <div
                  key={q.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {q.title}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {Math.min(prog.current, q.target)}/{q.target}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{q.description}</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          prog.claimed ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      +{q.xpReward} XP · +{q.coinReward}c
                    </span>
                    {prog.claimed ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Done
                      </span>
                    ) : canClaim ? (
                      <button
                        type="button"
                        onClick={() => claimQuestReward(q.id)}
                        className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
                      >
                        Claim
                      </button>
                    ) : (
                      <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-500 dark:border-slate-700">
                        Active
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Recommended + Upcoming Challenges */}
        <div className="space-y-4">
          {/* Recommended Next Activity */}
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-5 dark:bg-indigo-950/25">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-4 w-4" /> Recommended Next
            </div>
            <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              {recommended.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {recommended.subtitle}
            </p>
            <button
              type="button"
              onClick={recommended.action}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
            >
              {recommended.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Upcoming Challenges */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-teal-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upcoming Challenges</h3>
            </div>
            <div className="mt-3 space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('mini-games', { subTab: 'quick-battle' })}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-left transition hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center gap-2.5">
                  <Gamepad2 className="h-4 w-4 text-indigo-500" />
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Daily Knowledge Challenge
                    </div>
                    <div className="text-[11px] text-slate-500">Speed + Combo XP Bonus</div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mini-games')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-left transition hover:border-rose-500/40 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center gap-2.5">
                  <Shield className="h-4 w-4 text-rose-500" />
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Boss Battle: {nextBoss.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Reward: +{nextBoss.xpReward} XP · +{nextBoss.coinReward}c
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mock-test')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-left transition hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-teal-500" />
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Weekly Mock Exam Goal
                    </div>
                    <div className="text-[11px] text-slate-500">Full 200-Q or Express 40-Q</div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Activity</h2>
          <button
            type="button"
            onClick={() => onNavigate('profile', { subTab: 'analytics' })}
            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Full Learning Analytics →
          </button>
        </div>

        {recentActivity.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Your learning timeline will populate as soon as you complete a Grammar lesson, Vocabulary session, Mini Game, or TOEIC practice set.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {recentActivity.slice(0, 6).map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {act.title}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {act.subtitle}
                  </div>
                </div>
                {(act.xpEarned > 0 || act.coinsEarned > 0) && (
                  <div className="ml-3 shrink-0 text-right font-mono text-xs font-semibold">
                    {act.xpEarned > 0 && (
                      <div className="text-indigo-600 dark:text-indigo-400">+{act.xpEarned} XP</div>
                    )}
                    {act.coinsEarned > 0 && (
                      <div className="text-amber-600 dark:text-amber-400">+{act.coinsEarned}c</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
