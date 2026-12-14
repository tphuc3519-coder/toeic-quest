import { GrammarLesson, GrammarQuestion, GrammarZone } from '../../types';
import { GRAMMAR_ZONES_1_TO_3 } from './zones1to3';
import { GRAMMAR_ZONES_4_TO_7 } from './zones4to7';
import { GRAMMAR_ZONES_8_TO_10 } from './zones8to10';
import { ALL_PDF_DRILL_QUESTIONS } from './pdfExerciseBank';

export const GRAMMAR_ZONES: GrammarZone[] = [
  ...GRAMMAR_ZONES_1_TO_3,
  ...GRAMMAR_ZONES_4_TO_7,
  ...GRAMMAR_ZONES_8_TO_10,
];

export const ALL_GRAMMAR_LESSONS: GrammarLesson[] = GRAMMAR_ZONES.flatMap((z) => z.lessons);

export const ALL_GRAMMAR_QUESTIONS: GrammarQuestion[] = [
  ...ALL_GRAMMAR_LESSONS.flatMap((l) => [...l.practiceQuestions, ...l.masteryQuestions]),
  ...ALL_PDF_DRILL_QUESTIONS,
];

export function getLessonById(lessonId: string): GrammarLesson | undefined {
  return ALL_GRAMMAR_LESSONS.find((l) => l.id === lessonId);
}

export function getZoneById(zoneId: string): GrammarZone | undefined {
  return GRAMMAR_ZONES.find((z) => z.id === zoneId);
}
