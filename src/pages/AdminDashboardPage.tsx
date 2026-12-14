import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Flame,
  GraduationCap,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppState } from '../context/AppStateContext';
import {
  ADMIN_EMAILS,
  AdminLearnerRecord,
  fetchAllLearnersForAdmin,
  isSupabaseConfigured,
  setLearnerActiveStatus,
} from '../services/supabase';
import { calculateOverallEstimatedToeic } from '../utils/scoring';
import { AnimatedNumber } from '../components/ui/VisualIllustrations';
import { UserAvatar } from '../components/ui/UserAvatar';

export const AdminDashboardPage: React.FC = () => {
  const { isAdmin, isPreviewMode } = useAuth();
  const { state, pushToast } = useAppState();
  const [learners, setLearners] = useState<AdminLearnerRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [selectedLearner, setSelectedLearner] = useState<AdminLearnerRecord | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);

  const buildLocalPreviewRow = useCallback((): AdminLearnerRecord => {
    const { profile, stats, masteredLessonIds, vocabProgress, testAttempts } = state;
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
    const acc =
      stats.totalQuestionsAnswered > 0
        ? Math.round((stats.totalCorrectAnswers / stats.totalQuestionsAnswered) * 100)
        : 0;
    return {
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
      studyMinutes: stats.totalStudyMinutes,
      questionsAnswered: stats.totalQuestionsAnswered,
      accuracyPercent: acc,
      listeningAccuracy:
        stats.listeningAnswered > 0
          ? Math.round((stats.listeningCorrect / stats.listeningAnswered) * 100)
          : 0,
      readingAccuracy:
        stats.readingAnswered > 0
          ? Math.round((stats.readingCorrect / stats.readingAnswered) * 100)
          : 0,
      grammarMasteredCount: masteredLessonIds.length,
      vocabLearnedCount: Object.keys(vocabProgress).length,
      mockTestsTaken: testAttempts.length,
      audioTodayMinutes: Math.floor(
        (state.audioHub?.dailySecondsByDate?.[new Date().toISOString().slice(0, 10)] ?? 0) / 60
      ),
      audioTotalMinutes: Math.round((state.audioHub?.totalSecondsListened ?? 0) / 60),
      audioCompletedCount: state.audioHub?.completedItemIds?.length ?? 0,
      lastActiveAt: new Date().toISOString(),
      snapshot: state,
    };
  }, [state]);

  const loadLearners = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLearners([buildLocalPreviewRow()]);
      setErrorMsg(null);
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const { learners: cloudRows, error } = await fetchAllLearnersForAdmin();
    setLoading(false);
    if (error) {
      setErrorMsg(error);
    } else {
      setLearners(cloudRows);
    }
  }, [buildLocalPreviewRow]);

  useEffect(() => {
    loadLearners();
  }, [loadLearners]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return learners.filter((l) => {
      if (statusFilter === 'active' && !l.isActive) return false;
      if (statusFilter === 'suspended' && l.isActive) return false;
      if (!q) return true;
      return l.username.toLowerCase().includes(q) || l.email.toLowerCase().includes(q);
    });
  }, [learners, search, statusFilter]);

  const summary = useMemo(() => {
    const count = learners.length;
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const activeToday = learners.filter((l) => l.lastActiveAt.startsWith(todayPrefix)).length;
    const totalMinutes = learners.reduce((s, l) => s + l.studyMinutes, 0);
    const avgToeic =
      count > 0 ? Math.round(learners.reduce((s, l) => s + l.estimatedToeicScore, 0) / count) : 0;
    const avgAccuracy =
      count > 0 ? Math.round(learners.reduce((s, l) => s + l.accuracyPercent, 0) / count) : 0;
    return { count, activeToday, totalMinutes, avgToeic, avgAccuracy };
  }, [learners]);

  const handleToggleStatus = async (learner: AdminLearnerRecord) => {
    if (!isSupabaseConfigured) {
      pushToast('Cần kết nối Supabase', 'Chức năng khóa/mở tài khoản hoạt động khi đã nối Supabase Cloud.', 'amber');
      return;
    }
    setBusyUserId(learner.userId);
    const nextActive = !learner.isActive;
    const res = await setLearnerActiveStatus(learner.userId, nextActive);
    setBusyUserId(null);
    if (res.ok) {
      setLearners((prev) =>
        prev.map((item) => (item.userId === learner.userId ? { ...item, isActive: nextActive } : item))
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
      'Level',
      'Total XP',
      'Streak',
      'Study Minutes',
      'Questions Answered',
      'Accuracy (%)',
      'Grammar Mastered',
      'Vocab Learned',
      'Est TOEIC Score',
      'Target TOEIC',
      'Last Active',
    ];
    const rows = filtered.map((l) => [
      `"${l.username.replace(/"/g, '""')}"`,
      l.email,
      l.role,
      l.isActive ? 'Active' : 'Suspended',
      l.level,
      l.totalXp,
      l.currentStreak,
      l.studyMinutes,
      l.questionsAnswered,
      l.accuracyPercent,
      l.grammarMasteredCount,
      l.vocabLearnedCount,
      l.estimatedToeicScore,
      l.toeicTargetScore,
      l.lastActiveAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toeic-quest-learners-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Đã xuất báo cáo CSV', `Tải xuống ${filtered.length} học viên.`, 'emerald');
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
    <div className="animate-float-up space-y-6">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950 via-slate-900 to-teal-950 p-6 text-white shadow-xl">
        <div className="animate-glow-pulse pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-teal-300">
              <ShieldCheck className="h-4 w-4" />
              Admin Control Center · Quản Lý Học Viên Google
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
              Kiểm Soát Tiến Độ &amp; Hoạt Động Học Tập
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Theo dõi thời gian học, điểm TOEIC ước tính, tỷ lệ đúng và quản lý quyền truy cập của từng tài khoản Google.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadLearners}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Làm mới dữ liệu
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg"
            >
              <Download className="h-4 w-4" />
              Xuất Excel / CSV
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          { label: 'Tổng học viên', value: summary.count, suffix: '', icon: Users, tone: 'text-indigo-500 bg-indigo-500/15' },
          { label: 'Học hôm nay', value: summary.activeToday, suffix: '', icon: Activity, tone: 'text-emerald-500 bg-emerald-500/15' },
          { label: 'Tổng phút học', value: summary.totalMinutes, suffix: 'm', icon: Clock, tone: 'text-sky-500 bg-sky-500/15' },
          { label: 'TOEIC TB (Ước tính)', value: summary.avgToeic, suffix: '', icon: Award, tone: 'text-amber-500 bg-amber-500/15' },
          { label: 'Chính xác TB', value: summary.avgAccuracy, suffix: '%', icon: CheckCircle2, tone: 'text-teal-500 bg-teal-500/15' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="card-lift rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.label}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${kpi.tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedNumber value={kpi.value} suffix={kpi.suffix} />
              </div>
            </div>
          );
        })}
      </section>

      {/* Setup Guide Banner if Supabase is not configured yet */}
      {(!isSupabaseConfigured || isPreviewMode) && (
        <section className="rounded-2xl border border-amber-500/35 bg-amber-500/5 p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            4 Bước Kích Hoạt Đăng Nhập Google Thật &amp; Theo Dõi Toàn Bộ Học Viên Online
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 text-xs text-slate-700 md:grid-cols-2 dark:text-slate-300">
            <div className="rounded-xl bg-white/80 p-3.5 dark:bg-slate-900/80">
              <strong>Bước 1 — Tạo dự án Supabase miễn phí:</strong>
              <p className="mt-1">
                Vào <a href="https://supabase.com" target="_blank" rel="noreferrer" className="font-semibold text-indigo-500 underline">supabase.com</a> → New Project → mở <strong>SQL Editor</strong>, dán toàn bộ file <code>supabase/schema.sql</code> rồi bấm <strong>Run</strong>.
              </p>
            </div>
            <div className="rounded-xl bg-white/80 p-3.5 dark:bg-slate-900/80">
              <strong>Bước 2 — Bật Google OAuth trong Supabase:</strong>
              <p className="mt-1">
                Vào <strong>Authentication → Providers → Google</strong> → bật Enabled, nhập <em>Client ID</em> &amp; <em>Client Secret</em> từ Google Cloud Console.
              </p>
            </div>
            <div className="rounded-xl bg-white/80 p-3.5 dark:bg-slate-900/80">
              <strong>Bước 3 — Thêm Redirect URL web của bạn:</strong>
              <p className="mt-1">
                Trong Supabase → <strong>Authentication → URL Configuration → Redirect URLs</strong>, thêm link web hiện tại:
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <code className="flex-1 truncate rounded bg-slate-100 px-2 py-1 text-[11px] dark:bg-slate-950">
                  {redirectUrl}
                </code>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(redirectUrl);
                    pushToast('Đã sao chép URL', redirectUrl, 'indigo');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
            </div>
            <div className="rounded-xl bg-white/80 p-3.5 dark:bg-slate-900/80">
              <strong>Bước 4 — Gắn Secrets trên GitHub (để deploy tự động):</strong>
              <p className="mt-1">
                Trên GitHub Repo → <strong>Settings → Secrets and variables → Actions → New repository secret</strong>, thêm 3 biến: <code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_ANON_KEY</code>, và <code>VITE_ADMIN_EMAILS</code> (vd: <code>{ADMIN_EMAILS[0]}</code>), rồi chạy lại Actions.
              </p>
            </div>
          </div>
        </section>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-300">
          Lỗi tải danh sách học viên từ Supabase: {errorMsg}. Kiểm tra lại đã chạy file <code>supabase/schema.sql</code> mới nhất (có hàm <code>public.is_admin()</code>) chưa.
        </div>
      )}

      {/* Search & Learners Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên hoặc email Google..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { id: 'all', label: `Tất cả (${learners.length})` },
                { id: 'active', label: 'Đang học' },
                { id: 'suspended', label: 'Đang khóa' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Học viên (Google)</th>
                <th className="py-3 pr-4">Level / XP</th>
                <th className="py-3 pr-4">Streak &amp; Thời gian</th>
                <th className="py-3 pr-4">Grammar / Vocab</th>
                <th className="py-3 pr-4">Chính xác</th>
                <th className="py-3 pr-4">TOEIC Ước tính</th>
                <th className="py-3 pr-4">Trạng thái</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filtered.map((l) => (
                <tr key={l.userId} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <UserAvatar
                        avatarId={l.avatarId}
                        frameId="frame-default"
                        username={l.username}
                        googleAvatarUrl={l.googleAvatarUrl}
                        size="sm"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {l.username}{' '}
                          {l.role === 'admin' && (
                            <span className="ml-1 rounded bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-bold text-indigo-500">
                              ADMIN
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500">{l.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono">
                    <div className="font-bold text-indigo-600 dark:text-indigo-400">Lv.{l.level}</div>
                    <div className="text-[11px] text-slate-500">{l.totalXp.toLocaleString()} XP</div>
                  </td>
                  <td className="py-3 pr-4 font-mono">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Flame className="h-3.5 w-3.5" /> {l.currentStreak}d
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {l.studyMinutes}p học · 🎧 {l.audioTodayMinutes}/30p ({l.audioCompletedCount} bài)
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <GraduationCap className="h-3.5 w-3.5 text-indigo-400" /> {l.grammarMasteredCount}/62
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <BookOpen className="h-3 w-3 text-teal-400" /> {l.vocabLearnedCount} từ
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        l.accuracyPercent >= 80
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : l.accuracyPercent >= 50
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-slate-500/15 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {l.accuracyPercent}% ({l.questionsAnswered} câu)
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-mono font-bold text-teal-600 dark:text-teal-400">
                    {l.estimatedToeicScore} / {l.toeicTargetScore}
                  </td>
                  <td className="py-3 pr-4">
                    {l.isActive ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        ● Hoạt động
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        ● Đã khóa
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedLearner(l)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Chi tiết <ExternalLink className="h-3 w-3" />
                      </button>
                      {l.role !== 'admin' && (
                        <button
                          type="button"
                          disabled={busyUserId === l.userId}
                          onClick={() => handleToggleStatus(l)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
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
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    Chưa có học viên nào khớp bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Learner Detail Modal */}
      {selectedLearner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="animate-pop-in w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <UserAvatar
                  avatarId={selectedLearner.avatarId}
                  frameId="frame-default"
                  username={selectedLearner.username}
                  googleAvatarUrl={selectedLearner.googleAvatarUrl}
                  size="md"
                />
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {selectedLearner.username}
                  </h3>
                  <p className="font-mono text-xs text-slate-500">{selectedLearner.email}</p>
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

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/70">
                <div className="text-slate-500">TOEIC Ước tính</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-teal-600 dark:text-teal-400">
                  {selectedLearner.estimatedToeicScore}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/70">
                <div className="text-slate-500">Listening / Reading</div>
                <div className="mt-1 font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  {selectedLearner.listeningAccuracy}% / {selectedLearner.readingAccuracy}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/70">
                <div className="text-slate-500">Đề thi thử đã làm</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-amber-500">
                  {selectedLearner.mockTestsTaken}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white">Hoạt động gần nhất</div>
              <p className="mt-1 text-slate-500">
                Cập nhật lúc: {new Date(selectedLearner.lastActiveAt).toLocaleString('vi-VN')}
              </p>
              {selectedLearner.snapshot?.recentActivity && selectedLearner.snapshot.recentActivity.length > 0 ? (
                <ul className="mt-2 space-y-1 text-slate-700 dark:text-slate-300">
                  {selectedLearner.snapshot.recentActivity.slice(0, 4).map((act) => (
                    <li key={act.id}>• {act.title} (+{act.xpEarned} XP)</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 italic text-slate-400">Chưa ghi nhận hoạt động luyện tập gần đây.</p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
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
