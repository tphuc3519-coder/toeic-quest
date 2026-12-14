import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { GrammarLesson, GrammarQuestion, GrammarZone } from '../types';
import { ALL_GRAMMAR_LESSONS, GRAMMAR_ZONES, getLessonById, getZoneById } from '../data/grammar';
import { useAppState } from '../context/AppStateContext';
import { audioEngine } from '../utils/audioEngine';
import { ReferenceLibraryView } from '../components/grammar/ReferenceLibraryView';
import { GrammarZoneBannerArt } from '../components/ui/VisualIllustrations';

interface GrammarWorldPageProps {
  initialLessonId?: string | null;
  onLaunchMiniGame: (zoneId: string) => void;
}

type LessonTab = 'theory' | 'practice' | 'game' | 'mastery';

export const GrammarWorldPage: React.FC<GrammarWorldPageProps> = ({
  initialLessonId,
  onLaunchMiniGame,
}) => {
  const {
    state,
    setLastVisited,
    recordAnswer,
    completeGrammarPractice,
    completeGrammarMastery,
    markQuestionForReview,
  } = useAppState();

  const [worldMode, setWorldMode] = useState<'zones' | 'reference'>('zones');
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(initialLessonId ?? null);
  const [activeTab, setActiveTab] = useState<LessonTab>('theory');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialLessonId) {
      const lesson = getLessonById(initialLessonId);
      if (lesson) {
        setSelectedZoneId(lesson.zoneId);
        setSelectedLessonId(lesson.id);
        setActiveTab('theory');
      }
    }
  }, [initialLessonId]);

  const activeLesson: GrammarLesson | undefined = selectedLessonId
    ? getLessonById(selectedLessonId)
    : undefined;
  const activeZone: GrammarZone | undefined = selectedZoneId
    ? getZoneById(selectedZoneId)
    : activeLesson
      ? getZoneById(activeLesson.zoneId)
      : undefined;

  const openLesson = (lesson: GrammarLesson) => {
    setSelectedZoneId(lesson.zoneId);
    setSelectedLessonId(lesson.id);
    setActiveTab('theory');
    setLastVisited('grammar', lesson.id);
  };

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_GRAMMAR_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.titleVi.toLowerCase().includes(q) ||
        l.summaryVi.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // -------------------------------------------------------------------------
  // LESSON VIEW
  // -------------------------------------------------------------------------
  if (activeLesson && activeZone) {
    const isMastered = state.masteredLessonIds.includes(activeLesson.id);
    const allIndex = ALL_GRAMMAR_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = ALL_GRAMMAR_LESSONS[allIndex + 1];

    return (
      <div className="space-y-6">
        {/* Breadcrumb & Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedLessonId(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Zone {activeZone.number}: {activeZone.title}
          </button>

          <div className="flex items-center gap-2">
            {isMastered ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Mastered
              </span>
            ) : (
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                Reward: +{activeLesson.xpReward} XP · +{activeLesson.coinReward}c
              </span>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Zone {activeZone.number} · Lesson {activeLesson.order}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {activeLesson.title}
          </h1>
          <p className="mt-0.5 text-sm font-medium text-teal-600 dark:text-teal-400">
            {activeLesson.titleVi}
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{activeLesson.summaryVi}</p>

          {/* 4 Lesson Tabs */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            {(
              [
                { id: 'theory', label: '1. Lý thuyết & Công thức', icon: BookOpen },
                { id: 'practice', label: `2. Luyện tập (${activeLesson.practiceQuestions.length})`, icon: HelpCircle },
                { id: 'game', label: '3. Mini Game', icon: Gamepad2 },
                { id: 'mastery', label: `4. Mastery Test (${activeLesson.masteryQuestions.length})`, icon: Award },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: THEORY */}
        {activeTab === 'theory' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {/* Explanation in Vietnamese */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Giải thích chi tiết (Vietnamese Explanation)
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeLesson.explanationVi.map((para, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{para}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Formulas */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Công thức trọng tâm (Key Formulas)
                </h2>
                <div className="mt-3 space-y-2.5">
                  {activeLesson.formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 dark:bg-indigo-950/30"
                    >
                      <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {f.label}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                        {f.formula}
                      </div>
                      {f.note && (
                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{f.note}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Lỗi thường gặp cần tránh (Common Mistakes)
                  </h2>
                </div>
                <div className="mt-3 space-y-3">
                  {activeLesson.commonMistakes.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="flex items-start gap-2 text-xs text-rose-600 dark:text-rose-400">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span className="line-through">{m.wrong}</span>
                      </div>
                      <div className="mt-1.5 flex items-start gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{m.right}</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                        {m.explanationVi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Examples + TOEIC Context + Next Action */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Ví dụ minh họa (Examples)
                </h2>
                <div className="mt-3 space-y-3">
                  {activeLesson.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{ex.en}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{ex.vi}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-5 dark:bg-teal-950/20">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  <Sparkles className="h-3.5 w-3.5" /> TOEIC Context Examples
                </div>
                <div className="mt-3 space-y-3">
                  {activeLesson.toeicExamples.map((ex, idx) => (
                    <div key={idx} className="text-xs leading-relaxed">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{ex.en}</p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-400">{ex.vi}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Start Practice Questions
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: PRACTICE */}
        {activeTab === 'practice' && (
          <LessonQuizRunner
            key={`practice-${activeLesson.id}`}
            mode="practice"
            lesson={activeLesson}
            questions={activeLesson.practiceQuestions}
            onRecordAnswer={(q, selectedIdx) =>
              recordAnswer({
                questionId: q.id,
                source: 'grammar',
                lessonId: activeLesson.id,
                topicTag: activeZone.title,
                prompt: q.prompt,
                options: q.options,
                correctIndex: q.correctIndex,
                selectedIndex: selectedIdx,
                explanationVi: q.explanationVi,
              })
            }
            onMarkReview={(q) =>
              markQuestionForReview({
                questionId: q.id,
                source: 'grammar',
                lessonId: activeLesson.id,
                topicTag: activeZone.title,
                prompt: q.prompt,
                options: q.options,
                correctIndex: q.correctIndex,
                explanationVi: q.explanationVi,
                reason: 'marked',
              })
            }
            onComplete={(correct, total) => {
              completeGrammarPractice(activeLesson.id, activeLesson.title, correct, total);
            }}
            onProceedNext={() => setActiveTab('game')}
            nextLabel="Play Topic Mini Game"
          />
        )}

        {/* TAB 3: TOPIC MINI GAME */}
        {activeTab === 'game' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Reinforce {activeLesson.title} Through Play
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Play rapid-fire grammar challenges tailored to Zone {activeZone.number} ({activeZone.title}) to lock in formulas before taking your Mastery Test.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onLaunchMiniGame(activeZone.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <Gamepad2 className="h-4 w-4" /> Launch Full Zone Mini Games
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('mastery')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Skip to Mastery Test <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Inline Quick Formula Flash Drill */}
            <InlineQuickDrill lesson={activeLesson} />
          </div>
        )}

        {/* TAB 4: MASTERY TEST */}
        {activeTab === 'mastery' && (
          <LessonQuizRunner
            key={`mastery-${activeLesson.id}`}
            mode="mastery"
            lesson={activeLesson}
            questions={activeLesson.masteryQuestions}
            onRecordAnswer={(q, selectedIdx) =>
              recordAnswer({
                questionId: q.id,
                source: 'grammar',
                lessonId: activeLesson.id,
                topicTag: activeZone.title,
                prompt: q.prompt,
                options: q.options,
                correctIndex: q.correctIndex,
                selectedIndex: selectedIdx,
                explanationVi: q.explanationVi,
              })
            }
            onMarkReview={(q) =>
              markQuestionForReview({
                questionId: q.id,
                source: 'grammar',
                lessonId: activeLesson.id,
                topicTag: activeZone.title,
                prompt: q.prompt,
                options: q.options,
                correctIndex: q.correctIndex,
                explanationVi: q.explanationVi,
                reason: 'marked',
              })
            }
            onComplete={(correct, total) => {
              completeGrammarMastery(
                activeLesson.id,
                activeLesson.title,
                correct,
                total,
                activeLesson.xpReward,
                activeLesson.coinReward
              );
            }}
            onProceedNext={() => {
              if (nextLesson) {
                openLesson(nextLesson);
              } else {
                setSelectedLessonId(null);
              }
            }}
            nextLabel={nextLesson ? `Next Lesson: ${nextLesson.title}` : 'Back to Zone Map'}
          />
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // ZONE DETAIL VIEW
  // -------------------------------------------------------------------------
  if (activeZone) {
    const masteredInZone = activeZone.lessons.filter((l) =>
      state.masteredLessonIds.includes(l.id)
    ).length;
    const pct = Math.round((masteredInZone / activeZone.lessons.length) * 100);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedZoneId(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All 10 Grammar Zones
          </button>
          <button
            type="button"
            onClick={() => onLaunchMiniGame(activeZone.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <Gamepad2 className="h-4 w-4" />
            Play Zone {activeZone.number} Mini Games
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Zone {activeZone.number}
              </span>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeZone.title} — {activeZone.titleVi}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {activeZone.description}
              </p>
            </div>
            <div className="min-w-[160px] rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950/60">
              <div className="font-mono text-xl font-bold text-indigo-600 dark:text-indigo-400">
                {masteredInZone}/{activeZone.lessons.length}
              </div>
              <div className="text-xs text-slate-500">Lessons Mastered ({pct}%)</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeZone.lessons.map((lesson) => {
            const mastered = state.masteredLessonIds.includes(lesson.id);
            const practiced = state.completedLessonPracticeIds.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => openLesson(lesson)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      Lesson {lesson.order}
                    </span>
                    {mastered ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" /> Mastered
                      </span>
                    ) : practiced ? (
                      <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                        In Progress
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                        +{lesson.xpReward} XP
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {lesson.title}
                  </h3>
                  <div className="text-xs font-medium text-teal-600 dark:text-teal-400">
                    {lesson.titleVi}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {lesson.summaryVi}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-indigo-600 dark:border-slate-800 dark:text-indigo-400">
                  <span>Theory · Practice · Game · Mastery</span>
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // GRAMMAR WORLD OVERVIEW (ALL 10 ZONES)
  // -------------------------------------------------------------------------
  const totalMastered = state.masteredLessonIds.length;
  const totalLessons = ALL_GRAMMAR_LESSONS.length;
  const overallPct = Math.round((totalMastered / totalLessons) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <GraduationCap className="h-3.5 w-3.5" /> 10 Structured Zones · {totalLessons} Complete Lessons
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Grammar World
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Master English grammar fundamentals with Vietnamese explanations, key formulas, common mistakes, PDF reference tables, and mastery tests.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setWorldMode('zones')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                worldMode === 'zones'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              10 Learning Zones ({totalLessons} bài)
            </button>
            <button
              type="button"
              onClick={() => setWorldMode('reference')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                worldMode === 'reference'
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Tài Liệu Tra Cứu & Bộ Đề PDF (Batch 1–5 · 35 PDF)
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:min-w-[240px]">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-500 dark:text-slate-400">World Mastery</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              {totalMastered}/{totalLessons} ({overallPct}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="relative mt-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any grammar topic..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {worldMode === 'reference' ? (
        <ReferenceLibraryView />
      ) : (
        <>
          {/* Instant Search Results */}
          {searchQuery.trim() && (
            <div className="rounded-2xl border border-indigo-500/30 bg-white p-5 dark:bg-slate-900/80">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Search Results ({filteredLessons.length})
              </h2>
              {filteredLessons.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">No matching grammar topics found.</p>
              ) : (
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredLessons.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => openLesson(l)}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{l.title}</div>
                      <div className="text-xs text-teal-600 dark:text-teal-400">{l.titleVi}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 10 Zones Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GRAMMAR_ZONES.map((zone) => {
              const masteredCount = zone.lessons.filter((l) =>
                state.masteredLessonIds.includes(l.id)
              ).length;
              const zonePct = Math.round((masteredCount / zone.lessons.length) * 100);

              return (
                <div
                  key={zone.id}
                  className="card-lift group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div>
                    <GrammarZoneBannerArt
                      zoneNumber={zone.number}
                      className="mb-3.5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        ZONE {String(zone.number).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {masteredCount}/{zone.lessons.length} mastered
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                      {zone.title}
                    </h2>
                    <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
                      {zone.titleVi}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {zone.description}
                    </p>

                    {/* Preview pills of topics */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {zone.lessons.slice(0, 5).map((l) => {
                        const done = state.masteredLessonIds.includes(l.id);
                        return (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => openLesson(l)}
                            className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                              done
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-100 text-slate-600 hover:bg-indigo-500/15 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {l.title}
                          </button>
                        );
                      })}
                      {zone.lessons.length > 5 && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 dark:bg-slate-800">
                          +{zone.lessons.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3">
                    <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all"
                        style={{ width: `${zonePct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedZoneId(zone.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                      >
                        Explore Zone <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onLaunchMiniGame(zone.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" /> Mini Game
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

// ============================================================================
// Reusable Lesson Practice / Mastery Runner
// ============================================================================

interface LessonQuizRunnerProps {
  mode: 'practice' | 'mastery';
  lesson: GrammarLesson;
  questions: GrammarQuestion[];
  onRecordAnswer: (q: GrammarQuestion, selectedIdx: number) => { awardedXp: number; awardedCoins: number; isRepeat: boolean };
  onMarkReview: (q: GrammarQuestion) => void;
  onComplete: (correct: number, total: number) => void;
  onProceedNext: () => void;
  nextLabel: string;
}

const LessonQuizRunner: React.FC<LessonQuizRunnerProps> = ({
  mode,
  lesson,
  questions,
  onRecordAnswer,
  onMarkReview,
  onComplete,
  onProceedNext,
  nextLabel,
}) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [lastRewardNote, setLastRewardNote] = useState<string>('');
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    audioEngine.playSoundEffect(isCorrect ? 'correct' : 'wrong');
    const res = onRecordAnswer(current, optIdx);
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
    if (isCorrect) {
      setLastRewardNote(
        res.isRepeat
          ? 'Review mode — already rewarded previously'
          : `+${res.awardedXp} XP · +${res.awardedCoins} Coins`
      );
    } else {
      setLastRewardNote('Added to Review Center for spaced repetition.');
    }
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setLastRewardNote('');
    } else {
      const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
      setFinished(true);
      onComplete(correctCount, questions.length);
    }
  };

  if (finished) {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const passed = pct >= 70;

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/80">
        <div
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
            passed ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'
          }`}
        >
          <Award className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          {mode === 'mastery'
            ? passed
              ? `Lesson Mastered: ${lesson.title}!`
              : 'Keep Practicing — 70% Needed for Mastery'
            : `Practice Completed: ${lesson.title}`}
        </h2>
        <p className="mt-2 font-mono text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
          {correctCount} / {questions.length} ({pct}%)
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setSelected(null);
              setAnswers({});
              setFinished(false);
            }}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={onProceedNext}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            {nextLabel} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {mode === 'mastery' ? 'MASTERY TEST' : 'PRACTICE'} · Question {index + 1} / {questions.length}
        </span>
        <button
          type="button"
          onClick={() => onMarkReview(current)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Bookmark className="h-3.5 w-3.5" /> Mark for Review
        </button>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
        {current.prompt}
      </h3>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {current.options.map((opt, idx) => {
          const letter = ['A', 'B', 'C', 'D'][idx];
          const isPicked = selected === idx;
          const isCorrect = idx === current.correctIndex;
          let cls =
            'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200';
          if (selected !== null) {
            if (isCorrect) {
              cls =
                'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
            } else if (isPicked && !isCorrect) {
              cls = 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';
            }
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${cls}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                {letter}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs font-bold ${
                selected === current.correctIndex
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {selected === current.correctIndex ? 'Chính xác! (Correct)' : 'Chưa chính xác (Incorrect)'}
            </span>
            <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
              {lastRewardNote}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{current.explanationVi}</p>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              {index + 1 < questions.length ? 'Next Question' : 'See Results'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline quick flipcard drill inside Lesson "Mini Game" tab
const InlineQuickDrill: React.FC<{ lesson: GrammarLesson }> = ({ lesson }) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  return (
    <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Quick Formula Recall Cards (Click to reveal)
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {lesson.formulas.map((f, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setRevealed((p) => ({ ...p, [idx]: !p[idx] }))}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{f.label}</div>
            <div className="mt-2 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {revealed[idx] ? f.formula : 'Tap to test your memory →'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
