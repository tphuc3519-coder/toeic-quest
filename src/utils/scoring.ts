import { VocabProgress } from '../types';

/**
 * Returns local calendar date string YYYY-MM-DD.
 */
export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Returns ISO week string YYYY-Www based on local date.
 */
export function getLocalWeekKey(date = new Date()): string {
  const temp = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNum = temp.getDay() || 7;
  temp.setDate(temp.getDate() + 4 - dayNum);
  const yearStart = new Date(temp.getFullYear(), 0, 1);
  const weekNo = Math.ceil((((temp.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${temp.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

/**
 * Add days to a YYYY-MM-DD local date string.
 */
export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateKey(dt);
}

/**
 * Difference in calendar days between two YYYY-MM-DD keys (b - a).
 */
export function diffDateKeys(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  const da = new Date(ay, am - 1, ad).getTime();
  const db = new Date(by, bm - 1, bd).getTime();
  return Math.round((db - da) / 86400000);
}

/**
 * Progressive XP formula:
 * Level 1 starts at 0 XP.
 * Each level L requires 150 + (L - 1) * 75 XP to reach L + 1.
 */
export function getXpRequiredForLevel(level: number): number {
  return 150 + (level - 1) * 75;
}

export function getLevelInfo(totalXp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  let level = 1;
  let remaining = Math.max(0, totalXp);
  while (remaining >= getXpRequiredForLevel(level)) {
    remaining -= getXpRequiredForLevel(level);
    level += 1;
  }
  const nextLevelXp = getXpRequiredForLevel(level);
  return {
    level,
    currentLevelXp: remaining,
    nextLevelXp,
    progressPercent: Math.min(100, Math.round((remaining / nextLevelXp) * 100)),
  };
}

/**
 * Calibrated TOEIC section score estimator (5–495 in increments of 5).
 * Clearly labeled in the UI as an ESTIMATE, not an official ETS score.
 * Uses a realistic S-curve mapping of raw accuracy ratio onto 5–495.
 */
export function estimateToeicSectionScore(
  correct: number,
  total: number,
  section: 'listening' | 'reading'
): number {
  if (total <= 0) return 5;
  const ratio = Math.max(0, Math.min(1, correct / total));

  // Listening curves slightly more generously at mid-high raw counts than Reading (typical TOEIC pattern)
  const scaled100 = ratio * 100;
  let rawScore: number;
  if (section === 'listening') {
    if (scaled100 <= 7) {
      rawScore = 5;
    } else if (scaled100 >= 93) {
      rawScore = 495;
    } else {
      rawScore = 5 + ((scaled100 - 7) / 86) * 490;
    }
  } else {
    if (scaled100 <= 10) {
      rawScore = 5;
    } else if (scaled100 >= 97) {
      rawScore = 495;
    } else {
      rawScore = 5 + ((scaled100 - 10) / 87) * 490;
    }
  }

  // Round to nearest 5, clamped [5, 495]
  const rounded = Math.round(rawScore / 5) * 5;
  return Math.max(5, Math.min(495, rounded));
}

/**
 * Overall estimated TOEIC score for Dashboard based on actual attempts + practice accuracy.
 */
export function calculateOverallEstimatedToeic(params: {
  latestFullTestTotal?: number;
  listeningAnswered: number;
  listeningCorrect: number;
  readingAnswered: number;
  readingCorrect: number;
  grammarAnswered: number;
  grammarCorrect: number;
}): { listening: number; reading: number; total: number; confidence: 'low' | 'medium' | 'high' } {
  const {
    latestFullTestTotal,
    listeningAnswered,
    listeningCorrect,
    readingAnswered,
    readingCorrect,
    grammarAnswered,
    grammarCorrect,
  } = params;

  const hasListening = listeningAnswered > 0;
  const hasReading = readingAnswered + grammarAnswered > 0;

  if (!hasListening && !hasReading && !latestFullTestTotal) {
    return { listening: 225, reading: 225, total: 450, confidence: 'low' };
  }

  const lRatio = hasListening ? listeningCorrect / listeningAnswered : 0.45;
  const rCorrect = readingCorrect + grammarCorrect * 0.6;
  const rTotal = readingAnswered + grammarAnswered * 0.6;
  const rRatio = rTotal > 0 ? rCorrect / rTotal : 0.45;

  const listening = estimateToeicSectionScore(lRatio * 100, 100, 'listening');
  const reading = estimateToeicSectionScore(rRatio * 100, 100, 'reading');
  const total = listening + reading;

  const totalAnswered = listeningAnswered + readingAnswered + grammarAnswered;
  const confidence =
    latestFullTestTotal && totalAnswered >= 80
      ? 'high'
      : totalAnswered >= 20
        ? 'medium'
        : 'low';

  return { listening, reading, total, confidence };
}

/**
 * SM-2 Spaced Repetition update for a vocabulary card.
 * quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
 */
export function updateSpacedRepetition(
  prev: VocabProgress | undefined,
  wordId: string,
  quality: 1 | 2 | 3 | 4
): VocabProgress {
  const today = getLocalDateKey();
  const base: VocabProgress = prev ?? {
    wordId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewDate: today,
    status: 'new',
    isFavorite: false,
    isDifficult: false,
    wrongCount: 0,
    correctCount: 0,
    lastReviewedAt: new Date().toISOString(),
  };

  let repetitions = base.repetitions;
  let intervalDays = base.intervalDays;
  let easeFactor = base.easeFactor;
  let wrongCount = base.wrongCount;
  let correctCount = base.correctCount;
  let isDifficult = base.isDifficult;

  if (quality === 1) {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    wrongCount += 1;
    isDifficult = true;
  } else {
    correctCount += 1;
    const qMap = quality === 2 ? 3 : quality === 3 ? 4 : 5;
    easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - qMap) * (0.08 + (5 - qMap) * 0.02)));
    if (repetitions === 0) {
      intervalDays = quality === 4 ? 3 : 1;
    } else if (repetitions === 1) {
      intervalDays = quality === 2 ? 3 : quality === 4 ? 7 : 6;
    } else {
      const multiplier = quality === 2 ? 1.2 : quality === 4 ? easeFactor * 1.25 : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
    }
    repetitions += 1;
    if (quality >= 3 && repetitions >= 2) {
      isDifficult = false;
    }
  }

  const status: VocabProgress['status'] =
    repetitions >= 3 && intervalDays >= 6 ? 'mastered' : 'learning';

  return {
    ...base,
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewDate: addDaysToDateKey(today, intervalDays),
    status,
    isDifficult,
    wrongCount,
    correctCount,
    lastReviewedAt: new Date().toISOString(),
  };
}
