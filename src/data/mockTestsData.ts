import { MockTestDefinition } from '../types';
import {
  ALL_LISTENING_QUESTIONS,
  PART1_QUESTIONS,
  PART2_QUESTIONS,
  PART3_QUESTIONS,
  PART4_QUESTIONS,
} from './toeicListeningData';
import {
  ALL_READING_QUESTIONS,
  PART5_QUESTIONS,
  PART6_QUESTIONS,
  PART7_QUESTIONS,
} from './toeicReadingData';

/**
 * Full 200-question Official-Format TOEIC Mock Test
 * Listening: 100 questions (Part 1: 6, Part 2: 25, Part 3: 39, Part 4: 30) — 45 min
 * Reading:   100 questions (Part 5: 30, Part 6: 16, Part 7: 54) — 75 min
 * Total:     200 questions — 120 min
 */
export const FULL_MOCK_TEST_1: MockTestDefinition = {
  id: 'toeic-full-mock-1',
  title: 'TOEIC Full Mock Test #1 (Official Format)',
  subtitle: '200 questions · 100 Listening (45m) + 100 Reading (75m) · Calibrated Score Estimate',
  mode: 'full',
  listeningMinutes: 45,
  readingMinutes: 75,
  questions: [
    ...ALL_LISTENING_QUESTIONS.map((q, idx) => ({ ...q, number: idx + 1 })),
    ...ALL_READING_QUESTIONS.map((q, idx) => ({ ...q, number: 101 + idx })),
  ],
};

/**
 * Mini 40-question Diagnostic TOEIC Mock Test (All 7 Parts represented)
 * Listening: 20 questions (Part 1: 3, Part 2: 5, Part 3: 6, Part 4: 6) — 12 min
 * Reading:   20 questions (Part 5: 8, Part 6: 4, Part 7: 8) — 18 min
 */
const MINI_QUESTIONS = [
  ...PART1_QUESTIONS.slice(0, 3),
  ...PART2_QUESTIONS.slice(0, 5),
  ...PART3_QUESTIONS.slice(0, 6),
  ...PART4_QUESTIONS.slice(0, 6),
  ...PART5_QUESTIONS.slice(0, 8),
  ...PART6_QUESTIONS.slice(0, 4),
  ...PART7_QUESTIONS.slice(0, 8),
].map((q, idx) => ({ ...q, number: idx + 1 }));

export const MINI_MOCK_TEST_1: MockTestDefinition = {
  id: 'toeic-mini-mock-1',
  title: 'TOEIC Express Diagnostic Test (40 Q)',
  subtitle: '40 questions across Parts 1–7 · 20 Listening + 20 Reading · 30 min',
  mode: 'mini',
  listeningMinutes: 12,
  readingMinutes: 18,
  questions: MINI_QUESTIONS,
};

export const MOCK_TESTS: MockTestDefinition[] = [FULL_MOCK_TEST_1, MINI_MOCK_TEST_1];
