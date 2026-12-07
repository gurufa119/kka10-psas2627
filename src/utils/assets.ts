import { Question, QuestionType } from '../types/mpi';

export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  pg_tunggal: 'Pilihan Ganda',
  pg_kompleks: 'PG Kompleks',
  benar_salah: 'Benar / Salah',
  menjodohkan: 'Menjodohkan',
  isian_singkat: 'Isian Singkat',
};

export function normalizeTextAnswer(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[“”"']/g, "'");
}

export interface AnswerEvaluation {
  earned: number;
  maxScore: number;
  isFullCorrect: boolean;
  isAnswered: boolean;
}

export type UserAnswerValue =
  | number // pg_tunggal
  | number[] // pg_kompleks
  | boolean // benar_salah
  | Record<string, string> // menjodohkan: pair.id -> selected right string
  | string // isian_singkat
  | undefined;

export function evaluateQuestionAnswer(
  q: Question,
  answer: UserAnswerValue
): AnswerEvaluation {
  if (answer === undefined || answer === null) {
    return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
  }

  switch (q.type) {
    case 'pg_tunggal': {
      if (typeof answer !== 'number') {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const correct = answer === q.correctOptionIndex;
      return {
        earned: correct ? q.maxScore : 0,
        maxScore: q.maxScore,
        isFullCorrect: correct,
        isAnswered: true,
      };
    }

    case 'pg_kompleks': {
      if (!Array.isArray(answer) || answer.length === 0) {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const correctSet = new Set(q.correctOptionIndices ?? []);
      const hasWrong = answer.some((idx) => !correctSet.has(idx));
      if (hasWrong) {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: true };
      }
      if (answer.length === correctSet.size) {
        return { earned: q.maxScore, maxScore: q.maxScore, isFullCorrect: true, isAnswered: true };
      }
      return {
        earned: Math.min(1, q.maxScore),
        maxScore: q.maxScore,
        isFullCorrect: false,
        isAnswered: true,
      };
    }

    case 'benar_salah': {
      if (typeof answer !== 'boolean') {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const correct = answer === q.correctBoolean;
      return {
        earned: correct ? q.maxScore : 0,
        maxScore: q.maxScore,
        isFullCorrect: correct,
        isAnswered: true,
      };
    }

    case 'menjodohkan': {
      if (typeof answer !== 'object' || Array.isArray(answer)) {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const pairs = q.pairs ?? [];
      const filledCount = pairs.filter((p) => Boolean(answer[p.id])).length;
      if (filledCount === 0) {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const matchCount = pairs.filter((p) => answer[p.id] === p.right).length;
      let earned = 0;
      if (matchCount === pairs.length) {
        earned = q.maxScore;
      } else if (matchCount >= Math.ceil(pairs.length / 2)) {
        earned = 1;
      }
      return {
        earned,
        maxScore: q.maxScore,
        isFullCorrect: matchCount === pairs.length,
        isAnswered: filledCount > 0,
      };
    }

    case 'isian_singkat': {
      if (typeof answer !== 'string' || answer.trim().length === 0) {
        return { earned: 0, maxScore: q.maxScore, isFullCorrect: false, isAnswered: false };
      }
      const norm = normalizeTextAnswer(answer);
      const accepted = (q.acceptedAnswers ?? []).map(normalizeTextAnswer);
      const exactMatch = accepted.some((acc) => norm === acc || norm.includes(acc));
      return {
        earned: exactMatch ? q.maxScore : 0,
        maxScore: q.maxScore,
        isFullCorrect: exactMatch,
        isAnswered: true,
      };
    }
  }
}

export function formatDurationMMSS(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
