import { Bug, Layers, ListOrdered, RotateCcw, Trophy } from 'lucide-react';
import { useState } from 'react';

interface GameViewProps {
  highScores: {
    debugRush: number;
    ctMatch: number;
    algoPredict: number;
  };
  onRecordGameScore: (game: 'debugRush' | 'ctMatch' | 'algoPredict', score: number) => void;
}

type GameId = 'debugRush' | 'ctMatch' | 'algoPredict';

const DEBUG_RUSH_ROUNDS = [
  {
    code: 'print("Halo, {nama}!")',
    prompt: 'Output tercetak harfiah "{nama}". Jenis bug dan perbaikan yang tepat?',
    options: [
      'Logic Error — tambahkan f di depan string: print(f"Halo, {nama}!")',
      'Syntax Error — ganti kurung menjadi kurung siku []',
      'Runtime Error — hapus tanda kutip ganda',
    ],
    answer: 0,
  },
  {
    code: 'umur = input("Umur: ")\nif umur >= 17:',
    prompt: 'Muncul TypeError saat membandingkan str dan int. Apa penyebabnya?',
    options: [
      'Syntax Error — kurang tanda titik dua',
      'Runtime Error — input() bertipe str, perlu int(input(...))',
      'Logic Error — operator >= seharusnya ==',
    ],
    answer: 1,
  },
  {
    code: 'scanf("%d", nilai);',
    prompt: 'Bahasa C mengalami kesalahan pembacaan alamat memori pada scanf. Perbaikannya?',
    options: [
      'Ubah %d menjadi %s',
      'Tambahkan & di depan variabel: scanf("%d", &nilai);',
      'Hapus titik koma di akhir baris',
    ],
    answer: 1,
  },
  {
    code: 'if nilai >= 75\n    print("Lulus")',
    prompt: 'Python langsung menolak kode sebelum berjalan. Apa penyebabnya?',
    options: [
      'Syntax Error — kurang tanda titik dua (:) setelah 75',
      'Logic Error — nilai harus di dalam tanda kutip',
      'Runtime Error — print harus huruf kapital Print',
    ],
    answer: 0,
  },
  {
    code: 'System.out.println("Sukses")',
    prompt: 'Dalam aturan sintaks Java, mengapa baris ini gagal dikompilasi?',
    options: [
      'Java memakai print() bukan println()',
      'Syntax Error — wajib diakhiri titik koma (;)',
      'Logic Error — Sukses tidak boleh pakai tanda kutip',
    ],
    answer: 1,
  },
  {
    code: 'int a = 12, b = 0;\nprintf("%d", a / b);',
    prompt: 'Program C crash saat dieksekusi di tengah jalan. Jenis bug apa ini?',
    options: [
      'Syntax Error — variabel b belum dideklarasikan',
      'Logic Error — hasil pembagian seharusnya float',
      'Runtime Error — pembagian dengan angka nol (division by zero)',
    ],
    answer: 2,
  },
];

const CT_MATCH_ITEMS = [
  {
    scenario: 'Memecah masalah antrean kantin menjadi loket pemesanan, pembayaran, dan pengambilan.',
    pilar: 'Dekomposisi',
  },
  {
    scenario: 'Mengamati bahwa kemacetan selalu berulang setiap pukul 06.45–07.15 pagi.',
    pilar: 'Pengenalan Pola',
  },
  {
    scenario: 'Mengabaikan warna kotak bekal dan merek wajan saat merancang resep cepat pagi hari.',
    pilar: 'Abstraksi',
  },
  {
    scenario: 'Menyusun urutan SOP baru kantin: antre A → bayar B → ambil makanan di C.',
    pilar: 'Algoritma',
  },
  {
    scenario: 'Menelusuri nilai Dela yang turun ke faktor waktu belajar, tidur, dan jadwal les.',
    pilar: 'Dekomposisi',
  },
  {
    scenario: 'Menemukan kesamaan gejala bahwa nilai selalu turun setiap minggu penuh ujian praktik.',
    pilar: 'Pengenalan Pola',
  },
  {
    scenario: 'Mengubah persimpangan menjadi Node dan jalan menjadi Edge berbobot menit pada peta.',
    pilar: 'Abstraksi',
  },
  {
    scenario: 'Menuliskan langkah-langkah terurut pencarian rute tercepat dari Rumah (R) ke Sekolah (S).',
    pilar: 'Algoritma',
  },
];

const ALGO_PREDICT_ITEMS = [
  {
    prompt: 'Array terurut [2, 5, 8, 12, 16, 23, 38] dicari nilai 23 dengan Binary Search. Nilai tengah (mid) pertama adalah ...',
    options: ['8', '12', '16'],
    answer: 1,
  },
  {
    prompt: 'Untuk data 100 elemen terurut, maksimal jumlah perbandingan Binary Search dibanding Sequential Search terburuk adalah ...',
    options: ['7 vs 100', '50 vs 100', '100 vs 7'],
    answer: 0,
  },
  {
    prompt: 'Array [15, 25, 13, 5, 30] diurutkan menaik dengan Selection Sort. Setelah Pass ke-1 (menukar indeks 0 dengan nilai minimum), array menjadi ...',
    options: ['[5, 25, 13, 15, 30]', '[13, 15, 25, 5, 30]', '[5, 13, 15, 25, 30]'],
    answer: 0,
  },
  {
    prompt: 'Nested loop: for i in range(1, 4): for j in range(1, 6): print(i*j). Berapa kali perintah print() dijalankan?',
    options: ['8 kali', '15 kali', '20 kali'],
    answer: 1,
  },
  {
    prompt: 'Pada Insertion Sort untuk array [15, 25, 13, 5], kunci ke-2 yang disisipkan pada Pass 2 (indeks 2) adalah ...',
    options: ['25', '13', '5'],
    answer: 1,
  },
];

