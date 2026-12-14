import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Heart,
  Layers,
  Link2,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VocabTopicId, VocabWord } from '../types';
import { VOCAB_TOPICS, VOCABULARY_WORDS } from '../data/vocabData';
import { useAppState } from '../context/AppStateContext';
import { audioEngine } from '../utils/audioEngine';
import { getLocalDateKey } from '../utils/scoring';

type VocabMode = 'browse' | 'flashcards' | 'matching' | 'quiz';
type CollectionFilter = 'all' | 'due' | 'favorites' | 'difficult' | 'mistakes';

export const VocabularyPage: React.FC = () => {
  const { state, reviewVocabWord, toggleVocabFavorite, toggleVocabDifficult } = useAppState();
  const [mode, setMode] = useState<VocabMode>('browse');
  const [topicFilter, setTopicFilter] = useState<VocabTopicId | 'all'>('all');
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('all');
  const [search, setSearch] = useState('');

  const today = getLocalDateKey();
  const learnedToday = state.dailyLogs[today]?.vocabLearned ?? 0;
  const dailyGoal = 15;

  const filteredWords = useMemo(() => {
    return VOCABULARY_WORDS.filter((w) => {
      if (topicFilter !== 'all' && w.topicId !== topicFilter) return false;
      const prog = state.vocabProgress[w.id];
      if (collectionFilter === 'due' && prog && prog.nextReviewDate > today) return false;
      if (collectionFilter === 'favorites' && !prog?.isFavorite) return false;
      if (collectionFilter === 'difficult' && !prog?.isDifficult) return false;
      if (collectionFilter === 'mistakes' && !(prog && prog.wrongCount > 0)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          w.word.toLowerCase().includes(q) ||
          w.meaningVi.toLowerCase().includes(q) ||
          w.exampleEn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [topicFilter, collectionFilter, search, state.vocabProgress, today]);

  const counts = useMemo(() => {
    let mastered = 0;
    let favorites = 0;
    let difficult = 0;
    let mistakes = 0;
    let due = 0;
    for (const w of VOCABULARY_WORDS) {
      const p = state.vocabProgress[w.id];
      if (!p || p.nextReviewDate <= today) due += 1;
      if (p?.status === 'mastered') mastered += 1;
      if (p?.isFavorite) favorites += 1;
      if (p?.isDifficult) difficult += 1;
      if (p && p.wrongCount > 0) mistakes += 1;
    }
    return { mastered, favorites, difficult, mistakes, due };
  }, [state.vocabProgress, today]);

  return (
    <div className="space-y-6">
      {/* Header + Daily Vocab Goal */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <BookOpen className="h-3.5 w-3.5" /> 14 TOEIC Business Topics · SM-2 Spaced Repetition
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            TOEIC Vocabulary Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Build high-frequency TOEIC vocabulary with audio pronunciation, SRS flashcards, word matching, and mistake-driven quizzes.
          </p>
        </div>

        <div className="min-w-[240px] rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">Daily Vocab Goal</span>
            <span className="font-mono text-teal-600 dark:text-teal-400">
              {Math.min(learnedToday, dailyGoal)} / {dailyGoal} words
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 transition-all"
              style={{ width: `${Math.min(100, Math.round((learnedToday / dailyGoal) * 100))}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
            <span>Mastered: {counts.mastered}/{VOCABULARY_WORDS.length}</span>
            <span>Due SRS: {counts.due}</span>
          </div>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'browse', label: 'Word Bank', icon: BookOpen },
              { id: 'flashcards', label: 'SRS Flashcards', icon: Layers },
              { id: 'matching', label: 'Word Match', icon: Link2 },
              { id: 'quiz', label: 'Vocab Quiz', icon: Sparkles },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setMode(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  mode === t.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Collection Filters */}
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${VOCABULARY_WORDS.length})` },
              { id: 'due', label: `Due SRS (${counts.due})` },
              { id: 'favorites', label: `Favorites (${counts.favorites})` },
              { id: 'difficult', label: `Difficult (${counts.difficult})` },
              { id: 'mistakes', label: `Mistakes (${counts.mistakes})` },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCollectionFilter(c.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                collectionFilter === c.id
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Selector Ribbon */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/75">
        <button
          type="button"
          onClick={() => setTopicFilter('all')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            topicFilter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          All 14 Topics
        </button>
        {VOCAB_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopicFilter(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              topicFilter === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* MODE 1: BROWSE */}
      {mode === 'browse' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search English word, Vietnamese meaning, or example..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {filteredWords.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
              No vocabulary cards match this filter yet. Try switching to "All" or another topic!
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredWords.map((w) => {
                const prog = state.vocabProgress[w.id];
                return (
                  <div
                    key={w.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {w.word}
                            </h3>
                            <button
                              type="button"
                              onClick={() => audioEngine.speakWord(w.word)}
                              className="rounded-lg p-1 text-indigo-500 hover:bg-indigo-500/10"
                              title="Pronounce word"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono">{w.pronunciation}</span>
                            <span>·</span>
                            <span className="italic">{w.partOfSpeech}</span>
                            <span>·</span>
                            <span className="capitalize">{w.difficulty}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => toggleVocabFavorite(w.id)}
                            className={`rounded-lg p-1.5 transition ${
                              prog?.isFavorite
                                ? 'text-rose-500'
                                : 'text-slate-400 hover:text-rose-400'
                            }`}
                            title="Favorite"
                          >
                            <Heart className={`h-4 w-4 ${prog?.isFavorite ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleVocabDifficult(w.id)}
                            className={`rounded-lg p-1.5 transition ${
                              prog?.isDifficult
                                ? 'text-amber-500'
                                : 'text-slate-400 hover:text-amber-400'
                            }`}
                            title="Mark as Difficult"
                          >
                            <AlertCircle className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 text-sm font-semibold text-teal-600 dark:text-teal-400">
                        {w.meaningVi}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        "{w.exampleEn}"
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{w.exampleVi}</p>

                      {w.synonyms.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {w.synonyms.map((s) => (
                            <span
                              key={s}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                              ≈ {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] dark:border-slate-800">
                      <span
                        className={`font-semibold capitalize ${
                          prog?.status === 'mastered'
                            ? 'text-emerald-500'
                            : prog?.status === 'learning'
                              ? 'text-indigo-500'
                              : 'text-slate-400'
                        }`}
                      >
                        {prog ? `${prog.status} · Next: ${prog.nextReviewDate}` : 'New Word'}
                      </span>
                      <button
                        type="button"
                        onClick={() => reviewVocabWord(w.id, 3)}
                        className="rounded-lg bg-indigo-500/10 px-2.5 py-1 font-semibold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                      >
                        Mark Learned
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* MODE 2: SRS FLASHCARDS */}
      {mode === 'flashcards' && (
        <FlashcardDeck
          words={filteredWords.length > 0 ? filteredWords : VOCABULARY_WORDS}
          onRate={reviewVocabWord}
        />
      )}

      {/* MODE 3: WORD MATCHING */}
      {mode === 'matching' && (
        <VocabMatchingMode
          words={filteredWords.length >= 5 ? filteredWords : VOCABULARY_WORDS}
          onLearned={(id) => reviewVocabWord(id, 3)}
        />
      )}

      {/* MODE 4: VOCAB QUIZ */}
      {mode === 'quiz' && (
        <VocabQuizMode
          words={filteredWords.length >= 4 ? filteredWords : VOCABULARY_WORDS}
          onRate={reviewVocabWord}
        />
      )}
    </div>
  );
};

// --- Flashcard SM-2 Deck ---
const FlashcardDeck: React.FC<{
  words: VocabWord[];
  onRate: (id: string, quality: 1 | 2 | 3 | 4) => void;
}> = ({ words, onRate }) => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = words[idx % words.length];

  const handleRate = (q: 1 | 2 | 3 | 4) => {
    audioEngine.playSoundEffect(q === 1 ? 'wrong' : 'correct');
    onRate(card.id, q);
    setFlipped(false);
    setIdx((i) => (i + 1) % words.length);
  };

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Spaced Repetition Flashcards (SM-2)</span>
        <span className="font-mono">
          Card {(idx % words.length) + 1} / {words.length}
        </span>
      </div>

      <div
        onClick={() => setFlipped((f) => !f)}
        className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/85"
      >
        <div className="flex items-center justify-center gap-2">
          <span className="rounded-full bg-indigo-500/10 px-3 py-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            {card.partOfSpeech} · {card.difficulty}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              audioEngine.speakWord(card.word);
            }}
            className="rounded-full bg-slate-100 p-1.5 text-indigo-500 dark:bg-slate-800"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>

        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {card.word}
        </h2>
        <div className="mt-1 font-mono text-sm text-slate-500">{card.pronunciation}</div>

        {flipped ? (
          <div className="mt-6 border-t border-slate-200 pt-5 text-left dark:border-slate-800">
            <div className="text-center text-lg font-bold text-teal-600 dark:text-teal-400">
              {card.meaningVi}
            </div>
            <p className="mt-3 text-sm text-slate-800 dark:text-slate-200">"{card.exampleEn}"</p>
            <p className="mt-1 text-xs text-slate-500">{card.exampleVi}</p>
            {card.synonyms.length > 0 && (
              <p className="mt-2 text-xs text-indigo-500">Synonyms: {card.synonyms.join(', ')}</p>
            )}
          </div>
        ) : (
          <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <RotateCw className="h-3.5 w-3.5" /> Click card to reveal Vietnamese meaning & example
          </div>
        )}
      </div>

      {flipped && (
        <div className="grid grid-cols-4 gap-2">
          {[
            { q: 1 as const, label: 'Again', sub: '1d (Difficult)', cls: 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300' },
            { q: 2 as const, label: 'Hard', sub: 'Short interval', cls: 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300' },
            { q: 3 as const, label: 'Good', sub: 'Standard SRS', cls: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' },
            { q: 4 as const, label: 'Easy', sub: 'Boost interval', cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' },
          ].map((btn) => (
            <button
              key={btn.q}
              type="button"
              onClick={() => handleRate(btn.q)}
              className={`rounded-xl border p-3 text-center transition hover:brightness-110 ${btn.cls}`}
            >
              <div className="text-xs font-bold">{btn.label}</div>
              <div className="mt-0.5 text-[10px] opacity-80">{btn.sub}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Vocab Matching Mode ---
const VocabMatchingMode: React.FC<{
  words: VocabWord[];
  onLearned: (id: string) => void;
}> = ({ words, onLearned }) => {
  const [roundWords, setRoundWords] = useState<VocabWord[]>(() =>
    [...words].sort(() => Math.random() - 0.5).slice(0, 5)
  );
  const [shuffledMeanings, setShuffledMeanings] = useState<VocabWord[]>(() =>
    [...roundWords].sort(() => Math.random() - 0.5)
  );
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);

  const startNewRound = () => {
    const pick = [...words].sort(() => Math.random() - 0.5).slice(0, 5);
    setRoundWords(pick);
    setShuffledMeanings([...pick].sort(() => Math.random() - 0.5));
    setSelectedEn(null);
    setMatched([]);
  };

  const handlePickVi = (id: string) => {
    if (!selectedEn || matched.includes(id)) return;
    if (selectedEn === id) {
      audioEngine.playSoundEffect('correct');
      setMatched((m) => [...m, id]);
      onLearned(id);
    } else {
      audioEngine.playSoundEffect('wrong');
    }
    setSelectedEn(null);
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Word Matching Sprint</h2>
          <p className="text-xs text-slate-500">Select an English word on the left, then click its Vietnamese meaning on the right.</p>
        </div>
        <button
          type="button"
          onClick={startNewRound}
          className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
        >
          New Set
        </button>
      </div>

      {matched.length === roundWords.length ? (
        <div className="mt-6 rounded-xl bg-emerald-500/10 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
          <div className="mt-2 text-base font-bold text-emerald-600 dark:text-emerald-300">
            All 5 pairs matched!
          </div>
          <button
            type="button"
            onClick={startNewRound}
            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white"
          >
            Play Another Set
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2.5">
            {roundWords.map((w) => {
              const isDone = matched.includes(w.id);
              const isSel = selectedEn === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => setSelectedEn(w.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    isDone
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500 opacity-60'
                      : isSel
                        ? 'border-indigo-500 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-slate-50 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/60'
                  }`}
                >
                  {w.word} <span className="ml-1 text-xs font-normal opacity-75">({w.partOfSpeech})</span>
                </button>
              );
            })}
          </div>
          <div className="space-y-2.5">
            {shuffledMeanings.map((w) => {
              const isDone = matched.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => handlePickVi(w.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                    isDone
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500 opacity-60'
                      : 'border-slate-200 bg-slate-50 hover:border-teal-500 dark:border-slate-800 dark:bg-slate-950/60'
                  }`}
                >
                  {w.meaningVi}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Vocab Quiz Mode ---
const VocabQuizMode: React.FC<{
  words: VocabWord[];
  onRate: (id: string, quality: 1 | 2 | 3 | 4) => void;
}> = ({ words, onRate }) => {
  const [deck, setDeck] = useState(() => [...words].sort(() => Math.random() - 0.5).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];
  const options = useMemo(() => {
    if (!current) return [];
    const others = VOCABULARY_WORDS.filter((w) => w.id !== current.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [current, ...others].sort(() => Math.random() - 0.5);
  }, [current]);

  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/80">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-3 text-xl font-bold">Vocabulary Quiz Complete</h3>
        <p className="mt-2 font-mono text-3xl font-extrabold text-indigo-500">
          {correct} / {deck.length}
        </p>
        <button
          type="button"
          onClick={() => {
            setDeck([...words].sort(() => Math.random() - 0.5).slice(0, 8));
            setIdx(0);
            setPicked(null);
            setCorrect(0);
            setDone(false);
          }}
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white"
        >
          Take Another Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex justify-between font-mono text-xs text-slate-500">
        <span>Vocabulary Quiz</span>
        <span>
          {idx + 1} / {deck.length}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{current.word}</h3>
        <button
          type="button"
          onClick={() => audioEngine.speakWord(current.word)}
          className="rounded-lg bg-indigo-500/10 p-1.5 text-indigo-500"
        >
          <Volume2 className="h-4 w-4" />
        </button>
        <span className="font-mono text-xs text-slate-500">{current.pronunciation}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">Choose the accurate Vietnamese meaning:</p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt) => {
          const isTarget = opt.id === current.id;
          let cls = 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60';
          if (picked) {
            if (isTarget) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
            else if (picked === opt.id) cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
          }
          return (
            <button
              key={opt.id}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(opt.id);
                const ok = opt.id === current.id;
                audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
                if (ok) setCorrect((c) => c + 1);
                onRate(current.id, ok ? 3 : 1);
              }}
              className={`rounded-xl border p-4 text-left text-sm font-medium transition hover:border-indigo-500 ${cls}`}
            >
              {opt.meaningVi}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <div className="font-semibold text-slate-900 dark:text-slate-100">{current.exampleEn}</div>
            <div className="text-slate-500">{current.exampleVi}</div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (idx + 1 >= deck.length) setDone(true);
              else {
                setIdx((i) => i + 1);
                setPicked(null);
              }
            }}
            className="ml-3 shrink-0 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
