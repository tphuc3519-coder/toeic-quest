import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Gamepad2,
  Heart,
  Layers,
  Play,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Type,
  XCircle,
  Zap,
} from 'lucide-react';
import { GrammarQuestion, MiniGameMode } from '../types';
import { ALL_GRAMMAR_LESSONS, ALL_GRAMMAR_QUESTIONS, GRAMMAR_ZONES } from '../data/grammar';
import { VOCABULARY_WORDS } from '../data/vocabData';
import { BOSS_DEFINITIONS, BossDefinition } from '../data/gamificationData';
import { useAppState } from '../context/AppStateContext';
import { audioEngine } from '../utils/audioEngine';
import { QuickBattleArena } from '../components/games/QuickBattleArena';

interface MiniGamesPageProps {
  initialZoneId?: string | null;
  initialSubTab?: string | null;
}

const GAME_CARDS: {
  id: MiniGameMode;
  title: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  { id: 'word-rush', title: 'Word Rush', tagline: 'Speed + Combos', description: 'Beat the countdown per question. Faster answers earn bonus XP and combo streaks.', icon: Zap, accent: 'text-amber-500' },
  { id: 'sentence-builder', title: 'Sentence Builder', tagline: 'Drag & Arrange', description: 'Arrange scrambled words into grammatically sound TOEIC sentences.', icon: Layers, accent: 'text-indigo-500' },
  { id: 'grammar-hunter', title: 'Grammar Hunter', tagline: 'Spot the Error', description: 'Identify and highlight the exact grammatical mistake inside business sentences.', icon: Search, accent: 'text-rose-500' },
  { id: 'fill-the-gap', title: 'Fill The Gap', tagline: 'Choice or Typed', description: 'Complete missing grammar tokens in multiple-choice or typed-input mode.', icon: Type, accent: 'text-teal-500' },
  { id: 'true-or-false', title: 'True or False', tagline: 'Rapid Judgment', description: 'Decide quickly whether grammar rules and TOEIC statements are accurate.', icon: CheckCircle2, accent: 'text-emerald-500' },
  { id: 'memory-match', title: 'Memory Match', tagline: '3 Card Decks', description: 'Match vocabulary meanings, grammar formulas, or word parts of speech.', icon: Sparkles, accent: 'text-violet-500' },
  { id: 'boss-battle', title: 'Boss Battle', tagline: 'RPG Combat', description: 'Deal damage with correct streaks, protect your health, and defeat 3 TOEIC bosses.', icon: Shield, accent: 'text-rose-500' },
  { id: 'survival-mode', title: 'Survival Mode', tagline: '3 Lives Endless', description: 'Continuous escalating difficulty with 3 hearts. Chase your all-time high score.', icon: Flame, accent: 'text-orange-500' },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Curated extra items so Sentence Builder, Grammar Hunter & True/False always have rich variety
const SENTENCE_BUILDER_BANK: { words: string[]; hintVi: string }[] = [
  { words: ['The', 'regional', 'warehouse', 'checks', 'inventory', 'every', 'Friday.'], hintVi: 'Thì Hiện tại đơn — thói quen định kỳ' },
  { words: ['Revenue', 'has', 'grown', 'steadily', 'since', 'last', 'year.'], hintVi: 'Thì Hiện tại hoàn thành với since' },
  { words: ['All', 'invoices', 'must', 'be', 'approved', 'by', 'finance.'], hintVi: 'Câu bị động với động từ khuyết thiếu' },
  { words: ['Should', 'you', 'need', 'help,', 'please', 'email', 'support.'], hintVi: 'Đảo ngữ câu điều kiện loại 1' },
  { words: ['By', 'Friday,', 'we', 'will', 'have', 'finished', 'the', 'audit.'], hintVi: 'Thì Tương lai hoàn thành' },
  { words: ['Please', 'fill', 'out', 'the', 'registration', 'form', 'carefully.'], hintVi: 'Cụm động từ fill out' },
  { words: ['Despite', 'the', 'heavy', 'rain,', 'the', 'expo', 'opened', 'early.'], hintVi: 'Giới từ Despite + cụm danh từ' },
  { words: ['The', 'new', 'software', 'makes', 'payroll', 'much', 'faster.'], hintVi: 'Cấu trúc make + O + Adj' },
];

const ERROR_HUNTER_BANK: { segments: string[]; errorIndex: number; correction: string; explanationVi: string }[] = [
  { segments: ['The regional warehouse', 'check', 'inventory levels', 'every Friday afternoon.'], errorIndex: 1, correction: 'checks', explanationVi: 'Chủ ngữ số ít "The regional warehouse" -> động từ chia "checks".' },
  { segments: ['Ms. Park', 'worked', 'at this headquarters', 'since 2018.'], errorIndex: 1, correction: 'has worked', explanationVi: 'Có "since 2018" -> phải dùng Hiện tại hoàn thành "has worked".' },
  { segments: ['Please store', 'all lab', 'equipments', 'in cabinet B.'], errorIndex: 2, correction: 'equipment', explanationVi: '"Equipment" là danh từ không đếm được, không thêm -s.' },
  { segments: ['Although', 'the tight deadline,', 'the designers delivered', 'an exceptional layout.'], errorIndex: 0, correction: 'Despite', explanationVi: '"The tight deadline" là cụm danh từ -> dùng giới từ "Despite".' },
  { segments: ['Please finish', 'the quarterly report', 'until', 'Friday afternoon.'], errorIndex: 2, correction: 'by', explanationVi: 'Hạn chót hoàn thành một việc dùng "by", không dùng "until".' },
  { segments: ['The number of', 'registered delegates', 'have increased', 'dramatically.'], errorIndex: 2, correction: 'has increased', explanationVi: '"The number of + N số nhiều" luôn chia động từ số ít -> "has increased".' },
  { segments: ['We look forward', 'to meet', 'your engineering team', 'next week.'], errorIndex: 1, correction: 'to meeting', explanationVi: 'Cụm "look forward to" theo sau bởi V-ing -> "to meeting".' },
  { segments: ['It is essential', 'that the report', 'is submitted', 'before noon.'], errorIndex: 2, correction: 'be submitted', explanationVi: 'Thức giả định bị động: "essential that + S + be + V3/ed".' },
  { segments: ['Our new branch', 'is', 'very larger', 'than the downtown office.'], errorIndex: 2, correction: 'much larger', explanationVi: 'Trước so sánh hơn dùng "much / far", không dùng "very".' },
  { segments: ['Please email me', 'as soon as', 'the director will return', 'from Tokyo.'], errorIndex: 2, correction: 'the director returns', explanationVi: 'Mệnh đề thời gian sau "as soon as" chia Hiện tại đơn.' },
];

const TRUE_FALSE_BANK: { statement: string; isTrue: boolean; explanationVi: string }[] = [
  { statement: '"Equipment", "information", and "luggage" are uncountable nouns and never take -s.', isTrue: true, explanationVi: 'Đúng! Đây là các danh từ không đếm được kinh điển trong TOEIC.' },
  { statement: 'In TOEIC, "Although" can be followed directly by a noun phrase without a verb.', isTrue: false, explanationVi: 'Sai! "Although" là liên từ, bắt buộc theo sau bởi mệnh đề (S + V).' },
  { statement: '"By the end of next month" is a classic trigger for the Future Perfect tense.', isTrue: true, explanationVi: 'Đúng! "By + mốc tương lai" -> will have + V3/ed.' },
  { statement: '"Timely", "costly", and "quarterly" are adverbs because they end in -ly.', isTrue: false, explanationVi: 'Sai! Đây đều là TÍNH TỪ đuôi -ly rất hay bẫy trong Part 5.' },
  { statement: '"The number of applicants" takes a singular verb (e.g., "has risen").', isTrue: true, explanationVi: 'Đúng! "The number of" chia số ít, còn "A number of" chia số nhiều.' },
  { statement: 'After "look forward to" and "be committed to", use the base verb (V_inf).', isTrue: false, explanationVi: 'Sai! "To" ở đây là giới từ nên bắt buộc dùng V-ing.' },
  { statement: '"Should you have any questions" is a formal inverted Type 1 conditional.', isTrue: true, explanationVi: 'Đúng! Đảo "Should" lên đầu thay cho "If you should...".' },
  { statement: 'You can use "very" to emphasize a comparative adjective like "very faster".', isTrue: false, explanationVi: 'Sai! Trước so sánh hơn dùng "much / far / significantly", không dùng "very".' },
  { statement: 'In the subjunctive ("recommended that she submit"), the verb stays in base form.', isTrue: true, explanationVi: 'Đúng! Thức giả định giữ động từ nguyên mẫu không thêm -s/-ed.' },
  { statement: '"Unless you do not confirm" is the correct way to say "If you do not confirm".', isTrue: false, explanationVi: 'Sai! "Unless" đã mang nghĩa phủ định (= If not), không thêm "do not".' },
];

export const MiniGamesPage: React.FC<MiniGamesPageProps> = ({
  initialZoneId,
  initialSubTab,
}) => {
  const { state, recordMiniGameResult, recordAnswer, logFeatureActivity } = useAppState();
  const [hubTab, setHubTab] = useState<'grammar-games' | 'quick-battle'>(
    initialSubTab === 'quick-battle' ? 'quick-battle' : 'grammar-games'
  );
  const [zoneFilter, setZoneFilter] = useState<string>(initialZoneId ?? 'all');
  const [activeGame, setActiveGame] = useState<MiniGameMode | null>(null);

  useEffect(() => {
    if (initialZoneId) {
      setZoneFilter(initialZoneId);
      setHubTab('grammar-games');
    }
  }, [initialZoneId]);

  useEffect(() => {
    if (initialSubTab === 'quick-battle') {
      setHubTab('quick-battle');
      setActiveGame(null);
    }
  }, [initialSubTab]);

  const filteredQuestions = useMemo(() => {
    if (zoneFilter === 'all') return ALL_GRAMMAR_QUESTIONS;
    const zq = ALL_GRAMMAR_QUESTIONS.filter((q) => q.zoneId === zoneFilter);
    return zq.length >= 4 ? zq : ALL_GRAMMAR_QUESTIONS;
  }, [zoneFilter]);

  const exitGame = () => setActiveGame(null);

  const launchGame = (id: MiniGameMode) => {
    const meta = GAME_CARDS.find((g) => g.id === id);
    setActiveGame(id);
    logFeatureActivity({
      type: 'mini-game',
      title: `Chơi Mini Game: ${meta?.title ?? id}`,
      subtitle: 'Đã vào trận',
    });
  };

  // Active Game Views
  if (activeGame === 'word-rush') {
    return (
      <WordRushGame
        questions={filteredQuestions}
        onExit={exitGame}
        onFinish={(res) => recordMiniGameResult({ ...res, alreadyCountedAnswers: true })}
        onAnswer={recordAnswer}
      />
    );
  }
  if (activeGame === 'sentence-builder') {
    return <SentenceBuilderGame onExit={exitGame} onFinish={recordMiniGameResult} />;
  }
  if (activeGame === 'grammar-hunter') {
    return <GrammarHunterGame onExit={exitGame} onFinish={recordMiniGameResult} />;
  }
  if (activeGame === 'fill-the-gap') {
    return (
      <FillTheGapGame
        questions={filteredQuestions}
        onExit={exitGame}
        onFinish={(res) => recordMiniGameResult({ ...res, alreadyCountedAnswers: true })}
        onAnswer={recordAnswer}
      />
    );
  }
  if (activeGame === 'true-or-false') {
    return <TrueFalseGame onExit={exitGame} onFinish={recordMiniGameResult} />;
  }
  if (activeGame === 'memory-match') {
    return <MemoryMatchGame onExit={exitGame} onFinish={recordMiniGameResult} />;
  }
  if (activeGame === 'boss-battle') {
    return <BossBattleGame onExit={exitGame} onFinish={recordMiniGameResult} defeatedIds={state.defeatedBossIds} />;
  }
  if (activeGame === 'survival-mode') {
    return <SurvivalModeGame questions={filteredQuestions} highScore={state.highScores['survival-mode'] ?? 0} onExit={exitGame} onFinish={recordMiniGameResult} />;
  }

  return (
    <div className="space-y-6">
      {/* Header & Top Switcher */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Gamepad2 className="h-3.5 w-3.5" /> 8 Grammar Mini Games + 7 Quick Battles
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Mini Games & Quick Battle
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Turn grammar rules and TOEIC patterns into rapid reflexes, combos, and boss victories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHubTab('grammar-games')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              hubTab === 'grammar-games'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Gamepad2 className="h-4 w-4" /> Grammar Mini Games (8)
          </button>
          <button
            type="button"
            onClick={() => setHubTab('quick-battle')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              hubTab === 'quick-battle'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Swords className="h-4 w-4" /> Quick Battle Arena (7)
          </button>
        </div>
      </div>

      {hubTab === 'quick-battle' ? (
        <QuickBattleArena />
      ) : (
        <>
          {/* Zone Scope Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900/75">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Question Pool Filter (for Word Rush, Fill The Gap, Survival):
            </span>
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">All 10 Grammar Zones (Full Mix)</option>
              {GRAMMAR_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  Zone {z.number}: {z.title} ({z.titleVi})
                </option>
              ))}
            </select>
          </div>

          {/* 8 Game Mode Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GAME_CARDS.map((g) => {
              const Icon = g.icon;
              const best = state.highScores[g.id] ?? 0;
              return (
                <div
                  key={g.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                        <Icon className={`h-5 w-5 ${g.accent}`} />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {g.tagline}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                      {g.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {g.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3">
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] text-slate-500">
                      <span>High Score</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{best}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => launchGame(g.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Play Now
                    </button>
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
// Shared Game Result Screen
// ============================================================================
const GameResultsCard: React.FC<{
  title: string;
  score: number;
  correct: number;
  total: number;
  extraNote?: string;
  onReplay: () => void;
  onExit: () => void;
}> = ({ title, score, correct, total, extraNote, onReplay, onExit }) => {
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-500">
        <Trophy className="h-8 w-8" />
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="mt-2 font-mono text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
        {score} <span className="text-sm font-normal text-slate-500">pts</span>
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Accuracy: <strong className="font-mono">{correct}/{total} ({acc}%)</strong>
      </p>
      {extraNote && <p className="mt-1 text-xs font-medium text-teal-600 dark:text-teal-400">{extraNote}</p>}
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Games
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Play Again
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// A. WORD RUSH (Countdown per question + speed bonus + combo)
// ============================================================================
const WordRushGame: React.FC<{
  questions: GrammarQuestion[];
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
  onAnswer: ReturnType<typeof useAppState>['recordAnswer'];
}> = ({ questions, onExit, onFinish, onAnswer }) => {
  const [deck, setDeck] = useState(() => shuffle(questions).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [timer, setTimer] = useState(12);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || picked !== null) return;
    const t = window.setInterval(() => {
      setTimer((p) => {
        if (p <= 1) {
          handlePick(-1);
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, done, picked]);

  const current = deck[idx];

  const handlePick = (optIdx: number) => {
    if (picked !== null || done) return;
    setPicked(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    const nextScore = isCorrect ? score + 100 + timer * 10 + combo * 20 : score;
    const nextCorrect = isCorrect ? correct + 1 : correct;
    if (isCorrect) {
      audioEngine.playSoundEffect('correct');
      setScore(nextScore);
      setCorrect(nextCorrect);
      setCombo((c) => c + 1);
    } else {
      audioEngine.playSoundEffect('wrong');
      setCombo(0);
    }
    if (optIdx >= 0) {
      onAnswer({
        questionId: current.id,
        source: 'grammar',
        lessonId: current.lessonId,
        topicTag: 'Word Rush',
        prompt: current.prompt,
        options: current.options,
        correctIndex: current.correctIndex,
        selectedIndex: optIdx,
        explanationVi: current.explanationVi,
        responseTimeSeconds: 12 - timer,
      });
    }
    window.setTimeout(() => {
      if (idx + 1 >= deck.length) {
        setDone(true);
        onFinish({
          gameMode: 'word-rush',
          title: 'Word Rush',
          score: nextScore,
          correct: nextCorrect,
          total: deck.length,
          xpEarned: Math.max(25, Math.round(nextScore / 14)),
          coinsEarned: Math.max(12, Math.round(nextScore / 30)),
        });
      } else {
        setIdx((i) => i + 1);
        setPicked(null);
        setTimer(12);
      }
    }, 650);
  };

  if (done) {
    return (
      <GameResultsCard
        title="Word Rush Complete!"
        score={score}
        correct={correct}
        total={deck.length}
        onReplay={() => {
          setDeck(shuffle(questions).slice(0, 8));
          setIdx(0);
          setTimer(12);
          setScore(0);
          setCombo(0);
          setCorrect(0);
          setPicked(null);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit Word Rush
        </button>
        <div className="flex items-center gap-4 font-mono text-sm font-bold">
          <span className={timer <= 4 ? 'text-rose-500' : 'text-indigo-500'}>
            <Clock className="mr-1 inline h-4 w-4" /> {timer}s
          </span>
          <span className="text-orange-500">
            <Flame className="mr-1 inline h-4 w-4" /> {combo}x
          </span>
          <span className="text-amber-500">{score} pts</span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="text-xs font-mono text-slate-500">Question {idx + 1} / {deck.length}</div>
        <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{current.prompt}</h3>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {current.options.map((opt, i) => {
            let cls = 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60';
            if (picked !== null) {
              if (i === current.correctIndex) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
              else if (i === picked) cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
            }
            return (
              <button
                key={i}
                type="button"
                disabled={picked !== null}
                onClick={() => handlePick(i)}
                className={`rounded-xl border p-4 text-left text-sm font-medium transition hover:border-indigo-500 ${cls}`}
              >
                <span className="mr-2 font-mono font-bold">{['A', 'B', 'C', 'D'][i]}.</span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// B. SENTENCE BUILDER (Click or Drag-and-Drop word ordering)
// ============================================================================
const SentenceBuilderGame: React.FC<{
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ onExit, onFinish }) => {
  const [deck, setDeck] = useState(() => shuffle(SENTENCE_BUILDER_BANK).slice(0, 6));
  const [idx, setIdx] = useState(0);
  const [available, setAvailable] = useState<{ id: number; text: string }[]>([]);
  const [built, setBuilt] = useState<{ id: number; text: string }[]>([]);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const loadSentence = (item: { words: string[] }) => {
    const tokens = item.words.map((w, i) => ({ id: i, text: w }));
    setAvailable(shuffle(tokens));
    setBuilt([]);
    setResult(null);
  };

  useEffect(() => {
    loadSentence(deck[idx]);
  }, [deck, idx]);

  const addToken = (tok: { id: number; text: string }) => {
    if (result !== null) return;
    setAvailable((a) => a.filter((t) => t.id !== tok.id));
    setBuilt((b) => [...b, tok]);
  };

  const removeToken = (tok: { id: number; text: string }) => {
    if (result !== null) return;
    setBuilt((b) => b.filter((t) => t.id !== tok.id));
    setAvailable((a) => [...a, tok]);
  };

  const handleCheck = () => {
    const userStr = built.map((t) => t.text).join(' ');
    const targetStr = deck[idx].words.join(' ');
    const ok = userStr === targetStr;
    audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
    setResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setScore((s) => s + 150);
      setCorrect((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setDone(true);
      onFinish({
        gameMode: 'sentence-builder',
        title: 'Sentence Builder',
        score,
        correct,
        total: deck.length,
        xpEarned: Math.max(30, correct * 20),
        coinsEarned: Math.max(15, correct * 9),
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  if (done) {
    return (
      <GameResultsCard
        title="Sentence Builder Complete!"
        score={score}
        correct={correct}
        total={deck.length}
        onReplay={() => {
          setDeck(shuffle(SENTENCE_BUILDER_BANK).slice(0, 6));
          setIdx(0);
          setScore(0);
          setCorrect(0);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit Sentence Builder
        </button>
        <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
          {idx + 1}/{deck.length} · {score} pts
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
          Hint: {deck[idx].hintVi}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Click words (or drag them into the answer box) to arrange the correct sentence.
        </p>

        {/* Drop Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            const idStr = e.dataTransfer.getData('text/plain');
            const tok = available.find((t) => String(t.id) === idStr);
            if (tok) addToken(tok);
          }}
          className={`mt-4 flex min-h-[76px] flex-wrap items-center gap-2 rounded-xl border-2 border-dashed p-4 ${
            result === 'correct'
              ? 'border-emerald-500 bg-emerald-500/10'
              : result === 'wrong'
                ? 'border-rose-500 bg-rose-500/10'
                : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950/60'
          }`}
        >
          {built.length === 0 ? (
            <span className="text-xs text-slate-400">Tap or drag word tiles here...</span>
          ) : (
            built.map((tok) => (
              <button
                key={tok.id}
                type="button"
                onClick={() => removeToken(tok)}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500"
              >
                {tok.text}
              </button>
            ))
          )}
        </div>

        {/* Word Bank */}
        <div className="mt-4 flex flex-wrap gap-2">
          {available.map((tok) => (
            <button
              key={tok.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', String(tok.id))}
              onClick={() => addToken(tok)}
              className="cursor-grab rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {tok.text}
            </button>
          ))}
        </div>

        {result && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/70">
            <div className={result === 'correct' ? 'font-bold text-emerald-500' : 'font-bold text-rose-500'}>
              {result === 'correct' ? 'Perfect sentence order! (+150 pts)' : `Correct order: ${deck[idx].words.join(' ')}`}
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-between">
          <button
            type="button"
            disabled={result !== null}
            onClick={() => loadSentence(deck[idx])}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
          >
            Reset Words
          </button>
          {result === null ? (
            <button
              type="button"
              disabled={available.length > 0}
              onClick={handleCheck}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-indigo-500"
            >
              Check Sentence
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              {idx + 1 < deck.length ? 'Next Sentence' : 'Finish'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// C. GRAMMAR HUNTER (Identify & click the erroneous segment)
// ============================================================================
const GrammarHunterGame: React.FC<{
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ onExit, onFinish }) => {
  const [deck, setDeck] = useState(() => shuffle(ERROR_HUNTER_BANK).slice(0, 7));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];

  const handleSelectSeg = (segIdx: number) => {
    if (selected !== null) return;
    setSelected(segIdx);
    const ok = segIdx === current.errorIndex;
    audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
    if (ok) {
      setScore((s) => s + 140);
      setCorrect((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setDone(true);
      onFinish({
        gameMode: 'grammar-hunter',
        title: 'Grammar Hunter',
        score,
        correct,
        total: deck.length,
        xpEarned: Math.max(25, correct * 18),
        coinsEarned: Math.max(12, correct * 8),
      });
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  if (done) {
    return (
      <GameResultsCard
        title="Grammar Hunter Complete!"
        score={score}
        correct={correct}
        total={deck.length}
        onReplay={() => {
          setDeck(shuffle(ERROR_HUNTER_BANK).slice(0, 7));
          setIdx(0);
          setSelected(null);
          setScore(0);
          setCorrect(0);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit Grammar Hunter
        </button>
        <div className="font-mono text-sm font-bold text-rose-500">
          Case {idx + 1}/{deck.length} · {score} pts
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="text-xs font-semibold uppercase tracking-wider text-rose-500">
          Click the grammatically incorrect segment:
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {current.segments.map((seg, i) => {
            let cls =
              'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-500 hover:bg-rose-500/5 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100';
            if (selected !== null) {
              if (i === current.errorIndex) {
                cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
              } else if (i === selected) {
                cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
              }
            }
            return (
              <button
                key={i}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelectSeg(i)}
                className={`rounded-xl border px-4 py-3 text-base font-semibold transition ${cls}`}
              >
                {seg}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Correction: "{current.segments[current.errorIndex]}" → "{current.correction}"
            </div>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{current.explanationVi}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                {idx + 1 < deck.length ? 'Next Case' : 'See Results'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// D. FILL THE GAP (Multiple-Choice AND Typed-Answer toggle)
// ============================================================================
const FillTheGapGame: React.FC<{
  questions: GrammarQuestion[];
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
  onAnswer: ReturnType<typeof useAppState>['recordAnswer'];
}> = ({ questions, onExit, onFinish, onAnswer }) => {
  const [inputMode, setInputMode] = useState<'choice' | 'typed'>('choice');
  const [deck, setDeck] = useState(() => shuffle(questions).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [typedValue, setTypedValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];
  const expectedText = current.options[current.correctIndex];

  const evaluate = (isCorrect: boolean, selectedIndex: number) => {
    audioEngine.playSoundEffect(isCorrect ? 'correct' : 'wrong');
    setStatus(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setScore((s) => s + (inputMode === 'typed' ? 160 : 110));
      setCorrect((c) => c + 1);
    }
    onAnswer({
      questionId: current.id,
      source: 'grammar',
      lessonId: current.lessonId,
      topicTag: 'Fill The Gap',
      prompt: current.prompt,
      options: current.options,
      correctIndex: current.correctIndex,
      selectedIndex,
      explanationVi: current.explanationVi,
    });
  };

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle' || !typedValue.trim()) return;
    const ok = typedValue.trim().toLowerCase() === expectedText.trim().toLowerCase();
    evaluate(ok, ok ? current.correctIndex : -1);
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setDone(true);
      onFinish({
        gameMode: 'fill-the-gap',
        title: `Fill The Gap (${inputMode})`,
        score,
        correct,
        total: deck.length,
        xpEarned: Math.max(25, Math.round(score / 12)),
        coinsEarned: Math.max(12, Math.round(score / 26)),
      });
    } else {
      setIdx((i) => i + 1);
      setTypedValue('');
      setStatus('idle');
    }
  };

  if (done) {
    return (
      <GameResultsCard
        title="Fill The Gap Complete!"
        score={score}
        correct={correct}
        total={deck.length}
        onReplay={() => {
          setDeck(shuffle(questions).slice(0, 8));
          setIdx(0);
          setTypedValue('');
          setStatus('idle');
          setScore(0);
          setCorrect(0);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit Fill The Gap
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInputMode('choice')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              inputMode === 'choice' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Multiple Choice
          </button>
          <button
            type="button"
            onClick={() => setInputMode('typed')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              inputMode === 'typed' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Typed Answer (+45% pts)
          </button>
          <span className="ml-2 font-mono text-sm font-bold text-indigo-500">{score} pts</span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="font-mono text-xs text-slate-500">Blank {idx + 1} / {deck.length}</div>
        <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{current.prompt}</h3>

        {inputMode === 'choice' ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {current.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                disabled={status !== 'idle'}
                onClick={() => evaluate(i === current.correctIndex, i)}
                className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                  status !== 'idle' && i === current.correctIndex
                    ? 'border-emerald-500 bg-emerald-500/15'
                    : 'border-slate-200 bg-slate-50 hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <form onSubmit={handleTypedSubmit} className="mt-5 space-y-3">
            <div className="text-xs text-slate-500">
              Hint word family: {current.options.join(' / ')}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={typedValue}
                disabled={status !== 'idle'}
                onChange={(e) => setTypedValue(e.target.value)}
                placeholder="Type the exact missing word/phrase..."
                className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="submit"
                disabled={status !== 'idle' || !typedValue.trim()}
                className="rounded-xl bg-teal-600 px-5 py-3 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-40"
              >
                Submit
              </button>
            </div>
          </form>
        )}

        {status !== 'idle' && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className={`text-xs font-bold ${status === 'correct' ? 'text-emerald-500' : 'text-rose-500'}`}>
              {status === 'correct' ? 'Correct!' : `Answer: "${expectedText}"`}
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{current.explanationVi}</p>
            <div className="mt-3 flex justify-end">
              <button type="button" onClick={handleNext} className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white">
                {idx + 1 < deck.length ? 'Next' : 'Finish'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// E. TRUE OR FALSE
// ============================================================================
const TrueFalseGame: React.FC<{
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ onExit, onFinish }) => {
  const [deck, setDeck] = useState(() => shuffle(TRUE_FALSE_BANK).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];

  const handleJudge = (val: boolean) => {
    if (picked !== null) return;
    setPicked(val);
    const ok = val === current.isTrue;
    audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
    if (ok) {
      setScore((s) => s + 120);
      setCorrect((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setDone(true);
      onFinish({
        gameMode: 'true-or-false',
        title: 'True or False',
        score,
        correct,
        total: deck.length,
        xpEarned: Math.max(25, correct * 14),
        coinsEarned: Math.max(10, correct * 6),
      });
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  if (done) {
    return (
      <GameResultsCard
        title="True or False Complete!"
        score={score}
        correct={correct}
        total={deck.length}
        onReplay={() => {
          setDeck(shuffle(TRUE_FALSE_BANK).slice(0, 8));
          setIdx(0);
          setPicked(null);
          setScore(0);
          setCorrect(0);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit True or False
        </button>
        <div className="font-mono text-sm font-bold text-emerald-500">
          {idx + 1}/{deck.length} · {score} pts
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900/80">
        <h3 className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
          "{current.statement}"
        </h3>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            type="button"
            disabled={picked !== null}
            onClick={() => handleJudge(true)}
            className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-4 text-sm font-bold text-emerald-600 transition hover:bg-emerald-500/20 disabled:opacity-60 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-5 w-5" /> TRUE
          </button>
          <button
            type="button"
            disabled={picked !== null}
            onClick={() => handleJudge(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-4 text-sm font-bold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-300"
          >
            <XCircle className="h-5 w-5" /> FALSE
          </button>
        </div>

        {picked !== null && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left dark:border-slate-800 dark:bg-slate-950/60">
            <div className={`text-xs font-bold ${picked === current.isTrue ? 'text-emerald-500' : 'text-rose-500'}`}>
              {picked === current.isTrue ? 'Spot on!' : `Actually ${current.isTrue ? 'TRUE' : 'FALSE'}`}
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{current.explanationVi}</p>
            <div className="mt-3 flex justify-end">
              <button type="button" onClick={handleNext} className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white">
                {idx + 1 < deck.length ? 'Next' : 'Finish'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// F. MEMORY MATCH (3 Decks: Vocab-Meaning, Grammar-Formula, Word-POS)
// ============================================================================
type MatchDeckType = 'vocab' | 'formula' | 'pos';
interface MatchCard {
  uid: string;
  pairId: string;
  label: string;
  side: 'A' | 'B';
}

function buildMatchDeck(type: MatchDeckType): MatchCard[] {
  let pairs: { id: string; a: string; b: string }[] = [];
  if (type === 'vocab') {
    pairs = shuffle(VOCABULARY_WORDS)
      .slice(0, 6)
      .map((w) => ({ id: w.id, a: w.word, b: w.meaningVi }));
  } else if (type === 'formula') {
    pairs = shuffle(ALL_GRAMMAR_LESSONS.filter((l) => l.formulas.length > 0))
      .slice(0, 6)
      .map((l) => ({ id: l.id, a: l.title, b: l.formulas[0].formula }));
  } else {
    pairs = [
      { id: 'pos1', a: 'satisfaction (-tion)', b: 'Noun (Danh từ)' },
      { id: 'pos2', a: 'strengthen (-en)', b: 'Verb (Động từ)' },
      { id: 'pos3', a: 'innovative (-ive)', b: 'Adjective (Tính từ)' },
      { id: 'pos4', a: 'unanimously (-ly)', b: 'Adverb (Trạng từ)' },
      { id: 'pos5', a: 'despite / during', b: 'Preposition (Giới từ)' },
      { id: 'pos6', a: 'although / unless', b: 'Conjunction (Liên từ)' },
    ];
  }
  const cards: MatchCard[] = pairs.flatMap((p) => [
    { uid: `${p.id}-a`, pairId: p.id, label: p.a, side: 'A' },
    { uid: `${p.id}-b`, pairId: p.id, label: p.b, side: 'B' },
  ]);
  return shuffle(cards);
}

const MemoryMatchGame: React.FC<{
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ onExit, onFinish }) => {
  const [deckType, setDeckType] = useState<MatchDeckType>('vocab');
  const [cards, setCards] = useState<MatchCard[]>(() => buildMatchDeck('vocab'));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);

  const resetDeck = (type: MatchDeckType) => {
    setDeckType(type);
    setCards(buildMatchDeck(type));
    setFlipped([]);
    setMatchedPairs([]);
    setMoves(0);
    setDone(false);
  };

  const handleFlip = (card: MatchCard) => {
    if (flipped.length === 2 || flipped.includes(card.uid) || matchedPairs.includes(card.pairId)) return;
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = cards.find((c) => c.uid === nextFlipped[1])!;
      if (first.pairId === second.pairId) {
        audioEngine.playSoundEffect('correct');
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlipped([]);
        if (nextMatched.length === 6) {
          const finalScore = Math.max(200, 1000 - (nextMoves - 6) * 45);
          setDone(true);
          onFinish({
            gameMode: 'memory-match',
            title: `Memory Match (${deckType})`,
            score: finalScore,
            correct: 6,
            total: 6,
            xpEarned: Math.max(40, Math.round(finalScore / 12)),
            coinsEarned: Math.max(20, Math.round(finalScore / 25)),
          });
        }
      } else {
        audioEngine.playSoundEffect('wrong');
        window.setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  if (done) {
    const finalScore = Math.max(200, 1000 - (moves - 6) * 45);
    return (
      <GameResultsCard
        title="Memory Match Cleared!"
        score={finalScore}
        correct={6}
        total={6}
        extraNote={`Matched all 6 pairs in ${moves} moves`}
        onReplay={() => resetDeck(deckType)}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Exit Memory Match
        </button>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'vocab', label: 'Vocab–Meaning' },
              { id: 'formula', label: 'Grammar–Formula' },
              { id: 'pos', label: 'Word–POS' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => resetDeck(d.id)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                deckType === d.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {d.label}
            </button>
          ))}
          <span className="ml-2 font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
            Pairs: {matchedPairs.length}/6 · Moves: {moves}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {cards.map((card) => {
          const isMatched = matchedPairs.includes(card.pairId);
          const isRevealed = isMatched || flipped.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className={`flex min-h-[104px] items-center justify-center rounded-2xl border p-4 text-center text-xs font-semibold transition sm:text-sm ${
                isMatched
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : isRevealed
                    ? 'border-indigo-500 bg-indigo-500/10 text-slate-900 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-400 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/90'
              }`}
            >
              {isRevealed ? card.label : 'TOEIC QUEST'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// G. BOSS BATTLE (Boss HP bar, Player Health, Unlockable Boss Victories)
// ============================================================================
const BossBattleGame: React.FC<{
  defeatedIds: string[];
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ defeatedIds, onExit, onFinish }) => {
  const [boss, setBoss] = useState<BossDefinition | null>(null);
  const [deck, setDeck] = useState<GrammarQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(3);
  const [combo, setCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [battleState, setBattleState] = useState<'fighting' | 'victory' | 'defeat'>('fighting');
  const [lastLog, setLastLog] = useState('Strike accurately to shatter the boss shield!');

  const startBoss = (b: BossDefinition) => {
    const pool =
      b.zoneFocus === 'all'
        ? ALL_GRAMMAR_QUESTIONS
        : [
            ...ALL_GRAMMAR_QUESTIONS.filter((q) => q.zoneId === b.zoneFocus),
            ...ALL_GRAMMAR_QUESTIONS,
          ];
    setBoss(b);
    setDeck(shuffle(pool));
    setIdx(0);
    setBossHp(b.maxHp);
    setPlayerHp(3);
    setCombo(0);
    setCorrect(0);
    setAnswered(0);
    setBattleState('fighting');
    setLastLog(`${b.name} challenges your TOEIC mastery!`);
  };

  if (!boss) {
    return (
      <div className="space-y-4">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> Back to Mini Games
        </button>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BOSS_DEFINITIONS.map((b) => {
            const cleared = defeatedIds.includes(b.id);
            return (
              <div key={b.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-bold uppercase text-rose-500">
                      {b.difficulty}
                    </span>
                    {cleared && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Defeated
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">{b.name}</h3>
                  <div className="text-xs font-semibold text-indigo-500">{b.title}</div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{b.description}</p>
                  <div className="mt-3 font-mono text-xs text-slate-500">
                    Boss HP: {b.maxHp} · Reward: +{b.xpReward} XP / +{b.coinReward}c
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startBoss(b)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                  <Shield className="h-4 w-4" /> Challenge Boss
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (battleState !== 'fighting') {
    return (
      <GameResultsCard
        title={battleState === 'victory' ? `Victory! ${boss.name} Defeated!` : `Defeated by ${boss.name}`}
        score={correct * 150 + (battleState === 'victory' ? 500 : 0)}
        correct={correct}
        total={Math.max(1, answered)}
        extraNote={battleState === 'victory' ? `Boss bounty claimed: +${boss.xpReward} XP & +${boss.coinReward} Coins` : 'Study the weak formulas and challenge again!'}
        onReplay={() => startBoss(boss)}
        onExit={onExit}
      />
    );
  }

  const current = deck[idx % deck.length];
  const bossPct = Math.max(0, Math.round((bossHp / boss.maxHp) * 100));

  const handleStrike = (optIdx: number) => {
    const ok = optIdx === current.correctIndex;
    const nextAnswered = answered + 1;
    setAnswered(nextAnswered);

    if (ok) {
      audioEngine.playSoundEffect('boss-hit');
      const nextCombo = combo + 1;
      const dmg = 20 + Math.min(20, nextCombo * 5);
      const nextBossHp = Math.max(0, bossHp - dmg);
      const nextCorrect = correct + 1;
      setCombo(nextCombo);
      setCorrect(nextCorrect);
      setBossHp(nextBossHp);
      setLastLog(`Critical Strike! Dealt ${dmg} damage (${nextCombo}x combo).`);
      if (nextBossHp <= 0) {
        setBattleState('victory');
        onFinish({
          gameMode: 'boss-battle',
          title: `Boss Defeated: ${boss.name}`,
          score: nextCorrect * 150 + 500,
          correct: nextCorrect,
          total: nextAnswered,
          xpEarned: boss.xpReward,
          coinsEarned: boss.coinReward,
          bossDefeatedId: boss.id,
        });
        return;
      }
    } else {
      audioEngine.playSoundEffect('wrong');
      const nextPlayerHp = playerHp - 1;
      setCombo(0);
      setPlayerHp(nextPlayerHp);
      setLastLog(`${boss.name} countered! Correct answer was "${current.options[current.correctIndex]}".`);
      if (nextPlayerHp <= 0) {
        setBattleState('defeat');
        onFinish({
          gameMode: 'boss-battle',
          title: `Boss Attempt: ${boss.name}`,
          score: correct * 100,
          correct,
          total: nextAnswered,
          xpEarned: 35,
          coinsEarned: 15,
        });
        return;
      }
    }
    setIdx((i) => i + 1);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="rounded-2xl border border-rose-500/30 bg-white p-5 dark:bg-slate-900/85">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase text-rose-500">BOSS ENCOUNTER</div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{boss.name}</h2>
          </div>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((h) => (
              <Heart
                key={h}
                className={`h-5 w-5 ${h < playerHp ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-3">
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span>Boss HP</span>
            <span>{bossHp} / {boss.maxHp}</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-300" style={{ width: `${bossPct}%` }} />
          </div>
        </div>
        <p className="mt-2.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">{lastLog}</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{current.prompt}</h3>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {current.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleStrike(i)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm font-medium transition hover:border-rose-500 hover:bg-rose-500/5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <span className="mr-2 font-mono font-bold">{['A', 'B', 'C', 'D'][i]}.</span>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// H. SURVIVAL MODE (Continuous escalating difficulty, 3 lives, high-score)
// ============================================================================
const SurvivalModeGame: React.FC<{
  questions: GrammarQuestion[];
  highScore: number;
  onExit: () => void;
  onFinish: ReturnType<typeof useAppState>['recordMiniGameResult'];
}> = ({ questions, highScore, onExit, onFinish }) => {
  const ordered = useMemo(() => {
    const b = shuffle(questions.filter((q) => q.difficulty === 'beginner'));
    const m = shuffle(questions.filter((q) => q.difficulty === 'intermediate'));
    const a = shuffle(questions.filter((q) => q.difficulty === 'advanced'));
    return [...b, ...m, ...a];
  }, [questions]);

  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const current = ordered[idx % ordered.length];

  const handleAnswer = (optIdx: number) => {
    const ok = optIdx === current.correctIndex;
    if (ok) {
      audioEngine.playSoundEffect('correct');
      const mult = current.difficulty === 'advanced' ? 160 : current.difficulty === 'intermediate' ? 120 : 90;
      setScore((s) => s + mult + streak * 15);
      setStreak((st) => st + 1);
      setCorrect((c) => c + 1);
      setIdx((i) => i + 1);
    } else {
      audioEngine.playSoundEffect('wrong');
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      if (nextLives <= 0) {
        setDone(true);
        onFinish({
          gameMode: 'survival-mode',
          title: 'Survival Mode',
          score,
          correct,
          total: idx + 1,
          xpEarned: Math.max(25, Math.min(220, Math.round(score / 12))),
          coinsEarned: Math.max(12, Math.min(110, Math.round(score / 25))),
        });
      } else {
        setIdx((i) => i + 1);
      }
    }
  };

  if (done) {
    return (
      <GameResultsCard
        title="Survival Run Ended"
        score={score}
        correct={correct}
        total={idx + 1}
        extraNote={score > highScore ? 'NEW ALL-TIME HIGH SCORE!' : `All-Time Best: ${Math.max(highScore, score)} pts`}
        onReplay={() => {
          setIdx(0);
          setLives(3);
          setScore(0);
          setStreak(0);
          setCorrect(0);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <ArrowLeft className="h-4 w-4" /> End Run
        </button>
        <div className="flex items-center gap-4">
          <span className="rounded-full bg-orange-500/15 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-orange-500">
            {current.difficulty}
          </span>
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((h) => (
              <Heart key={h} className={`h-4 w-4 ${h < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
            ))}
          </div>
          <span className="font-mono text-sm font-bold text-indigo-500">{score} pts</span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Wave #{idx + 1} · Streak {streak}x</span>
          <span className="font-mono">Best: {highScore} pts</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{current.prompt}</h3>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {current.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleAnswer(i)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm font-medium transition hover:border-orange-500 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <span className="mr-2 font-mono font-bold">{['A', 'B', 'C', 'D'][i]}.</span>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
