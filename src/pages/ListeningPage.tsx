import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Headphones,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DifficultyLevel, ToeicPart, ToeicQuestion } from '../types';
import {
  PART1_QUESTIONS,
  PART2_QUESTIONS,
  PART3_QUESTIONS,
  PART4_QUESTIONS,
} from '../data/toeicListeningData';
import { useAppState } from '../context/AppStateContext';
import { AudioPlayer } from '../components/ui/AudioPlayer';
import { PhotoSceneIllustration } from '../components/ui/PhotoSceneIllustration';
import { audioEngine } from '../utils/audioEngine';

const LISTENING_PARTS: {
  part: ToeicPart;
  title: string;
  subtitle: string;
  questions: ToeicQuestion[];
  defaultCount: number;
}[] = [
  { part: 1, title: 'Part 1: Photographs', subtitle: 'Inspect the scene and select the matching spoken description.', questions: PART1_QUESTIONS, defaultCount: 6 },
  { part: 2, title: 'Part 2: Question-Response', subtitle: 'Listen to a spoken prompt and choose the most natural response.', questions: PART2_QUESTIONS, defaultCount: 10 },
  { part: 3, title: 'Part 3: Conversations', subtitle: 'Multi-speaker workplace dialogues with 3 comprehension questions.', questions: PART3_QUESTIONS, defaultCount: 9 },
  { part: 4, title: 'Part 4: Short Talks', subtitle: 'Announcements, voicemails, briefings, and advertisements.', questions: PART4_QUESTIONS, defaultCount: 9 },
];

export const ListeningPage: React.FC = () => {
  const { recordAnswer, completePracticeSession, markQuestionForReview } = useAppState();

  const [selectedPart, setSelectedPart] = useState<ToeicPart>(1);
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(6);
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [feedbackMode, setFeedbackMode] = useState<'immediate' | 'after'>('immediate');

  const [activeSession, setActiveSession] = useState<ToeicQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const partMeta = LISTENING_PARTS.find((p) => p.part === selectedPart)!;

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
    setSecondsLeft(count * 45);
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
        source: 'listening',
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
    audioEngine.stop();
    let correct = 0;
    for (const q of activeSession) {
      const ans = answers[q.id];
      if (ans === q.correctIndex) correct += 1;
      if (feedbackMode === 'after' && ans !== undefined) {
        recordAnswer({
          questionId: q.id,
          source: 'listening',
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
      section: 'listening',
      title: `Listening Part ${selectedPart} Practice`,
      correct,
      total: activeSession.length,
      xpEarned: Math.max(25, correct * 12),
      coinsEarned: Math.max(10, correct * 5),
    });
  };

  // --- PRACTICE LAUNCHER ---
  if (!activeSession) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
            <Headphones className="h-3.5 w-3.5" /> Interactive Spoken Audio Engine · Parts 1–4
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            TOEIC Listening Practice
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Practice Parts 1–4 with real browser voice synthesis, multi-speaker dialogues, speed controls, transcripts, and Vietnamese explanations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LISTENING_PARTS.map((p) => {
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

        {/* Session Configuration Card */}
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
                {[3, 6, 9, 12, 15, availablePool.length]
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
                <option value="untimed">Untimed (Relaxed)</option>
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
                <option value="after">After Submission (Exam Style)</option>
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

  // --- RESULTS SUMMARY ---
  if (submitted) {
    const correctCount = activeSession.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / activeSession.length) * 100);
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900/80">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
          <h2 className="mt-3 text-xl font-bold">Listening Part {selectedPart} Complete</h2>
          <div className="mt-2 font-mono text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {correctCount} / {activeSession.length} ({pct}%)
          </div>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveSession(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
            >
              Change Part / Settings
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
                  Correct Answer: ({['A', 'B', 'C', 'D'][q.correctIndex]}) {q.options[q.correctIndex]}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{q.explanationVi}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- ACTIVE QUESTION RUNNER ---
  const current = activeSession[index];
  const chosen = answers[current.id];
  const revealNow = feedbackMode === 'immediate' && chosen !== undefined;
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button
          type="button"
          onClick={() => {
            audioEngine.stop();
            setActiveSession(null);
          }}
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

      {/* Main Listening Card */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
            PART {current.part} · {current.groupTitle ?? current.topicTag}
          </span>
          <button
            type="button"
            onClick={() =>
              markQuestionForReview({
                questionId: current.id,
                source: 'listening',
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
            <Bookmark className="h-3.5 w-3.5" /> Mark for Review
          </button>
        </div>

        {/* Part 1 Photo */}
        {current.photoScene && <PhotoSceneIllustration scene={current.photoScene} />}

        {/* Real Spoken Audio Player */}
        {current.audioScript && (
          <AudioPlayer
            script={current.audioScript}
            allowTranscript={revealNow}
            autoStopKey={current.groupId ?? current.id}
          />
        )}

        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{current.prompt}</h3>

        <div className="grid grid-cols-1 gap-2.5">
          {current.options.map((opt, i) => {
            const letter = ['A', 'B', 'C', 'D'][i];
            const isPicked = chosen === i;
            const isCorrect = i === current.correctIndex;
            // In authentic Part 1 & Part 2, hide spoken option text until revealed
            const hideOptionText = (current.part === 1 || current.part === 2) && !revealNow;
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
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${cls}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                  {letter}
                </span>
                <span>{hideOptionText ? `Option (${letter}) — Listen to audio` : opt}</span>
              </button>
            );
          })}
        </div>

        {revealNow && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/70">
            <div className={`text-xs font-bold ${chosen === current.correctIndex ? 'text-emerald-500' : 'text-rose-500'}`}>
              {chosen === current.correctIndex ? 'Correct!' : `Correct Answer: (${['A', 'B', 'C', 'D'][current.correctIndex]})`}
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
              Next Question <ArrowRight className="h-3.5 w-3.5" />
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
  );
};
