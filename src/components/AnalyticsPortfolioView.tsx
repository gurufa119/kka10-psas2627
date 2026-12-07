import {
  Award,
  BookOpen,
  Download,
  Printer,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChangeEvent, useMemo, useRef, useState } from 'react';
import { TRACEABILITY_MATRIX } from '../data/curriculum';
import { QUESTION_BANK } from '../data/questionBank';
import { BADGE_DEFINITIONS } from '../hooks/useLocalProgress';
import { ReflectionEntry, StudentProgress } from '../types/mpi';

interface AnalyticsPortfolioViewProps {
  progress: StudentProgress;
  overallStats: {
    learningPercent: number;
    completedSteps: number;
    totalSteps: number;
    iktpMastery: Record<string, { earned: number; max: number; percent: number }>;
    latestEvalScore: number | null;
    bestScore: number;
  };
  onSaveReflection: (entry: ReflectionEntry) => void;
  onOpenIktpModule: (iktpId: string) => void;
  onResetProgress: () => void;
  onImportProgress: (json: string) => boolean;
}

export function AnalyticsPortfolioView({
  progress,
  overallStats,
  onSaveReflection,
  onOpenIktpModule,
  onResetProgress,
  onImportProgress,
}: AnalyticsPortfolioViewProps) {
  const [selectedRefIktp, setSelectedRefIktp] = useState('1.1.1');
  const existingRef = progress.reflections[selectedRefIktp];
  const [pemahamanBaru, setPemahamanBaru] = useState(existingRef?.pemahamanBaru ?? '');
  const [tantangan, setTantangan] = useState(existingRef?.tantangan ?? '');
  const [rencanaTindakLanjut, setRencanaTindakLanjut] = useState(
    existingRef?.rencanaTindakLanjut ?? ''
  );
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectRefIktp = (id: string) => {
    setSelectedRefIktp(id);
    const ref = progress.reflections[id];
    setPemahamanBaru(ref?.pemahamanBaru ?? '');
    setTantangan(ref?.tantangan ?? '');
    setRencanaTindakLanjut(ref?.rencanaTindakLanjut ?? '');
    setSaveMsg(null);
  };

  const handleSaveRef = () => {
    onSaveReflection({
      iktpId: selectedRefIktp,
      pemahamanBaru,
      tantangan,
      rencanaTindakLanjut,
      updatedAt: new Date().toISOString(),
    });
    setSaveMsg('Refleksi tersimpan ke portofolio lokal (+20 XP untuk refleksi baru).');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portofolio-psas-kka-${progress.studentClass}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportProgress(String(reader.result ?? ''));
      setSaveMsg(
        ok
          ? 'Data portofolio berhasil diimpor dari file JSON.'
          : 'Gagal mengimpor: format JSON tidak valid.'
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const cognitiveBreakdown = useMemo(() => {
    const counts: Record<string, number> = { C1: 0, C2: 0, C3: 0, C4: 0, C5: 0, C6: 0 };
    QUESTION_BANK.forEach((q) => {
      counts[q.cognitive] = (counts[q.cognitive] ?? 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="space-y-8 pb-16">
      {/* Summary Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-sky-700 uppercase dark:text-sky-400">
              Analitik & Portofolio Murid · Penyimpanan Lokal Perangkat
            </p>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              {progress.studentName} — Kelas {progress.studentClass}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Pantau penguasaan 11 IKTP, jurnal refleksi Bab 1 & Bab 2, lencana capaian, serta
              cadangkan portofolio dalam format JSON atau cetak laporan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Upload className="h-3.5 w-3.5" />
              Impor JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak Laporan
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Data
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs text-slate-500 dark:text-slate-400">Progres Tahap Belajar</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums dark:text-white">
              {overallStats.learningPercent}%
            </p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {overallStats.completedSteps} / {overallStats.totalSteps} langkah
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Asesmen Terbaik</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-sky-700 tabular-nums dark:text-sky-400">
              {overallStats.bestScore}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {progress.quizAttempts.length} sesi tercatat
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total XP & Game</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-amber-700 tabular-nums dark:text-amber-400">
              {progress.xp} XP
            </p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              Rekor Debug: {progress.gameHighScores.debugRush} · CT: {progress.gameHighScores.ctMatch}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs text-slate-500 dark:text-slate-400">Lencana Terbuka</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-emerald-700 tabular-nums dark:text-emerald-400">
              {progress.badges.length} / {BADGE_DEFINITIONS.length}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Refleksi: {Object.keys(progress.reflections).length} IKTP
            </p>
          </div>
        </div>
      </section>

      {/* Mastery per 11 IKTP */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Analitik Penguasaan 11 IKTP & Rekomendasi Tindak Lanjut
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Distribusi kognitif bank 55 soal: C1 ({cognitiveBreakdown.C1}), C2 ({cognitiveBreakdown.C2}),
              C3 ({cognitiveBreakdown.C3}), C4 ({cognitiveBreakdown.C4}), C5 ({cognitiveBreakdown.C5}),
              C6 ({cognitiveBreakdown.C6}).
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {TRACEABILITY_MATRIX.map((item) => {
            const m = overallStats.iktpMastery[item.id];
            const tested = m && m.max > 0;
            const pct = tested ? m.percent : 0;
            const statusText = !tested
              ? 'Belum diuji'
              : pct >= 75
                ? 'Tuntas (>= 75%)'
                : 'Perlu Remedial (< 75%)';

            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                      {item.code}
                    </span>{' '}
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        !tested
                          ? 'text-slate-500 dark:text-slate-400'
                          : pct >= 75
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {tested ? `${pct}%` : '—'} · {statusText}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenIktpModule(item.id)}
                      className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline dark:text-sky-400 print:hidden"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Buka Unit
                    </button>
                  </div>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full transition-all ${
                      pct >= 75 ? 'bg-emerald-500' : tested ? 'bg-amber-500' : 'bg-slate-300'
                    }`}
                  />
                </div>
                {tested && pct < 75 && (
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <strong>Saran Remedial:</strong> {item.remedial}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Jurnal Refleksi & Catatan Aktivitas */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Jurnal Refleksi Belajar Murid
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Pilih IKTP yang Direfleksikan:
              </label>
              <select
                value={selectedRefIktp}
                onChange={(e) => handleSelectRefIktp(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {TRACEABILITY_MATRIX.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.code} — {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                1. Pemahaman baru yang paling penting:
              </label>
              <textarea
                rows={2}
                value={pemahamanBaru}
                onChange={(e) => setPemahamanBaru(e.target.value)}
                placeholder="Contoh: Saya baru memahami mengapa Binary Search butuh data terurut..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                2. Tantangan atau bagian yang masih sulit:
              </label>
              <textarea
                rows={2}
                value={tantangan}
                onChange={(e) => setTantangan(e.target.value)}
                placeholder="Contoh: Masih sering tertukar aturan sintaks scanf di C dan input di Python..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                3. Rencana tindak lanjut sebelum PSAS:
              </label>
              <textarea
                rows={2}
                value={rencanaTindakLanjut}
                onChange={(e) => setRencanaTindakLanjut(e.target.value)}
                placeholder="Contoh: Mengerjakan ulang Lab Debugging tantangan 1–5..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveRef}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <Save className="h-3.5 w-3.5" />
              Simpan Jurnal Refleksi
            </button>

            {saveMsg && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {saveMsg}
              </p>
            )}
          </div>
        </section>

        {/* Badges & Local Class Leaderboard */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              <Award className="h-5 w-5 text-amber-500" />
              Lencana Capaian ({progress.badges.length}/{BADGE_DEFINITIONS.length})
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {BADGE_DEFINITIONS.map((b) => {
                const unlocked = progress.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl border p-3 text-xs ${
                      unlocked
                        ? 'border-amber-300 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                        : 'border-slate-200 bg-slate-50 opacity-65 dark:border-slate-800 dark:bg-slate-950'
                    }`}
                  >
                    <p className="font-display font-bold text-slate-900 dark:text-slate-100">
                      {b.title}
                    </p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">{b.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Papan Peringkat Lokal (Perangkat Ini)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Menampilkan skor profil yang tercatat di peramban perangkat ini tanpa server eksternal
              (cocok untuk mode berbagi komputer di kelas X-3 / X-4).
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-2">Nama</th>
                    <th className="py-2 pr-2">Kelas</th>
                    <th className="py-2 pr-2 text-right">XP</th>
                    <th className="py-2 text-right">Nilai Terbaik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {progress.localLeaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-3 text-slate-500 dark:text-slate-400">
                        Belum ada aktivitas tercatat. Mulai belajar atau kerjakan kuis untuk masuk
                        daftar lokal.
                      </td>
                    </tr>
                  ) : (
                    progress.localLeaderboard.map((row) => (
                      <tr key={row.id} className={row.isCurrentUser ? 'font-semibold' : ''}>
                        <td className="py-2 pr-2 text-slate-900 dark:text-slate-100">{row.name}</td>
                        <td className="py-2 pr-2 text-slate-600 dark:text-slate-300">{row.kelas}</td>
                        <td className="py-2 pr-2 text-right font-mono tabular-nums text-amber-700 dark:text-amber-400">
                          {row.xp}
                        </td>
                        <td className="py-2 text-right font-mono tabular-nums text-sky-700 dark:text-sky-400">
                          {row.bestScore}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      {/* Saved Activity Notes Archive */}
      {Object.keys(progress.activityNotes).length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Arsip Catatan Aktivitas Buku Siswa
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {Object.entries(progress.activityNotes)
              .filter(([, text]) => text.trim().length > 0)
              .map(([iktpId, text]) => (
                <div
                  key={iktpId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-mono font-bold text-sky-700 dark:text-sky-400">
                    IKTP {iktpId}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                    {text}
                  </p>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Confirm Reset Modal */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Reset Semua Data Lokal?
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Semua progres modul, riwayat nilai kuis, jurnal refleksi, dan skor game pada
              peramban ini akan dihapus permanen.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ya, Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
