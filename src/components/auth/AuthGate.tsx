import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Gamepad2,
  GraduationCap,
  Headphones,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_EMAILS } from '../../services/supabase';
import { AuthPortalIllustration } from '../ui/VisualIllustrations';

const GoogleLogoSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

export const AuthGate: React.FC = () => {
  const {
    authLoading,
    isSupabaseReady,
    isSuspended,
    authError,
    loginWithGoogle,
    enterLocalPreview,
    logout,
  } = useAuth();
  const [signingIn, setSigningIn] = useState(false);

  const handleGoogleClick = async () => {
    setSigningIn(true);
    await loginWithGoogle();
    setSigningIn(false);
  };

  if (authLoading) {
    return (
      <div className="hero-mesh-dark flex min-h-screen items-center justify-center p-6 text-white">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-teal-400 shadow-lg shadow-indigo-500/30">
            <Loader2 className="h-8 w-8 animate-spin text-white" />
          </div>
          <p className="text-sm font-semibold text-slate-300">Đang xác thực tài khoản Google...</p>
        </div>
      </div>
    );
  }

  if (isSuspended) {
    return (
      <div className="hero-mesh-dark flex min-h-screen items-center justify-center p-6 text-white">
        <div className="animate-pop-in max-w-md rounded-3xl border border-rose-500/35 bg-slate-900/90 p-8 text-center shadow-2xl backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold">Tài khoản đang tạm khóa</h1>
          <p className="mt-2 text-sm text-slate-300">
            Quản trị viên lớp học đang tạm khóa quyền truy cập của tài khoản này. Vui lòng liên hệ
            Admin (<span className="font-mono text-teal-300">{ADMIN_EMAILS[0]}</span>) để mở lại.
          </p>
          <button
            type="button"
            onClick={() => logout()}
            className="mt-6 w-full rounded-xl bg-slate-800 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Đăng xuất &amp; Đổi tài khoản Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-mesh-dark relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-8">
      {/* Ambient floating light orbs */}
      <div className="animate-glow-pulse pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl" />
      <div className="animate-glow-pulse pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />

      <div className="animate-float-up relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 shadow-2xl backdrop-blur-xl lg:grid-cols-12">
        {/* Left Visual Showcase */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-teal-950/70 p-7 text-white sm:p-10 lg:col-span-6">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-teal-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Nền Tảng Học TOEIC Tương Tác Chuẩn Quốc Tế
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              TOEIC{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                QUEST
              </span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Biến hành trình chinh phục 800–990 TOEIC thành trò chơi nhập vai hấp dẫn — học Ngữ pháp
              nền tảng (35 PDF), luyện Nghe–Đọc Part 1–7, thi thử 200 câu và chiến đấu Boss!
            </p>
          </div>

          <div className="my-6">
            <AuthPortalIllustration />
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {[
              { icon: GraduationCap, label: '62 Bài Ngữ Pháp & 214 Câu PDF', color: 'text-indigo-300' },
              { icon: Headphones, label: 'Luyện Nghe–Đọc Parts 1–7', color: 'text-teal-300' },
              { icon: Gamepad2, label: '8 Mini Games & Boss Battle', color: 'text-amber-300' },
              { icon: Award, label: 'Đề Thi Thử 200 Câu Chuẩn', color: 'text-pink-300' },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-slate-200"
                >
                  <Icon className={`h-4 w-4 shrink-0 ${feat.color}`} />
                  <span className="font-medium">{feat.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Google Sign-In Panel */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
          <div className="mx-auto w-full max-w-md">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-300">
              <ShieldCheck className="h-4 w-4 text-teal-400" />
              Cổng Đăng Nhập Học Viên
            </div>

            <h2 className="mt-3 text-2xl font-extrabold text-white">
              Đăng nhập bằng Google để bắt đầu học
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Mọi điểm XP, chuỗi học tập (Streak), bài ngữ pháp đã hoàn thành và kết quả thi thử TOEIC
              của bạn sẽ được tự động đồng bộ để giáo viên / quản trị viên theo dõi và hỗ trợ kịp thời.
            </p>

            {/* Benefits */}
            <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Lưu tiến độ học xuyên suốt trên máy tính &amp; điện thoại
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Tham gia Bảng xếp hạng lớp học &amp; nhận phần thưởng hằng ngày
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Admin kiểm soát lịch sử luyện tập &amp; gợi ý ôn phần yếu chính xác
              </li>
            </ul>

            {/* Primary Google Sign-In Button */}
            <button
              type="button"
              disabled={signingIn}
              onClick={handleGoogleClick}
              className="btn-shimmer mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-slate-900 shadow-lg shadow-indigo-500/20 transition hover:scale-[1.01] hover:bg-slate-50 active:scale-[0.99] disabled:opacity-60"
            >
              {signingIn ? <Loader2 className="h-5 w-5 animate-spin text-indigo-600" /> : <GoogleLogoSvg />}
              <span>{signingIn ? 'Đang chuyển tới Google...' : 'Đăng nhập bằng Google'}</span>
            </button>

            {authError && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{authError}</span>
              </div>
            )}

            {/* Status info when Supabase is not yet connected */}
            {!isSupabaseReady ? (
              <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-100">
                <div className="flex items-center gap-2 font-bold text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  Chưa gắn khóa Supabase (Google OAuth)
                </div>
                <p className="mt-1.5 leading-relaxed text-amber-100/90">
                  Khi bạn thêm <code className="rounded bg-black/30 px-1 py-0.5">VITE_SUPABASE_URL</code> &amp;{' '}
                  <code className="rounded bg-black/30 px-1 py-0.5">VITE_SUPABASE_ANON_KEY</code> (và bật Google
                  Provider trong Supabase), cổng này sẽ <strong>bắt buộc đăng nhập Google thật</strong> và tắt
                  chế độ xem trước bên dưới.
                </p>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => enterLocalPreview(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-3.5 py-2.5 text-xs font-bold text-white shadow transition hover:brightness-110"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Vào xem trước (Admin)
                  </button>
                  <button
                    type="button"
                    onClick={() => enterLocalPreview(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
                  >
                    <UserCheck className="h-4 w-4" />
                    Xem trước (Học viên)
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-center text-xs text-emerald-300">
                <ShieldCheck className="mr-1.5 inline h-4 w-4" />
                Đã kích hoạt xác thực Google bảo mật (Supabase Cloud).
              </div>
            )}

            <p className="mt-5 text-center text-[11px] text-slate-500">
              Admin quản trị mặc định: <span className="font-mono text-slate-400">{ADMIN_EMAILS.join(', ')}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
