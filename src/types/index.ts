// ============================================================================
// TOEIC QUEST — Core Domain & Database Entity Types
// ============================================================================

export type NavSection =
  | 'home'
  | 'grammar'
  | 'vocabulary'
  | 'listening'
  | 'audio-hub'
  | 'reading'
  | 'mock-test'
  | 'mini-games'
  | 'quests'
  | 'leaderboard'
  | 'profile'
  | 'admin';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type ToeicPart = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ThemeMode = 'dark' | 'light';
export type AccentTheme = 'indigo' | 'emerald' | 'amber' | 'rose';

// --- Users & Profiles ---
export interface UserProfile {
  id: string;
  username: string;
  email: string;
  googleAvatarUrl?: string | null;
  role?: 'admin' | 'learner';
  avatarId: string;
  frameId: string;
  accessoryId: string | null;
  badgeId: string | null;
  accentTheme: AccentTheme;
  themeMode: ThemeMode;
  level: number;
  totalXp: number;
  weeklyXp: number;
  monthlyXp: number;
  coins: number;
  currentStreak: number;
  longestStreak: number;
  streakFreezes: number;
  lastStudyDate: string | null; // YYYY-MM-DD local date
  lastLoginRewardDate: string | null;
  loginRewardDay: number; // 1..7
  toeicTargetScore: number;
  dailyGoalMinutes: number;
  createdAt: string;
}

// --- Grammar World ---
export interface GrammarExample {
  en: string;
  vi: string;
  highlight?: string;
}

export interface GrammarFormula {
  label: string;
  formula: string;
  note?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  explanationVi: string;
}

export interface GrammarQuestion {
  id: string;
  lessonId: string;
  zoneId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  difficulty: DifficultyLevel;
  errorSentence?: {
    segments: string[];
    errorSegmentIndex: number;
    correction: string;
  };
  sentenceOrder?: string[];
  typedAnswer?: string;
  trueFalse?: {
    statement: string;
    isTrue: boolean;
  };
}

export interface GrammarLesson {
  id: string;
  zoneId: string;
  order: number;
  title: string;
  titleVi: string;
  summaryVi: string;
  explanationVi: string[];
  formulas: GrammarFormula[];
  examples: GrammarExample[];
  commonMistakes: GrammarMistake[];
  toeicExamples: GrammarExample[];
  practiceQuestions: GrammarQuestion[];
  masteryQuestions: GrammarQuestion[];
  xpReward: number;
  coinReward: number;
}

export interface GrammarZone {
  id: string;
  number: number;
  title: string;
  titleVi: string;
  description: string;
  icon: string;
  color: string;
  lessons: GrammarLesson[];
}

// --- Vocabulary ---
export type VocabTopicId =
  | 'business-english'
  | 'office'
  | 'meetings'
  | 'recruitment'
  | 'marketing'
  | 'finance'
  | 'travel'
  | 'transportation'
  | 'restaurants'
  | 'hotels'
  | 'customer-service'
  | 'shopping'
  | 'manufacturing'
  | 'technology';

export interface VocabTopic {
  id: VocabTopicId;
  name: string;
  nameVi: string;
  description: string;
  icon: string;
}

export interface VocabWord {
  id: string;
  topicId: VocabTopicId;
  word: string;
  meaningVi: string;
  partOfSpeech: string;
  pronunciation: string;
  exampleEn: string;
  exampleVi: string;
  synonyms: string[];
  difficulty: DifficultyLevel;
}

export interface VocabProgress {
  wordId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewDate: string; // YYYY-MM-DD
  status: 'new' | 'learning' | 'mastered';
  isFavorite: boolean;
  isDifficult: boolean;
  wrongCount: number;
  correctCount: number;
  lastReviewedAt: string;
}

// --- TOEIC Listening & Reading Questions ---
export interface AudioLine {
  speaker: 'Narrator' | 'Man' | 'Woman' | 'Speaker';
  text: string;
  voiceRole?: 'male' | 'female' | 'narrator';
  optionLabel?: 'A' | 'B' | 'C' | 'D';
  pauseAfterMs?: number;
  rateMultiplier?: number;
}

export interface PhotoSceneSpec {
  id: string;
  title: string;
  imageUrl?: string;
  sceneType:
    | 'office-meeting'
    | 'airport-terminal'
    | 'cafe-dining'
    | 'warehouse-workers'
    | 'desk-laptop'
    | 'train-station'
    | 'hotel-lobby'
    | 'retail-store'
    | 'construction-site'
    | 'presentation-hall';
  caption: string;
}

