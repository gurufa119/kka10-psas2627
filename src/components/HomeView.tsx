import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Code2,
  Cpu,
  FlaskConical,
  Gamepad2,
  GitBranch,
  Info,
} from 'lucide-react';
import { useState } from 'react';
import {
  CURRICULUM_BABS,
  PEDAGOGICAL_RATIONALE,
  SCHOOL_INFO,
  TRACEABILITY_MATRIX,
} from '../data/curriculum';
import { BabId } from '../types/mpi';
import { resolveAssetUrl } from '../utils/assets';
import { ActiveTab } from './Navbar';
import { SchoolLogo } from './SchoolLogo';

interface HomeViewProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenIktpModule: (iktpId: string) => void;
  completedStages: Record<string, { memahami: boolean; mengaplikasi: boolean; merefleksi: boolean }>;
  formativeDone: Record<string, boolean>;
  iktpMastery: Record<string, { earned: number; max: number; percent: number }>;
}

export function HomeView({
  onNavigateTab,
  onOpenIktpModule,
  completedStages,
  formativeDone,
  iktpMastery,
}: HomeViewProps) {
  const [selectedBab, setSelectedBab] = useState<'semua' | BabId>('semua');
  const [expandedIktp, setExpandedIktp] = useState<string | null>('1.1.1');

  const filteredTraceability =
    selectedBab === 'semua'
      ? TRACEABILITY_MATRIX
      : TRACEABILITY_MATRIX.filter((item) => item.babId === selectedBab);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <SchoolLogo sizeClass="h-14 w-14" />
              <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {SCHOOL_INFO.schoolName}
                </p>
                <p>
                  {SCHOOL_INFO.subject} · {SCHOOL_INFO.phase} · Kelas {SCHOOL_INFO.classes}
                </p>
                <p>
                  Guru: {SCHOOL_INFO.teacher} · Tahun Ajaran {SCHOOL_INFO.academicYear}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                Multimedia Pembelajaran Interaktif · 2 Bab / CP · 8 TP · 11 IKTP
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {SCHOOL_INFO.title}: Berpikir Komputasional & Pemrograman Lanjut
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Pelajari konsep inti, ujikan logika di laboratorium virtual dan simulator kode,
                asah ketepatan lewat mini-game, lalu ukur kesiapanmu menghadapi PSAS melalui bank
                55 soal lintas 5 tipe asesmen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenIktpModule('1.1.1')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Belajar Bab 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('lab')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <FlaskConical className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Buka Lab & Simulasi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('evaluasi')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <ClipboardCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Simulasi PSAS (55 Soal)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
              <img
                src={resolveAssetUrl('/src/assets/images/hero_persiapan_psas_1796595722759.jpg')}
                alt="Ilustrasi Persiapan PSAS Koding dan Kecerdasan Artifisial"
                className="aspect-video w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-white text-center dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                <div className="p-3">
                  <p className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    11
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Unit IKTP</p>
                </div>
                <div className="p-3">
                  <p className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    4 Lab
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Simulasi Aktif</p>
                </div>
                <div className="p-3">
                  <p className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    55 Soal
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">90 Menit PSAS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Pembelajaran */}
      <section aria-labelledby="alur-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="alur-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              Alur Belajar Terarah (Memahami → Mengaplikasi → Merefleksi → Evaluasi)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Setiap unit IKTP dirancang selaras dengan Buku Siswa KKA Kelas X agar konsep dan
              praktik berjalan beriringan.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigateTab('materi')}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <BookOpen className="mb-3 h-6 w-6 text-sky-600 dark:text-sky-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              1. Memahami Konsep
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Apersepsi, slide video bernarasi, contoh konkret, serta pelurusan miskonsepsi di 11
              IKTP.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('lab')}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <Code2 className="mb-3 h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              2. Lab & Simulasi
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Simulasi graf rute KA, visualizer cari & urut, penyusun flowchart, dan debugging kode.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('game')}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <Gamepad2 className="mb-3 h-6 w-6 text-amber-600 dark:text-amber-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              3. Latihan via Game
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Debug Rush, Pilar CT Match, dan Tebak Langkah Algoritma untuk melatih kecepatan
              logika.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('evaluasi')}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <ClipboardCheck className="mb-3 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              4. Evaluasi & Analitik
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Latihan per IKTP, kuis adaptif, atau simulasi PSAS 55 soal lengkap dengan laporan
              remedial.
            </p>
          </button>
        </div>
      </section>

      {/* Peta 2 Bab / CP */}
      <section aria-labelledby="bab-heading" className="space-y-4">
        <h2
          id="bab-heading"
          className="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          Struktur Kurikulum: 2 Bab / CP & 8 Subbab / TP
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {CURRICULUM_BABS.map((bab) => (
            <article
              key={bab.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="relative h-48 overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                <img
                  src={resolveAssetUrl(bab.image)}
                  alt={`${bab.kode}: ${bab.judul}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {bab.id === 'bab1' ? (
                      <Cpu className="h-4 w-4" />
                    ) : (
                      <GitBranch className="h-4 w-4" />
                    )}
                    <span>{bab.kode}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                    {bab.judul}
                  </h3>
                  <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                    <strong>Rumusan CP:</strong> {bab.rumusanCP}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {bab.deskripsi}
                  </p>

                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                      Subbab / TP dalam {bab.kode}:
                    </p>
                    <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                      {bab.subbabs.map((sub) => (
                        <li
                          key={sub.id}
                          className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                        >
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            {sub.kode}: {sub.judul}
                          </p>
                          <div className="mt-1 space-y-0.5 text-slate-600 dark:text-slate-400">
                            {sub.rumusanTP.map((tp, idx) => (
                              <p key={idx}>
                                {sub.rumusanTP.length > 1 ? `${idx + 1}. ` : ''}
                                {tp}
                              </p>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenIktpModule(bab.subbabs[0].iktpIds[0])}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <span>Pelajari {bab.kode}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Matriks Keterlacakan 11 IKTP */}
      <section aria-labelledby="matrix-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="matrix-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              Matriks Keterlacakan Kurikulum (11 IKTP)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Klik baris IKTP untuk meninjau prasyarat, aktivitas Memahami–Mengaplikasi–Merefleksi,
              asesmen, serta jalur remedial/pengayaan.
            </p>
          </div>

          <div className="flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            {(
              [
                { id: 'semua', label: 'Semua (11)' },
                { id: 'bab1', label: 'Bab 1 (4)' },
                { id: 'bab2', label: 'Bab 2 (7)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedBab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedBab === tab.id
                    ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {filteredTraceability.map((item) => {
            const isOpen = expandedIktp === item.id;
            const stages = completedStages[item.id];
            const doneCount =
              (stages?.memahami ? 1 : 0) +
              (stages?.mengaplikasi ? 1 : 0) +
              (stages?.merefleksi ? 1 : 0) +
              (formativeDone[item.id] ? 1 : 0);
            const mastery = iktpMastery[item.id];

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
                  <button
                    type="button"
                    onClick={() => setExpandedIktp(isOpen ? null : item.id)}
                    className="flex flex-1 items-start gap-3 text-left"
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                      {item.code}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.sumberBuku} · Progres Unit: <span className="tabular-nums">{doneCount}/4</span>
                        {mastery && mastery.max > 0
                          ? ` · Penguasaan Soal: ${mastery.percent}%`
                          : ''}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenIktpModule(item.id)}
                      className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60"
                    >
                      Buka Modul
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedIktp(isOpen ? null : item.id)}
                      aria-label={isOpen ? 'Tutup detail' : 'Lihat detail keterlacakan'}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="grid gap-4 border-t border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed sm:grid-cols-2 sm:px-5 dark:border-slate-800 dark:bg-slate-950/50">
                    <div className="space-y-1.5">
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">CP & TP:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.cpLabel} — {item.tpLabel}
                        </span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Prasyarat:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">{item.prasyarat}</span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Materi Inti:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">{item.materiInti}</span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Contoh Konteks:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.contohKonteks}
                        </span>
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Memahami:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.aktivitasMemahami}
                        </span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Mengaplikasi:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.aktivitasMengaplikasi}
                        </span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">Merefleksi:</strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.aktivitasMerefleksi}
                        </span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">
                          Asesmen & Kriteria:
                        </strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.bentukAsesmen} ({item.kriteriaKeberhasilan})
                        </span>
                      </p>
                      <p>
                        <strong className="text-slate-900 dark:text-slate-100">
                          Remedial / Pengayaan:
                        </strong>{' '}
                        <span className="text-slate-600 dark:text-slate-300">
                          {item.remedial} | {item.pengayaan}
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dasar Pedagogis & Transparansi Sumber */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Rasional Pedagogis & Transparansi Akurasi Sumber
              </h2>
              <p className="mt-1">
                <strong className="text-slate-900 dark:text-slate-100">Model:</strong>{' '}
                {PEDAGOGICAL_RATIONALE.modelUtama}
              </p>
              <p className="mt-1">{PEDAGOGICAL_RATIONALE.alasan}</p>
              <p className="mt-1">
                <strong className="text-slate-900 dark:text-slate-100">TPACK:</strong>{' '}
                {PEDAGOGICAL_RATIONALE.tpack}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950">
              <p className="mb-1.5 font-semibold text-slate-900 dark:text-slate-100">
                Catatan Akurasi Buku Sumber & Asumsi Transparan:
              </p>
              <ul className="list-disc space-y-1.5 pl-4">
                {PEDAGOGICAL_RATIONALE.catatanAkurasiSumber.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
