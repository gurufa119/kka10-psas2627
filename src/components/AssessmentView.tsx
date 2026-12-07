import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { TRACEABILITY_MATRIX } from '../data/curriculum';
import { QUESTION_BANK, QUESTION_DISTRIBUTION_SUMMARY } from '../data/questionBank';
import { BabId, Question, QuestionType, QuizAttempt } from '../types/mpi';
import {
  evaluateQuestionAnswer,
  formatDurationMMSS,
  QUESTION_TYPE_LABELS,
  UserAnswerValue,
} from '../utils/assets';

interface AssessmentViewProps {
  iktpMastery: Record<string, { earned: number; max: number; percent: number }>;
  onRecordAttempt: (attempt: QuizAttempt) => void;
  onOpenIktpModule: (iktpId: string) => void;
}

type SessionMode = 'lobby' | 'latihan' | 'adaptif' | 'evaluasi';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildAdaptiveDeck(
  iktpMastery: Record<string, { earned: number; max: number; percent: number }>
): Question[] {
  const sortedIktps = [...TRACEABILITY_MATRIX]
    .sort((a, b) => {
      const ma = iktpMastery[a.id];
      const mb = iktpMastery[b.id];
      const pa = ma && ma.max > 0 ? ma.percent : -1;
      const pb = mb && mb.max > 0 ? mb.percent : -1;
      return pa - pb;
    })
    .map((t) => t.id);

  const selected: Question[] = [];
  for (const iktpId of sortedIktps) {
    const pool = QUESTION_BANK.filter((q) => q.iktpId === iktpId);
    if (pool.length > 0) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      selected.push(pick);
    }
    if (selected.length >= 10) break;
  }
  return selected;
}

