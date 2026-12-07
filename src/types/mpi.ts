export type BabId = 'bab1' | 'bab2';

export type CognitiveLevel = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';
export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sukar';
export type QuestionType =
  | 'pg_tunggal'
  | 'pg_kompleks'
  | 'benar_salah'
  | 'menjodohkan'
  | 'isian_singkat';

export interface IKTPTraceability {
  id: string; // e.g., '1.1.1'
  code: string; // e.g., 'IKTP 1.1.1'
  title: string;
  babId: BabId;
  subbabId: string;
  cpLabel: string;
  tpLabel: string;
  prasyarat: string;
  materiInti: string;
  contohKonteks: string;
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  bentukAsesmen: string;
  kriteriaKeberhasilan: string;
  remedial: string;
  pengayaan: string;
  sumberBuku: string;
}

export interface SubbabItem {
  id: string;
  kode: string;
  judul: string;
  rumusanTP: string[];
  iktpIds: string[];
}

export interface BabItem {
  id: BabId;
  kode: string;
  judul: string;
  rumusanCP: string;
  deskripsi: string;
  image: string;
  subbabs: SubbabItem[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Question {
  id: string;
  number: number;
  iktpId: string;
  babId: BabId;
  type: QuestionType;
  cognitive: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  prompt: string;
  codeSnippet?: string;
  // For pg_tunggal and pg_kompleks
  options?: string[];
  correctOptionIndex?: number; // pg_tunggal
  correctOptionIndices?: number[]; // pg_kompleks
  // For benar_salah
  correctBoolean?: boolean;
  // For menjodohkan
  pairs?: MatchingPair[];
  // For isian_singkat
  acceptedAnswers?: string[];
  sampleAnswer?: string;
  // Feedback & scoring
  maxScore: number;
  scoringRule: string;
  explanationCorrect: string;
  explanationIncorrect: string;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  mode: 'latihan' | 'adaptif' | 'evaluasi';
  totalQuestions: number;
  rawScore: number;
  maxRawScore: number;
  normalizedScore: number; // 0-100
  durationSeconds: number;
  iktpBreakdown: Record<string, { earned: number; max: number; count: number }>;
}

export interface ReflectionEntry {
  iktpId: string;
  pemahamanBaru: string;
  tantangan: string;
  rencanaTindakLanjut: string;
  updatedAt: string;
}

export interface LocalLeaderboardEntry {
  id: string;
  name: string;
  kelas: string;
  xp: number;
  bestScore: number;
  updatedAt: string;
  isCurrentUser?: boolean;
}

export interface StudentProgress {
  studentName: string;
  studentClass: 'X-3' | 'X-4';
  completedStages: Record<string, { memahami: boolean; mengaplikasi: boolean; merefleksi: boolean }>;
  formativeDone: Record<string, boolean>;
  reflections: Record<string, ReflectionEntry>;
  activityNotes: Record<string, string>;
  quizAttempts: QuizAttempt[];
  xp: number;
  badges: string[];
  gameHighScores: {
    debugRush: number;
    ctMatch: number;
    algoPredict: number;
  };
  localLeaderboard: LocalLeaderboardEntry[];
}
