import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  FileCheck2,
  Grid3X3,
  History,
  ListChecks,
  Play,
  ShieldAlert,
} from 'lucide-react';
import {
  MockTestDefinition,
  NavSection,
  PartScoreSummary,
  ReviewQuestionItem,
  TestAttempt,
  ToeicPart,
} from '../types';
import { MOCK_TESTS } from '../data/mockTestsData';
import { useAppState } from '../context/AppStateContext';
import { estimateToeicSectionScore, getLocalDateKey } from '../utils/scoring';
import { AudioPlayer } from '../components/ui/AudioPlayer';
import { PhotoSceneIllustration } from '../components/ui/PhotoSceneIllustration';
import { audioEngine } from '../utils/audioEngine';

interface MockTestPageProps {
  onToggleExamFullscreen: (active: boolean) => void;
  onNavigate: (section: NavSection) => void;
}

export const MockTestPage: React.FC<MockTestPageProps> = ({
  onToggleExamFullscreen,
  onNavigate,
}) => {
  const { state, recordMockTestAttempt } = useAppState();

  const [activeTest, setActiveTest] = useState<MockTestDefinition | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedIds, setMarkedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState<string>('');
  const [sheetView, setSheetView] = useState<'grid' | 'bubbles'>('grid');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [completedAttempt, setCompletedAttempt] = useState<{
    attempt: TestAttempt;
    test: MockTestDefinition;
  } | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'marked'>('incorrect');

  const submittedRef = useRef(false);

  // Sync fullscreen exam mode with AppShell
  useEffect(() => {
    onToggleExamFullscreen(Boolean(activeTest && !completedAttempt));
    return () => {
      onToggleExamFullscreen(false);
      audioEngine.stop();
    };
  }, [activeTest, completedAttempt, onToggleExamFullscreen]);

  // Exam countdown timer + auto-submit on expiry
  useEffect(() => {
    if (!activeTest || completedAttempt) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          finalizeExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, completedAttempt, answers, markedIds]);

  const startTest = (test: MockTestDefinition) => {
    submittedRef.current = false;
    setActiveTest(test);
    setCurrentIdx(0);
    setAnswers({});
    setMarkedIds({});
    setSecondsLeft((test.listeningMinutes + test.readingMinutes) * 60);
    setStartedAt(new Date().toISOString());
    setCompletedAttempt(null);
    setShowSubmitModal(false);
  };

  const finalizeExam = (autoExpired = false) => {
    if (!activeTest || submittedRef.current) return;
    submittedRef.current = true;
    audioEngine.stop();
    setShowSubmitModal(false);

    const totalQ = activeTest.questions.length;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    let lCorrect = 0;
    let lTotal = 0;
    let rCorrect = 0;
    let rTotal = 0;

    const partMap: Record<number, { correct: number; total: number }> = {};
    const reviewItems: ReviewQuestionItem[] = [];
    const today = getLocalDateKey();

    for (const q of activeTest.questions) {
      const sel = answers[q.id];
      const isMarked = Boolean(markedIds[q.id]);
      if (!partMap[q.part]) partMap[q.part] = { correct: 0, total: 0 };
      partMap[q.part].total += 1;

      if (q.section === 'listening') lTotal += 1;
      else rTotal += 1;

      if (sel === undefined) {
        unansweredCount += 1;
        if (isMarked) {
          reviewItems.push({
            questionId: q.id,
            source: 'mock-test',
            part: q.part,
            topicTag: q.topicTag,
            prompt: q.prompt,
            options: [...q.options],
            correctIndex: q.correctIndex,
            explanationVi: q.explanationVi,
            reason: 'marked',
            addedAt: new Date().toISOString(),
            wrongCount: 0,
            nextReviewDate: today,
            resolved: false,
          });
        }
      } else if (sel === q.correctIndex) {
        correctCount += 1;
        partMap[q.part].correct += 1;
        if (q.section === 'listening') lCorrect += 1;
        else rCorrect += 1;
      } else {
        incorrectCount += 1;
        reviewItems.push({
          questionId: q.id,
          source: 'mock-test',
          part: q.part,
          topicTag: q.topicTag,
          prompt: q.prompt,
          options: [...q.options],
          correctIndex: q.correctIndex,
          lastWrongIndex: sel,
          explanationVi: q.explanationVi,
          reason: 'incorrect',
          addedAt: new Date().toISOString(),
          wrongCount: 1,
          nextReviewDate: today,
          resolved: false,
        });
      }
    }

    const partBreakdown: PartScoreSummary[] = ([1, 2, 3, 4, 5, 6, 7] as ToeicPart[])
      .filter((p) => partMap[p])
      .map((p) => ({
        part: p,
        correct: partMap[p].correct,
        total: partMap[p].total,
        accuracy: Math.round((partMap[p].correct / partMap[p].total) * 100),
      }));

    const estListening = estimateToeicSectionScore(lCorrect, lTotal, 'listening');
    const estReading = estimateToeicSectionScore(rCorrect, rTotal, 'reading');
    const durationTotalSec = (activeTest.listeningMinutes + activeTest.readingMinutes) * 60;
    const elapsedSec = autoExpired ? durationTotalSec : Math.max(1, durationTotalSec - secondsLeft);

    const attempt: TestAttempt = {
      id: `attempt-${Date.now()}`,
      testId: activeTest.id,
      testTitle: activeTest.title,
      mode: activeTest.mode,
      startedAt,
      completedAt: new Date().toISOString(),
      durationSeconds: elapsedSec,
      totalQuestions: totalQ,
      correctCount,
      incorrectCount,
      unansweredCount,
      estimatedListeningScore: estListening,
      estimatedReadingScore: estReading,
      estimatedTotalScore: estListening + estReading,
      partBreakdown,
      answers: { ...answers },
      markedIds: Object.keys(markedIds).filter((k) => markedIds[k]),
    };

    recordMockTestAttempt(attempt, reviewItems);
    setCompletedAttempt({ attempt, test: activeTest });
  };

  // Part start indexes for fast part navigation
  const partStartIndex = useMemo(() => {
    if (!activeTest) return {} as Record<ToeicPart, number>;
    const map = {} as Record<ToeicPart, number>;
    activeTest.questions.forEach((q, idx) => {
      if (map[q.part] === undefined) map[q.part] = idx;
    });
    return map;
  }, [activeTest]);

  // =========================================================================
  // 1. RESULTS SCREEN
  // =========================================================================
  if (completedAttempt) {
    const { attempt, test } = completedAttempt;
    const weakestParts = [...attempt.partBreakdown]
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 2);

    const reviewList = test.questions.filter((q) => {
      const sel = attempt.answers[q.id];
      if (reviewFilter === 'incorrect') return sel !== q.correctIndex;
      if (reviewFilter === 'marked') return attempt.markedIds.includes(q.id);
      return true;
    });

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveTest(null);
              setCompletedAttempt(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" /> Back to TOEIC Test Hub
          </button>
          <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
            Estimated Score — Calibrated Simulation (Not an official ETS score)
          </span>
        </div>

        {/* Scoreboard Hero */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-indigo-500/40 bg-indigo-500/5 p-6 text-center dark:bg-indigo-950/30 lg:col-span-2">
            <Award className="mx-auto h-9 w-9 text-indigo-500" />
            <div className="mt-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Total Estimated TOEIC Score
            </div>
            <div className="mt-1 font-mono text-5xl font-extrabold text-slate-900 dark:text-white">
              {attempt.estimatedTotalScore}
              <span className="text-lg font-normal text-slate-500"> / 990</span>
            </div>
            <div className="mt-4 flex justify-center gap-6 font-mono text-sm">
              <div>
                <div className="text-[11px] text-slate-500">Listening Est.</div>
                <div className="font-bold text-sky-600 dark:text-sky-400">
                  {attempt.estimatedListeningScore} / 495
                </div>
              </div>
              <div className="h-8 w-px bg-slate-300 dark:bg-slate-700" />
              <div>
                <div className="text-[11px] text-slate-500">Reading Est.</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">
                  {attempt.estimatedReadingScore} / 495
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-2">
            <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900/75">
              <div className="text-xs text-slate-500">Correct</div>
              <div className="mt-1 font-mono text-3xl font-extrabold text-emerald-500">
                {attempt.correctCount}
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900/75">
              <div className="text-xs text-slate-500">Incorrect</div>
              <div className="mt-1 font-mono text-3xl font-extrabold text-rose-500">
                {attempt.incorrectCount}
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900/75">
              <div className="text-xs text-slate-500">Unanswered</div>
              <div className="mt-1 font-mono text-3xl font-extrabold text-amber-500">
                {attempt.unansweredCount}
              </div>
            </div>
          </div>
        </div>

        {/* Part-by-Part Performance + Weak Area Recommendations */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75 lg:col-span-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Performance by TOEIC Part
            </h3>
            <div className="mt-4 space-y-3">
              {attempt.partBreakdown.map((pb) => (
                <div key={pb.part}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Part {pb.part} ({pb.part <= 4 ? 'Listening' : 'Reading'})
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {pb.correct}/{pb.total} ({pb.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        pb.accuracy >= 80
                          ? 'bg-emerald-500'
                          : pb.accuracy >= 60
                            ? 'bg-indigo-500'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${pb.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Weak Area Recommendations
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              All missed and marked items were saved to your Review Center. Focus next on:
            </p>
            <div className="mt-4 space-y-3">
              {weakestParts.map((wp) => (
                <div
                  key={wp.part}
                  className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400">
                    <span>Part {wp.part}</span>
                    <span className="font-mono">{wp.accuracy}% accuracy</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(wp.part <= 4 ? 'listening' : 'reading')}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Practice Part {wp.part} Now <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Explanations Review */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Detailed Answer Review ({reviewList.length} shown)
            </h3>
            <div className="flex gap-1.5">
              {(
                [
                  { id: 'incorrect', label: 'Incorrect & Unanswered' },
                  { id: 'marked', label: 'Marked for Review' },
                  { id: 'all', label: 'All Questions' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    reviewFilter === f.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 max-h-[540px] space-y-3 overflow-y-auto pr-1">
            {reviewList.slice(0, 50).map((q) => {
              const sel = attempt.answers[q.id];
              const ok = sel === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      Q{q.number} · Part {q.part} · {q.topicTag}
                    </span>
                    <span className={ok ? 'font-bold text-emerald-500' : 'font-bold text-rose-500'}>
                      {sel === undefined
                        ? 'Unanswered'
                        : ok
                          ? 'Correct'
                          : `Selected (${['A', 'B', 'C', 'D'][sel]})`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {q.prompt}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Correct: ({['A', 'B', 'C', 'D'][q.correctIndex]}) {q.options[q.correctIndex]}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {q.explanationVi}
                  </p>
                </div>
              );
            })}
            {reviewList.length > 50 && (
              <p className="text-center text-xs text-slate-500">
                Showing first 50 items. All missed items are organized in your Profile → Review Center.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. FULL-SCREEN EXAMINATION INTERFACE
  // =========================================================================
  if (activeTest) {
    const q = activeTest.questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = activeTest.questions.length - answeredCount;
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');

    return (
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
        {/* Top Exam Header Bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Exit this mock test? Current answers will not be scored.')) {
                  audioEngine.stop();
                  setActiveTest(null);
                }
              }}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              Exit
            </button>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {activeTest.title}
              </div>
              <div className="font-mono text-[11px] text-slate-500">
                Q{q.number}/{activeTest.questions.length} · Part {q.part} (
                {q.section === 'listening' ? 'Listening' : 'Reading'}) · Answered {answeredCount}/
                {activeTest.questions.length}
              </div>
            </div>
          </div>

          {/* Part Quick Jump Pills */}
          <div className="hidden items-center gap-1 xl:flex">
            {([1, 2, 3, 4, 5, 6, 7] as ToeicPart[]).map((p) => {
              const startIdx = partStartIndex[p];
              if (startIdx === undefined) return null;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCurrentIdx(startIdx)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                    q.part === p
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  P{p}
                </button>
              );
            })}
          </div>

          {/* Timer + Submit */}
          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold ${
                secondsLeft <= 300
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
                  : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              {hrs > 0 ? `${hrs}:${mins}:${secs}` : `${mins}:${secs}`}
            </div>
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              Submit Test
            </button>
          </div>
        </header>

        {/* Main Exam Split Body */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-5 p-4 lg:grid-cols-12 lg:p-6">
          {/* Active Question Workspace (8 cols) */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-indigo-500/10 px-3 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Question {q.number} · Part {q.part}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setMarkedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    markedIds[q.id]
                      ? 'border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-300'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${markedIds[q.id] ? 'fill-current' : ''}`} />
                  {markedIds[q.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              {/* Listening Photo + Audio */}
              {q.photoScene && (
                <div className="mt-4">
                  <PhotoSceneIllustration scene={q.photoScene} />
                </div>
              )}
              {q.audioScript && (
                <div className="mt-4">
                  <AudioPlayer
                    script={q.audioScript}
                    allowTranscript={false}
                    autoStopKey={q.groupId ?? q.id}
                  />
                </div>
              )}

              {/* Reading Passages */}
              {q.passages && q.passages.length > 0 && (
                <div className="mt-4 max-h-80 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  {q.passages.map((p, idx) => (
                    <div key={idx} className="space-y-1.5 border-b border-slate-200 pb-3 last:border-0 last:pb-0 dark:border-slate-800">
                      {p.label && (
                        <div className="font-mono text-[11px] font-bold text-indigo-500">
                          {p.label}
                        </div>
                      )}
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</div>
                      {p.subtitle && <div className="text-xs text-slate-500">{p.subtitle}</div>}
                      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <h2 className="mt-5 text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
                {q.prompt}
              </h2>

              <div className="mt-4 space-y-2.5">
                {q.options.map((opt, idx) => {
                  const letter = ['A', 'B', 'C', 'D'][idx];
                  const selected = answers[q.id] === idx;
                  const hideSpoken = q.part === 1 || q.part === 2;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                        selected
                          ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-200'
                          : 'border-slate-200 bg-slate-50 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-950/60'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                          selected
                            ? 'border-indigo-500 bg-indigo-600 text-white'
                            : 'border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {letter}
                      </span>
                      <span>{hideSpoken ? `Option (${letter}) — Spoken Audio` : opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => i - 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <button
                  type="button"
                  disabled={currentIdx + 1 >= activeTest.questions.length}
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40"
                >
                  Next Question <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Question Number Grid + Interactive Answer Sheet (4 cols) */}
          <aside className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80 lg:col-span-4 lg:max-h-[calc(100vh-110px)]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Answer Sheet ({answeredCount}/{activeTest.questions.length})
              </div>
              <div className="flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setSheetView('grid')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
                    sheetView === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-500'
                  }`}
                >
                  <Grid3X3 className="h-3 w-3" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setSheetView('bubbles')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
                    sheetView === 'bubbles' ? 'bg-indigo-600 text-white' : 'text-slate-500'
                  }`}
                >
                  <ListChecks className="h-3 w-3" /> Bubbles
                </button>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-3 text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-indigo-600" /> Current
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-teal-500/40" /> Answered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" /> Marked
              </span>
            </div>

            <div className="mt-3 flex-1 overflow-y-auto pr-1">
              {sheetView === 'grid' ? (
                <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5 xl:grid-cols-6">
                  {activeTest.questions.map((item, idx) => {
                    const isAns = answers[item.id] !== undefined;
                    const isMark = Boolean(markedIds[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`relative h-8 rounded-lg font-mono text-xs font-bold transition ${
                          idx === currentIdx
                            ? 'bg-indigo-600 text-white'
                            : isAns
                              ? 'bg-teal-500/20 text-teal-700 dark:text-teal-300'
                              : 'border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
                        }`}
                      >
                        {item.number}
                        {isMark && (
                          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {activeTest.questions.map((item, idx) => {
                    const sel = answers[item.id];
                    const letters = item.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
                    return (
                      <div
                        key={item.id}
                        onClick={() => setCurrentIdx(idx)}
                        className={`flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 text-xs ${
                          idx === currentIdx
                            ? 'bg-indigo-500/15 font-bold'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="w-9 font-mono text-slate-500">
                          {item.number}
                          {markedIds[item.id] ? '*' : ''}
                        </span>
                        <div className="flex gap-1.5">
                          {letters.map((l, lIdx) => (
                            <button
                              key={l}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAnswers((prev) => ({ ...prev, [item.id]: lIdx }));
                              }}
                              className={`h-6 w-6 rounded-full border font-mono text-[10px] font-bold ${
                                sel === lIdx
                                  ? 'border-indigo-600 bg-indigo-600 text-white'
                                  : 'border-slate-300 text-slate-500 dark:border-slate-700'
                              }`}
                            >
                              {l}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Unanswered Questions Warning Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertTriangle className="h-5 w-5" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Confirm Test Submission
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                You have answered <strong className="font-mono">{answeredCount}</strong> of{' '}
                <strong className="font-mono">{activeTest.questions.length}</strong> questions.
              </p>
              {unansweredCount > 0 && (
                <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                  Warning: <strong>{unansweredCount}</strong> questions are still unanswered. On TOEIC there is no penalty for guessing!
                </div>
              )}
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                >
                  Continue Testing
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(false)}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  Submit & Calculate Score
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. MOCK TEST HUB (Test Selection + Past History)
  // =========================================================================
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          <FileCheck2 className="h-3.5 w-3.5" /> Official 200-Question Format & Express 40-Q Diagnostic
        </div>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          TOEIC Mock Test Center
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Simulate full exam conditions with Listening audio, Reading passages, interactive bubble sheet, mark-for-review, and calibrated score estimates.
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>
            Scores are calibrated estimates for study tracking and are not official ETS® TOEIC scores.
          </span>
        </div>
      </div>

      {/* Available Mock Tests */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {MOCK_TESTS.map((t) => (
          <div
            key={t.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 font-mono text-xs font-bold uppercase ${
                    t.mode === 'full'
                      ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'bg-teal-500/15 text-teal-600 dark:text-teal-300'
                  }`}
                >
                  {t.mode === 'full' ? 'Full Official Format' : 'Express Diagnostic'}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {t.listeningMinutes + t.readingMinutes} min
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{t.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.subtitle}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                  <div className="text-slate-500">Listening (Parts 1–4)</div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
                    {t.questions.filter((q) => q.section === 'listening').length} Q · {t.listeningMinutes}m
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                  <div className="text-slate-500">Reading (Parts 5–7)</div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
                    {t.questions.filter((q) => q.section === 'reading').length} Q · {t.readingMinutes}m
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startTest(t)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              <Play className="h-4 w-4 fill-current" /> Launch Full-Screen Exam
            </button>
          </div>
        ))}
      </div>

      {/* Past Attempts */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-indigo-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Your Mock Test History ({state.testAttempts.length})
          </h3>
        </div>
        {state.testAttempts.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">
            No mock test attempts recorded yet. Complete your first Express or Full 200-Question exam above to unlock score tracking!
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {state.testAttempts.map((att) => (
              <div
                key={att.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {att.testTitle}
                  </div>
                  <div className="text-xs text-slate-500">
                    {new Date(att.completedAt).toLocaleString()} · Correct {att.correctCount}/
                    {att.totalQuestions}
                  </div>
                </div>
                <div className="flex items-center gap-4 font-mono">
                  <div className="text-xs text-slate-500">
                    L:{att.estimatedListeningScore} · R:{att.estimatedReadingScore}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-3 py-1 text-sm font-extrabold text-indigo-600 dark:text-indigo-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {att.estimatedTotalScore} Est.
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
