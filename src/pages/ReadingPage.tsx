import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Highlighter,
  Play,
  RotateCcw,
  ScrollText,
} from 'lucide-react';
import { DifficultyLevel, ToeicPart, ToeicQuestion } from '../types';
import { PART5_QUESTIONS, PART6_QUESTIONS, PART7_QUESTIONS } from '../data/toeicReadingData';
import { useAppState } from '../context/AppStateContext';
import { audioEngine } from '../utils/audioEngine';

const READING_PARTS: {
  part: ToeicPart;
  title: string;
  subtitle: string;
  questions: ToeicQuestion[];
  defaultCount: number;
}[] = [
  { part: 5, title: 'Part 5: Incomplete Sentences', subtitle: 'High-speed TOEIC grammar, word family, and business vocabulary.', questions: PART5_QUESTIONS, defaultCount: 15 },
  { part: 6, title: 'Part 6: Text Completion', subtitle: 'Complete emails, memos, notices, and ads including sentence insertion.', questions: PART6_QUESTIONS, defaultCount: 8 },
  { part: 7, title: 'Part 7: Reading Comprehension', subtitle: 'Single, Double, and Triple business passages with interactive highlighter.', questions: PART7_QUESTIONS, defaultCount: 12 },
];

export const ReadingPage: React.FC = () => {
  const { recordAnswer, completePracticeSession, markQuestionForReview } = useAppState();

  const [selectedPart, setSelectedPart] = useState<ToeicPart>(5);
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [feedbackMode, setFeedbackMode] = useState<'immediate' | 'after'>('immediate');

  const [activeSession, setActiveSession] = useState<ToeicQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [highlightedLines, setHighlightedLines] = useState<Record<string, boolean>>({});

  const partMeta = READING_PARTS.find((p) => p.part === selectedPart)!;

  const availablePool = useMemo(() => {
    if (difficulty === 'all') return partMeta.questions;
    const filtered = partMeta.questions.filter((q) => q.difficulty === difficulty);
    return filtered.length > 0 ? filtered : partMeta.questions;
  }, [partMeta, difficulty]);

  useEffect(() => {
    setQuestionCount(Math.min(partMeta.defaultCount, availablePool.length));
  }, [selectedPart, partMeta.defaultCount, availablePool.length]);

  useEffect(() => {
    if (!activeSession || submitted || !timedMode) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          handleFinishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSession, submitted, timedMode]);

  const startSession = () => {
    const count = Math.min(questionCount, availablePool.length);
    const chosen = availablePool.slice(0, count);
    setActiveSession(chosen);
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
    setHighlightedLines({});
    setSecondsLeft(count * (selectedPart === 5 ? 35 : 65));
  };

  const handleSelect = (q: ToeicQuestion, optIdx: number) => {
    if (submitted) return;
    if (feedbackMode === 'immediate' && answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    if (feedbackMode === 'immediate') {
      const ok = optIdx === q.correctIndex;
      audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
      recordAnswer({
        questionId: q.id,
        source: 'reading',
        part: q.part,
        topicTag: q.topicTag,
        prompt: q.prompt,
        options: [...q.options],
        correctIndex: q.correctIndex,
        selectedIndex: optIdx,
        explanationVi: q.explanationVi,
      });
    }
  };

  const handleFinishSession = () => {
    if (!activeSession || submitted) return;
    let correct = 0;
    for (const q of activeSession) {
      const ans = answers[q.id];
      if (ans === q.correctIndex) correct += 1;
      if (feedbackMode === 'after' && ans !== undefined) {
        recordAnswer({
          questionId: q.id,
          source: 'reading',
          part: q.part,
          topicTag: q.topicTag,
          prompt: q.prompt,
          options: [...q.options],
          correctIndex: q.correctIndex,
          selectedIndex: ans,
          explanationVi: q.explanationVi,
        });
      }
    }
    setSubmitted(true);
    completePracticeSession({
      part: selectedPart,
      section: 'reading',
      title: `Reading Part ${selectedPart} Practice`,
      correct,
      total: activeSession.length,
      xpEarned: Math.max(25, correct * 12),
      coinsEarned: Math.max(10, correct * 5),
    });
  };

  const toggleHighlight = (key: string) => {
    setHighlightedLines((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // --- LAUNCHER ---
  if (!activeSession) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ScrollText className="h-3.5 w-3.5" /> 100 Authentic Reading Questions · Single, Double & Triple Passages
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            TOEIC Reading Practice
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Sharpen speed and comprehension across Parts 5, 6, and 7 with interactive passage highlighting, timers, and detailed explanations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {READING_PARTS.map((p) => {
            const active = selectedPart === p.part;
            return (
              <button
                key={p.part}
                type="button"
                onClick={() => setSelectedPart(p.part)}
                className={`rounded-2xl border p-5 text-left transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/40'
                    : 'border-slate-200 bg-white hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/75'
                }`}
              >
                <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  PART {p.part} · {p.questions.length} Qs
                </div>
                <h2 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                  {p.title.replace(/^Part \d:\s*/, '')}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {p.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Configure {partMeta.title} Session
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Number of Questions</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
              >
                {[5, 8, 12, 15, 20, availablePool.length]
                  .filter((v, i, arr) => v <= availablePool.length && arr.indexOf(v) === i)
                  .map((n) => (
                    <option key={n} value={n}>
                      {n} Questions
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'all')}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Timer Mode</label>
              <select
                value={timedMode ? 'timed' : 'untimed'}
                onChange={(e) => setTimedMode(e.target.value === 'timed')}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="timed">Timed Practice</option>
                <option value="untimed">Untimed</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Feedback Timing</label>
              <select
                value={feedbackMode}
                onChange={(e) => setFeedbackMode(e.target.value as 'immediate' | 'after')}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="immediate">Immediate Feedback</option>
                <option value="after">After Submission</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={startSession}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
          >
            <Play className="h-4 w-4 fill-current" /> Start Part {selectedPart} Practice
          </button>
        </div>
      </div>
    );
  }

  // --- RESULTS ---
  if (submitted) {
    const correctCount = activeSession.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / activeSession.length) * 100);
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900/80">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
          <h2 className="mt-3 text-xl font-bold">Reading Part {selectedPart} Complete</h2>
          <div className="mt-2 font-mono text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {correctCount} / {activeSession.length} ({pct}%)
          </div>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveSession(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
            >
              Back to Reading Parts
            </button>
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Practice Again
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {activeSession.map((q, i) => {
            const ans = answers[q.id];
            const ok = ans === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-500">Q{i + 1} · {q.topicTag}</span>
                  <span className={ok ? 'font-bold text-emerald-500' : 'font-bold text-rose-500'}>
                    {ok ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                  Correct: ({['A', 'B', 'C', 'D'][q.correctIndex]}) {q.options[q.correctIndex]}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{q.explanationVi}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- ACTIVE READING RUNNER ---
  const current = activeSession[index];
  const chosen = answers[current.id];
  const revealNow = feedbackMode === 'immediate' && chosen !== undefined;
  const hasPassages = Boolean(current.passages && current.passages.length > 0);
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button
          type="button"
          onClick={() => setActiveSession(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Exit Practice
        </button>

        <div className="flex items-center gap-3">
          {timedMode && (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <Clock className="h-3.5 w-3.5" /> {mins}:{secs}
            </span>
          )}
          <span className="font-mono text-xs text-slate-500">
            Q {index + 1} / {activeSession.length}
          </span>
          <button
            type="button"
            onClick={handleFinishSession}
            className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            Submit Session
          </button>
        </div>
      </div>

      {/* Question Navigator Strip */}
      <div className="flex flex-wrap gap-1.5">
        {activeSession.map((q, i) => {
          const answered = answers[q.id] !== undefined;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition ${
                i === index
                  ? 'bg-indigo-600 text-white'
                  : answered
                    ? 'bg-teal-500/20 text-teal-600 dark:text-teal-300'
                    : 'border border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className={hasPassages ? 'grid grid-cols-1 gap-5 lg:grid-cols-12' : 'mx-auto max-w-3xl'}>
        {/* Left Passage Pane (Part 6 & 7) */}
        {hasPassages && current.passages && (
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/5 px-3.5 py-2 text-xs text-amber-700 dark:text-amber-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Highlighter className="h-3.5 w-3.5" /> Click any paragraph line below to highlight key evidence
              </span>
              <span className="font-mono text-[11px]">
                {current.passages.length === 1
                  ? 'Single Passage'
                  : current.passages.length === 2
                    ? 'Double Passage'
                    : 'Triple Passage'}
              </span>
            </div>

            {current.passages.map((p, pIdx) => (
              <div
                key={pIdx}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <div>
                    {p.label && (
                      <div className="font-mono text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                        {p.label}
                      </div>
                    )}
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h4>
                    {p.subtitle && <div className="mt-0.5 text-xs text-slate-500">{p.subtitle}</div>}
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-500 dark:bg-slate-800">
                    {p.type}
                  </span>
                </div>
                <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {p.body.split('\n').map((line, lIdx) => {
                    if (!line.trim()) return <div key={lIdx} className="h-1" />;
                    const hlKey = `${current.groupId}-${pIdx}-${lIdx}`;
                    const isHl = highlightedLines[hlKey];
                    return (
                      <p
                        key={lIdx}
                        onClick={() => toggleHighlight(hlKey)}
                        className={`cursor-pointer rounded-md px-1.5 py-0.5 transition ${
                          isHl
                            ? 'bg-amber-300/35 text-slate-950 dark:bg-amber-500/25 dark:text-amber-100'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {line}
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Question Card */}
        <div className={hasPassages ? 'lg:col-span-5' : ''}>
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                PART {current.part} · {current.topicTag}
              </span>
              <button
                type="button"
                onClick={() =>
                  markQuestionForReview({
                    questionId: current.id,
                    source: 'reading',
                    part: current.part,
                    topicTag: current.topicTag,
                    prompt: current.prompt,
                    options: [...current.options],
                    correctIndex: current.correctIndex,
                    explanationVi: current.explanationVi,
                    reason: 'marked',
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                <Bookmark className="h-3.5 w-3.5" /> Mark
              </button>
            </div>

            <h3 className="text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
              {current.prompt}
            </h3>

            <div className="space-y-2.5">
              {current.options.map((opt, i) => {
                const letter = ['A', 'B', 'C', 'D'][i];
                const isPicked = chosen === i;
                const isCorrect = i === current.correctIndex;
                let cls =
                  'border-slate-200 bg-slate-50 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/60';
                if (revealNow) {
                  if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
                  else if (isPicked) cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                } else if (isPicked) {
                  cls = 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-200';
                }
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelect(current, i)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${cls}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                      {letter}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {revealNow && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/70">
                <div className={`text-xs font-bold ${chosen === current.correctIndex ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {chosen === current.correctIndex ? 'Correct!' : `Answer: (${['A', 'B', 'C', 'D'][current.correctIndex]})`}
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{current.explanationVi}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => setIndex((i) => i - 1)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                Previous
              </button>
              {index + 1 < activeSession.length ? (
                <button
                  type="button"
                  onClick={() => setIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishSession}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  Finish & Score
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
