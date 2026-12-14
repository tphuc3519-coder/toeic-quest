import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Swords,
  Trophy,
  Zap,
} from 'lucide-react';
import { QuickBattleMode } from '../../types';
import { ALL_GRAMMAR_QUESTIONS } from '../../data/grammar';
import { VOCABULARY_WORDS } from '../../data/vocabData';
import { PART5_QUESTIONS } from '../../data/toeicReadingData';
import { useAppState } from '../../context/AppStateContext';
import { audioEngine } from '../../utils/audioEngine';
import { getLocalDateKey } from '../../utils/scoring';

interface BattleQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  tag: string;
}

const BATTLE_MODES: {
  id: QuickBattleMode;
  title: string;
  subtitle: string;
  durationSec: number;
  questionCount: number;
  badge: string;
}[] = [
  { id: 'blitz-10', title: '10-Second Blitz', subtitle: 'Ultra-fast reflex sprint — answer as many as possible in 10s.', durationSec: 10, questionCount: 25, badge: '10s' },
  { id: 'blitz-30', title: '30-Second Sprint', subtitle: 'High-tempo grammar & TOEIC showdown in 30 seconds.', durationSec: 30, questionCount: 30, badge: '30s' },
  { id: 'blitz-60', title: '60-Second Arena', subtitle: 'Full-minute endurance battle with speed & combo multipliers.', durationSec: 60, questionCount: 40, badge: '60s' },
  { id: 'random-grammar', title: 'Random Grammar Quiz', subtitle: '10 randomized questions drawn across all 10 Grammar Zones.', durationSec: 90, questionCount: 10, badge: 'Grammar' },
  { id: 'vocab-battle', title: 'Vocabulary Battle', subtitle: 'Match 10 high-frequency TOEIC business words to meanings.', durationSec: 75, questionCount: 10, badge: 'Vocab' },
  { id: 'mixed-toeic', title: 'Mixed TOEIC Quiz', subtitle: '12 authentic Part 5 & Grammar questions under exam pace.', durationSec: 120, questionCount: 12, badge: 'TOEIC' },
  { id: 'daily-challenge', title: 'Daily Knowledge Challenge', subtitle: 'Today’s seeded 10-question challenge — bonus daily credit!', durationSec: 90, questionCount: 10, badge: 'Daily' },
];

function shuffle<T>(arr: T[], seed?: number): T[] {
  const copy = [...arr];
  let s = seed ?? Math.floor(Math.random() * 100000);
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildVocabBattleQuestions(seed?: number): BattleQuestion[] {
  const pool = shuffle(VOCABULARY_WORDS, seed);
  return pool.slice(0, 15).map((w) => {
    const distractors = shuffle(
      VOCABULARY_WORDS.filter((o) => o.id !== w.id),
      seed ? seed + w.word.length : undefined
    )
      .slice(0, 3)
      .map((d) => d.meaningVi);
    const options = shuffle([w.meaningVi, ...distractors], seed ? seed + 7 : undefined);
    return {
      id: `vb-${w.id}`,
      prompt: `What is the Vietnamese meaning of "${w.word}" (${w.partOfSpeech})?`,
      options,
      correctIndex: options.indexOf(w.meaningVi),
      explanationVi: `${w.word} (${w.pronunciation}): ${w.meaningVi}. Ví dụ: ${w.exampleEn}`,
      tag: w.topicId,
    };
  });
}

function buildBattleDeck(mode: QuickBattleMode): BattleQuestion[] {
  const today = getLocalDateKey();
  const dailySeed = today.split('-').reduce((acc, n) => acc * 31 + Number(n), 17);

  if (mode === 'vocab-battle') {
    return buildVocabBattleQuestions();
  }

  const grammarDeck: BattleQuestion[] = ALL_GRAMMAR_QUESTIONS.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
    tag: 'Grammar',
  }));

  const toeicDeck: BattleQuestion[] = PART5_QUESTIONS.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
    tag: q.topicTag,
  }));

  if (mode === 'random-grammar') return shuffle(grammarDeck).slice(0, 10);
  if (mode === 'mixed-toeic') return shuffle([...toeicDeck, ...grammarDeck.slice(0, 15)]).slice(0, 12);
  if (mode === 'daily-challenge') {
    const vocab = buildVocabBattleQuestions(dailySeed).slice(0, 3);
    const mixed = shuffle([...toeicDeck, ...grammarDeck], dailySeed).slice(0, 7);
    return shuffle([...vocab, ...mixed], dailySeed);
  }
  return shuffle([...toeicDeck, ...grammarDeck]);
}

