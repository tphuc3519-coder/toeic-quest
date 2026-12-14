import React from 'react';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const ToastAndModals: React.FC = () => {
  const { toasts, dismissToast, levelUpEvent, dismissLevelUp } = useAppState();

  return (
    <>
      {/* Toast stack */}
      <div className="pointer-events-none fixed bottom-20 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2 md:bottom-5">
        {toasts.map((t) => {
          const borderClass =
            t.tone === 'emerald'
              ? 'border-emerald-500/40'
              : t.tone === 'amber'
                ? 'border-amber-500/40'
                : t.tone === 'rose'
                  ? 'border-rose-500/40'
                  : 'border-indigo-500/40';
          return (
            <div
              key={t.id}
              className={`animate-float-up pointer-events-auto flex items-start gap-3 rounded-xl border ${borderClass} bg-white/95 p-3.5 shadow-xl backdrop-blur dark:bg-slate-900/95`}
            >
              <CheckCircle2
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  t.tone === 'emerald'
                    ? 'text-emerald-500'
                    : t.tone === 'amber'
                      ? 'text-amber-500'
                      : t.tone === 'rose'
                        ? 'text-rose-500'
                        : 'text-indigo-500'
                }`}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{t.title}</p>
                {t.description && (
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{t.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Level-Up Celebration Modal */}
      {levelUpEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="animate-float-up w-full max-w-md rounded-2xl border border-indigo-500/40 bg-white p-6 text-center shadow-2xl dark:bg-slate-900">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-teal-400 text-white shadow-lg">
              <Award className="h-9 w-9" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" /> Level Up Achieved
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Level {levelUpEvent.newLevel} Reached
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              You advanced from Level {levelUpEvent.previousLevel} to Level {levelUpEvent.newLevel}. Keep building your daily streak and mastering TOEIC skills!
            </p>
            <button
              type="button"
              onClick={dismissLevelUp}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Continue Quest
            </button>
          </div>
        </div>
      )}
    </>
  );
};
