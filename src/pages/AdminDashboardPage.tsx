import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Copy,
  Disc3,
  Download,
  ExternalLink,
  FileCheck2,
  Flame,
  Gamepad2,
  GraduationCap,
  Headphones,
  Lock,
  Music,
  Radio,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Unlock,
  Users,
  VolumeX,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppState } from '../context/AppStateContext';
import {
  ADMIN_EMAILS,
  AdminLearnerRecord,
  buildAdminLearnerRecordFromSnapshot,
  fetchAllLearnersForAdmin,
  isSupabaseConfigured,
  setLearnerActiveStatus,
  subscribeAdminLearnersRealtime,
} from '../services/supabase';
import { AUDIO_GENRE_META } from '../data/audioHubData';
import { NavSection } from '../types';
import { calculateOverallEstimatedToeic } from '../utils/scoring';
import { AnimatedNumber } from '../components/ui/VisualIllustrations';
import { UserAvatar } from '../components/ui/UserAvatar';

const SECTION_LABELS: Record<NavSection | 'unknown', string> = {
  home: 'Trang chủ',
  grammar: 'Grammar World',
  vocabulary: 'Từ vựng',
  'audio-hub': 'Nghe nhạc & Truyện',
  listening: 'TOEIC Listening',
  reading: 'TOEIC Reading',
  'mock-test': 'Thi thử TOEIC',
  'mini-games': 'Mini Games',
  quests: 'Nhiệm vụ ngày',
  leaderboard: 'Bảng xếp hạng',
  profile: 'Hồ sơ & Ôn tập',
  admin: 'Admin Panel',
  unknown: 'Mới đăng nhập',
};

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'Vừa xong';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} phút trước`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} giờ trước`;
  return new Date(iso).toLocaleDateString('vi-VN');
}