export interface ToeicQuestion {
  id: string;
  part: ToeicPart;
  section: 'listening' | 'reading';
  number?: number;
  difficulty: DifficultyLevel;
  topicTag: string;
  // Shared group context (Part 3/4/6/7)
  groupId?: string;
  groupTitle?: string;
  audioScript?: AudioLine[];
  photoScene?: PhotoSceneSpec;
  passages?: {
    label?: string;
    type: 'email' | 'notice' | 'article' | 'memo' | 'advertisement' | 'form' | 'chat' | 'letter' | 'schedule';
    title: string;
    subtitle?: string;
    body: string;
  }[];
  prompt: string;
  options: [string, string, string, string] | [string, string, string];
  correctIndex: number;
  explanationVi: string;
}

// --- Full TOEIC Mock Test ---
export interface MockTestDefinition {
  id: string;
  title: string;
  subtitle: string;
  mode: 'full' | 'mini';
  listeningMinutes: number;
  readingMinutes: number;
  questions: ToeicQuestion[];
}

export interface PartScoreSummary {
  part: ToeicPart;
  correct: number;
  total: number;
  accuracy: number;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  mode: 'full' | 'mini' | 'part-practice';
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  estimatedListeningScore: number;
  estimatedReadingScore: number;
  estimatedTotalScore: number;
  partBreakdown: PartScoreSummary[];
  answers: Record<string, number>; // questionId -> selectedIndex
  markedIds: string[];
}

// --- Mini Games & Quick Battle ---
export type MiniGameMode =
  | 'word-rush'
  | 'sentence-builder'
  | 'grammar-hunter'
  | 'fill-the-gap'
  | 'true-or-false'
  | 'memory-match'
  | 'boss-battle'
  | 'survival-mode';

export type QuickBattleMode =
  | 'blitz-10'
  | 'blitz-30'
  | 'blitz-60'
  | 'random-grammar'
  | 'vocab-battle'
  | 'mixed-toeic'
  | 'daily-challenge';

export interface QuickBattleMatch {
  id: string;
  mode: QuickBattleMode;
  playerScore: number;
  opponentName?: string; // Multiplayer-ready slot
  opponentScore?: number;
  correctCount: number;
  totalAnswered: number;
  maxCombo: number;
  speedBonusTotal: number;
  completedAt: string;
}

// --- Quests, Achievements, Shop, Transactions ---
export type QuestMetric =
  | 'grammar_questions'
  | 'vocab_learned'
  | 'listening_part2'
  | 'reading_part5'
  | 'mini_games_played'
  | 'study_minutes'
  | 'high_accuracy_quiz'
  | 'practice_sessions'
  | 'mock_tests'
  | 'quick_battles';

export interface QuestDefinition {
  id: string;
  period: 'daily' | 'weekly';
  title: string;
  description: string;
  metric: QuestMetric;
  target: number;
  xpReward: number;
  coinReward: number;
}

export interface QuestProgressItem {
  questId: string;
  current: number;
  claimed: boolean;
  periodKey: string; // YYYY-MM-DD for daily, YYYY-Www for weekly
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'learning' | 'mastery' | 'streak' | 'games' | 'toeic';
  target: number;
  xpReward: number;
  coinReward: number;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  category: 'accessory' | 'frame' | 'theme' | 'badge' | 'powerup';
  price: number;
  previewValue: string;
}

export interface CoinTransaction {
  id: string;
  type: 'earn' | 'spend';
  amount: number;
  reason: string;
  timestamp: string;
}

// --- Review Center & Analytics ---
export interface ReviewQuestionItem {
  questionId: string;
  source: 'grammar' | 'listening' | 'reading' | 'mock-test';
  part?: ToeicPart;
  lessonId?: string;
  topicTag: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  lastWrongIndex?: number;
  explanationVi: string;
  reason: 'incorrect' | 'marked';
  addedAt: string;
  wrongCount: number;
  nextReviewDate: string; // YYYY-MM-DD
  resolved: boolean;
}

export interface DailyActivityLog {
  date: string; // YYYY-MM-DD
  studyMinutes: number;
  questionsAnswered: number;
  correctAnswers: number;
  xpEarned: number;
  vocabLearned: number;
  gamesPlayed: number;
}

