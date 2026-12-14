import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { User } from '@supabase/supabase-js';
import {
  ADMIN_EMAILS,
  checkLearnerAccountActive,
  getCurrentSupabaseSession,
  isAdminEmail,
  isSupabaseConfigured,
  loadStateFromCloud,
  signInWithGoogle,
  signOutSupabase,
  supabase,
  syncStateToCloud,
} from '../services/supabase';
import { useAppState } from './AppStateContext';

const LOCAL_PREVIEW_KEY = 'toeic-quest-local-preview-session';

export interface AuthContextValue {
  authLoading: boolean;
  isAuthenticated: boolean;
  isSupabaseReady: boolean;
  isPreviewMode: boolean;
  isAdmin: boolean;
  isSuspended: boolean;
  authUser: User | null;
  authEmail: string | null;
  authError: string | null;
  cloudSyncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  lastSyncedAt: string | null;
  loginWithGoogle: () => Promise<void>;
  enterLocalPreview: (asAdmin: boolean) => void;
  logout: () => Promise<void>;
  triggerManualSync: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, updateProfile, replaceFullState, pushToast } = useAppState();
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isSuspended, setIsSuspended] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  // Local preview mode (only allowed when Supabase env vars are NOT configured yet)
  const [previewRole, setPreviewRole] = useState<'admin' | 'learner' | null>(() => {
    if (isSupabaseConfigured) return null;
    try {
      const saved = sessionStorage.getItem(LOCAL_PREVIEW_KEY);
      if (saved === 'admin' || saved === 'learner') return saved;
    } catch {
      // ignore
    }
    return null;
  });

  const hydratedUserIdRef = useRef<string | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const hydrateFromSupabaseUser = useCallback(
    async (user: User) => {
      if (hydratedUserIdRef.current === user.id) return;
      hydratedUserIdRef.current = user.id;

      const active = await checkLearnerAccountActive(user.id);
      setIsSuspended(!active);
      if (!active) return;

      const email = user.email ?? '';
      const displayName =
        (user.user_metadata?.full_name as string | undefined) ??
        (user.user_metadata?.name as string | undefined) ??
        email.split('@')[0] ??
        'Learner';
      const googleAvatarUrl =
        (user.user_metadata?.avatar_url as string | undefined) ??
        (user.user_metadata?.picture as string | undefined) ??
        null;
      const role: 'admin' | 'learner' = isAdminEmail(email) ? 'admin' : 'learner';

      const cloudState = await loadStateFromCloud();
      if (cloudState && cloudState.profile) {
        replaceFullState({
          ...cloudState,
          profile: {
            ...cloudState.profile,
            id: user.id,
            email,
            username: cloudState.profile.username || displayName,
            googleAvatarUrl: googleAvatarUrl ?? cloudState.profile.googleAvatarUrl,
            role,
          },
        });
      } else {
        updateProfile({
          username: displayName,
          email,
          googleAvatarUrl,
          role,
        });
      }

      // Immediately push initial record so Admin sees the learner right away
      setTimeout(async () => {
        setCloudSyncStatus('syncing');
        const res = await syncStateToCloud(stateRef.current, user);
        if (res.ok) {
          setCloudSyncStatus('synced');
          setLastSyncedAt(new Date().toISOString());
        } else {
          setCloudSyncStatus('error');
        }
      }, 600);
    },
    [replaceFullState, updateProfile]
  );

  // Initialize & subscribe to Supabase Auth session
  useEffect(() => {
    // Surface OAuth callback errors from URL query/hash if any occurred
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      const oauthErr =
        searchParams.get('error_description') ||
        hashParams.get('error_description') ||
        searchParams.get('error') ||
        hashParams.get('error');
      if (oauthErr) {
        setAuthError(`Lỗi đăng nhập Google: ${oauthErr.replace(/\+/g, ' ')}`);
      }
    } catch {
      // ignore URL parsing errors
    }

    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    getCurrentSupabaseSession().then((session) => {
      if (!mounted) return;
      const u = session?.user ?? null;
      setAuthUser(u);
      setAuthLoading(false);
      if (u) {
        hydrateFromSupabaseUser(u);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setAuthUser(u);
      setAuthLoading(false);
      if (u) {
        hydrateFromSupabaseUser(u);
      } else {
        hydratedUserIdRef.current = null;
        setIsSuspended(false);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [hydrateFromSupabaseUser]);

  // Near-real-time cloud sync (fast 800ms debounce + no starvation + 15s live heartbeat)
  const audioSongsTodayKey = Object.values(state.audioHub?.dailySongsByDate ?? {})
    .map((arr) => arr.length)
    .join(',');
  const questClaimedCount = Object.values(state.questProgress).filter((q) => q.claimed).length;
  const syncInFlightRef = useRef(false);
  const lastSyncStartRef = useRef(0);

  const performSilentSync = useCallback(async () => {
    if (!supabase || !authUser || isSuspended || syncInFlightRef.current) return;
    syncInFlightRef.current = true;
    lastSyncStartRef.current = Date.now();
    setCloudSyncStatus('syncing');
    try {
      const res = await syncStateToCloud(stateRef.current, authUser);
      if (res.ok) {
        setCloudSyncStatus('synced');
        setLastSyncedAt(new Date().toISOString());
      } else {
        setCloudSyncStatus('error');
      }
    } finally {
      syncInFlightRef.current = false;
    }
  }, [authUser, isSuspended]);

  const latestActivityId = state.recentActivity[0]?.id ?? '';

  useEffect(() => {
    if (!supabase || !authUser || isSuspended) return;
    const msSinceLast = Date.now() - lastSyncStartRef.current;
    // If it has been > 3s since last push, sync fast (350ms); otherwise debounce 800ms
    const delay = msSinceLast > 3000 ? 350 : 800;
    const timer = window.setTimeout(() => {
      void performSilentSync();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [
    authUser,
    isSuspended,
    performSilentSync,
    latestActivityId,
    state.lastVisitedSection,
    state.profile.totalXp,
    state.profile.coins,
    state.profile.username,
    state.profile.toeicTargetScore,
    state.masteredLessonIds.length,
    state.completedLessonPracticeIds.length,
    state.stats.totalQuestionsAnswered,
    state.stats.totalStudyMinutes,
    state.stats.miniGamesPlayed,
    state.stats.quickBattlesCompleted,
    state.testAttempts.length,
    state.defeatedBossIds.length,
    state.unlockedAchievementIds.length,
    Object.keys(state.vocabProgress).length,
    Object.keys(state.reviewQuestions).length,
    questClaimedCount,
    state.audioHub?.totalSecondsListened,
    state.audioHub?.completedItemIds.length,
    state.audioHub?.savedCustomSongs?.length,
    state.audioHub?.preferredGenres.length,
    state.audioHub?.isCurrentlyPlaying,
    state.audioHub?.currentlyPlayingTitle,
    audioSongsTodayKey,
  ]);

  // 15-second live presence heartbeat while learner tab is visible (keeps Admin Online/Live fresh!)
  useEffect(() => {
    if (!supabase || !authUser || isSuspended) return;
    const heartbeat = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void performSilentSync();
      }
    }, 15000);
    return () => window.clearInterval(heartbeat);
  }, [authUser, isSuspended, performSilentSync]);

  // Flush latest progress when learner switches tabs / locks phone / closes page
  useEffect(() => {
    if (!supabase || !authUser || isSuspended) return;
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        void performSilentSync();
      }
    };
    const handlePageHide = () => {
      void syncStateToCloud(stateRef.current, authUser);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [authUser, isSuspended, performSilentSync]);

  const loginWithGoogle = useCallback(async () => {
    setAuthError(null);
    const { error } = await signInWithGoogle();
    if (error) {
      setAuthError(error);
    }
  }, []);

  const enterLocalPreview = useCallback(
    (asAdmin: boolean) => {
      if (isSupabaseConfigured) return;
      const role = asAdmin ? 'admin' : 'learner';
      setPreviewRole(role);
      try {
        sessionStorage.setItem(LOCAL_PREVIEW_KEY, role);
      } catch {
        // ignore
      }
      updateProfile({
        username: asAdmin ? 'Admin (TOEIC QUEST)' : stateRef.current.profile.username || 'Học viên Demo',
        email: asAdmin ? ADMIN_EMAILS[0] || 'tphuc3519@gmail.com' : 'hocvien.demo@gmail.com',
        role,
      });
      pushToast(
        asAdmin ? 'Chế độ Xem trước Admin' : 'Chế độ Xem trước Học viên',
        'Kết nối Supabase + Google OAuth để kích hoạt khóa đăng nhập thật.',
        'indigo'
      );
    },
    [pushToast, updateProfile]
  );

  const logout = useCallback(async () => {
    if (supabase) {
      await signOutSupabase();
    }
    setAuthUser(null);
    setPreviewRole(null);
    setIsSuspended(false);
    hydratedUserIdRef.current = null;
    try {
      sessionStorage.removeItem(LOCAL_PREVIEW_KEY);
    } catch {
      // ignore
    }
  }, []);

  const triggerManualSync = useCallback(async () => {
    if (!supabase || !authUser) return;
    setCloudSyncStatus('syncing');
    const res = await syncStateToCloud(stateRef.current);
    if (res.ok) {
      setCloudSyncStatus('synced');
      setLastSyncedAt(new Date().toISOString());
      pushToast('Đã đồng bộ Cloud', 'Tiến độ học đã được lưu an toàn lên máy chủ.', 'emerald');
    } else {
      setCloudSyncStatus('error');
      pushToast('Lỗi đồng bộ', res.message, 'rose');
    }
  }, [authUser, pushToast]);

  const isPreviewMode = !isSupabaseConfigured && previewRole !== null;
  const isAuthenticated = isSupabaseConfigured ? Boolean(authUser) : isPreviewMode;
  const authEmail = authUser?.email ?? (isPreviewMode ? state.profile.email : null);
  const isAdmin = isSupabaseConfigured
    ? isAdminEmail(authUser?.email)
    : previewRole === 'admin';

  const value = useMemo<AuthContextValue>(
    () => ({
      authLoading,
      isAuthenticated,
      isSupabaseReady: isSupabaseConfigured,
      isPreviewMode,
      isAdmin,
      isSuspended,
      authUser,
      authEmail,
      authError,
      cloudSyncStatus,
      lastSyncedAt,
      loginWithGoogle,
      enterLocalPreview,
      logout,
      triggerManualSync,
    }),
    [
      authLoading,
      isAuthenticated,
      isPreviewMode,
      isAdmin,
      isSuspended,
      authUser,
      authEmail,
      authError,
      cloudSyncStatus,
      lastSyncedAt,
      loginWithGoogle,
      enterLocalPreview,
      logout,
      triggerManualSync,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
