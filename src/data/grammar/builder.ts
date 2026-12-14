import {
  DifficultyLevel,
  GrammarExample,
  GrammarFormula,
  GrammarLesson,
  GrammarMistake,
  GrammarQuestion,
} from '../../types';

export interface CompactQuestionInput {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
  difficulty?: DifficultyLevel;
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

export interface CompactLessonInput {
  id: string;
  order: number;
  title: string;
  titleVi: string;
  summaryVi: string;
  explanationVi: string[];
  formulas: GrammarFormula[];
  examples: GrammarExample[];
  commonMistakes: GrammarMistake[];
  toeicExamples: GrammarExample[];
  practice: CompactQuestionInput[];
  mastery: CompactQuestionInput[];
  xpReward?: number;
  coinReward?: number;
}

export function buildLesson(zoneId: string, input: CompactLessonInput): GrammarLesson {
  const mapQ = (q: CompactQuestionInput, idx: number, prefix: string): GrammarQuestion => ({
    id: `${input.id}-${prefix}-${idx + 1}`,
    lessonId: input.id,
    zoneId,
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
    difficulty: q.difficulty ?? 'intermediate',
    errorSentence: q.errorSentence,
    sentenceOrder: q.sentenceOrder,
    typedAnswer: q.typedAnswer ?? q.options[q.correctIndex],
    trueFalse: q.trueFalse,
  });

  return {
    id: input.id,
    zoneId,
    order: input.order,
    title: input.title,
    titleVi: input.titleVi,
    summaryVi: input.summaryVi,
    explanationVi: input.explanationVi,
    formulas: input.formulas,
    examples: input.examples,
    commonMistakes: input.commonMistakes,
    toeicExamples: input.toeicExamples,
    practiceQuestions: input.practice.map((q, i) => mapQ(q, i, 'p')),
    masteryQuestions: input.mastery.map((q, i) => mapQ(q, i, 'm')),
    xpReward: input.xpReward ?? 70,
    coinReward: input.coinReward ?? 30,
  };
}
