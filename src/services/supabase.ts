import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { AppState, LeaderboardEntry } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

export interface CloudSyncResult {
  ok: boolean;
  message: string;
}

export async function getCurrentSupabaseUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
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
 * Synchronizes user profile, statistics, and leaderboard entry to Supabase when signed in.
 */
export async function syncStateToCloud(state: AppState): Promise<CloudSyncResult> {
  if (!supabase) {
    return { ok: false, message: 'Local Demo Mode active — saved to browser storage.' };
  }
  try {
    const user = await getCurrentSupabaseUser();
    if (!user) {
      return { ok: false, message: 'Sign in to sync your progress to Supabase.' };
    }

    const { profile, stats } = state;
    const accuracy =
      stats.totalQuestionsAnswered > 0
        ? Math.round((stats.totalCorrectAnswers / stats.totalQuestionsAnswered) * 100)
        : 0;

    const { error: profileErr } = await supabase.from('user_profiles').upsert({
      user_id: user.id,
      username: profile.username,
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
      state_snapshot: state,
      updated_at: new Date().toISOString(),
    });

    if (profileErr) {
      return { ok: false, message: `Cloud sync failed: ${profileErr.message}` };
    }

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
      updated_at: new Date().toISOString(),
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
    .single();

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