export function GameView({ highScores, onRecordGameScore }: GameViewProps) {
  const [activeGame, setActiveGame] = useState<GameId>('debugRush');
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const startGame = (id: GameId) => {
    setActiveGame(id);
    setRoundIdx(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
  };

  const handleAnswer = (isCorrect: boolean, correctMsg: string) => {
    const nextScore = isCorrect ? score + 20 : score;
    setScore(nextScore);
    setFeedback(isCorrect ? `Tepat! +20 poin. ${correctMsg}` : `Kurang tepat. ${correctMsg}`);

    const maxLen =
      activeGame === 'debugRush'
        ? DEBUG_RUSH_ROUNDS.length
        : activeGame === 'ctMatch'
          ? CT_MATCH_ITEMS.length
          : ALGO_PREDICT_ITEMS.length;

    window.setTimeout(() => {
      setFeedback(null);
      if (roundIdx + 1 >= maxLen) {
        setFinished(true);
        onRecordGameScore(activeGame, nextScore);
      } else {
        setRoundIdx((p) => p + 1);
      }
    }, 1100);
  };

  return (
    <div className="space-y-6 pb-16">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Arena Game Edukatif KKA
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Kumpulkan skor tertinggi dan XP tambahan untuk membuka lencana Portofolio belajarmu.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {(
            [
              {
                id: 'debugRush',
                title: 'Debug Rush',
                desc: 'Identifikasi jenis error & perbaikan kode C/Python/Java.',
                best: highScores.debugRush,
                icon: Bug,
              },
              {
                id: 'ctMatch',
                title: 'Pilar CT Match',
                desc: 'Klasifikasikan skenario sekolah ke 4 cornerstone CT.',
                best: highScores.ctMatch,
                icon: Layers,
              },
              {
                id: 'algoPredict',
                title: 'Tebak Langkah Cari & Urut',
                desc: 'Prediksi langkah Binary Search, Sorting & Nested Loop.',
                best: highScores.algoPredict,
                icon: ListOrdered,
              },
            ] as const
          ).map((g) => {
            const Icon = g.icon;
            const selected = activeGame === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => startGame(g.id)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  selected
                    ? 'border-sky-600 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/50'
                    : 'border-slate-200 bg-slate-50 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                  <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                    Rekor: {g.best}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {g.title}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{g.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Game Board */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        {finished ? (
          <div className="space-y-4 py-6 text-center">
            <Trophy className="mx-auto h-12 w-12 text-amber-500" />
            <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              Permainan Selesai!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Skor kamu pada sesi ini:{' '}
              <strong className="font-mono text-lg text-sky-700 tabular-nums dark:text-sky-400">
                {score}
              </strong>
            </p>
            <button
              type="button"
              onClick={() => startGame(activeGame)}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <RotateCcw className="h-4 w-4" />
              Mainkan Lagi
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs dark:border-slate-800">
              <span className="font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                Ronde {roundIdx + 1} /{' '}
                {activeGame === 'debugRush'
                  ? DEBUG_RUSH_ROUNDS.length
                  : activeGame === 'ctMatch'
                    ? CT_MATCH_ITEMS.length
                    : ALGO_PREDICT_ITEMS.length}
              </span>
              <span className="font-mono font-bold text-amber-700 tabular-nums dark:text-amber-400">
                Skor Sesi: {score}
              </span>
            </div>

            {activeGame === 'debugRush' && (
              <div className="space-y-4">
                <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-300">
                  <code>{DEBUG_RUSH_ROUNDS[roundIdx].code}</code>
                </pre>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {DEBUG_RUSH_ROUNDS[roundIdx].prompt}
                </p>
                <div className="space-y-2">
                  {DEBUG_RUSH_ROUNDS[roundIdx].options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        handleAnswer(
                          idx === DEBUG_RUSH_ROUNDS[roundIdx].answer,
                          DEBUG_RUSH_ROUNDS[roundIdx].options[DEBUG_RUSH_ROUNDS[roundIdx].answer]
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-800 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeGame === 'ctMatch' && (
              <div className="space-y-4">
                <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-base font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                  "{CT_MATCH_ITEMS[roundIdx].scenario}"
                </p>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Skenario di atas termasuk pilar berpikir komputasional mana?
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Algoritma'].map((pilar) => (
                    <button
                      key={pilar}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        handleAnswer(
                          pilar === CT_MATCH_ITEMS[roundIdx].pilar,
                          `Jawaban tepat: ${CT_MATCH_ITEMS[roundIdx].pilar}`
                        )
                      }
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {pilar}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeGame === 'algoPredict' && (
              <div className="space-y-4">
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {ALGO_PREDICT_ITEMS[roundIdx].prompt}
                </p>
                <div className="space-y-2">
                  {ALGO_PREDICT_ITEMS[roundIdx].options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        handleAnswer(
                          idx === ALGO_PREDICT_ITEMS[roundIdx].answer,
                          `Jawaban: ${ALGO_PREDICT_ITEMS[roundIdx].options[ALGO_PREDICT_ITEMS[roundIdx].answer]}`
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left font-mono text-sm text-slate-800 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {feedback && (
              <div className="rounded-xl border border-sky-300 bg-sky-50 p-3.5 text-xs font-semibold text-sky-900 dark:border-sky-700 dark:bg-sky-950/50 dark:text-sky-200">
                {feedback}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