export const AdminDashboardPage: React.FC = () => {
  const { isAdmin, isPreviewMode } = useAuth();
  const { state, pushToast } = useAppState();
  const [learners, setLearners] = useState<AdminLearnerRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'active' | 'audio-yes' | 'audio-no' | 'suspended'
  >('all');
  const [selectedLearner, setSelectedLearner] = useState<AdminLearnerRecord | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [liveEnabled, setLiveEnabled] = useState(true);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string | null>(null);
  const [recentlyUpdatedIds, setRecentlyUpdatedIds] = useState<Record<string, boolean>>({});
  const prevTimestampsRef = useRef<Record<string, string>>({});
  const fetchingRef = useRef(false);

  const buildLocalPreviewRow = useCallback((): AdminLearnerRecord => {
    const { profile, stats, testAttempts } = state;
    const latestFull = testAttempts.find((a) => a.mode === 'full');
    const est = calculateOverallEstimatedToeic({
      latestFullTestTotal: latestFull?.estimatedTotalScore,
      listeningAnswered: stats.listeningAnswered,
      listeningCorrect: stats.listeningCorrect,
      readingAnswered: stats.readingAnswered,
      readingCorrect: stats.readingCorrect,
      grammarAnswered: stats.grammarAnswered,
      grammarCorrect: stats.grammarCorrect,
    });
    return buildAdminLearnerRecordFromSnapshot({
      userId: profile.id,
      email: profile.email,
      username: `${profile.username} (Phiên hiện tại)`,
      googleAvatarUrl: profile.googleAvatarUrl ?? null,
      avatarId: profile.avatarId,
      role: 'admin',
      isActive: true,
      level: profile.level,
      totalXp: profile.totalXp,
      weeklyXp: profile.weeklyXp,
      coins: profile.coins,
      currentStreak: profile.currentStreak,
      toeicTargetScore: profile.toeicTargetScore,
      estimatedToeicScore: est.total,
      lastActiveAt: new Date().toISOString(),
      snapshot: state,
    });
  }, [state]);

  const loadLearners = useCallback(
    async (silent = false) => {
      if (!isSupabaseConfigured) {
        setLearners([buildLocalPreviewRow()]);
        setLastRefreshedAt(new Date().toISOString());
        setErrorMsg(null);
        return;
      }
      if (fetchingRef.current) return;
      fetchingRef.current = true;
      if (!silent) {
        setLoading(true);
        setErrorMsg(null);
      }
      try {
        const { learners: cloudRows, error } = await fetchAllLearnersForAdmin();
        if (error) {
          setErrorMsg(error);
        } else {
          setErrorMsg(null);
          setLastRefreshedAt(new Date().toISOString());

          // Highlight rows whose lastActiveAt changed since previous fetch
          const changed: Record<string, boolean> = {};
          const nextMap: Record<string, string> = {};
          for (const r of cloudRows) {
            nextMap[r.userId] = r.lastActiveAt;
            const prevTs = prevTimestampsRef.current[r.userId];
            if (prevTs && prevTs !== r.lastActiveAt) {
              changed[r.userId] = true;
            }
          }
          prevTimestampsRef.current = nextMap;
          if (Object.keys(changed).length > 0) {
            setRecentlyUpdatedIds(changed);
            window.setTimeout(() => setRecentlyUpdatedIds({}), 2500);
          }

          setLearners(cloudRows);
          setSelectedLearner((prev) =>
            prev ? cloudRows.find((r) => r.userId === prev.userId) ?? prev : null
          );
        }
      } finally {
        fetchingRef.current = false;
        if (!silent) setLoading(false);
      }
    },
    [buildLocalPreviewRow]
  );

  // Initial load
  useEffect(() => {
    void loadLearners(false);
  }, [loadLearners]);

  // Near-real-time live updates: Supabase Realtime WebSocket + 5-second silent auto-polling fallback
  useEffect(() => {
    if (!isSupabaseConfigured || !liveEnabled) return;
    let realtimeDebounce: number | null = null;
    const unsubscribe = subscribeAdminLearnersRealtime(() => {
      if (realtimeDebounce) window.clearTimeout(realtimeDebounce);
      realtimeDebounce = window.setTimeout(() => {
        void loadLearners(true);
      }, 300);
    });

    const poll = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadLearners(true);
      }
    }, 5000);

    return () => {
      if (realtimeDebounce) window.clearTimeout(realtimeDebounce);
      window.clearInterval(poll);
      unsubscribe();
    };
  }, [liveEnabled, loadLearners]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return learners.filter((l) => {
      if (statusFilter === 'active' && !l.isActive) return false;
      if (statusFilter === 'suspended' && l.isActive) return false;
      if (statusFilter === 'audio-yes' && !l.hasUsedMusicOrAudioEver) return false;
      if (statusFilter === 'audio-no' && l.hasUsedMusicOrAudioEver) return false;
      if (!q) return true;
      return (
        l.username.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        SECTION_LABELS[l.lastVisitedSection].toLowerCase().includes(q)
      );
    });
  }, [learners, search, statusFilter]);

  const summary = useMemo(() => {
    const count = learners.length;
    const activeToday = learners.filter((l) => l.onlineStatus !== 'offline').length;
    const listeningAudioToday = learners.filter((l) => l.hasListenedAudioToday).length;
    const totalMinutes = learners.reduce(
      (s, l) => s + l.studyMinutes + l.audioTotalMinutes,
      0
    );
    const avgToeic =
      count > 0
        ? Math.round(learners.reduce((s, l) => s + l.estimatedToeicScore, 0) / count)
        : 0;
    const avgAccuracy =
      count > 0
        ? Math.round(learners.reduce((s, l) => s + l.accuracyPercent, 0) / count)
        : 0;
    return { count, activeToday, listeningAudioToday, totalMinutes, avgToeic, avgAccuracy };
  }, [learners]);

  const handleToggleStatus = async (learner: AdminLearnerRecord) => {
    if (!isSupabaseConfigured) {
      pushToast(
        'Cần kết nối Supabase',
        'Chức năng khóa/mở tài khoản hoạt động khi đã nối Supabase Cloud.',
        'amber'
      );
      return;
    }
    setBusyUserId(learner.userId);
    const nextActive = !learner.isActive;
    const res = await setLearnerActiveStatus(learner.userId, nextActive);
    setBusyUserId(null);
    if (res.ok) {
      setLearners((prev) =>
        prev.map((item) =>
          item.userId === learner.userId ? { ...item, isActive: nextActive } : item
        )
      );
      if (selectedLearner?.userId === learner.userId) {
        setSelectedLearner({ ...selectedLearner, isActive: nextActive });
      }
      pushToast(
        nextActive ? 'Đã mở khóa học viên' : 'Đã tạm khóa học viên',
        `${learner.username} (${learner.email})`,
        nextActive ? 'emerald' : 'rose'
      );
    } else {
      pushToast('Không thể cập nhật trạng thái', res.error ?? 'Lỗi quyền RLS', 'rose');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Username',
      'Google Email',
      'Role',
      'Status',
      'Online Status',
      'Current Feature',
      'Level',
      'Total XP',
      'Coins',
      'Streak',
      'Study Minutes',
      'Audio Today (min/30)',
      'Audio Total (min)',
      'Songs Today (/5)',
      'Has Used Music/Audio',
      'Saved Songs Count',
      'Questions Answered',
      'Accuracy (%)',
      'Listening Acc (%)',
      'Reading Acc (%)',
      'Grammar Mastered (/62)',
      'Vocab Learned',
      'Mock Tests',
      'Mini Games',
      'Bosses Defeated',
      'Quests Claimed',
      'Achievements',
      'Est TOEIC Score',
      'Target TOEIC',
      'Last Active',
    ];
    const rows = filtered.map((l) => [
      `"${l.username.replace(/"/g, '""')}"`,
      l.email,
      l.role,
      l.isActive ? 'Active' : 'Suspended',
      l.onlineStatus,
      `"${SECTION_LABELS[l.lastVisitedSection]}"`,
      l.level,
      l.totalXp,
      l.coins,
      l.currentStreak,
      l.studyMinutes,
      l.audioTodayMinutes,
      l.audioTotalMinutes,
      l.audioSongsTodayCount,
      l.hasUsedMusicOrAudioEver ? 'Yes' : 'No',
      l.audioSavedSongs.length,
      l.questionsAnswered,
      l.accuracyPercent,
      l.listeningAccuracy,
      l.readingAccuracy,
      l.grammarMasteredCount,
      l.vocabLearnedCount,
      l.mockTestsTaken,
      l.miniGamesPlayed,
      l.bossesDefeatedCount,
      l.questsClaimedCount,
      l.achievementsUnlockedCount,
      l.estimatedToeicScore,
      l.toeicTargetScore,
      l.lastActiveAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toeic-quest-learners-full-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Đã xuất báo cáo CSV đầy đủ', `Tải xuống ${filtered.length} học viên.`, 'emerald');
  };

  const redirectUrl = `${window.location.origin}${window.location.pathname}`;

  if (!isAdmin) {
    return (
      <div className="rounded-3xl border border-rose-500/30 bg-white p-10 text-center dark:bg-slate-900">
        <Lock className="mx-auto h-10 w-10 text-rose-500" />
        <h2 className="mt-3 text-lg font-bold">Chỉ dành cho Quản trị viên (Admin)</h2>
        <p className="mt-1 text-sm text-slate-500">
          Vui lòng đăng nhập bằng tài khoản Google Admin ({ADMIN_EMAILS.join(', ')}).
        </p>
      </div>
    );
  }

  return (
    <div className="animate-float-up space-y-5">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950 via-slate-900 to-teal-950 p-5 text-white shadow-xl">
        <div className="animate-glow-pulse pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-teal-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Control Center · Giám Sát Toàn Bộ Tính Năng
            </div>
            <h1 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
              Trạng Thái &amp; Hoạt Động Chi Tiết Từng Học Viên
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Cập nhật đầy đủ: đang mở mục nào, có nghe nhạc / truyện / podcast không (5 bài &amp; 30p/ngày), Ngữ pháp, Từ vựng, Listening, Reading, Mock Test, Mini Games &amp; quyền truy cập.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLiveEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                liveEnabled
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/15 bg-white/5 text-slate-300'
              }`}
              title="Bật/tắt chế độ tự động cập nhật real-time (WebSocket + mỗi 5 giây)"
            >
              <Radio className={`h-3.5 w-3.5 ${liveEnabled ? 'animate-pulse text-emerald-400' : ''}`} />
              {liveEnabled ? 'LIVE (Realtime + 5s)' : 'Đã tạm dừng LIVE'}
              {lastRefreshedAt && (
                <span className="ml-1 font-mono text-[10px] opacity-80">
                  · {new Date(lastRefreshedAt).toLocaleTimeString('vi-VN')}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => void loadLearners(false)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-lg"
            >
              <Download className="h-3.5 w-3.5" />
              Xuất CSV đầy đủ
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          {
            label: 'Tổng học viên',
            value: summary.count,
            suffix: '',
            icon: Users,
            tone: 'text-indigo-500 bg-indigo-500/15',
          },
          {
            label: 'Học hôm nay',
            value: summary.activeToday,
            suffix: '',
            icon: Activity,
            tone: 'text-emerald-500 bg-emerald-500/15',
          },
          {
            label: 'Nghe nhạc/Audio',
            value: summary.listeningAudioToday,
            suffix: '',
            icon: Headphones,
            tone: 'text-pink-500 bg-pink-500/15',
          },
          {
            label: 'Tổng phút học',
            value: summary.totalMinutes,
            suffix: 'm',
            icon: Clock,
            tone: 'text-sky-500 bg-sky-500/15',
          },
          {
            label: 'TOEIC TB',
            value: summary.avgToeic,
            suffix: '',
            icon: Award,
            tone: 'text-amber-500 bg-amber-500/15',
          },
          {
            label: 'Chính xác TB',
            value: summary.avgAccuracy,
            suffix: '%',
            icon: CheckCircle2,
            tone: 'text-teal-500 bg-teal-500/15',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="card-lift rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </span>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${kpi.tone}`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-1.5 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedNumber value={kpi.value} suffix={kpi.suffix} />
              </div>
            </div>
          );
        })}
      </section>

      {/* Setup Guide Banner if Supabase is not configured yet */}
      {(!isSupabaseConfigured || isPreviewMode) && (
        <section className="rounded-2xl border border-amber-500/35 bg-amber-500/5 p-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-300">
              <ShieldCheck className="h-4 w-4" />
              Chế độ xem trước Local (Supabase chưa cấu hình ở môi trường này)
            </h3>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(redirectUrl);
                pushToast('Đã sao chép URL', redirectUrl, 'indigo');
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-500/20 px-2.5 py-1 font-bold text-amber-700 dark:text-amber-300"
            >
              <Copy className="h-3 w-3" /> Copy Redirect URL
            </button>
          </div>
        </section>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-300">
          <strong>Lỗi tải danh sách học viên từ Supabase:</strong> {errorMsg}. Kiểm tra lại đã chạy file{' '}
          <code>supabase/schema.sql</code> mới nhất (có lệnh <code>grant ... on public.user_profiles</code> và hàm{' '}
          <code>public.is_admin()</code>) chưa.
        </div>
      )}

      {/* Search + Filter + Full-Feature Learner List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên, email Google hoặc mục đang học..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `Tất cả (${learners.length})`],
                ['active', 'Đang học'],
                ['audio-yes', '🎵 Có nghe nhạc/Audio'],
                ['audio-no', '🔇 Chưa nghe nhạc'],
                ['suspended', 'Đang khóa'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                  statusFilter === key
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Unified Responsive Learner Cards (clean on BOTH Mobile iPhone & Desktop!) */}
        <div className="mt-4 space-y-3">
          {filtered.map((l) => {
            const statusDot =
              l.onlineStatus === 'online'
                ? 'bg-emerald-500 animate-pulse'
                : l.onlineStatus === 'today'
                  ? 'bg-sky-500'
                  : 'bg-slate-400';
            const statusText =
              l.onlineStatus === 'online'
                ? 'Đang online'
                : l.onlineStatus === 'today'
                  ? 'Học hôm nay'
                  : formatRelativeTime(l.lastActiveAt);

            const justUpdated = Boolean(recentlyUpdatedIds[l.userId]);
            return (
              <div
                key={l.userId}
                className={`rounded-2xl border p-3.5 transition-all duration-300 ${
                  justUpdated
                    ? 'border-emerald-400 bg-emerald-500/5 ring-2 ring-emerald-500/30 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/60 hover:border-indigo-400/50 dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                {/* Top Row: Avatar + Identity + Live Presence + Actions */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative shrink-0">
                      <UserAvatar
                        avatarId={l.avatarId}
                        frameId="frame-default"
                        username={l.username}
                        googleAvatarUrl={l.googleAvatarUrl}
                        size="sm"
                      />
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white dark:border-slate-950 ${statusDot}`}
                        title={statusText}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                          {l.username}
                        </span>
                        {l.role === 'admin' && (
                          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-300">
                            ADMIN
                          </span>
                        )}
                        {l.isActive ? (
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            ● {statusText}
                          </span>
                        ) : (
                          <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                            ● Đã khóa
                          </span>
                        )}
                        {justUpdated && (
                          <span className="rounded-full bg-teal-500/20 px-2 py-0.5 text-[10px] font-bold text-teal-600 dark:text-teal-300">
                            ⚡ Vừa cập nhật
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                        <span className="truncate font-mono">{l.email}</span>
                        <span>·</span>
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                          Đang mở: {SECTION_LABELS[l.lastVisitedSection]}
                        </span>
                        <span>·</span>
                        <span className="font-mono text-[10px]">
                          {new Date(l.lastActiveAt).toLocaleTimeString('vi-VN')}
                        </span>
                      </div>
                      {l.isCurrentlyPlaying && l.currentlyPlayingTitle && (
                        <div className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-full bg-pink-500/15 px-2.5 py-0.5 text-[11px] font-bold text-pink-600 dark:text-pink-300">
                          <Music className="h-3 w-3 shrink-0 animate-bounce" />
                          <span className="truncate">Đang phát trực tiếp: {l.currentlyPlayingTitle}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Summary + Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-indigo-500/10 px-2 py-1 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                      Lv.{l.level} · {l.totalXp.toLocaleString()} XP
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-300">
                      <Flame className="h-3 w-3" /> {l.currentStreak}d
                    </span>
                    <span className="rounded-lg bg-teal-500/10 px-2 py-1 font-mono text-[11px] font-bold text-teal-600 dark:text-teal-300">
                      TOEIC {l.estimatedToeicScore}/{l.toeicTargetScore}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedLearner(l)}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-indigo-500"
                    >
                      Chi tiết full <ExternalLink className="h-3 w-3" />
                    </button>
                    {l.role !== 'admin' && (
                      <button
                        type="button"
                        disabled={busyUserId === l.userId}
                        onClick={() => handleToggleStatus(l)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                          l.isActive
                            ? 'bg-rose-500/15 text-rose-600 hover:bg-rose-500/25 dark:text-rose-400'
                            : 'bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-400'
                        }`}
                      >
                        {l.isActive ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                        {l.isActive ? 'Khóa' : 'Mở'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Feature Usage Telemetry Grid (Shows EVERY module used at a glance!) */}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200/80 pt-2.5 text-[11px] dark:border-slate-800 sm:grid-cols-3 lg:grid-cols-6">
                  {/* 1. Music & Audio Lounge */}
                  <div
                    className={`rounded-xl border px-2.5 py-1.5 ${
                      l.hasListenedAudioToday
                        ? 'border-pink-500/30 bg-pink-500/10 text-pink-700 dark:text-pink-300'
                        : l.hasUsedMusicOrAudioEver
                          ? 'border-indigo-500/20 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                          : 'border-slate-200 bg-white/70 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-1 font-bold">
                      {l.hasUsedMusicOrAudioEver ? (
                        <Music className="h-3 w-3 text-pink-500" />
                      ) : (
                        <VolumeX className="h-3 w-3" />
                      )}
                      {l.hasListenedAudioToday
                        ? 'Có nghe nhạc/Audio'
                        : l.hasUsedMusicOrAudioEver
                          ? 'Đã từng nghe'
                          : 'Chưa nghe nhạc'}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px]">
                      ♪ {l.audioSongsTodayCount}/{l.audioSongTarget} bài · 🎧{' '}
                      {l.audioTodayMinutes > 0
                        ? `${l.audioTodayMinutes}p`
                        : l.audioTodaySeconds > 0
                          ? `${l.audioTodaySeconds}s`
                          : '0p'}
                      /30p
                    </div>
                  </div>

                  {/* 2. Grammar World */}
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <GraduationCap className="h-3 w-3 text-indigo-500" /> Ngữ pháp
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {l.grammarMasteredCount}/62 thuộc · {l.grammarAccuracy}% đúng
                    </div>
                  </div>

                  {/* 3. Vocabulary */}
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <BookOpen className="h-3 w-3 text-teal-500" /> Từ vựng
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {l.vocabLearnedCount} từ học · {l.vocabMasteredCount} thuộc
                    </div>
                  </div>

                  {/* 4. TOEIC Listening & Reading */}
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <Headphones className="h-3 w-3 text-sky-500" /> Nghe / Đọc
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      L: {l.listeningAccuracy}% ({l.listeningAnswered}) · R: {l.readingAccuracy}% ({l.readingAnswered})
                    </div>
                  </div>

                  {/* 5. Mock Test */}
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <FileCheck2 className="h-3 w-3 text-amber-500" /> Thi thử TOEIC
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {l.mockTestsTaken} đề · {l.questionsAnswered} câu ({l.accuracyPercent}%)
                    </div>
                  </div>

                  {/* 6. Mini Games & Gamification */}
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <Gamepad2 className="h-3 w-3 text-violet-500" /> Game &amp; Quest
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {l.miniGamesPlayed} game · {l.bossesDefeatedCount} boss · {l.questsClaimedCount} NV
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 py-10 text-center text-xs text-slate-500 dark:border-slate-700">
              {loading ? 'Đang tải danh sách học viên từ Supabase...' : 'Chưa có học viên nào khớp bộ lọc.'}
            </div>
          )}
        </div>
      </section>

      {/* FULL-TELEMETRY LEARNER DETAIL MODAL */}
      {selectedLearner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedLearner(null)}
        >
          <div
            className="animate-pop-in max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <UserAvatar
                  avatarId={selectedLearner.avatarId}
                  frameId="frame-default"
                  username={selectedLearner.username}
                  googleAvatarUrl={selectedLearner.googleAvatarUrl}
                  size="md"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {selectedLearner.username}
                    </h3>
                    <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-300">
                      Lv.{selectedLearner.level} · {selectedLearner.totalXp.toLocaleString()} XP · {selectedLearner.coins}c
                    </span>
                  </div>
                  <p className="font-mono text-xs text-slate-500">{selectedLearner.email}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Đang ở mục:{' '}
                    <strong className="text-indigo-600 dark:text-indigo-400">
                      {SECTION_LABELS[selectedLearner.lastVisitedSection]}
                    </strong>{' '}
                    · Cập nhật: {new Date(selectedLearner.lastActiveAt).toLocaleString('vi-VN')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLearner(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Section 1: Music & Audio Hub Full Telemetry */}
            <div className="mt-4 rounded-2xl border border-pink-500/25 bg-pink-500/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-pink-600 dark:text-pink-300">
                  <Disc3 className="h-4 w-4" /> Trạng thái Nghe Nhạc, Truyện Ngắn &amp; Podcast
                </h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    selectedLearner.hasListenedAudioToday
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {selectedLearner.hasListenedAudioToday
                    ? '✅ Có nghe hôm nay'
                    : selectedLearner.hasUsedMusicOrAudioEver
                      ? '⏸ Hôm nay chưa nghe'
                      : '🔇 Chưa từng mở mục nghe'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
                <div className="rounded-xl bg-white p-2.5 dark:bg-slate-950/70">
                  <div className="text-[11px] text-slate-500">Nhạc hôm nay</div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-pink-600 dark:text-pink-400">
                    {selectedLearner.audioSongsTodayCount} / {selectedLearner.audioSongTarget} bài
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2.5 dark:bg-slate-950/70">
                  <div className="text-[11px] text-slate-500">Nghe hôm nay</div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-indigo-600 dark:text-teal-300">
                    {selectedLearner.audioTodayMinutes}m {selectedLearner.audioTodaySeconds % 60}s / 30m
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2.5 dark:bg-slate-950/70">
                  <div className="text-[11px] text-slate-500">Tổng thời lượng nghe</div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-slate-900 dark:text-white">
                    {selectedLearner.audioTotalMinutes} phút
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2.5 dark:bg-slate-950/70">
                  <div className="text-[11px] text-slate-500">Bài hoàn thành</div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                    {selectedLearner.audioCompletedCount} bài
                  </div>
                </div>
              </div>

              {/* Preferred Genres */}
              {selectedLearner.audioPreferredGenres.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="font-semibold text-slate-500">Sở thích:</span>
                  {selectedLearner.audioPreferredGenres.map((g) => (
                    <span
                      key={g}
                      className="rounded-full bg-white px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {AUDIO_GENRE_META[g]?.emoji} {AUDIO_GENRE_META[g]?.labelVi ?? g}
                    </span>
                  ))}
                </div>
              )}

              {/* Saved Custom Searched Songs */}
              {selectedLearner.audioSavedSongs.length > 0 && (
                <div className="mt-3">
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    🎵 Bài hát học viên đã tìm &amp; phát trên App ({selectedLearner.audioSavedSongs.length}):
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedLearner.audioSavedSongs.slice(0, 8).map((s) => (
                      <a
                        key={s.videoId}
                        href={`https://www.youtube.com/watch?v=${s.videoId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-pink-500/25 bg-white px-2 py-1 text-[11px] font-medium text-slate-800 hover:border-pink-500 dark:bg-slate-950 dark:text-slate-200"
                      >
                        <Music className="h-3 w-3 text-pink-500" />
                        <span className="max-w-[200px] truncate">{s.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Audio History */}
              {selectedLearner.audioRecentHistory.length > 0 && (
                <div className="mt-3">
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    🎧 Nhật ký nghe gần đây:
                  </div>
                  <ul className="mt-1 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                    {selectedLearner.audioRecentHistory.slice(0, 5).map((h, i) => (
                      <li key={`${h.itemId}-${i}`} className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          • [{h.category === 'song' ? 'Nhạc' : h.category === 'story' ? 'Truyện' : 'Podcast'}]{' '}
                          <strong>{h.title}</strong>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-500">
                          {h.seconds}s · {formatRelativeTime(h.playedAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Section 2: All 7 Learning & Gamification Features */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-600 dark:text-teal-400">
                  <Award className="h-3.5 w-3.5" /> TOEIC Ước tính
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedLearner.estimatedToeicScore} / {selectedLearner.toeicTargetScore}
                </div>
                <div className="text-[10px] text-slate-500">
                  {selectedLearner.mockTestsTaken} đề thi thử · {selectedLearner.questionsAnswered} câu ({selectedLearner.accuracyPercent}%)
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  <GraduationCap className="h-3.5 w-3.5" /> Grammar World
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedLearner.grammarMasteredCount} / 62 bài
                </div>
                <div className="text-[10px] text-slate-500">
                  Đã luyện {selectedLearner.grammarPracticedCount} · Đúng {selectedLearner.grammarAccuracy}% ({selectedLearner.grammarAnswered} câu)
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" /> Từ vựng (SRS)
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedLearner.vocabLearnedCount} từ
                </div>
                <div className="text-[10px] text-slate-500">
                  Thuộc: {selectedLearner.vocabMasteredCount} · ⭐ {selectedLearner.vocabFavoriteCount} · Khó: {selectedLearner.vocabDifficultCount}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-600 dark:text-sky-400">
                  <Headphones className="h-3.5 w-3.5" /> Listening / Reading
                </div>
                <div className="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-white">
                  L: {selectedLearner.listeningAccuracy}% · R: {selectedLearner.readingAccuracy}%
                </div>
                <div className="text-[10px] text-slate-500">
                  {selectedLearner.listeningAnswered} câu Nghe · {selectedLearner.readingAnswered} câu Đọc
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-violet-600 dark:text-violet-400">
                  <Swords className="h-3.5 w-3.5" /> Mini Games &amp; Boss
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedLearner.miniGamesPlayed} trận
                </div>
                <div className="text-[10px] text-slate-500">
                  Quick Battle: {selectedLearner.quickBattlesCompleted} · Boss hạ: {selectedLearner.bossesDefeatedCount}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                  <Trophy className="h-3.5 w-3.5" /> Quest, Huy hiệu &amp; Ôn sai
                </div>
                <div className="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-white">
                  {selectedLearner.questsClaimedCount} NV · {selectedLearner.achievementsUnlockedCount} huy hiệu
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <RotateCcw className="h-3 w-3" /> {selectedLearner.reviewQueuePendingCount} câu chờ ôn lỗi sai
                </div>
              </div>
            </div>

            {/* Section 3: Recent Full-App Activity Timeline */}
            <div className="mt-4 rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  Nhật ký hoạt động toàn hệ thống ({selectedLearner.snapshot?.recentActivity?.length ?? 0})
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  Tổng phút học: {selectedLearner.studyMinutes}m
                </span>
              </div>
              {selectedLearner.snapshot?.recentActivity &&
              selectedLearner.snapshot.recentActivity.length > 0 ? (
                <ul className="mt-2.5 max-h-48 space-y-1.5 overflow-y-auto pr-1 text-slate-700 dark:text-slate-300">
                  {selectedLearner.snapshot.recentActivity.slice(0, 12).map((act) => (
                    <li
                      key={act.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold">{act.title}</span>
                        {act.subtitle && (
                          <span className="ml-1.5 text-[10px] text-slate-500">({act.subtitle})</span>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-indigo-500">
                        +{act.xpEarned} XP · {formatRelativeTime(act.timestamp)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 italic text-slate-400">
                  Học viên vừa đăng nhập và chưa hoàn thành bài tập nào.
                </p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              {selectedLearner.role !== 'admin' && (
                <button
                  type="button"
                  disabled={busyUserId === selectedLearner.userId}
                  onClick={() => handleToggleStatus(selectedLearner)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${
                    selectedLearner.isActive
                      ? 'bg-rose-500/15 text-rose-600 hover:bg-rose-500/25 dark:text-rose-400'
                      : 'bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-400'
                  }`}
                >
                  {selectedLearner.isActive ? 'Khóa tài khoản này' : 'Mở khóa tài khoản'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedLearner(null)}
                className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-500"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