export const QuickBattleArena: React.FC = () => {
  const { state, recordMiniGameResult, logFeatureActivity } = useAppState();
  const [activeMode, setActiveMode] = useState<QuickBattleMode | null>(null);
  const [deck, setDeck] = useState<BattleQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [speedBonusTotal, setSpeedBonusTotal] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [finished, setFinished] = useState(false);

  const qStartRef = useRef<number>(Date.now());
  const finishedRef = useRef<boolean>(false);

  const modeSpec = useMemo(
    () => BATTLE_MODES.find((m) => m.id === activeMode),
    [activeMode]
  );

  const finishBattle = (
    finalScore: number,
    finalCorrect: number,
    finalAnswered: number,
    spec = modeSpec
  ) => {
    if (finishedRef.current || !spec) return;
    finishedRef.current = true;
    setFinished(true);
    const xpEarned = Math.max(20, Math.min(180, Math.round(finalScore / 10) + finalCorrect * 6));
    const coinsEarned = Math.max(10, Math.min(80, Math.round(xpEarned * 0.45)));
    recordMiniGameResult({
      gameMode: `qb-${spec.id}`,
      title: `Quick Battle: ${spec.title}`,
      score: finalScore,
      correct: finalCorrect,
      total: Math.max(1, finalAnswered),
      xpEarned,
      coinsEarned,
      isQuickBattle: true,
      isDailyChallenge: spec.id === 'daily-challenge',
    });
  };

  useEffect(() => {
    if (!activeMode || finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishBattle(score, correctCount, answeredCount);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, finished, score, correctCount, answeredCount]);

  const startBattle = (mode: QuickBattleMode) => {
    const spec = BATTLE_MODES.find((m) => m.id === mode)!;
    const built = buildBattleDeck(mode);
    finishedRef.current = false;
    setActiveMode(mode);
    setDeck(built);
    setQIndex(0);
    setTimeLeft(spec.durationSec);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setSpeedBonusTotal(0);
    setFeedback(null);
    setFinished(false);
    qStartRef.current = Date.now();
    logFeatureActivity({
      type: 'mini-game',
      title: `Chơi Quick Battle: ${spec.title}`,
      subtitle: 'Đã vào trận',
    });
  };

  const handleAnswer = (optIdx: number) => {
    if (finished || feedback !== null || !modeSpec) return;
    const current = deck[qIndex];
    const elapsedSec = (Date.now() - qStartRef.current) / 1000;
    const isCorrect = optIdx === current.correctIndex;
    const nextAnswered = answeredCount + 1;

    let nextScore = score;
    let nextCorrect = correctCount;
    let nextCombo = combo;

    if (isCorrect) {
      audioEngine.playSoundEffect('correct');
      const speedBonus = Math.max(0, Math.round((6 - Math.min(6, elapsedSec)) * 12));
      nextCombo = combo + 1;
      const comboBonus = nextCombo >= 2 ? nextCombo * 15 : 0;
      nextScore = score + 100 + speedBonus + comboBonus;
      nextCorrect = correctCount + 1;
      setSpeedBonusTotal((s) => s + speedBonus);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setScore(nextScore);
      setCorrectCount(nextCorrect);
      setFeedback('correct');
    } else {
      audioEngine.playSoundEffect('wrong');
      setCombo(0);
      setFeedback('wrong');
    }
    setAnsweredCount(nextAnswered);

    const isBlitz = activeMode?.startsWith('blitz-');
    window.setTimeout(() => {
      setFeedback(null);
      const nextIdx = qIndex + 1;
      if (!isBlitz && nextIdx >= deck.length) {
        finishBattle(nextScore, nextCorrect, nextAnswered);
      } else {
        setQIndex(nextIdx % deck.length);
        qStartRef.current = Date.now();
      }
    }, 320);
  };

  const today = getLocalDateKey();
  const dailyDone = state.stats.lastDailyChallengeDate === today;

  if (!activeMode || !modeSpec) {
    return (
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-5 dark:bg-indigo-950/20 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Swords className="h-4 w-4" /> Quick Battle Arena
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              Fast-Paced Competitive TOEIC Sprints
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Speed bonus for quick answers + exponential combo streak bonus. Architecture ready for live multiplayer matchmaking.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-right dark:border-slate-800 dark:bg-slate-900">
            <div className="text-[11px] text-slate-500">Battles Completed</div>
            <div className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {state.stats.quickBattlesCompleted}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BATTLE_MODES.map((m) => {
            const best = state.highScores[`qb-${m.id}`] ?? 0;
            const isDaily = m.id === 'daily-challenge';
            return (
              <div
                key={m.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition hover:border-indigo-500/50 dark:bg-slate-900/75 ${
                  isDaily
                    ? 'border-amber-500/40'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {m.badge}
                    </span>
                    {isDaily && dailyDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CalendarCheck className="h-3.5 w-3.5" /> Cleared Today
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-slate-500">
                        Best: {best} pts
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {m.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startBattle(m.id)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Start Battle
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (finished) {
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-500">
          <Trophy className="h-8 w-8" />
        </div>
        <div className="mt-3 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          {modeSpec.title} Complete
        </div>
        <div className="mt-2 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
          {score.toLocaleString()} <span className="text-base font-normal text-slate-500">pts</span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">Accuracy</div>
            <div className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {accuracy}%
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">Max Combo</div>
            <div className="mt-1 font-mono text-lg font-bold text-orange-500">
              {maxCombo}x
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">Speed Bonus</div>
            <div className="mt-1 font-mono text-lg font-bold text-indigo-500">
              +{speedBonusTotal}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveMode(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Modes
          </button>
          <button
            type="button"
            onClick={() => startBattle(activeMode)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Play Again
          </button>
        </div>
      </div>
    );
  }

  const current = deck[qIndex];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button
          type="button"
          onClick={() => setActiveMode(null)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Exit
        </button>

        <div className="flex items-center gap-4 font-mono text-sm font-bold">
          <span
            className={`inline-flex items-center gap-1.5 ${
              timeLeft <= 5 ? 'text-rose-500' : 'text-indigo-600 dark:text-indigo-400'
            }`}
          >
            <Clock className="h-4 w-4" /> {timeLeft}s
          </span>
          <span className="inline-flex items-center gap-1 text-orange-500">
            <Flame className="h-4 w-4" /> {combo}x
          </span>
          <span className="inline-flex items-center gap-1 text-amber-500">
            <Zap className="h-4 w-4" /> {score} pts
          </span>
        </div>
      </div>

      {/* Question Card */}
      <div
        className={`rounded-2xl border bg-white p-6 transition dark:bg-slate-900/80 ${
          feedback === 'correct'
            ? 'border-emerald-500'
            : feedback === 'wrong'
              ? 'animate-shake-hit border-rose-500'
              : 'border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" /> {modeSpec.title}
          </span>
          <span className="font-mono">Answered: {answeredCount}</span>
        </div>

        <h3 className="mt-4 text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
          {current.prompt}
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {current.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleAnswer(i)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm font-medium text-slate-800 transition hover:border-indigo-500 hover:bg-indigo-500/5 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-300 font-mono text-xs font-bold dark:border-slate-700">
                {['A', 'B', 'C', 'D'][i]}
              </span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
