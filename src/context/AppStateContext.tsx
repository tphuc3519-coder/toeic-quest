import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccentTheme,
  AppState,
  AudioHubCategory,
  AudioHubGenre,
  AudioHubState,
  NavSection,
  QuestMetric,
  RecentActivityItem,
  ReviewQuestionItem,
  SavedCustomSong,
  TestAttempt,
  ThemeMode,
  ToeicPart,
  UserProfile,
} from '../types';
import {
  ACHIEVEMENT_DEFINITIONS,
  DAILY_LOGIN_REWARDS,
  QUEST_DEFINITIONS,
  SHOP_ITEMS,
} from '../data/gamificationData';
import {
  addDaysToDateKey,
  diffDateKeys,
  getLevelInfo,
  getLocalDateKey,
  getLocalWeekKey,
  updateSpacedRepetition,
} from '../utils/scoring';
import { audioEngine } from '../utils/audioEngine';

const STORAGE_KEY = 'toeic-quest-state-v1';

export interface ToastNotification {
  id: string;
  title: string;
  description?: string;
  tone: 'indigo' | 'emerald' | 'amber' | 'rose';
}

export interface LevelUpEvent {
  newLevel: number;
  previousLevel: number;
}

function createDefaultAudioHub(): AudioHubState {
  return {
    dailyTargetMinutes: 30,
    dailySecondsByDate: {},
    dailySongTarget: 5,
    dailySongsByDate: {},
    dailySongGoalRewardedDates: [],
    savedCustomSongs: [],
    preferredGenres: ['comedy', 'horror', 'music'],
    completedItemIds: [],
    favoriteItemIds: [],
    totalSecondsListened: 0,
    lastPlayedItemId: null,
    dailyGoalRewardedDates: [],
    recentHistory: [],
    currentlyPlayingTitle: null,
    isCurrentlyPlaying: false,
  };
}

function createInitialState(): AppState {
  const today = getLocalDateKey();
  return {
    profile: {
      id: 'local-demo-user',
      username: 'Alex Nguyen',
      email: 'alex.learner@toeicquest.app',
      avatarId: 'av-indigo',
      frameId: 'frame-default',
      accessoryId: null,
      badgeId: null,
      accentTheme: 'indigo',
      themeMode: 'dark',
      level: 1,
      totalXp: 0,
      weeklyXp: 0,
      monthlyXp: 0,
      coins: 120,
      currentStreak: 1,
      longestStreak: 1,
      streakFreezes: 1,
      lastStudyDate: today,
      lastLoginRewardDate: null,
      loginRewardDay: 1,
      toeicTargetScore: 800,
      dailyGoalMinutes: 20,
      createdAt: new Date().toISOString(),
    },
    masteredLessonIds: [],
    completedLessonPracticeIds: [],
    rewardedQuestionIds: [],
    vocabProgress: {},
    questProgress: {},
    unlockedAchievementIds: [],
    ownedShopItemIds: ['frame-default', 'theme-indigo'],
    transactions: [
      {
        id: 'tx-welcome',
        type: 'earn',
        amount: 120,
        reason: 'Welcome Starter Coins',
        timestamp: new Date().toISOString(),
      },
    ],
    testAttempts: [],
    reviewQuestions: {},
    dailyLogs: {
      [today]: {
        date: today,
        studyMinutes: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        xpEarned: 0,
        vocabLearned: 0,
        gamesPlayed: 0,
      },
    },
    recentActivity: [],
    highScores: {},
    defeatedBossIds: [],
    stats: {
      totalStudyMinutes: 0,
      totalQuestionsAnswered: 0,
      totalCorrectAnswers: 0,
      listeningAnswered: 0,
      listeningCorrect: 0,
      readingAnswered: 0,
      readingCorrect: 0,
      grammarAnswered: 0,
      grammarCorrect: 0,
      fastCorrectAnswers: 0,
      perfectQuizzesCount: 0,
      miniGamesPlayed: 0,
      quickBattlesCompleted: 0,
      dailyChallengesCompleted: 0,
      lastDailyChallengeDate: null,
      topicAccuracy: {},
    },
    lastVisitedSection: 'home',
    lastLessonId: 'tense-present-simple',
    audioHub: createDefaultAudioHub(),
  };
}

function hydrateState(): AppState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const merged: AppState = {
      ...fallback,
      ...parsed,
      profile: { ...fallback.profile, ...(parsed.profile ?? {}) },
      stats: { ...fallback.stats, ...(parsed.stats ?? {}) },
      audioHub: { ...createDefaultAudioHub(), ...(parsed.audioHub ?? {}) },
    };

    // Update streak based on local date difference (using streak freeze if missed 1 day)
    const today = getLocalDateKey();
    const last = merged.profile.lastStudyDate;
    if (last && last !== today) {
      const gap = diffDateKeys(last, today);
      if (gap === 1) {
        merged.profile.currentStreak += 1;
        merged.profile.longestStreak = Math.max(merged.profile.longestStreak, merged.profile.currentStreak);
        merged.profile.lastStudyDate = today;
      } else if (gap === 2 && merged.profile.streakFreezes > 0) {
        merged.profile.streakFreezes -= 1;
        merged.profile.currentStreak += 1;
        merged.profile.longestStreak = Math.max(merged.profile.longestStreak, merged.profile.currentStreak);
        merged.profile.lastStudyDate = today;
      } else if (gap > 1) {
        merged.profile.currentStreak = 1;
        merged.profile.lastStudyDate = today;
      }
    }

    // Ensure today's log exists
    if (!merged.dailyLogs[today]) {
      merged.dailyLogs[today] = {
        date: today,
        studyMinutes: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        xpEarned: 0,
        vocabLearned: 0,
        gamesPlayed: 0,
      };
    }

    return merged;
  } catch {
    return fallback;
  }
}

export interface RecordAnswerInput {
  questionId: string;
  source: 'grammar' | 'listening' | 'reading' | 'mock-test';
  part?: ToeicPart;
  lessonId?: string;
  topicTag: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number;
  explanationVi: string;
  responseTimeSeconds?: number;
  baseXp?: number;
  baseCoins?: number;
}