export function AssessmentView({
  iktpMastery,
  onRecordAttempt,
  onOpenIktpModule,
}: AssessmentViewProps) {
  const [mode, setMode] = useState<SessionMode>('lobby');
  const [filterBab, setFilterBab] = useState<'semua' | BabId>('semua');
  const [filterIktp, setFilterIktp] = useState<string>('semua');
  const [filterType, setFilterType] = useState<'semua' | QuestionType>('semua');

  const [deck, setDeck] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswerValue>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [flaggedMap, setFlaggedMap] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_DISTRIBUTION_SUMMARY.durationMinutes * 60);
  const [startedAtMs, setStartedAtMs] = useState<number>(Date.now());
  const [submittedEval, setSubmittedEval] = useState(false);
  const [confirmFinishModal, setConfirmFinishModal] = useState(false);

  // Shuffled right-hand options per matching question id
  const matchingChoicesByQ = useMemo(() => {
    const map: Record<string, string[]> = {};
    deck.forEach((q) => {
      if (q.type === 'menjodohkan' && q.pairs) {
        map[q.id] = shuffleArray(q.pairs.map((p) => p.right));
      }
    });
    return map;
  }, [deck]);

  const startPractice = () => {
    const filtered = QUESTION_BANK.filter((q) => {
      if (filterBab !== 'semua' && q.babId !== filterBab) return false;
      if (filterIktp !== 'semua' && q.iktpId !== filterIktp) return false;
      if (filterType !== 'semua' && q.type !== filterType) return false;
      return true;
    });
    const finalDeck = filtered.length > 0 ? filtered : QUESTION_BANK;
    setDeck(finalDeck);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setFlaggedMap({});
    setSubmittedEval(false);
    setStartedAtMs(Date.now());
    setMode('latihan');
  };

  const startAdaptive = () => {
    setDeck(buildAdaptiveDeck(iktpMastery));
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setFlaggedMap({});
    setSubmittedEval(false);
    setStartedAtMs(Date.now());
    setMode('adaptif');
  };

  const startEvaluation = () => {
    setDeck(shuffleArray(QUESTION_BANK));
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setFlaggedMap({});
    setSubmittedEval(false);
    setSecondsLeft(QUESTION_DISTRIBUTION_SUMMARY.durationMinutes * 60);
    setStartedAtMs(Date.now());
    setMode('evaluasi');
  };

  const finalizeSession = useCallback(
    (targetMode: 'latihan' | 'adaptif' | 'evaluasi') => {
      if (submittedEval) return;
      const iktpBreakdown: Record<string, { earned: number; max: number; count: number }> = {};
      let rawScore = 0;
      let maxRawScore = 0;

      deck.forEach((q) => {
        const res = evaluateQuestionAnswer(q, answers[q.id]);
        rawScore += res.earned;
        maxRawScore += res.maxScore;
        if (!iktpBreakdown[q.iktpId]) {
          iktpBreakdown[q.iktpId] = { earned: 0, max: 0, count: 0 };
        }
        iktpBreakdown[q.iktpId].earned += res.earned;
        iktpBreakdown[q.iktpId].max += res.maxScore;
        iktpBreakdown[q.iktpId].count += 1;
      });

      const normalizedScore = maxRawScore > 0 ? Math.round((rawScore / maxRawScore) * 100) : 0;
      const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));

      onRecordAttempt({
        id: `att_${Date.now()}`,
        timestamp: new Date().toISOString(),
        mode: targetMode,
        totalQuestions: deck.length,
        rawScore,
        maxRawScore,
        normalizedScore,
        durationSeconds,
        iktpBreakdown,
      });

      setSubmittedEval(true);
      setConfirmFinishModal(false);
    },
    [answers, deck, onRecordAttempt, startedAtMs, submittedEval]
  );

  // Countdown timer for Evaluasi mode
  useEffect(() => {
    if (mode !== 'evaluasi' || submittedEval) return;
    if (secondsLeft <= 0) {
      finalizeSession('evaluasi');
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, submittedEval, secondsLeft, finalizeSession]);

  const currentQuestion = deck[currentIdx];

  const evaluationSummary = useMemo(() => {
    if (!submittedEval) return null;
    let raw = 0;
    let maxRaw = 0;
    const perIktp: Record<string, { earned: number; max: number }> = {};

    deck.forEach((q) => {
      const ev = evaluateQuestionAnswer(q, answers[q.id]);
      raw += ev.earned;
      maxRaw += ev.maxScore;
      if (!perIktp[q.iktpId]) perIktp[q.iktpId] = { earned: 0, max: 0 };
      perIktp[q.iktpId].earned += ev.earned;
      perIktp[q.iktpId].max += ev.maxScore;
    });

    const normalized = maxRaw > 0 ? Math.round((raw / maxRaw) * 100) : 0;
    return { raw, maxRaw, normalized, perIktp };
  }, [answers, deck, submittedEval]);

  if (mode === 'lobby') {
    const latihanCount = QUESTION_BANK.filter((q) => {
      if (filterBab !== 'semua' && q.babId !== filterBab) return false;
      if (filterIktp !== 'semua' && q.iktpId !== filterIktp) return false;
      if (filterType !== 'semua' && q.type !== filterType) return false;
      return true;
    }).length;

    return (
      <div className="space-y-6 pb-16">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            Pusat Asesmen & Simulasi PSAS (55 Soal · 5 Tipe)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Bank soal mencakup seluruh 11 IKTP (5 soal per IKTP): 11 PG Tunggal, 11 PG Kompleks,
            11 Benar/Salah, 11 Menjodohkan, dan 11 Isian Singkat (skor mentah maks. 88,
            dinormalisasi ke 0–100).
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Card 1: Evaluasi PSAS Resmi */}
          <section className="flex flex-col justify-between rounded-2xl border-2 border-sky-500 bg-white p-6 dark:border-sky-500 dark:bg-slate-900">
            <div className="space-y-3">
              <p className="font-mono text-xs font-bold text-sky-700 uppercase dark:text-sky-400">
                Mode Ujian Resmi
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Simulasi Evaluasi PSAS (55 Soal)
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Urutan soal diacak otomatis dengan timer 90 menit, navigasi nomor soal, penanda
                ragu-ragu, penskoran otomatis 0–100, serta laporan ketuntasan per IKTP.
              </p>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <li>· Durasi: 90 menit (hitung mundur otomatis)</li>
                <li>· Cakupan: Bab 1 & Bab 2 (11 IKTP lengkap)</li>
                <li>· Skor & breakdown langsung tersimpan ke Portofolio</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={startEvaluation}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <Play className="h-4 w-4" />
              Mulai Evaluasi PSAS (90 Menit)
            </button>
          </section>

          {/* Card 2: Mode Latihan Terbimbing */}
          <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              <p className="font-mono text-xs font-bold text-emerald-700 uppercase dark:text-emerald-400">
                Mode Belajar Mandiri
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Latihan Terbimbing per IKTP
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Saring soal berdasarkan Bab, IKTP, atau tipe soal dengan pemeriksaan dan pembahasan
                instan per butir.
              </p>

              <div className="space-y-2.5 pt-1 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300">
                    Filter Bab:
                  </label>
                  <select
                    value={filterBab}
                    onChange={(e) => setFilterBab(e.target.value as 'semua' | BabId)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="semua">Semua Bab (Bab 1 & Bab 2)</option>
                    <option value="bab1">Bab 1: Berpikir Komputasional</option>
                    <option value="bab2">Bab 2: Algoritma & Pemrograman Lanjut</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300">
                    Filter IKTP:
                  </label>
                  <select
                    value={filterIktp}
                    onChange={(e) => setFilterIktp(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="semua">Semua 11 IKTP</option>
                    {TRACEABILITY_MATRIX.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.code} — {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300">
                    Filter Tipe Soal:
                  </label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as 'semua' | QuestionType)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="semua">Semua Tipe (55 Soal)</option>
                    {Object.entries(QUESTION_TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={startPractice}
              disabled={latihanCount === 0}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-emerald-500 dark:text-slate-950"
            >
              <span>Mulai Latihan ({latihanCount} Soal)</span>
            </button>
          </section>

          {/* Card 3: Mode Kuis Adaptif */}
          <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              <p className="font-mono text-xs font-bold text-indigo-700 uppercase dark:text-indigo-400">
                Mode Adaptif Personal
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Kuis Adaptif Prioritas IKTP (10 Soal)
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Sistem otomatis memilih 10 soal yang memprioritaskan IKTP yang belum kamu kuasai
                atau memiliki skor terendah dari riwayat belajarmu.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <Sparkles className="mb-1 h-4 w-4 text-indigo-500" />
                Setiap jawaban langsung menampilkan pembahasan dan memperbarui grafik penguasaan
                11 IKTP.
              </div>
            </div>

            <button
              type="button"
              onClick={startAdaptive}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-600 bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 dark:border-indigo-500 dark:bg-indigo-500 dark:text-slate-950"
            >
              <Sparkles className="h-4 w-4" />
              Mulai Kuis Adaptif
            </button>
          </section>
        </div>
      </div>
    );
  }

  // Submitted Report View
  if (submittedEval && evaluationSummary) {
    return (
      <div className="space-y-6 pb-16">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold text-sky-700 uppercase dark:text-sky-400">
                Laporan Hasil {mode === 'evaluasi' ? 'Evaluasi PSAS' : mode === 'adaptif' ? 'Kuis Adaptif' : 'Latihan'}
              </p>
              <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                Nilai Akhir: <span className="tabular-nums">{evaluationSummary.normalized}</span> / 100
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Skor Mentah: <strong className="tabular-nums">{evaluationSummary.raw}</strong> /{' '}
                <span className="tabular-nums">{evaluationSummary.maxRaw}</span> ·{' '}
                {evaluationSummary.normalized >= 75
                  ? 'Status: Mencapai Kriteria Ketuntasan (>= 75).'
                  : 'Status: Perlu Penguatan / Remedial pada IKTP di bawah 75%.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMode('lobby')}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950"
            >
              <RotateCcw className="h-4 w-4" />
              Kembali ke Menu Asesmen
            </button>
          </div>

          {/* Per-IKTP Breakdown */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(evaluationSummary.perIktp).map(([iktpId, stat]) => {
              const pct = stat.max > 0 ? Math.round((stat.earned / stat.max) * 100) : 0;
              const info = TRACEABILITY_MATRIX.find((t) => t.id === iktpId);
              const tuntas = pct >= 75;
              return (
                <div
                  key={iktpId}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                        IKTP {iktpId}
                      </span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          tuntas
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {pct}% ({stat.earned}/{stat.max})
                      </span>
                    </div>
                    <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                      {info?.title}
                    </p>
                  </div>
                  {!tuntas && (
                    <button
                      type="button"
                      onClick={() => onOpenIktpModule(iktpId)}
                      className="mt-2.5 inline-flex items-center gap-1 text-left font-semibold text-sky-700 hover:underline dark:text-sky-400"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Pelajari Ulang Unit {iktpId}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Question Review */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Pembahasan Lengkap Tiap Soal
          </h2>
          {deck.map((q, idx) => {
            const ev = evaluateQuestionAnswer(q, answers[q.id]);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 text-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                    No. {idx + 1} · IKTP {q.iktpId} · {QUESTION_TYPE_LABELS[q.type]} · {q.cognitive}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold tabular-nums ${
                      ev.isFullCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : ev.earned > 0
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {ev.isFullCorrect ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    Skor: {ev.earned}/{ev.maxScore}
                  </span>
                </div>
                <p className="mt-2 font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
                {q.codeSnippet && (
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                  <strong>Pembahasan:</strong>{' '}
                  {ev.isFullCorrect ? q.explanationCorrect : q.explanationIncorrect}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const currentAnswer = answers[currentQuestion.id];
  const isChecked = Boolean(checkedMap[currentQuestion.id]);
  const evalResult = isChecked ? evaluateQuestionAnswer(currentQuestion, currentAnswer) : null;
  const answeredCount = deck.filter((q) => evaluateQuestionAnswer(q, answers[q.id]).isAnswered).length;

  return (
    <div className="space-y-5 pb-16">
      {/* Sticky Top Session Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setMode('lobby')}
            className="font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            ← Keluar Sesi
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="font-display font-bold text-slate-900 dark:text-slate-100">
            {mode === 'evaluasi'
              ? 'Evaluasi PSAS'
              : mode === 'adaptif'
                ? 'Kuis Adaptif'
                : 'Latihan Terbimbing'}
          </span>
          <span className="text-slate-500 tabular-nums dark:text-slate-400">
            Terjawab: {answeredCount}/{deck.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'evaluasi' && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${
                secondsLeft <= 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{formatDurationMMSS(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setConfirmFinishModal(true)}
            className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
          >
            Selesaikan & Nilai
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Question Card */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 text-xs dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 font-mono text-slate-600 dark:text-slate-300">
              <span className="font-bold text-sky-700 tabular-nums dark:text-sky-400">
                Soal {currentIdx + 1} / {deck.length}
              </span>
              <span>·</span>
              <span>IKTP {currentQuestion.iktpId}</span>
              <span>·</span>
              <span>{QUESTION_TYPE_LABELS[currentQuestion.type]}</span>
              <span>·</span>
              <span>
                {currentQuestion.cognitive} ({currentQuestion.difficulty})
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlaggedMap((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold ${
                flaggedMap[currentQuestion.id]
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{flaggedMap[currentQuestion.id] ? 'Ditandai' : 'Ragu-ragu'}</span>
            </button>
          </div>

          <div className="space-y-3">
            <p className="text-base leading-relaxed font-medium text-slate-900 dark:text-slate-100">
              {currentQuestion.prompt}
            </p>
            {currentQuestion.codeSnippet && (
              <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300 dark:border-slate-800">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}
          </div>

          {/* Interactive Inputs per Question Type */}
          {currentQuestion.type === 'pg_tunggal' && currentQuestion.options && (
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = currentAnswer === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                    }
                    className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      selected
                        ? 'border-sky-600 bg-sky-50 text-slate-900 dark:border-sky-500 dark:bg-sky-950/50 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 font-mono text-xs font-bold dark:border-slate-700">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'pg_kompleks' && currentQuestion.options && (
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pilih satu atau lebih pernyataan yang benar:
              </p>
              {currentQuestion.options.map((opt, idx) => {
                const arr = Array.isArray(currentAnswer) ? currentAnswer : [];
                const checked = arr.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                      checked
                        ? 'border-sky-600 bg-sky-50 text-slate-900 dark:border-sky-500 dark:bg-sky-950/50 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        const next = checked ? arr.filter((x) => x !== idx) : [...arr, idx];
                        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: next }));
                      }}
                      className="mt-1 h-4 w-4 accent-sky-600"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'benar_salah' && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: true, label: 'Benar' },
                { val: false, label: 'Salah' },
              ].map((opt) => {
                const selected = currentAnswer === opt.val;
                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.val }))
                    }
                    className={`rounded-xl border px-4 py-4 text-center text-sm font-bold transition-colors ${
                      selected
                        ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'menjodohkan' && currentQuestion.pairs && (
            <div className="space-y-3">
              {currentQuestion.pairs.map((pair) => {
                const currentMap =
                  currentAnswer && typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
                    ? (currentAnswer as Record<string, string>)
                    : {};
                const choices = matchingChoicesByQ[currentQuestion.id] ?? [];

                return (
                  <div
                    key={pair.id}
                    className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-12 sm:items-center dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="text-xs font-semibold text-slate-900 sm:col-span-5 dark:text-slate-100">
                      {pair.left}
                    </p>
                    <select
                      value={currentMap[pair.id] ?? ''}
                      onChange={(e) => {
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: {
                            ...currentMap,
                            [pair.id]: e.target.value,
                          },
                        }));
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 sm:col-span-7 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <option value="">-- Pilih pasangan yang tepat --</option>
                      {choices.map((c, idx) => (
                        <option key={idx} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'isian_singkat' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Jawaban Singkat:
              </label>
              <input
                type="text"
                value={typeof currentAnswer === 'string' ? currentAnswer : ''}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
                }
                placeholder="Ketik jawaban singkat Anda di sini..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          )}

          {/* Practice / Adaptive Instant Check */}
          {mode !== 'evaluasi' && (
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  setCheckedMap((prev) => ({ ...prev, [currentQuestion.id]: true }))
                }
                className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                Periksa & Lihat Pembahasan
              </button>

              {evalResult && (
                <div
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    evalResult.isFullCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  <p className="font-bold">
                    Skor: {evalResult.earned} / {evalResult.maxScore} ·{' '}
                    {evalResult.isFullCorrect ? 'Jawaban Tepat!' : 'Perhatikan Pembahasan:'}
                  </p>
                  <p className="mt-1">
                    {evalResult.isFullCorrect
                      ? currentQuestion.explanationCorrect
                      : currentQuestion.explanationIncorrect}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </button>

            <button
              type="button"
              disabled={currentIdx >= deck.length - 1}
              onClick={() => setCurrentIdx((p) => Math.min(deck.length - 1, p + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
            >
              Berikutnya
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Question Palette Sidebar */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Navigasi Nomor Soal ({deck.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Biru: aktif · Hijau: terjawab · Kuning: ragu-ragu.
          </p>

          <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-5">
            {deck.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = evaluateQuestionAnswer(q, answers[q.id]).isAnswered;
              const isFlagged = Boolean(flaggedMap[q.id]);

              let btnStyle =
                'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300';
              if (isCurrent) {
                btnStyle =
                  'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950';
              } else if (isFlagged) {
                btnStyle =
                  'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300';
              } else if (isAnswered) {
                btnStyle =
                  'border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-300';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Confirm Submit Modal */}
      {confirmFinishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Selesaikan Sesi & Hitung Nilai?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Kamu baru menjawab <strong className="tabular-nums">{answeredCount}</strong> dari{' '}
                  <strong className="tabular-nums">{deck.length}</strong> soal. Soal yang kosong
                  bernilai 0.
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmFinishModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={() => finalizeSession(mode)}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
              >
                Ya, Kumpulkan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
