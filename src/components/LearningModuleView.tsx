import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CURRICULUM_BABS, TRACEABILITY_MATRIX } from '../data/curriculum';
import { LEARNING_UNITS } from '../data/learningUnits';
import { ActiveTab } from './Navbar';

export type LabSectionId = 'graf' | 'algo' | 'flowchart' | 'kode';

interface LearningModuleViewProps {
  selectedIktpId: string;
  onSelectIktp: (iktpId: string) => void;
  completedStages: Record<string, { memahami: boolean; mengaplikasi: boolean; merefleksi: boolean }>;
  formativeDone: Record<string, boolean>;
  activityNotes: Record<string, string>;
  onToggleStage: (iktpId: string, stage: 'memahami' | 'mengaplikasi' | 'merefleksi') => void;
  onMarkFormativeDone: (iktpId: string) => void;
  onSaveNote: (iktpId: string, note: string) => void;
  onJumpToLab: (section: LabSectionId) => void;
  onNavigateTab: (tab: ActiveTab) => void;
  speechSupported: boolean;
  isSpeaking: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

function getSuggestedLabForIktp(iktpId: string): { section: LabSectionId; label: string } {
  if (iktpId.startsWith('1.')) {
    return { section: 'graf', label: 'Buka Simulasi Graf Rute & KA' };
  }
  if (iktpId === '2.1.1' || iktpId === '2.2.1') {
    return { section: 'flowchart', label: 'Buka Lab Flowchart Interaktif' };
  }
  if (iktpId === '2.3.1' || iktpId === '2.3.2') {
    return { section: 'algo', label: 'Buka Lab Cari, Urut & ML' };
  }
  return { section: 'kode', label: 'Buka Playground Kode & Debug' };
}

export function LearningModuleView({
  selectedIktpId,
  onSelectIktp,
  completedStages,
  formativeDone,
  activityNotes,
  onToggleStage,
  onMarkFormativeDone,
  onSaveNote,
  onJumpToLab,
  onNavigateTab,
  speechSupported,
  isSpeaking,
  onSpeak,
  onStopSpeaking,
}: LearningModuleViewProps) {
  const unit = LEARNING_UNITS[selectedIktpId] ?? LEARNING_UNITS['1.1.1'];
  const trace = TRACEABILITY_MATRIX.find((t) => t.id === unit.iktpId) ?? TRACEABILITY_MATRIX[0];
  const currentIndex = TRACEABILITY_MATRIX.findIndex((t) => t.id === unit.iktpId);
  const prevIktp = currentIndex > 0 ? TRACEABILITY_MATRIX[currentIndex - 1] : null;
  const nextIktp =
    currentIndex < TRACEABILITY_MATRIX.length - 1 ? TRACEABILITY_MATRIX[currentIndex + 1] : null;

  // Slide-sync video player state
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [autoNarrateVideo, setAutoNarrateVideo] = useState(false);

  // Formative check state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedFormative, setSubmittedFormative] = useState(false);

  // Local draft note
  const [noteDraft, setNoteDraft] = useState(activityNotes[unit.iktpId] ?? '');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setIsPlayingVideo(false);
    setSelectedOption(null);
    setSubmittedFormative(false);
    setNoteDraft(activityNotes[unit.iktpId] ?? '');
    setNoteSavedToast(false);
    onStopSpeaking();
  }, [unit.iktpId, activityNotes, onStopSpeaking]);

  useEffect(() => {
    if (!isPlayingVideo) return;
    const slides = unit.videoSlides;
    if (autoNarrateVideo && speechSupported && slides[slideIdx]) {
      onSpeak(`${slides[slideIdx].judul}. ${slides[slideIdx].narasi}`);
    }
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => {
        if (prev + 1 >= slides.length) {
          setIsPlayingVideo(false);
          return prev;
        }
        return prev + 1;
      });
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPlayingVideo, slideIdx, unit.videoSlides, autoNarrateVideo, speechSupported, onSpeak]);

  const currentSlide = unit.videoSlides[slideIdx] ?? unit.videoSlides[0];
  const stages = completedStages[unit.iktpId] ?? {
    memahami: false,
    mengaplikasi: false,
    merefleksi: false,
  };
  const suggestedLab = getSuggestedLabForIktp(unit.iktpId);

  const handleSubmitFormative = () => {
    if (selectedOption === null) return;
    setSubmittedFormative(true);
    if (selectedOption === unit.latihanFormatif.jawabanBenar) {
      onMarkFormativeDone(unit.iktpId);
    }
  };

  const handleReadFullUnit = () => {
    if (isSpeaking) {
      onStopSpeaking();
      return;
    }
    const fullText = [
      `${trace.code}. ${trace.title}.`,
      `Apersepsi: ${unit.apersepsi}`,
      `Tujuan: ${unit.tujuan}`,
      ...unit.konsepInti.map((k) => `${k.judul}. ${k.uraian}`),
    ].join(' ');
    onSpeak(fullText);
  };

  return (
    <div className="grid gap-6 pb-16 lg:grid-cols-12">
      {/* Sidebar Curriculum Navigator */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-24 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Peta 11 Unit IKTP
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pilih unit untuk belajar dan mencatat progres.
            </p>
          </div>

          <div className="space-y-4">
            {CURRICULUM_BABS.map((bab) => (
              <div key={bab.id} className="space-y-1.5">
                <p className="text-xs font-bold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                  {bab.kode}: {bab.judul}
                </p>
                <div className="space-y-1">
                  {bab.subbabs.map((sub) =>
                    sub.iktpIds.map((iktpId) => {
                      const item = TRACEABILITY_MATRIX.find((t) => t.id === iktpId);
                      if (!item) return null;
                      const st = completedStages[iktpId];
                      const done =
                        (st?.memahami ? 1 : 0) +
                        (st?.mengaplikasi ? 1 : 0) +
                        (st?.merefleksi ? 1 : 0) +
                        (formativeDone[iktpId] ? 1 : 0);
                      const isActive = unit.iktpId === iktpId;

                      return (
                        <button
                          key={iktpId}
                          type="button"
                          onClick={() => onSelectIktp(iktpId)}
                          className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                            isActive
                              ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="min-w-0">
                            <span
                              className={`block font-mono text-[11px] font-semibold ${
                                isActive
                                  ? 'text-sky-100 dark:text-slate-900'
                                  : 'text-sky-700 dark:text-sky-400'
                              }`}
                            >
                              {item.code}
                            </span>
                            <span className="line-clamp-2 font-medium">{item.title}</span>
                          </div>
                          <span
                            className={`shrink-0 font-mono text-[11px] tabular-nums ${
                              isActive
                                ? 'text-white dark:text-slate-950'
                                : done === 4
                                  ? 'font-bold text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {done}/4
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Unit Content */}
      <div className="space-y-6 lg:col-span-8 xl:col-span-9">
        {/* Unit Header */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                {trace.code} · {trace.sumberBuku}
              </p>
              <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {trace.title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {trace.cpLabel} · {trace.tpLabel}
              </p>
            </div>

            {speechSupported && (
              <button
                type="button"
                onClick={handleReadFullUnit}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    <span>Hentikan Suara</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>Bacakan Ringkasan (ID)</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Apersepsi & Pemantik */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="mb-1.5 flex items-center gap-1.5 font-display text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                Apersepsi Kontekstual
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {unit.apersepsi}
              </p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
              <h2 className="mb-1.5 flex items-center gap-1.5 font-display text-xs font-bold tracking-wide text-sky-900 uppercase dark:text-sky-300">
                <HelpCircle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Pertanyaan Pemantik
              </h2>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {unit.pertanyaanPemantik}
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 text-xs sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
              <p className="font-semibold text-slate-900 dark:text-slate-100">Tujuan Belajar:</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{unit.tujuan}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                Pengetahuan Prasyarat:
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600 dark:text-slate-300">
                {unit.prasyarat.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Video Pembelajaran Interaktif (Offline Slide-Sync) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Presentasi Video Pembelajaran Interaktif (Mode Offline Slide-Sync)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Putar slide terstruktur atau aktifkan narasi suara bahasa Indonesia langsung di
                peramban.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {speechSupported && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={autoNarrateVideo}
                    onChange={(e) => setAutoNarrateVideo(e.target.checked)}
                    className="accent-sky-600"
                  />
                  <span>Narasi Suara Otomatis</span>
                </label>
              )}
              <button
                type="button"
                onClick={() => {
                  if (isPlayingVideo) {
                    setIsPlayingVideo(false);
                    onStopSpeaking();
                  } else {
                    setIsPlayingVideo(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                {isPlayingVideo ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Jeda</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Putar Slide</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700 dark:bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3 text-xs text-slate-400">
              <span>
                Slide <strong className="text-white tabular-nums">{slideIdx + 1}</strong> /{' '}
                <span className="tabular-nums">{unit.videoSlides.length}</span>
              </span>
              <span className="font-mono text-sky-400">{trace.code}</span>
            </div>

            <div className="space-y-4 p-6">
              <h3 className="font-display text-lg font-bold text-white">{currentSlide.judul}</h3>
              <p className="text-sm leading-relaxed text-slate-200">{currentSlide.narasi}</p>

              <ul className="space-y-1.5 rounded-lg bg-slate-800/80 p-4 text-xs text-slate-200">
                {currentSlide.poinVisual.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {currentSlide.kodeContoh && (
                <pre className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
                  <code>{currentSlide.kodeContoh}</code>
                </pre>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 px-5 py-3">
              <div className="flex items-center gap-1.5">
                {unit.videoSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Pilih slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-6 bg-sky-400' : 'w-2 bg-slate-600 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
                  disabled={slideIdx === 0}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-800 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((p) => Math.min(unit.videoSlides.length - 1, p + 1))
                  }
                  disabled={slideIdx === unit.videoSlides.length - 1}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-800 disabled:opacity-40"
                >
                  Berikutnya
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Konsep Inti & Contoh Konkret */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Penjelasan Konsep Inti
          </h2>

          <div className="space-y-4">
            {unit.konsepInti.map((k, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {k.judul}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {k.uraian}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {k.poinKunci.map((poin, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                      <span>{poin}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contoh Konkret */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Contoh Konkret: {unit.contohKonkret.judul}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {unit.contohKonkret.skenario}
            </p>
            {unit.contohKonkret.tabelAtauKode && (
              <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
                <code>{unit.contohKonkret.tabelAtauKode}</code>
              </pre>
            )}
          </div>

          {/* Miskonsepsi Umum */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Miskonsepsi Umum & Pelurusannya
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {unit.miskonsepsiUmum.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs leading-relaxed dark:border-amber-900/50 dark:bg-amber-950/30"
                >
                  <p className="font-semibold text-rose-700 dark:text-rose-300">
                    Keliru: {m.keliru}
                  </p>
                  <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                    <strong className="text-emerald-700 dark:text-emerald-400">Pelurusan:</strong>{' '}
                    {m.pelurusan}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aktivitas Buku + Siklus 3M */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                Aktivitas Buku {unit.aktivitasBuku.kode} · {unit.aktivitasBuku.jenis}
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {unit.aktivitasBuku.judul}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onJumpToLab(suggestedLab.section)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:text-slate-950"
            >
              <FlaskConical className="h-4 w-4" />
              <span>{suggestedLab.label}</span>
            </button>
          </div>

          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {unit.aktivitasBuku.instruksi.map((ins, i) => (
              <li key={i}>{ins}</li>
            ))}
          </ol>

          {/* Checklist Siklus Belajar */}
          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {(
              [
                {
                  key: 'memahami',
                  title: 'Tahap Memahami',
                  desc: trace.aktivitasMemahami,
                },
                {
                  key: 'mengaplikasi',
                  title: 'Tahap Mengaplikasi',
                  desc: trace.aktivitasMengaplikasi,
                },
                {
                  key: 'merefleksi',
                  title: 'Tahap Merefleksi',
                  desc: trace.aktivitasMerefleksi,
                },
              ] as const
            ).map((item) => {
              const checked = stages[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onToggleStage(unit.iktpId, item.key)}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                    checked
                      ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                      : 'border-slate-200 bg-slate-50 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          checked
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {checked ? 'Selesai (+15 XP)' : 'Tandai'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Catatan Aktivitas Siswa */}
          <div className="space-y-2 pt-2">
            <label
              htmlFor="activity-note"
              className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              Catatan / Hasil Pengerjaan Aktivitas (tersimpan ke Portofolio lokal):
            </label>
            <textarea
              id="activity-note"
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Tuliskan temuan dekomposisi, rancangan pseudocode, atau hasil debugging pada aktivitas ini..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSaveNote(unit.iktpId, noteDraft);
                  setNoteSavedToast(true);
                  window.setTimeout(() => setNoteSavedToast(false), 2500);
                }}
                className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950"
              >
                Simpan Catatan Aktivitas
              </button>
              {noteSavedToast && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Catatan tersimpan di portofolio lokal.
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Latihan Formatif Cepat */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              <BookCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              Cek Pemahaman Formatif ({trace.code})
            </h2>
            {formativeDone[unit.iktpId] && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Unit Tuntas (+25 XP)
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {unit.latihanFormatif.pertanyaan}
          </p>

          <div className="mt-3 space-y-2">
            {unit.latihanFormatif.opsi.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === unit.latihanFormatif.jawabanBenar;
              let cardStyle =
                'border-slate-200 bg-slate-50 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-950';
              if (submittedFormative) {
                if (isCorrect) {
                  cardStyle =
                    'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/50';
                } else if (isSelected) {
                  cardStyle = 'border-rose-500 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/40';
                }
              } else if (isSelected) {
                cardStyle = 'border-sky-600 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/50';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submittedFormative}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm text-slate-800 transition-colors dark:text-slate-200 ${cardStyle}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 font-mono text-xs font-semibold dark:border-slate-700">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!submittedFormative ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitFormative}
                className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950"
              >
                Periksa Jawaban
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setSubmittedFormative(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Coba Lagi
              </button>
            )}
          </div>

          {submittedFormative && (
            <div
              className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed ${
                selectedOption === unit.latihanFormatif.jawabanBenar
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              <p className="font-bold">
                {selectedOption === unit.latihanFormatif.jawabanBenar
                  ? 'Tepat!'
                  : 'Belum tepat — perhatikan pembahasannya:'}
              </p>
              <p className="mt-1">{unit.latihanFormatif.pembahasan}</p>
            </div>
          )}
        </section>

        {/* Rangkuman, Kontekstual, dan Tindak Lanjut */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Rangkuman Unit {trace.code}
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {unit.rangkuman.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-100">Penerapan Kontekstual:</strong>{' '}
                {unit.penerapanKontekstual}
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  Jalur Remedial (jika perlu penguatan):
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{unit.tindakLanjut.remedial}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  Jalur Pengayaan (jika sudah tuntas):
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  {unit.tindakLanjut.pengayaan}
                </p>
              </div>
            </div>
          </div>

          {/* Prev/Next Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div>
              {prevIktp && (
                <button
                  type="button"
                  onClick={() => onSelectIktp(prevIktp.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Sebelumnya: {prevIktp.code}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('evaluasi')}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                Latih Soal {trace.code}
              </button>
              {nextIktp && (
                <button
                  type="button"
                  onClick={() => onSelectIktp(nextIktp.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <span>Lanjut: {nextIktp.code}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
