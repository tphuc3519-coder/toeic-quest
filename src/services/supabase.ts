import { createClient, Session, SupabaseClient, User } from '@supabase/supabase-js';
import { AppState, LeaderboardEntry } from '../types';
import { calculateOverallEstimatedToeic } from '../utils/scoring';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const RAW_ADMIN_EMAILS =
  (import.meta.env.VITE_ADMIN_EMAILS as string | undefined) || 'tphuc3519@gmail.com';

export const ADMIN_EMAILS: string[] = RAW_ADMIN_EMAILS.split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface CloudSyncResult {
  ok: boolean;
  message: string;
}

export interface AdminLearnerRecord {
  userId: string;
  email: string;
  username: string;
  googleAvatarUrl: string | null;
  avatarId: string;
  role: 'admin' | 'learner';
  isActive: boolean;
  level: number;
  totalXp: number;
  weeklyXp: number;
  coins: number;
  currentStreak: number;
  toeicTargetScore: number;
  estimatedToeicScore: number;
  studyMinutes: number;
  questionsAnswered: number;
  accuracyPercent: number;
  listeningAccuracy: number;
  readingAccuracy: number;
  grammarMasteredCount: number;
  vocabLearnedCount: number;
  mockTestsTaken: number;
  audioTodayMinutes: number;
  audioTotalMinutes: number;
  audioCompletedCount: number;
  lastActiveAt: string;
  snapshot?: AppState | null;
}

export async function getCurrentSupabaseSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session ?? null;
}

export async function getCurrentSupabaseUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

/**
 * Initiates real Google OAuth Sign-In via Supabase Auth.
 * Redirects cleanly back to the current origin + path (works on localhost AND GitHub Pages).
 */
export async function signInWithGoogle(): Promise<{ error: string | null }> {
  if (!supabase) {
    return {
      error:
        'Supabase chưa được cấu hình (thiếu VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Vui lòng thiết lập Supabase + Google Provider theo hướng dẫn Admin.',
    };
  }
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        access_type: 'offline',
        prompt: 'select_account',
      },
    },
  });
  return { error: error?.message ?? null };
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ user: User | null; error: string | null }> {
  if (!supabase) {
    return { user: null, error: 'Supabase is not configured. Running in Local Demo Mode.' };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { user: data.user ?? null, error: error?.message ?? null };
}

export async function signUpWithEmail(
  email: string,
  password: string,
  username: string
): Promise<{ user: User | null; error: string | null }> {
  if (!supabase) {
    return { user: null, error: 'Supabase is not configured. Running in Local Demo Mode.' };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username } },
  });
  return { user: data.user ?? null, error: error?.message ?? null };
}