export interface AppStateContextValue {
  state: AppState;
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  levelUpEvent: LevelUpEvent | null;
  dismissLevelUp: () => void;
  pushToast: (title: string, description?: string, tone?: ToastNotification['tone']) => void;
  setLastVisited: (section: NavSection, lessonId?: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setAccentTheme: (accent: AccentTheme) => void;
  claimDailyLoginReward: () => { ok: boolean; xp: number; coins: number };
  recordAnswer: (input: RecordAnswerInput) => { awardedXp: number; awardedCoins: number; isRepeat: boolean };
  completeGrammarPractice: (lessonId: string, lessonTitle: string, correct: number, total: number) => void;
  completeGrammarMastery: (lessonId: string, lessonTitle: string, correct: number, total: number, xpReward: number, coinReward: number) => boolean;
  reviewVocabWord: (wordId: string, quality: 1 | 2 | 3 | 4) => void;
  toggleVocabFavorite: (wordId: string) => void;
  toggleVocabDifficult: (wordId: string) => void;
  completePracticeSession: (params: {
    part?: ToeicPart;
    section: 'listening' | 'reading';
    title: string;
    correct: number;
    total: number;
    xpEarned: number;
    coinsEarned: number;
  }) => void;
  recordMockTestAttempt: (attempt: TestAttempt, reviewItems: ReviewQuestionItem[]) => void;
  recordMiniGameResult: (params: {
    gameMode: string;
    title: string;
    score: number;
    correct: number;
    total: number;
    xpEarned: number;
    coinsEarned: number;
    bossDefeatedId?: string;
    isQuickBattle?: boolean;
    isDailyChallenge?: boolean;
    alreadyCountedAnswers?: boolean;
  }) => void;
  logFeatureActivity: (params: {
    type: RecentActivityItem['type'];
    title: string;
    subtitle?: string;
  }) => void;
  claimQuestReward: (questId: string) => void;
  buyShopItem: (itemId: string) => { ok: boolean; message: string };
  equipShopItem: (itemId: string) => void;
  markQuestionForReview: (item: Omit<ReviewQuestionItem, 'addedAt' | 'wrongCount' | 'nextReviewDate' | 'resolved'>) => void;
  resolveReviewQuestion: (questionId: string) => void;
  replaceFullState: (nextState: AppState) => void;
  resetDemoProgress: () => void;
  getQuestCurrent: (questId: string) => { current: number; claimed: boolean };
  getAchievementProgress: (achievementId: string) => number;
  recordAudioListeningSeconds: (params: {
    itemId: string;
    title: string;
    category: AudioHubCategory;
    genre: AudioHubGenre;
    seconds: number;
    videoId?: string;
    channel?: string;
    duration?: string;
    thumbnail?: string;
  }) => void;
  completeAudioHubItem: (params: {
    itemId: string;
    title: string;
    category: AudioHubCategory;
    xpReward: number;
    coinReward: number;
  }) => void;
  toggleAudioPreferredGenre: (genre: AudioHubGenre) => void;
  toggleAudioFavorite: (itemId: string) => void;
  recordDailySongPlayed: (params: {
    songKey: string;
    title: string;
    videoId?: string;
    channel?: string;
    duration?: string;
    thumbnail?: string;
  }) => void;
  setAudioNowPlaying: (title: string | null, isPlaying: boolean) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => hydrateState());
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [levelUpEvent, setLevelUpEvent] = useState<LevelUpEvent | null>(null);
  const prevLevelRef = useRef<number>(state.profile.level);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastNotification['tone'] = 'indigo') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissLevelUp = useCallback(() => setLevelUpEvent(null), []);

  // Persist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Apply Dark/Light theme and Accent theme to document root
  useEffect(() => {
    const html = document.documentElement;
    if (state.profile.themeMode === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    html.setAttribute('data-accent', state.profile.accentTheme);
  }, [state.profile.themeMode, state.profile.accentTheme]);

  // Detect level-ups
  useEffect(() => {
    if (state.profile.level > prevLevelRef.current) {
      setLevelUpEvent({
        previousLevel: prevLevelRef.current,
        newLevel: state.profile.level,
      });
      audioEngine.playSoundEffect('levelup');
    }
    prevLevelRef.current = state.profile.level;
  }, [state.profile.level]);

  // Active study time tracker (every 60s when tab is visible)
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const today = getLocalDateKey();
      const weekKey = getLocalWeekKey();
      setState((prev) => {
        const todayLog = prev.dailyLogs[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          xpEarned: 0,
          vocabLearned: 0,
          gamesPlayed: 0,
        };
        const nextQuests = { ...prev.questProgress };
        for (const q of QUEST_DEFINITIONS) {
          if (q.metric === 'study_minutes') {
            const pk = q.period === 'daily' ? today : weekKey;
            const existing = nextQuests[q.id];
            const cur = existing && existing.periodKey === pk ? existing.current : 0;
            const claimed = existing && existing.periodKey === pk ? existing.claimed : false;
            nextQuests[q.id] = { questId: q.id, current: cur + 1, claimed, periodKey: pk };
          }
        }
        return {
          ...prev,
          stats: {
            ...prev.stats,
            totalStudyMinutes: prev.stats.totalStudyMinutes + 1,
          },
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: { ...todayLog, studyMinutes: todayLog.studyMinutes + 1 },
          },
          questProgress: nextQuests,
        };
      });
    }, 60000);
    return () => window.clearInterval(interval);
  }, []);

  // Helper: increment quest metrics + evaluate achievements on mutated draft
  const applyRewardsAndQuests = useCallback(
    (
      prev: AppState,
      opts: {
        xp?: number;
        coins?: number;
        reason?: string;
        activity?: Omit<RecentActivityItem, 'id' | 'timestamp'>;
        questIncrements?: Partial<Record<QuestMetric, number>>;
      }
    ): { next: AppState; newlyUnlocked: string[] } => {
      const today = getLocalDateKey();
      const weekKey = getLocalWeekKey();
      const xpGain = Math.max(0, Math.round(opts.xp ?? 0));
      const coinGain = Math.max(0, Math.round(opts.coins ?? 0));

      const nextTotalXp = prev.profile.totalXp + xpGain;
      const lvl = getLevelInfo(nextTotalXp);

      const nextProfile: UserProfile = {
        ...prev.profile,
        totalXp: nextTotalXp,
        weeklyXp: prev.profile.weeklyXp + xpGain,
        monthlyXp: prev.profile.monthlyXp + xpGain,
        level: lvl.level,
        coins: prev.profile.coins + coinGain,
        lastStudyDate: today,
      };

      const todayLog = prev.dailyLogs[today] ?? {
        date: today,
        studyMinutes: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        xpEarned: 0,
        vocabLearned: 0,
        gamesPlayed: 0,
      };

      const nextDailyLogs = {
        ...prev.dailyLogs,
        [today]: {
          ...todayLog,
          xpEarned: todayLog.xpEarned + xpGain,
        },
      };

      const nextQuests = { ...prev.questProgress };
      if (opts.questIncrements) {
        for (const q of QUEST_DEFINITIONS) {
          const delta = opts.questIncrements[q.metric];
          if (!delta) continue;
          const pk = q.period === 'daily' ? today : weekKey;
          const existing = nextQuests[q.id];
          const cur = existing && existing.periodKey === pk ? existing.current : 0;
          const claimed = existing && existing.periodKey === pk ? existing.claimed : false;
          nextQuests[q.id] = {
            questId: q.id,
            current: cur + delta,
            claimed,
            periodKey: pk,
          };
        }
      }

      const nextTransactions =
        coinGain > 0 && opts.reason
          ? [
              {
                id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                type: 'earn' as const,
                amount: coinGain,
                reason: opts.reason,
                timestamp: new Date().toISOString(),
              },
              ...prev.transactions,
            ].slice(0, 60)
          : prev.transactions;

      const nextRecent = opts.activity
        ? [
            {
              ...opts.activity,
              id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: new Date().toISOString(),
            },
            ...prev.recentActivity,
          ].slice(0, 30)
        : prev.recentActivity;

      let nextState: AppState = {
        ...prev,
        profile: nextProfile,
        dailyLogs: nextDailyLogs,
        questProgress: nextQuests,
        transactions: nextTransactions,
        recentActivity: nextRecent,
      };

      // Check Achievements
      const newlyUnlocked: string[] = [];
      const computeProgress = (id: string, st: AppState): number => {
        switch (id) {
          case 'first-steps':
            return st.masteredLessonIds.length;
          case 'grammar-explorer':
            return st.masteredLessonIds.length;
          case 'word-collector':
            return Object.keys(st.vocabProgress).length;
          case 'listening-master':
            return st.stats.listeningAnswered >= 10
              ? Math.round((st.stats.listeningCorrect / st.stats.listeningAnswered) * 100)
              : 0;
          case 'reading-master':
            return st.stats.readingAnswered >= 10
              ? Math.round((st.stats.readingCorrect / st.stats.readingAnswered) * 100)
              : 0;
          case 'speed-demon':
            return st.stats.fastCorrectAnswers;
          case 'seven-day-warrior':
            return st.profile.longestStreak;
          case 'toeic-challenger':
            return st.testAttempts.filter((a) => a.mode === 'full').length;
          case 'perfect-run':
            return st.stats.perfectQuizzesCount;
          case 'boss-slayer':
            return st.defeatedBossIds.length;
          default:
            return 0;
        }
      };

      let bonusXp = 0;
      let bonusCoins = 0;
      const unlockedSet = new Set(nextState.unlockedAchievementIds);
      for (const ach of ACHIEVEMENT_DEFINITIONS) {
        if (unlockedSet.has(ach.id)) continue;
        if (computeProgress(ach.id, nextState) >= ach.target) {
          unlockedSet.add(ach.id);
          newlyUnlocked.push(ach.title);
          bonusXp += ach.xpReward;
          bonusCoins += ach.coinReward;
        }
      }

      if (newlyUnlocked.length > 0) {
        const finalXp = nextState.profile.totalXp + bonusXp;
        nextState = {
          ...nextState,
          unlockedAchievementIds: Array.from(unlockedSet),
          profile: {
            ...nextState.profile,
            totalXp: finalXp,
            weeklyXp: nextState.profile.weeklyXp + bonusXp,
            monthlyXp: nextState.profile.monthlyXp + bonusXp,
            level: getLevelInfo(finalXp).level,
            coins: nextState.profile.coins + bonusCoins,
          },
          recentActivity: [
            {
              id: `ach-${Date.now()}`,
              type: 'achievement' as const,
              title: `Achievement Unlocked: ${newlyUnlocked[0]}`,
              subtitle: `+${bonusXp} XP · +${bonusCoins} Coins`,
              xpEarned: bonusXp,
              coinsEarned: bonusCoins,
              timestamp: new Date().toISOString(),
            },
            ...nextState.recentActivity,
          ].slice(0, 30),
        };
      }

      return { next: nextState, newlyUnlocked };
    },
    []
  );

  const setLastVisited = useCallback((section: NavSection, lessonId?: string) => {
    setState((prev) => ({
      ...prev,
      lastVisitedSection: section,
      lastLessonId: lessonId ?? prev.lastLessonId,
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, themeMode: mode } }));
  }, []);

  const setAccentTheme = useCallback((accent: AccentTheme) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, accentTheme: accent } }));
  }, []);

  const claimDailyLoginReward = useCallback((): { ok: boolean; xp: number; coins: number } => {
    const today = getLocalDateKey();
    if (state.profile.lastLoginRewardDate === today) {
      return { ok: false, xp: 0, coins: 0 };
    }
    const dayIdx = ((state.profile.loginRewardDay - 1) % 7);
    const reward = DAILY_LOGIN_REWARDS[dayIdx];
    const nextDay = (state.profile.loginRewardDay % 7) + 1;

    setState((prev) => {
      if (prev.profile.lastLoginRewardDate === today) return prev;
      const withLogin: AppState = {
        ...prev,
        profile: {
          ...prev.profile,
          lastLoginRewardDate: today,
          loginRewardDay: nextDay,
          streakFreezes: prev.profile.streakFreezes + (reward.bonusFreeze ?? 0),
        },
      };
      const { next } = applyRewardsAndQuests(withLogin, {
        xp: reward.xp,
        coins: reward.coins,
        reason: `Daily Login Reward (Day ${reward.day})`,
        activity: {
          type: 'quest',
          title: `Claimed ${reward.label}`,
          subtitle: `Daily check-in reward (+${reward.xp} XP, +${reward.coins} Coins)`,
          xpEarned: reward.xp,
          coinsEarned: reward.coins,
        },
      });
      return next;
    });

    pushToast(`Day ${reward.day} Reward Claimed!`, `+${reward.xp} XP · +${reward.coins} Coins`, 'amber');
    return { ok: true, xp: reward.xp, coins: reward.coins };
  }, [applyRewardsAndQuests, pushToast, state.profile.lastLoginRewardDate, state.profile.loginRewardDay]);

  const recordAnswer = useCallback(
    (input: RecordAnswerInput): { awardedXp: number; awardedCoins: number; isRepeat: boolean } => {
      const isCorrect = input.selectedIndex === input.correctIndex;
      const isRepeat = state.rewardedQuestionIds.includes(input.questionId);
      const baseXp = input.baseXp ?? 12;
      const baseCoins = input.baseCoins ?? 4;
      // Anti-farming: full XP only on first-time correct answer
      const awardedXp = isCorrect ? (isRepeat ? 0 : baseXp) : 0;
      const awardedCoins = isCorrect ? (isRepeat ? 0 : baseCoins) : 0;

      const today = getLocalDateKey();

      setState((prev) => {
        const alreadyRewarded = prev.rewardedQuestionIds.includes(input.questionId);
        const xpNow = isCorrect && !alreadyRewarded ? baseXp : 0;
        const coinsNow = isCorrect && !alreadyRewarded ? baseCoins : 0;

        const nextStats = { ...prev.stats };
        nextStats.totalQuestionsAnswered += 1;
        if (isCorrect) nextStats.totalCorrectAnswers += 1;
        if (input.source === 'grammar') {
          nextStats.grammarAnswered += 1;
          if (isCorrect) nextStats.grammarCorrect += 1;
        } else if (input.source === 'listening') {
          nextStats.listeningAnswered += 1;
          if (isCorrect) nextStats.listeningCorrect += 1;
        } else if (input.source === 'reading') {
          nextStats.readingAnswered += 1;
          if (isCorrect) nextStats.readingCorrect += 1;
        }
        if (isCorrect && input.responseTimeSeconds !== undefined && input.responseTimeSeconds <= 5) {
          nextStats.fastCorrectAnswers += 1;
        }

        const prevTopic = nextStats.topicAccuracy[input.topicTag] ?? { answered: 0, correct: 0 };
        nextStats.topicAccuracy = {
          ...nextStats.topicAccuracy,
          [input.topicTag]: {
            answered: prevTopic.answered + 1,
            correct: prevTopic.correct + (isCorrect ? 1 : 0),
          },
        };

        const todayLog = prev.dailyLogs[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          xpEarned: 0,
          vocabLearned: 0,
          gamesPlayed: 0,
        };

        const nextReview = { ...prev.reviewQuestions };
        if (!isCorrect) {
          const existing = nextReview[input.questionId];
          nextReview[input.questionId] = {
            questionId: input.questionId,
            source: input.source,
            part: input.part,
            lessonId: input.lessonId,
            topicTag: input.topicTag,
            prompt: input.prompt,
            options: input.options,
            correctIndex: input.correctIndex,
            lastWrongIndex: input.selectedIndex,
            explanationVi: input.explanationVi,
            reason: 'incorrect',
            addedAt: existing?.addedAt ?? new Date().toISOString(),
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            nextReviewDate: today,
            resolved: false,
          };
        } else if (nextReview[input.questionId]) {
          nextReview[input.questionId] = {
            ...nextReview[input.questionId],
            resolved: true,
            nextReviewDate: addDaysToDateKey(today, 4),
          };
        }

        const draft: AppState = {
          ...prev,
          rewardedQuestionIds:
            isCorrect && !alreadyRewarded
              ? [...prev.rewardedQuestionIds, input.questionId]
              : prev.rewardedQuestionIds,
          reviewQuestions: nextReview,
          stats: nextStats,
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              ...todayLog,
              questionsAnswered: todayLog.questionsAnswered + 1,
              correctAnswers: todayLog.correctAnswers + (isCorrect ? 1 : 0),
            },
          },
        };

        const questIncrements: Partial<Record<QuestMetric, number>> = {};
        if (input.source === 'grammar') questIncrements.grammar_questions = 1;

        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp: xpNow,
          coins: coinsNow,
          questIncrements,
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });

      return { awardedXp, awardedCoins, isRepeat };
    },
    [applyRewardsAndQuests, pushToast, state.rewardedQuestionIds]
  );

  const completeGrammarPractice = useCallback(
    (lessonId: string, lessonTitle: string, correct: number, total: number) => {
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      setState((prev) => {
        const firstTime = !prev.completedLessonPracticeIds.includes(lessonId);
        const xp = firstTime ? 30 : 0;
        const coins = firstTime ? 12 : 0;
        const nextStats = {
          ...prev.stats,
          perfectQuizzesCount: prev.stats.perfectQuizzesCount + (total >= 2 && correct === total ? 1 : 0),
        };
        const draft: AppState = {
          ...prev,
          completedLessonPracticeIds: firstTime
            ? [...prev.completedLessonPracticeIds, lessonId]
            : prev.completedLessonPracticeIds,
          stats: nextStats,
        };
        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp,
          coins,
          reason: firstTime ? `Grammar Practice: ${lessonTitle}` : undefined,
          activity: {
            type: 'lesson',
            title: `Practiced ${lessonTitle}`,
            subtitle: `Accuracy ${accuracy}% (${correct}/${total})${firstTime ? '' : ' · Review'}`,
            xpEarned: xp,
            coinsEarned: coins,
          },
          questIncrements: {
            high_accuracy_quiz: accuracy >= 80 ? 1 : 0,
          },
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
    },
    [applyRewardsAndQuests, pushToast]
  );

  const completeGrammarMastery = useCallback(
    (
      lessonId: string,
      lessonTitle: string,
      correct: number,
      total: number,
      xpReward: number,
      coinReward: number
    ): boolean => {
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const passed = accuracy >= 70;
      setState((prev) => {
        const alreadyMastered = prev.masteredLessonIds.includes(lessonId);
        const xp = passed && !alreadyMastered ? xpReward : 0;
        const coins = passed && !alreadyMastered ? coinReward : 0;
        const draft: AppState = {
          ...prev,
          masteredLessonIds:
            passed && !alreadyMastered ? [...prev.masteredLessonIds, lessonId] : prev.masteredLessonIds,
          stats: {
            ...prev.stats,
            perfectQuizzesCount: prev.stats.perfectQuizzesCount + (total > 0 && correct === total ? 1 : 0),
          },
        };
        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp,
          coins,
          reason: xp > 0 ? `Mastered Lesson: ${lessonTitle}` : undefined,
          activity: {
            type: 'lesson',
            title: passed ? `Mastered ${lessonTitle}` : `Mastery Attempt: ${lessonTitle}`,
            subtitle: `Score ${accuracy}% (${correct}/${total})`,
            xpEarned: xp,
            coinsEarned: coins,
          },
          questIncrements: {
            high_accuracy_quiz: accuracy >= 80 ? 1 : 0,
          },
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
      if (passed) {
        pushToast(`Lesson Mastered: ${lessonTitle}`, `Accuracy ${accuracy}%`, 'emerald');
      }
      return passed;
    },
    [applyRewardsAndQuests, pushToast]
  );

  const reviewVocabWord = useCallback(
    (wordId: string, quality: 1 | 2 | 3 | 4) => {
      const today = getLocalDateKey();
      setState((prev) => {
        const existing = prev.vocabProgress[wordId];
        const isFirstLearn = !existing;
        const updated = updateSpacedRepetition(existing, wordId, quality);
        const xp = isFirstLearn ? 10 : existing.nextReviewDate <= today ? 6 : 0;
        const coins = isFirstLearn ? 4 : existing.nextReviewDate <= today ? 2 : 0;

        const todayLog = prev.dailyLogs[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          xpEarned: 0,
          vocabLearned: 0,
          gamesPlayed: 0,
        };

        const draft: AppState = {
          ...prev,
          vocabProgress: {
            ...prev.vocabProgress,
            [wordId]: updated,
          },
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              ...todayLog,
              vocabLearned: todayLog.vocabLearned + (xp > 0 ? 1 : 0),
            },
          },
        };
        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp,
          coins,
          questIncrements: xp > 0 ? { vocab_learned: 1 } : undefined,
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
    },
    [applyRewardsAndQuests, pushToast]
  );

  const toggleVocabFavorite = useCallback((wordId: string) => {
    const today = getLocalDateKey();
    setState((prev) => {
      const existing = prev.vocabProgress[wordId] ?? {
        wordId,
        repetitions: 0,
        intervalDays: 0,
        easeFactor: 2.5,
        nextReviewDate: today,
        status: 'new' as const,
        isFavorite: false,
        isDifficult: false,
        wrongCount: 0,
        correctCount: 0,
        lastReviewedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        vocabProgress: {
          ...prev.vocabProgress,
          [wordId]: { ...existing, isFavorite: !existing.isFavorite },
        },
      };
    });
  }, []);

  const toggleVocabDifficult = useCallback((wordId: string) => {
    const today = getLocalDateKey();
    setState((prev) => {
      const existing = prev.vocabProgress[wordId] ?? {
        wordId,
        repetitions: 0,
        intervalDays: 0,
        easeFactor: 2.5,
        nextReviewDate: today,
        status: 'new' as const,
        isFavorite: false,
        isDifficult: false,
        wrongCount: 0,
        correctCount: 0,
        lastReviewedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        vocabProgress: {
          ...prev.vocabProgress,
          [wordId]: { ...existing, isDifficult: !existing.isDifficult },
        },
      };
    });
  }, []);

  const completePracticeSession = useCallback(
    (params: {
      part?: ToeicPart;
      section: 'listening' | 'reading';
      title: string;
      correct: number;
      total: number;
      xpEarned: number;
      coinsEarned: number;
    }) => {
      const accuracy = params.total > 0 ? Math.round((params.correct / params.total) * 100) : 0;
      setState((prev) => {
        const draft: AppState = {
          ...prev,
          stats: {
            ...prev.stats,
            perfectQuizzesCount:
              prev.stats.perfectQuizzesCount + (params.total >= 3 && params.correct === params.total ? 1 : 0),
          },
        };
        const questIncrements: Partial<Record<QuestMetric, number>> = {
          practice_sessions: 1,
          high_accuracy_quiz: accuracy >= 80 ? 1 : 0,
        };
        if (params.part === 2) questIncrements.listening_part2 = 1;
        if (params.part === 5) questIncrements.reading_part5 = 1;

        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp: params.xpEarned,
          coins: params.coinsEarned,
          reason: `Completed ${params.title}`,
          activity: {
            type: params.section,
            title: params.title,
            subtitle: `Score ${params.correct}/${params.total} (${accuracy}%)`,
            xpEarned: params.xpEarned,
            coinsEarned: params.coinsEarned,
          },
          questIncrements,
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
    },
    [applyRewardsAndQuests, pushToast]
  );

  const recordMockTestAttempt = useCallback(
    (attempt: TestAttempt, reviewItems: ReviewQuestionItem[]) => {
      const xpEarned = attempt.mode === 'full' ? 350 : 140;
      const coinsEarned = attempt.mode === 'full' ? 180 : 70;
      const today = getLocalDateKey();

      setState((prev) => {
        const nextReview = { ...prev.reviewQuestions };
        for (const item of reviewItems) {
          const existing = nextReview[item.questionId];
          nextReview[item.questionId] = {
            ...item,
            wrongCount: (existing?.wrongCount ?? 0) + (item.reason === 'incorrect' ? 1 : 0),
          };
        }

        // Update listening/reading stats from partBreakdown
        let lCorrect = 0;
        let lTotal = 0;
        let rCorrect = 0;
        let rTotal = 0;
        for (const pb of attempt.partBreakdown) {
          if (pb.part <= 4) {
            lCorrect += pb.correct;
            lTotal += pb.total;
          } else {
            rCorrect += pb.correct;
            rTotal += pb.total;
          }
        }

        const todayLog = prev.dailyLogs[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          xpEarned: 0,
          vocabLearned: 0,
          gamesPlayed: 0,
        };

        const draft: AppState = {
          ...prev,
          testAttempts: [attempt, ...prev.testAttempts].slice(0, 20),
          reviewQuestions: nextReview,
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              ...todayLog,
              questionsAnswered: todayLog.questionsAnswered + attempt.totalQuestions,
              correctAnswers: todayLog.correctAnswers + attempt.correctCount,
            },
          },
          stats: {
            ...prev.stats,
            totalQuestionsAnswered: prev.stats.totalQuestionsAnswered + attempt.totalQuestions,
            totalCorrectAnswers: prev.stats.totalCorrectAnswers + attempt.correctCount,
            listeningAnswered: prev.stats.listeningAnswered + lTotal,
            listeningCorrect: prev.stats.listeningCorrect + lCorrect,
            readingAnswered: prev.stats.readingAnswered + rTotal,
            readingCorrect: prev.stats.readingCorrect + rCorrect,
          },
        };

        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp: xpEarned,
          coins: coinsEarned,
          reason: `Completed ${attempt.testTitle}`,
          activity: {
            type: 'mock-test',
            title: attempt.testTitle,
            subtitle: `Est. ${attempt.estimatedTotalScore} (L:${attempt.estimatedListeningScore} · R:${attempt.estimatedReadingScore})`,
            xpEarned,
            coinsEarned,
          },
          questIncrements: {
            mock_tests: 1,
            practice_sessions: 1,
          },
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
      pushToast('Mock Test Completed!', `Estimated Score: ${attempt.estimatedTotalScore} · +${xpEarned} XP`, 'indigo');
    },
    [applyRewardsAndQuests, pushToast]
  );

  const recordMiniGameResult = useCallback(
    (params: {
      gameMode: string;
      title: string;
      score: number;
      correct: number;
      total: number;
      xpEarned: number;
      coinsEarned: number;
      bossDefeatedId?: string;
      isQuickBattle?: boolean;
      isDailyChallenge?: boolean;
      alreadyCountedAnswers?: boolean;
    }) => {
      const today = getLocalDateKey();
      const accuracy = params.total > 0 ? Math.round((params.correct / params.total) * 100) : 0;

      setState((prev) => {
        const prevHigh = prev.highScores[params.gameMode] ?? 0;
        const todayLog = prev.dailyLogs[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          xpEarned: 0,
          vocabLearned: 0,
          gamesPlayed: 0,
        };

        const defeatedSet = new Set(prev.defeatedBossIds);
        if (params.bossDefeatedId) defeatedSet.add(params.bossDefeatedId);

        const isNewDailyChallenge =
          params.isDailyChallenge && prev.stats.lastDailyChallengeDate !== today;
        const addQ = params.alreadyCountedAnswers ? 0 : Math.max(0, params.total);
        const addCorrect = params.alreadyCountedAnswers ? 0 : Math.max(0, params.correct);

        const draft: AppState = {
          ...prev,
          highScores: {
            ...prev.highScores,
            [params.gameMode]: Math.max(prevHigh, params.score),
          },
          defeatedBossIds: Array.from(defeatedSet),
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              ...todayLog,
              gamesPlayed: todayLog.gamesPlayed + 1,
              questionsAnswered: todayLog.questionsAnswered + addQ,
              correctAnswers: todayLog.correctAnswers + addCorrect,
            },
          },
          stats: {
            ...prev.stats,
            totalQuestionsAnswered: prev.stats.totalQuestionsAnswered + addQ,
            totalCorrectAnswers: prev.stats.totalCorrectAnswers + addCorrect,
            miniGamesPlayed: prev.stats.miniGamesPlayed + 1,
            quickBattlesCompleted: prev.stats.quickBattlesCompleted + (params.isQuickBattle ? 1 : 0),
            dailyChallengesCompleted: prev.stats.dailyChallengesCompleted + (isNewDailyChallenge ? 1 : 0),
            lastDailyChallengeDate: isNewDailyChallenge ? today : prev.stats.lastDailyChallengeDate,
            perfectQuizzesCount:
              prev.stats.perfectQuizzesCount + (params.total >= 5 && params.correct === params.total ? 1 : 0),
          },
        };

        const { next, newlyUnlocked } = applyRewardsAndQuests(draft, {
          xp: params.xpEarned,
          coins: params.coinsEarned,
          reason: `Mini Game: ${params.title}`,
          activity: {
            type: 'mini-game',
            title: params.title,
            subtitle: `Score ${params.score} · ${params.correct}/${params.total} correct`,
            xpEarned: params.xpEarned,
            coinsEarned: params.coinsEarned,
          },
          questIncrements: {
            mini_games_played: 1,
            quick_battles: params.isQuickBattle ? 1 : 0,
            high_accuracy_quiz: accuracy >= 80 && params.total >= 3 ? 1 : 0,
          },
        });
        if (newlyUnlocked.length > 0) {
          pushToast('Achievement Unlocked!', newlyUnlocked.join(', '), 'emerald');
        }
        return next;
      });
    },
    [applyRewardsAndQuests, pushToast]
  );

  const getQuestCurrent = useCallback(
    (questId: string): { current: number; claimed: boolean } => {
      const def = QUEST_DEFINITIONS.find((q) => q.id === questId);
      if (!def) return { current: 0, claimed: false };
      const pk = def.period === 'daily' ? getLocalDateKey() : getLocalWeekKey();
      const entry = state.questProgress[questId];
      if (!entry || entry.periodKey !== pk) return { current: 0, claimed: false };
      return { current: entry.current, claimed: entry.claimed };
    },
    [state.questProgress]
  );

  const claimQuestReward = useCallback(
    (questId: string) => {
      const def = QUEST_DEFINITIONS.find((q) => q.id === questId);
      if (!def) return;
      const pk = def.period === 'daily' ? getLocalDateKey() : getLocalWeekKey();
      const entry = state.questProgress[questId];
      if (!entry || entry.periodKey !== pk || entry.claimed || entry.current < def.target) return;

      setState((prev) => {
        const draft: AppState = {
          ...prev,
          questProgress: {
            ...prev.questProgress,
            [questId]: { ...entry, claimed: true },
          },
        };
        const { next } = applyRewardsAndQuests(draft, {
          xp: def.xpReward,
          coins: def.coinReward,
          reason: `Quest Reward: ${def.title}`,
          activity: {
            type: 'quest',
            title: `Completed Quest: ${def.title}`,
            subtitle: `+${def.xpReward} XP · +${def.coinReward} Coins`,
            xpEarned: def.xpReward,
            coinsEarned: def.coinReward,
          },
        });
        return next;
      });
      pushToast(`Quest Claimed: ${def.title}`, `+${def.xpReward} XP · +${def.coinReward} Coins`, 'amber');
    },
    [applyRewardsAndQuests, pushToast, state.questProgress]
  );

  const buyShopItem = useCallback(
    (itemId: string): { ok: boolean; message: string } => {
      const item = SHOP_ITEMS.find((s) => s.id === itemId);
      if (!item) return { ok: false, message: 'Item not found.' };
      if (item.category !== 'powerup' && state.ownedShopItemIds.includes(itemId)) {
        return { ok: false, message: 'You already own this item.' };
      }
      if (state.profile.coins < item.price) {
        return { ok: false, message: `Need ${item.price - state.profile.coins} more coins.` };
      }

      setState((prev) => {
        const nextOwned =
          item.category === 'powerup'
            ? prev.ownedShopItemIds
            : Array.from(new Set([...prev.ownedShopItemIds, itemId]));

        const nextProfile = {
          ...prev.profile,
          coins: prev.profile.coins - item.price,
          streakFreezes:
            item.id === 'powerup-streak-freeze'
              ? prev.profile.streakFreezes + 1
              : prev.profile.streakFreezes,
        };

        return {
          ...prev,
          profile: nextProfile,
          ownedShopItemIds: nextOwned,
          transactions: [
            {
              id: `tx-buy-${Date.now()}`,
              type: 'spend' as const,
              amount: item.price,
              reason: `Purchased ${item.name}`,
              timestamp: new Date().toISOString(),
            },
            ...prev.transactions,
          ].slice(0, 60),
          recentActivity: [
            {
              id: `shop-${Date.now()}`,
              type: 'shop' as const,
              title: `Unlocked ${item.name}`,
              subtitle: `Spent ${item.price} Coins`,
              xpEarned: 0,
              coinsEarned: 0,
              timestamp: new Date().toISOString(),
            },
            ...prev.recentActivity,
          ].slice(0, 30),
        };
      });
      pushToast(`Purchased ${item.name}!`, `Spent ${item.price} Coins`, 'emerald');
      return { ok: true, message: `Purchased ${item.name}!` };
    },
    [pushToast, state.ownedShopItemIds, state.profile.coins]
  );

  const equipShopItem = useCallback(
    (itemId: string) => {
      const item = SHOP_ITEMS.find((s) => s.id === itemId);
      if (!item || !state.ownedShopItemIds.includes(itemId)) return;
      setState((prev) => {
        const p = { ...prev.profile };
        if (item.category === 'frame') p.frameId = item.id;
        if (item.category === 'accessory') p.accessoryId = p.accessoryId === item.id ? null : item.id;
        if (item.category === 'badge') p.badgeId = p.badgeId === item.id ? null : item.id;
        if (item.category === 'theme') p.accentTheme = item.previewValue as AccentTheme;
        return { ...prev, profile: p };
      });
      pushToast(`Equipped ${item.name}`, undefined, 'indigo');
    },
    [pushToast, state.ownedShopItemIds]
  );

  const markQuestionForReview = useCallback(
    (item: Omit<ReviewQuestionItem, 'addedAt' | 'wrongCount' | 'nextReviewDate' | 'resolved'>) => {
      const today = getLocalDateKey();
      setState((prev) => {
        const existing = prev.reviewQuestions[item.questionId];
        return {
          ...prev,
          reviewQuestions: {
            ...prev.reviewQuestions,
            [item.questionId]: {
              ...item,
              addedAt: existing?.addedAt ?? new Date().toISOString(),
              wrongCount: existing?.wrongCount ?? 0,
              nextReviewDate: today,
              resolved: false,
            },
          },
        };
      });
      pushToast('Added to Review Center', 'Saved for spaced repetition practice.', 'indigo');
    },
    [pushToast]
  );

  const resolveReviewQuestion = useCallback((questionId: string) => {
    const today = getLocalDateKey();
    setState((prev) => {
      const existing = prev.reviewQuestions[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        reviewQuestions: {
          ...prev.reviewQuestions,
          [questionId]: {
            ...existing,
            resolved: true,
            nextReviewDate: addDaysToDateKey(today, 5),
          },
        },
      };
    });
  }, []);

  const getAchievementProgress = useCallback(
    (achievementId: string): number => {
      switch (achievementId) {
        case 'first-steps':
        case 'grammar-explorer':
          return state.masteredLessonIds.length;
        case 'word-collector':
          return Object.keys(state.vocabProgress).length;
        case 'listening-master':
          return state.stats.listeningAnswered >= 10
            ? Math.round((state.stats.listeningCorrect / state.stats.listeningAnswered) * 100)
            : Math.min(89, Math.round((state.stats.listeningAnswered / 10) * 50));
        case 'reading-master':
          return state.stats.readingAnswered >= 10
            ? Math.round((state.stats.readingCorrect / state.stats.readingAnswered) * 100)
            : Math.min(89, Math.round((state.stats.readingAnswered / 10) * 50));
        case 'speed-demon':
          return state.stats.fastCorrectAnswers;
        case 'seven-day-warrior':
          return state.profile.longestStreak;
        case 'toeic-challenger':
          return state.testAttempts.filter((a) => a.mode === 'full').length;
        case 'perfect-run':
          return state.stats.perfectQuizzesCount;
        case 'boss-slayer':
          return state.defeatedBossIds.length;
        default:
          return 0;
      }
    },
    [state]
  );

  const replaceFullState = useCallback((nextState: AppState) => {
    setState({
      ...nextState,
      audioHub: { ...createDefaultAudioHub(), ...(nextState.audioHub ?? {}) },
    });
  }, []);

  const recordAudioListeningSeconds = useCallback(
    (params: {
      itemId: string;
      title: string;
      category: AudioHubCategory;
      genre: AudioHubGenre;
      seconds: number;
      videoId?: string;
      channel?: string;
      duration?: string;
      thumbnail?: string;
    }) => {
      if (params.seconds <= 0) return;
      const today = getLocalDateKey();
      let justHitDaily30 = false;

      setState((prev) => {
        const hub = prev.audioHub ?? createDefaultAudioHub();
        const prevTodaySec = hub.dailySecondsByDate[today] ?? 0;
        const nextTodaySec = prevTodaySec + params.seconds;
        const targetSec = (hub.dailyTargetMinutes || 30) * 60;
        const alreadyRewarded = hub.dailyGoalRewardedDates.includes(today);
        const hitNow = !alreadyRewarded && nextTodaySec >= targetSec;
        if (hitNow) justHitDaily30 = true;

        const nowIso = new Date().toISOString();
        const existingIdx = hub.recentHistory.findIndex(
          (h) => h.itemId === params.itemId && h.playedAt.startsWith(today)
        );
        const nextHistory = [...hub.recentHistory];
        if (existingIdx >= 0) {
          nextHistory[existingIdx] = {
            ...nextHistory[existingIdx],
            seconds: nextHistory[existingIdx].seconds + params.seconds,
            playedAt: nowIso,
          };
        } else {
          nextHistory.unshift({
            itemId: params.itemId,
            title: params.title,
            category: params.category,
            genre: params.genre,
            seconds: params.seconds,
            playedAt: nowIso,
          });
        }

        // Persist custom searched song immediately so Admin & user playlist see it right away
        let nextSaved = hub.savedCustomSongs ?? [];
        if (params.videoId) {
          const entry: SavedCustomSong = {
            videoId: params.videoId,
            title: params.title,
            channel: params.channel ?? 'YouTube Music',
            duration: params.duration,
            thumbnail: params.thumbnail,
            playedAt: nowIso,
          };
          nextSaved = [entry, ...nextSaved.filter((s) => s.videoId !== params.videoId)].slice(0, 16);
        }

        const nextHub: AudioHubState = {
          ...hub,
          dailySecondsByDate: { ...hub.dailySecondsByDate, [today]: nextTodaySec },
          totalSecondsListened: hub.totalSecondsListened + params.seconds,
          lastPlayedItemId: params.itemId,
          dailyGoalRewardedDates: hitNow
            ? [...hub.dailyGoalRewardedDates, today]
            : hub.dailyGoalRewardedDates,
          savedCustomSongs: nextSaved,
          recentHistory: nextHistory.slice(0, 25),
        };

        if (!hitNow) {
          return { ...prev, audioHub: nextHub };
        }

        const bonusXp = 150;
        const bonusCoins = 60;
        const nextTotalXp = prev.profile.totalXp + bonusXp;
        const nextLevel = getLevelInfo(nextTotalXp).level;
        return {
          ...prev,
          audioHub: nextHub,
          profile: {
            ...prev.profile,
            totalXp: nextTotalXp,
            weeklyXp: prev.profile.weeklyXp + bonusXp,
            monthlyXp: prev.profile.monthlyXp + bonusXp,
            level: nextLevel,
            coins: prev.profile.coins + bonusCoins,
          },
          recentActivity: [
            {
              id: `act-audio30-${Date.now()}`,
              type: 'audio-hub' as const,
              title: 'Hoàn thành mục tiêu Nghe 30 phút/ngày!',
              subtitle: 'Audio Hub · Stories, Songs & Podcasts',
              xpEarned: bonusXp,
              coinsEarned: bonusCoins,
              timestamp: nowIso,
            },
            ...prev.recentActivity,
          ].slice(0, 30),
        };
      });

      if (justHitDaily30) {
        audioEngine.playSoundEffect('celebrate');
        pushToast(
          '🎉 Đạt mục tiêu Nghe 30 phút hôm nay!',
          'Thưởng nóng +150 XP & +60 Coins!',
          'emerald'
        );
      }
    },
    [pushToast]
  );

  const completeAudioHubItem = useCallback(
    (params: {
      itemId: string;
      title: string;
      category: AudioHubCategory;
      xpReward: number;
      coinReward: number;
    }) => {
      let newlyCompleted = false;
      setState((prev) => {
        const hub = prev.audioHub ?? createDefaultAudioHub();
        const alreadyDone = hub.completedItemIds.includes(params.itemId);
        const xpGain = alreadyDone ? 10 : params.xpReward;
        const coinGain = alreadyDone ? 0 : params.coinReward;
        if (!alreadyDone) newlyCompleted = true;

        const nextTotalXp = prev.profile.totalXp + xpGain;
        const nextLevel = getLevelInfo(nextTotalXp).level;
        const nextHub: AudioHubState = {
          ...hub,
          completedItemIds: alreadyDone
            ? hub.completedItemIds
            : [...hub.completedItemIds, params.itemId],
          lastPlayedItemId: params.itemId,
        };

        return {
          ...prev,
          audioHub: nextHub,
          profile: {
            ...prev.profile,
            totalXp: nextTotalXp,
            weeklyXp: prev.profile.weeklyXp + xpGain,
            monthlyXp: prev.profile.monthlyXp + xpGain,
            level: nextLevel,
            coins: prev.profile.coins + coinGain,
          },
          recentActivity: [
            {
              id: `act-audio-${Date.now()}`,
              type: 'audio-hub' as const,
              title: `Hoàn thành: ${params.title}`,
              subtitle: params.category === 'story' ? 'Short Story' : params.category === 'song' ? 'English Song' : 'Podcast',
              xpEarned: xpGain,
              coinsEarned: coinGain,
              timestamp: new Date().toISOString(),
            },
            ...prev.recentActivity,
          ].slice(0, 30),
        };
      });

      audioEngine.playSoundEffect(newlyCompleted ? 'celebrate' : 'coin');
      pushToast(
        newlyCompleted ? 'Hoàn thành bài nghe!' : 'Đã nghe ôn lại!',
        newlyCompleted
          ? `${params.title} (+${params.xpReward} XP · +${params.coinReward} Coins)`
          : `${params.title} (+10 XP)`,
        'emerald'
      );
    },
    [pushToast]
  );

  const toggleAudioPreferredGenre = useCallback((genre: AudioHubGenre) => {
    audioEngine.playSoundEffect('click');
    setState((prev) => {
      const hub = prev.audioHub ?? createDefaultAudioHub();
      const exists = hub.preferredGenres.includes(genre);
      const nextGenres = exists
        ? hub.preferredGenres.filter((g) => g !== genre)
        : [...hub.preferredGenres, genre];
      return {
        ...prev,
        audioHub: { ...hub, preferredGenres: nextGenres },
      };
    });
  }, []);

  const toggleAudioFavorite = useCallback((itemId: string) => {
    audioEngine.playSoundEffect('coin');
    setState((prev) => {
      const hub = prev.audioHub ?? createDefaultAudioHub();
      const exists = hub.favoriteItemIds.includes(itemId);
      const nextFavs = exists
        ? hub.favoriteItemIds.filter((id) => id !== itemId)
        : [...hub.favoriteItemIds, itemId];
      return {
        ...prev,
        audioHub: { ...hub, favoriteItemIds: nextFavs },
      };
    });
  }, []);

  const recordDailySongPlayed = useCallback(
    (params: {
      songKey: string;
      title: string;
      videoId?: string;
      channel?: string;
      duration?: string;
      thumbnail?: string;
    }) => {
      const today = getLocalDateKey();
      const nowIso = new Date().toISOString();
      let newlyCounted = false;
      let justHitDaily5 = false;
      let countToday = 0;

      setState((prev) => {
        const hub = prev.audioHub ?? createDefaultAudioHub();
        const songTarget = hub.dailySongTarget ?? 5;
        const dailyMap = hub.dailySongsByDate ?? {};
        const todayList = dailyMap[today] ?? [];
        const alreadyCountedToday = todayList.includes(params.songKey);
        const nextTodayList = alreadyCountedToday ? todayList : [...todayList, params.songKey];
        countToday = nextTodayList.length;
        newlyCounted = !alreadyCountedToday;

        const rewardedDates = hub.dailySongGoalRewardedDates ?? [];
        const hitFiveNow = !rewardedDates.includes(today) && nextTodayList.length >= songTarget;
        if (hitFiveNow) justHitDaily5 = true;

        // Persist custom searched song for quick replay
        let nextSaved = hub.savedCustomSongs ?? [];
        if (params.videoId) {
          const entry: SavedCustomSong = {
            videoId: params.videoId,
            title: params.title,
            channel: params.channel ?? 'YouTube Music',
            duration: params.duration,
            thumbnail: params.thumbnail,
            playedAt: nowIso,
          };
          nextSaved = [entry, ...nextSaved.filter((s) => s.videoId !== params.videoId)].slice(0, 16);
        }

        const nextHub: AudioHubState = {
          ...hub,
          dailySongTarget: songTarget,
          dailySongsByDate: { ...dailyMap, [today]: nextTodayList },
          dailySongGoalRewardedDates: hitFiveNow ? [...rewardedDates, today] : rewardedDates,
          savedCustomSongs: nextSaved,
        };

        // Award per-song XP up to daily target + big bonus at 5/5!
        const songXp = newlyCounted && nextTodayList.length <= songTarget ? 20 : 0;
        const songCoins = newlyCounted && nextTodayList.length <= songTarget ? 10 : 0;
        const bonusXp = hitFiveNow ? 120 : 0;
        const bonusCoins = hitFiveNow ? 50 : 0;
        const totalXpGain = songXp + bonusXp;
        const totalCoinsGain = songCoins + bonusCoins;

        if (totalXpGain === 0 && totalCoinsGain === 0) {
          return { ...prev, audioHub: nextHub };
        }

        const nextTotalXp = prev.profile.totalXp + totalXpGain;
        const nextLevel = getLevelInfo(nextTotalXp).level;
        const activities: RecentActivityItem[] = [...prev.recentActivity];
        if (hitFiveNow) {
          activities.unshift({
            id: `act-song5-${Date.now()}`,
            type: 'audio-hub' as const,
            title: `Hoàn thành mục tiêu ${songTarget}/${songTarget} bài nhạc tiếng Anh hôm nay!`,
            subtitle: 'Music Lounge · Daily 5 Songs',
            xpEarned: bonusXp,
            coinsEarned: bonusCoins,
            timestamp: nowIso,
          });
        } else if (newlyCounted) {
          activities.unshift({
            id: `act-song-${Date.now()}`,
            type: 'audio-hub' as const,
            title: `Nghe nhạc (${nextTodayList.length}/${songTarget}): ${params.title}`,
            subtitle: 'Music Lounge',
            xpEarned: songXp,
            coinsEarned: songCoins,
            timestamp: nowIso,
          });
        }

        return {
          ...prev,
          audioHub: nextHub,
          profile: {
            ...prev.profile,
            totalXp: nextTotalXp,
            weeklyXp: prev.profile.weeklyXp + totalXpGain,
            monthlyXp: prev.profile.monthlyXp + totalXpGain,
            level: nextLevel,
            coins: prev.profile.coins + totalCoinsGain,
          },
          recentActivity: activities.slice(0, 30),
        };
      });

      if (justHitDaily5) {
        audioEngine.playSoundEffect('celebrate');
        pushToast(
          '🎵 Đạt mục tiêu 5/5 bài nhạc hôm nay!',
          'Thưởng nóng +120 XP & +50 Coins!',
          'emerald'
        );
      } else if (newlyCounted) {
        audioEngine.playSoundEffect('coin');
        pushToast(
          `🎵 Đã tính bài nhạc ${countToday}/5 hôm nay!`,
          `${params.title} (+20 XP · +10 Coins)`,
          'indigo'
        );
      }
    },
    [pushToast]
  );

  const logFeatureActivity = useCallback(
    (params: { type: RecentActivityItem['type']; title: string; subtitle?: string }) => {
      const nowIso = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        recentActivity: [
          {
            id: `act-live-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            type: params.type,
            title: params.title,
            subtitle: params.subtitle ?? '',
            xpEarned: 0,
            coinsEarned: 0,
            timestamp: nowIso,
          },
          ...prev.recentActivity,
        ].slice(0, 30),
      }));
    },
    []
  );

  const setAudioNowPlaying = useCallback((title: string | null, isPlaying: boolean) => {
    setState((prev) => {
      const hub = prev.audioHub ?? createDefaultAudioHub();
      if (hub.currentlyPlayingTitle === title && Boolean(hub.isCurrentlyPlaying) === isPlaying) {
        return prev;
      }
      return {
        ...prev,
        audioHub: {
          ...hub,
          currentlyPlayingTitle: title,
          isCurrentlyPlaying: isPlaying,
        },
      };
    });
  }, []);

  const resetDemoProgress = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    pushToast('Progress Reset', 'Started a fresh Local Demo profile.', 'amber');
  }, [pushToast]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      toasts,
      dismissToast,
      levelUpEvent,
      dismissLevelUp,
      pushToast,
      setLastVisited,
      updateProfile,
      setThemeMode,
      setAccentTheme,
      claimDailyLoginReward,
      recordAnswer,
      completeGrammarPractice,
      completeGrammarMastery,
      reviewVocabWord,
      toggleVocabFavorite,
      toggleVocabDifficult,
      completePracticeSession,
      recordMockTestAttempt,
      recordMiniGameResult,
      claimQuestReward,
      buyShopItem,
      equipShopItem,
      markQuestionForReview,
      resolveReviewQuestion,
      replaceFullState,
      resetDemoProgress,
      getQuestCurrent,
      getAchievementProgress,
      recordAudioListeningSeconds,
      completeAudioHubItem,
      toggleAudioPreferredGenre,
      toggleAudioFavorite,
      recordDailySongPlayed,
      setAudioNowPlaying,
      logFeatureActivity,
    }),
    [
      state,
      toasts,
      dismissToast,
      levelUpEvent,
      dismissLevelUp,
      pushToast,
      setLastVisited,
      updateProfile,
      setThemeMode,
      setAccentTheme,
      claimDailyLoginReward,
      recordAnswer,
      completeGrammarPractice,
      completeGrammarMastery,
      reviewVocabWord,
      toggleVocabFavorite,
      toggleVocabDifficult,
      completePracticeSession,
      recordMockTestAttempt,
      recordMiniGameResult,
      claimQuestReward,
      buyShopItem,
      equipShopItem,
      markQuestionForReview,
      resolveReviewQuestion,
      replaceFullState,
      resetDemoProgress,
      getQuestCurrent,
      getAchievementProgress,
      recordAudioListeningSeconds,
      completeAudioHubItem,
      toggleAudioPreferredGenre,
      toggleAudioFavorite,
      recordDailySongPlayed,
      setAudioNowPlaying,
      logFeatureActivity,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