export interface RecentActivityItem {
  id: string;
  type: 'lesson' | 'vocab' | 'listening' | 'audio-hub' | 'reading' | 'mock-test' | 'mini-game' | 'quest' | 'achievement' | 'shop';
  title: string;
  subtitle: string;
  xpEarned: number;
  coinsEarned: number;
  timestamp: string;
}

// --- Audio Hub (Stories, Famous Songs & Podcasts — 30 min/day) ---
export type AudioHubCategory = 'story' | 'song' | 'podcast';
export type AudioHubGenre = 'comedy' | 'horror' | 'mystery' | 'scifi' | 'motivation' | 'music' | 'lifestyle';

export interface AudioHubScriptLine extends Omit<AudioLine, 'speaker'> {
  speaker: string;
  vi: string;
}

export interface AudioHubVocab {
  word: string;
  meaningVi: string;
  partOfSpeech: string;
}

export interface AudioHubQuiz {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface AudioHubItem {
  id: string;
  category: AudioHubCategory;
  genre: AudioHubGenre;
  title: string;
  titleVi: string;
  artistOrHost: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  summaryVi: string;
  coverMotif: 'comedy' | 'horror' | 'mystery' | 'scifi' | 'motivation' | 'song' | 'podcast';
  youtubeVideoId?: string;
  externalListenUrl?: string;
  externalListenLabel?: string;
  lines: AudioHubScriptLine[];
  vocabulary: AudioHubVocab[];
  quiz: AudioHubQuiz;
  xpReward: number;
  coinReward: number;
}

export interface AudioHistoryEntry {
  itemId: string;
  title: string;
  category: AudioHubCategory;
  genre: AudioHubGenre;
  seconds: number;
  playedAt: string;
}

export interface SavedCustomSong {
  videoId: string;
  title: string;
  channel: string;
  duration?: string;
  thumbnail?: string;
  playedAt: string;
}

export interface AudioHubState {
  dailyTargetMinutes: number; // default 30 min/day
  dailySecondsByDate: Record<string, number>; // YYYY-MM-DD -> active seconds listened
  dailySongTarget?: number; // default 5 songs/day
  dailySongsByDate?: Record<string, string[]>; // YYYY-MM-DD -> unique song keys listened
  dailySongGoalRewardedDates?: string[];
  savedCustomSongs?: SavedCustomSong[];
  preferredGenres: AudioHubGenre[];
  completedItemIds: string[];
  favoriteItemIds: string[];
  totalSecondsListened: number;
  lastPlayedItemId: string | null;
  dailyGoalRewardedDates: string[];
  recentHistory: AudioHistoryEntry[];
  currentlyPlayingTitle?: string | null;
  isCurrentlyPlaying?: boolean;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatarId: string;
  frameId: string;
  level: number;
  weeklyXp: number;
  monthlyXp: number;
  totalXp: number;
  quizAccuracy: number;
  dailyChallengesCompleted: number;
  streak: number;
  isCurrentUser?: boolean;
}

// --- Persisted App State ---
export interface AppState {
  profile: UserProfile;
  masteredLessonIds: string[];
  completedLessonPracticeIds: string[];
  rewardedQuestionIds: string[]; // Prevents XP farming on repeated identical questions
  vocabProgress: Record<string, VocabProgress>;
  questProgress: Record<string, QuestProgressItem>;
  unlockedAchievementIds: string[];
  ownedShopItemIds: string[];
  transactions: CoinTransaction[];
  testAttempts: TestAttempt[];
  reviewQuestions: Record<string, ReviewQuestionItem>;
  dailyLogs: Record<string, DailyActivityLog>;
  recentActivity: RecentActivityItem[];
  highScores: Record<string, number>; // gameMode -> high score
  defeatedBossIds: string[];
  stats: {
    totalStudyMinutes: number;
    totalQuestionsAnswered: number;
    totalCorrectAnswers: number;
    listeningAnswered: number;
    listeningCorrect: number;
    readingAnswered: number;
    readingCorrect: number;
    grammarAnswered: number;
    grammarCorrect: number;
    fastCorrectAnswers: number; // <= 5s answers for Speed Demon
    perfectQuizzesCount: number;
    miniGamesPlayed: number;
    quickBattlesCompleted: number;
    dailyChallengesCompleted: number;
    lastDailyChallengeDate: string | null;
    topicAccuracy: Record<string, { answered: number; correct: number }>;
  };
  lastVisitedSection: NavSection;
  lastLessonId: string | null;
  audioHub?: AudioHubState;
}