export async function signOutSupabase(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

/**
 * Checks whether the signed-in user's account is active (not suspended by Admin).
 */
export async function checkLearnerAccountActive(userId: string): Promise<boolean> {
  if (!supabase) return true;
  const { data, error } = await supabase
    .from('user_profiles')
    .select('is_active')
    .eq('user_id', userId)
    .maybeSingle();
  if (error || !data) return true;
  return data.is_active !== false;
}

/**
 * Synchronizes user profile, statistics, and leaderboard entry to Supabase when signed in.
 */
export async function syncStateToCloud(state: AppState): Promise<CloudSyncResult> {
  if (!supabase) {
    return { ok: false, message: 'Local Preview Mode — saved to browser storage.' };
  }
  try {
    const user = await getCurrentSupabaseUser();
    if (!user) {
      return { ok: false, message: 'Sign in with Google to sync your progress to cloud.' };
    }

    const { profile, stats, masteredLessonIds, vocabProgress, testAttempts } = state;
    const accuracy =
      stats.totalQuestionsAnswered > 0
        ? Math.round((stats.totalCorrectAnswers / stats.totalQuestionsAnswered) * 100)
        : 0;
    const listeningAcc =
      stats.listeningAnswered > 0
        ? Math.round((stats.listeningCorrect / stats.listeningAnswered) * 100)
        : 0;
    const readingAcc =
      stats.readingAnswered > 0
        ? Math.round((stats.readingCorrect / stats.readingAnswered) * 100)
        : 0;
    const latestFull = testAttempts.find((a) => a.mode === 'full');
    const toeicEst = calculateOverallEstimatedToeic({
      latestFullTestTotal: latestFull?.estimatedTotalScore,
      listeningAnswered: stats.listeningAnswered,
      listeningCorrect: stats.listeningCorrect,
      readingAnswered: stats.readingAnswered,
      readingCorrect: stats.readingCorrect,
      grammarAnswered: stats.grammarAnswered,
      grammarCorrect: stats.grammarCorrect,
    });

    const email = user.email ?? profile.email;
    const googleAvatar =
      (user.user_metadata?.avatar_url as string | undefined) ??
      (user.user_metadata?.picture as string | undefined) ??
      profile.googleAvatarUrl ??
      null;
    const resolvedRole: 'admin' | 'learner' = isAdminEmail(email) ? 'admin' : 'learner';
    const nowIso = new Date().toISOString();

    const { error: profileErr } = await supabase.from('user_profiles').upsert({
      user_id: user.id,
      email,
      username: profile.username,
      google_avatar_url: googleAvatar,
      role: resolvedRole,
      avatar_id: profile.avatarId,
      frame_id: profile.frameId,
      level: profile.level,
      total_xp: profile.totalXp,
      weekly_xp: profile.weeklyXp,
      monthly_xp: profile.monthlyXp,
      coins: profile.coins,
      current_streak: profile.currentStreak,
      toeic_target_score: profile.toeicTargetScore,
      daily_goal_minutes: profile.dailyGoalMinutes,
      estimated_toeic_score: toeicEst.total,
      state_snapshot: state,
      last_active_at: nowIso,
      updated_at: nowIso,
    });

    if (profileErr) {
      return { ok: false, message: `Cloud sync failed: ${profileErr.message}` };
    }

    await supabase.from('user_statistics').upsert({
      user_id: user.id,
      total_study_minutes: stats.totalStudyMinutes,
      total_questions_answered: stats.totalQuestionsAnswered,
      total_correct_answers: stats.totalCorrectAnswers,
      listening_accuracy: listeningAcc,
      reading_accuracy: readingAcc,
      grammar_mastery: masteredLessonIds.length,
      vocab_mastered: Object.keys(vocabProgress).length,
      updated_at: nowIso,
    });

    await supabase.from('leaderboard_entries').upsert({
      user_id: user.id,
      username: profile.username,
      avatar_id: profile.avatarId,
      frame_id: profile.frameId,
      level: profile.level,
      weekly_xp: profile.weeklyXp,
      monthly_xp: profile.monthlyXp,
      total_xp: profile.totalXp,
      quiz_accuracy: accuracy,
      daily_challenges_completed: stats.dailyChallengesCompleted,
      streak: profile.currentStreak,
      updated_at: nowIso,
    });

    return { ok: true, message: 'Synced to Supabase cloud.' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Unexpected sync error',
    };
  }
}

export async function loadStateFromCloud(): Promise<AppState | null> {
  if (!supabase) return null;
  const user = await getCurrentSupabaseUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('user_profiles')
    .select('state_snapshot')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data?.state_snapshot) return null;
  return data.state_snapshot as AppState;
}

export async function fetchCloudLeaderboard(): Promise<LeaderboardEntry[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('leaderboard_entries')
    .select('*')
    .order('total_xp', { ascending: false })
    .limit(50);

  if (error || !data || data.length === 0) return null;
  return data.map((row) => ({
    id: row.user_id as string,
    username: row.username as string,
    avatarId: (row.avatar_id as string) ?? 'av-indigo',
    frameId: (row.frame_id as string) ?? 'frame-default',
    level: Number(row.level ?? 1),
    weeklyXp: Number(row.weekly_xp ?? 0),
    monthlyXp: Number(row.monthly_xp ?? 0),
    totalXp: Number(row.total_xp ?? 0),
    quizAccuracy: Number(row.quiz_accuracy ?? 0),
    dailyChallengesCompleted: Number(row.daily_challenges_completed ?? 0),
    streak: Number(row.streak ?? 0),
  }));
}

/**
 * Admin-only query: fetches all Google-authenticated learners & their live learning metrics.
 * Protected server-side by PostgreSQL Row Level Security (public.is_admin()).
 */
export async function fetchAllLearnersForAdmin(): Promise<{
  learners: AdminLearnerRecord[];
  error: string | null;
}> {
  if (!supabase) {
    return { learners: [], error: 'Supabase not configured' };
  }
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .order('last_active_at', { ascending: false });

  if (error) {
    return { learners: [], error: error.message };
  }

  const learners: AdminLearnerRecord[] = (data ?? []).map((row) => {
    const snap = (row.state_snapshot as AppState | null) ?? null;
    const st = snap?.stats;
    const answered = st?.totalQuestionsAnswered ?? 0;
    const correct = st?.totalCorrectAnswers ?? 0;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const listenAcc =
      (st?.listeningAnswered ?? 0) > 0
        ? Math.round(((st?.listeningCorrect ?? 0) / (st?.listeningAnswered ?? 1)) * 100)
        : 0;
    const readAcc =
      (st?.readingAnswered ?? 0) > 0
        ? Math.round(((st?.readingCorrect ?? 0) / (st?.readingAnswered ?? 1)) * 100)
        : 0;

    return {
      userId: row.user_id as string,
      email: (row.email as string) || snap?.profile?.email || '—',
      username: (row.username as string) || 'Learner',
      googleAvatarUrl: (row.google_avatar_url as string | null) ?? null,
      avatarId: (row.avatar_id as string) ?? 'av-indigo',
      role: (row.role as 'admin' | 'learner') ?? 'learner',
      isActive: row.is_active !== false,
      level: Number(row.level ?? 1),
      totalXp: Number(row.total_xp ?? 0),
      weeklyXp: Number(row.weekly_xp ?? 0),
      coins: Number(row.coins ?? 0),
      currentStreak: Number(row.current_streak ?? 0),
      toeicTargetScore: Number(row.toeic_target_score ?? 750),
      estimatedToeicScore: Number(row.estimated_toeic_score ?? 350),
      studyMinutes: st?.totalStudyMinutes ?? 0,
      questionsAnswered: answered,
      accuracyPercent: accuracy,
      listeningAccuracy: listenAcc,
      readingAccuracy: readAcc,
      grammarMasteredCount: snap?.masteredLessonIds?.length ?? 0,
      vocabLearnedCount: snap?.vocabProgress ? Object.keys(snap.vocabProgress).length : 0,
      mockTestsTaken: snap?.testAttempts?.length ?? 0,
      audioTodayMinutes: Math.floor(
        (snap?.audioHub?.dailySecondsByDate?.[new Date().toISOString().slice(0, 10)] ?? 0) / 60
      ),
      audioTotalMinutes: Math.round((snap?.audioHub?.totalSecondsListened ?? 0) / 60),
      audioCompletedCount: snap?.audioHub?.completedItemIds?.length ?? 0,
      lastActiveAt: (row.last_active_at as string) || (row.updated_at as string) || new Date().toISOString(),
      snapshot: snap,
    };
  });

  return { learners, error: null };
}

/**
 * Admin-only action: suspend or re-activate a learner account.
 */
export async function setLearnerActiveStatus(
  userId: string,
  isActive: boolean
): Promise<{ ok: boolean; error: string | null }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase
    .from('user_profiles')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('user_id', userId);
  return { ok: !error, error: error?.message ?? null };
}
