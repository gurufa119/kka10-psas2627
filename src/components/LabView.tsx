import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Cpu,
  GitBranch,
  MapPin,
  Play,
  RotateCcw,
  Search,
  Send,
  StepForward,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { LabSectionId } from './LearningModuleView';

interface LabViewProps {
  initialSection?: LabSectionId;
}

// ============================================================================
// 1. DATA GRAF RUTE SEKOLAH (BK-K10-05)
// ============================================================================
interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}
interface GraphEdge {
  from: string;
  to: string;
  baseMinutes: number;
  distanceKm: number;
  isMainRoad?: boolean;
  isFloodProne?: boolean;
}

const GRAPH_NODES: GraphNode[] = [
  { id: 'R', label: 'Rumah (R)', x: 65, y: 150 },
  { id: 'A', label: 'Sp. Pasar (A)', x: 205, y: 70 },
  { id: 'B', label: 'Jl. Utama (B)', x: 205, y: 230 },
  { id: 'C', label: 'Sp. Taman (C)', x: 365, y: 70 },
  { id: 'D', label: 'Jl. Alternatif (D)', x: 365, y: 160 },
  { id: 'E', label: 'Jembatan (E)', x: 365, y: 245 },
  { id: 'S', label: 'SMAN 1 Kersana (S)', x: 525, y: 150 },
];

const GRAPH_EDGES: GraphEdge[] = [
  { from: 'R', to: 'A', baseMinutes: 5, distanceKm: 1.4 },
  { from: 'R', to: 'B', baseMinutes: 4, distanceKm: 1.1, isMainRoad: true },
  { from: 'A', to: 'C', baseMinutes: 6, distanceKm: 1.8 },
  { from: 'A', to: 'D', baseMinutes: 5, distanceKm: 1.5 },
  { from: 'B', to: 'D', baseMinutes: 6, distanceKm: 1.7, isMainRoad: true },
  { from: 'B', to: 'E', baseMinutes: 3, distanceKm: 0.9, isFloodProne: true },
  { from: 'C', to: 'S', baseMinutes: 4, distanceKm: 1.2 },
  { from: 'D', to: 'S', baseMinutes: 5, distanceKm: 1.4 },
  { from: 'E', to: 'S', baseMinutes: 4, distanceKm: 1.0, isFloodProne: true },
];

function computeShortestPath(rushHour: boolean, flood: boolean, algo: 'dijkstra' | 'astar') {
  const weights = GRAPH_EDGES.map((e) => {
    let w = e.baseMinutes;
    if (rushHour && e.isMainRoad) w += 7;
    if (flood && e.isFloodProne) w += 15;
    return { ...e, weight: w };
  });

  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const unvisited = new Set(GRAPH_NODES.map((n) => n.id));
  GRAPH_NODES.forEach((n) => {
    dist[n.id] = n.id === 'R' ? 0 : Infinity;
    prev[n.id] = null;
  });

  const heuristic = (id: string) => {
    const node = GRAPH_NODES.find((n) => n.id === id);
    const goal = GRAPH_NODES.find((n) => n.id === 'S');
    if (!node || !goal) return 0;
    return Math.round(Math.hypot(goal.x - node.x, goal.y - node.y) / 60);
  };

  const visitedOrder: string[] = [];

  while (unvisited.size > 0) {
    let current: string | null = null;
    let bestVal = Infinity;
    unvisited.forEach((id) => {
      const score = algo === 'astar' ? dist[id] + heuristic(id) : dist[id];
      if (score < bestVal) {
        bestVal = score;
        current = id;
      }
    });

    if (!current || dist[current] === Infinity) break;
    unvisited.delete(current);
    visitedOrder.push(current);
    if (current === 'S') break;

    weights.forEach((edge) => {
      const neighbor =
        edge.from === current ? edge.to : edge.to === current ? edge.from : null;
      if (!neighbor || !unvisited.has(neighbor)) return;
      const alt = dist[current!] + edge.weight;
      if (alt < dist[neighbor]) {
        dist[neighbor] = alt;
        prev[neighbor] = current;
      }
    });
  }

  const path: string[] = [];
  let curr: string | null = 'S';
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return { path, totalMinutes: dist['S'], visitedOrder, weights };
}

// ============================================================================
// 2. SEARCHING & SORTING STEP BUILDERS
// ============================================================================
interface SearchStep {
  low: number;
  high: number;
  mid: number;
  message: string;
  foundIdx: number | null;
}

function buildSearchSteps(arr: number[], target: number, mode: 'sequential' | 'binary'): SearchStep[] {
  const steps: SearchStep[] = [];
  if (mode === 'sequential') {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) {
        steps.push({
          low: i,
          high: i,
          mid: i,
          foundIdx: i,
          message: `Iterasi ${i + 1}: Periksa indeks [${i}] = ${arr[i]}. Cocok dengan target ${target}!`,
        });
        return steps;
      }
      steps.push({
        low: i,
        high: i,
        mid: i,
        foundIdx: null,
        message: `Iterasi ${i + 1}: Periksa indeks [${i}] = ${arr[i]} != ${target}, lanjut ke elemen berikutnya.`,
      });
    }
    steps.push({
      low: -1,
      high: -1,
      mid: -1,
      foundIdx: -1,
      message: `Selesai (${arr.length} iterasi): Target ${target} tidak ditemukan dalam array.`,
    });
    return steps;
  }

  // Binary search
  let low = 0;
  let high = arr.length - 1;
  let iter = 0;
  while (low <= high) {
    iter++;
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) {
      steps.push({
        low,
        high,
        mid,
        foundIdx: mid,
        message: `Iterasi ${iter}: low=${low}, high=${high}, mid=${mid} -> arr[${mid}]=${arr[mid]} == ${target}. Ditemukan!`,
      });
      return steps;
    }
    if (arr[mid] < target) {
      steps.push({
        low,
        high,
        mid,
        foundIdx: null,
        message: `Iterasi ${iter}: mid=${mid} (nilai ${arr[mid]} < ${target}) -> geser low menjadi ${mid + 1}.`,
      });
      low = mid + 1;
    } else {
      steps.push({
        low,
        high,
        mid,
        foundIdx: null,
        message: `Iterasi ${iter}: mid=${mid} (nilai ${arr[mid]} > ${target}) -> geser high menjadi ${mid - 1}.`,
      });
      high = mid - 1;
    }
  }
  steps.push({
    low,
    high,
    mid: -1,
    foundIdx: -1,
    message: `Selesai (${iter} iterasi): low > high, target ${target} tidak ditemukan.`,
  });
  return steps;
}

interface SortStep {
  array: number[];
  activeIndices: number[];
  sortedUntil: number;
  comparisons: number;
  swaps: number;
  message: string;
}

function buildSortSteps(initial: number[], mode: 'selection' | 'insertion'): SortStep[] {
  const arr = [...initial];
  const steps: SortStep[] = [
    {
      array: [...arr],
      activeIndices: [],
      sortedUntil: -1,
      comparisons: 0,
      swaps: 0,
      message: `Keadaan awal array: [${arr.join(', ')}]`,
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  if (mode === 'selection') {
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swaps++;
        steps.push({
          array: [...arr],
          activeIndices: [i, minIdx],
          sortedUntil: i,
          comparisons,
          swaps,
          message: `Pass ${i + 1}: Tukar arr[${i}] dengan nilai minimum arr[${minIdx}] -> [${arr.join(', ')}]`,
        });
      } else {
        steps.push({
          array: [...arr],
          activeIndices: [i],
          sortedUntil: i,
          comparisons,
          swaps,
          message: `Pass ${i + 1}: arr[${i}]=${arr[i]} sudah minimum, tidak ada pertukaran.`,
        });
      }
    }
  } else {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          swaps++;
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      steps.push({
        array: [...arr],
        activeIndices: [j + 1],
        sortedUntil: i,
        comparisons,
        swaps,
        message: `Pass ${i}: Sisipkan kunci ${key} ke posisi indeks [${j + 1}] -> [${arr.join(', ')}]`,
      });
    }
  }
  return steps;
}

// ============================================================================
// 3. TANTANGAN DEBUGGING (BAB 2)
// ============================================================================
interface DebugChallenge {
  id: string;
  title: string;
  language: 'Python' | 'Bahasa C';
  errorType: 'Syntax Error' | 'Logic Error' | 'Runtime Error';
  buggyCode: string;
  question: string;
  hint: string;
  validator: (code: string) => { ok: boolean; feedback: string };
}

const DEBUG_CHALLENGES: DebugChallenge[] = [
  {
    id: 'dbg1',
    title: 'AP-K10-10: Output f-string Python',
    language: 'Python',
    errorType: 'Logic Error',
    buggyCode: 'nama = "Budi"\nprint("Halo, {nama}!")',
    question: 'Program berjalan tanpa crash, tetapi mencetak "Halo, {nama}!" secara harfiah. Perbaiki!',
    hint: 'Tambahkan huruf f tepat sebelum tanda kutip pembuka string.',
    validator: (code) => {
      const ok = /print\s*\(\s*f["']Halo,\s*\{nama\}!["']\s*\)/.test(code);
      return ok
        ? { ok: true, feedback: 'Benar! Awalan f membuat {nama} dievaluasi menjadi "Halo, Budi!".' }
        : { ok: false, feedback: 'Belum tepat. Pastikan menulis print(f"Halo, {nama}!")' };
    },
  },
  {
    id: 'dbg2',
    title: 'Konversi Tipe Input Usia (Python)',
    language: 'Python',
    errorType: 'Runtime Error',
    buggyCode: 'umur = input("Masukkan umur: ")\nif umur >= 17:\n    print("Dewasa")',
    question: 'Saat dijalankan muncul TypeError: >= not supported between str and int. Perbaiki!',
    hint: 'Fungsi input() menghasilkan str. Bungkus dengan int(...).',
    validator: (code) => {
      const ok =
        /int\s*\(\s*input\s*\(/.test(code) || /int\s*\(\s*umur\s*\)\s*>=/.test(code);
      return ok
        ? { ok: true, feedback: 'Tepat! int(input(...)) mengubah string input menjadi bilangan bulat.' }
        : { ok: false, feedback: 'Gunakan int(input(...)) agar umur bertipe integer sebelum dibandingkan.' };
    },
  },
  {
    id: 'dbg3',
    title: 'Titik Dua pada Kondisi Python',
    language: 'Python',
    errorType: 'Syntax Error',
    buggyCode: 'nilai = 85\nif nilai >= 75\n    print("Lulus")',
    question: 'Compiler menolak kode dengan SyntaxError: expected ":". Perbaiki baris kondisi!',
    hint: 'Setiap pernyataan if, elif, else, for, dan while di Python wajib diakhiri titik dua (:).',
    validator: (code) => {
      const ok = /if\s+nilai\s*>=\s*75\s*:/.test(code);
      return ok
        ? { ok: true, feedback: 'Sempurna! Tanda titik dua (:) menandai awal blok kondisional Python.' }
        : { ok: false, feedback: 'Pastikan baris if nilai >= 75 diakhiri dengan tanda titik dua (:).' };
    },
  },
  {
    id: 'dbg4',
    title: 'Pointer Alamat pada scanf Bahasa C',
    language: 'Bahasa C',
    errorType: 'Runtime Error',
    buggyCode: 'int umur;\nscanf("%d", umur);\nprintf("Umur: %d", umur);',
    question: 'Kode C di atas berpotensi crash / akses memori ilegal saat membaca input. Perbaiki!',
    hint: 'scanf membutuhkan operator alamat (&) di depan nama variabel.',
    validator: (code) => {
      const ok = /scanf\s*\(\s*"%d"\s*,\s*&umur\s*\)\s*;/.test(code);
      return ok
        ? { ok: true, feedback: 'Tepat! &umur mengirimkan alamat memori variabel umur ke fungsi scanf().' }
        : { ok: false, feedback: 'Periksa argumen kedua scanf: harus berupa &umur.' };
    },
  },
  {
    id: 'dbg5',
    title: 'Pembagian Nol Bahasa C',
    language: 'Bahasa C',
    errorType: 'Runtime Error',
    buggyCode: 'int a = 10, b = 0;\nint hasil = a / b;\nprintf("%d", hasil);',
    question: 'Program gagal di tengah eksekusi karena pembagian oleh nol. Ubah nilai b agar valid (mis. 2) atau tambahkan pengecekan if (b != 0)!',
    hint: 'Ubah b = 2 (atau nilai selain 0) atau bungkus dengan if (b != 0).',
    validator: (code) => {
      const nonZeroB = /b\s*=\s*[1-9]\d*/.test(code);
      const guarded = /if\s*\(\s*b\s*!=\s*0\s*\)/.test(code);
      return nonZeroB || guarded
        ? { ok: true, feedback: 'Bagus! Pembagian nol terhindar melalui nilai pembagi valid atau penjagaan kondisi.' }
        : { ok: false, feedback: 'Pastikan nilai b bukan 0 atau lindungi operasi a / b dengan if (b != 0).' };
    },
  },
];

export function LabView({ initialSection = 'graf' }: LabViewProps) {
  const [activeTab, setActiveTab] = useState<LabSectionId>(initialSection);

  useEffect(() => {
    setActiveTab(initialSection);
  }, [initialSection]);

  // --- Tab 1: Graf & KA state ---
  const [rushHour, setRushHour] = useState(false);
  const [floodRoad, setFloodRoad] = useState(false);
  const [routeAlgo, setRouteAlgo] = useState<'dijkstra' | 'astar'>('dijkstra');
  const routeResult = useMemo(
    () => computeShortestPath(rushHour, floodRoad, routeAlgo),
    [rushHour, floodRoad, routeAlgo]
  );

  // --- Tab 2: Searching, Sorting & ML state ---
  const [searchMode, setSearchMode] = useState<'sequential' | 'binary'>('binary');
  const [searchArrayStr, setSearchArrayStr] = useState('5, 7, 13, 15, 25, 30, 40');
  const [searchTarget, setSearchTarget] = useState(30);
  const [searchStepIdx, setSearchStepIdx] = useState(0);

  const parsedSearchArray = useMemo(() => {
    const nums = searchArrayStr
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
    return nums.length > 0 ? nums : [5, 7, 13, 15, 25, 30, 40];
  }, [searchArrayStr]);

  const isSearchArraySorted = useMemo(
    () => parsedSearchArray.every((v, i, a) => i === 0 || a[i - 1] <= v),
    [parsedSearchArray]
  );

  const searchSteps = useMemo(
    () => buildSearchSteps(parsedSearchArray, searchTarget, searchMode),
    [parsedSearchArray, searchTarget, searchMode]
  );
  const currentSearchStep = searchSteps[Math.min(searchStepIdx, searchSteps.length - 1)];

  const [sortMode, setSortMode] = useState<'selection' | 'insertion'>('selection');
  const [sortArrayStr, setSortArrayStr] = useState('15, 25, 13, 5, 30, 40, 7');
  const [sortStepIdx, setSortStepIdx] = useState(0);

  const parsedSortArray = useMemo(() => {
    const nums = sortArrayStr
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
    return nums.length > 0 ? nums.slice(0, 10) : [15, 25, 13, 5, 30, 40, 7];
  }, [sortArrayStr]);

  const sortSteps = useMemo(
    () => buildSortSteps(parsedSortArray, sortMode),
    [parsedSortArray, sortMode]
  );
  const currentSortStep = sortSteps[Math.min(sortStepIdx, sortSteps.length - 1)];

  // Linear Regression & Naive Bayes state
  const [heightInput, setHeightInput] = useState(168);
  const predictedWeight = Number((0.72 * heightInput - 53.5).toFixed(1));
  const [nbSweet, setNbSweet] = useState(true);
  const [nbSmooth, setNbSmooth] = useState(true);
  const [nbColor, setNbColor] = useState<'Merah' | 'Kuning' | 'Oranye'>('Merah');

  const nbScores = useMemo(() => {
    // Simple calibrated educational likelihood scores based on BS hlm. 69-71 fruit table
    const apel = (nbSweet ? 0.8 : 0.2) * (nbSmooth ? 0.9 : 0.1) * (nbColor === 'Merah' ? 0.85 : 0.15);
    const pisang = (nbSweet ? 0.85 : 0.15) * (nbSmooth ? 0.8 : 0.2) * (nbColor === 'Kuning' ? 0.9 : 0.1);
    const jeruk = (nbSweet ? 0.55 : 0.45) * (nbSmooth ? 0.2 : 0.8) * (nbColor === 'Oranye' ? 0.9 : 0.1);
    const total = apel + pisang + jeruk || 1;
    return [
      { label: 'Apel', prob: Math.round((apel / total) * 100) },
      { label: 'Pisang', prob: Math.round((pisang / total) * 100) },
      { label: 'Jeruk', prob: Math.round((jeruk / total) * 100) },
    ].sort((a, b) => b.prob - a.prob);
  }, [nbSweet, nbSmooth, nbColor]);

  // --- Tab 3: Flowchart state ---
  const [flowPreset, setFlowPreset] = useState<'avg' | 'lulus' | 'nested' | 'kalimat'>('nested');
  const [flowVal1, setFlowVal1] = useState(82);
  const [flowVal2, setFlowVal2] = useState(85);
  const [flowVal3, setFlowVal3] = useState(78);
  const [flowSentence, setFlowSentence] = useState('Apakah kamu sudah belajar?');
  const [flowStep, setFlowStep] = useState(0);

  const flowSimulation = useMemo(() => {
    if (flowPreset === 'avg') {
      const avg = Number(((flowVal1 + flowVal2 + flowVal3) / 3).toFixed(1));
      return {
        title: 'Rata-rata 3 Mapel (AP-K10-03)',
        nodes: [
          { id: 0, shape: 'terminator', text: 'Mulai' },
          { id: 1, shape: 'io', text: `Input: a=${flowVal1}, b=${flowVal2}, c=${flowVal3}` },
          { id: 2, shape: 'process', text: `rata = (a + b + c) / 3 = ${avg}` },
          { id: 3, shape: 'io', text: `Output: Rata-rata = ${avg}` },
          { id: 4, shape: 'terminator', text: 'Selesai' },
        ],
        summary: `Output Rata-rata: ${avg}`,
      };
    }
    if (flowPreset === 'lulus') {
      const pass = flowVal1 >= 60;
      return {
        title: 'Cek Kelulusan Sederhana (Nilai >= 60)',
        nodes: [
          { id: 0, shape: 'terminator', text: 'Mulai' },
          { id: 1, shape: 'io', text: `Input: nilai = ${flowVal1}` },
          { id: 2, shape: 'decision', text: `nilai >= 60 ? (${pass ? 'YA' : 'TIDAK'})` },
          {
            id: 3,
            shape: 'io',
            text: pass ? 'Output: "Lulus"' : 'Output: "Tidak Lulus"',
          },
          { id: 4, shape: 'terminator', text: 'Selesai' },
        ],
        summary: pass ? 'Lulus' : 'Tidak Lulus',
      };
    }
    if (flowPreset === 'nested') {
      const c1 = flowVal1 >= 75;
      const c2 = flowVal2 >= 80;
      const status = !c1
        ? 'Tidak Lulus (Nilai < 75)'
        : c2
          ? 'LULUS (Memenuhi kedua syarat)'
          : 'Remedial Kehadiran (< 80%)';
      return {
        title: 'Syarat Kelulusan Nested If (AP-K10-07)',
        nodes: [
          { id: 0, shape: 'terminator', text: 'Mulai' },
          { id: 1, shape: 'io', text: `Input: nilai=${flowVal1}, hadir=${flowVal2}%` },
          { id: 2, shape: 'decision', text: `nilai >= 75 ? (${c1 ? 'YA' : 'TIDAK'})` },
          {
            id: 3,
            shape: c1 ? 'decision' : 'io',
            text: c1 ? `hadir >= 80% ? (${c2 ? 'YA' : 'TIDAK'})` : 'Output: Tidak Lulus (Nilai)',
          },
          { id: 4, shape: 'io', text: `Output Akhir: ${status}` },
          { id: 5, shape: 'terminator', text: 'Selesai' },
        ],
        summary: status,
      };
    }
    const trimmed = flowSentence.trim();
    const lastChar = trimmed.slice(-1);
    const kind =
      lastChar === '?'
        ? 'Kalimat Tanya'
        : lastChar === '!'
          ? 'Kalimat Perintah/Seru'
          : 'Kalimat Pernyataan';
    return {
      title: 'Klasifikasi Kalimat (AP-K10-06)',
      nodes: [
        { id: 0, shape: 'terminator', text: 'Mulai' },
        { id: 1, shape: 'io', text: `Input kalimat: "${trimmed || '-'}"` },
        { id: 2, shape: 'decision', text: `Diakhiri "?" (${lastChar === '?' ? 'YA' : 'TIDAK'})` },
        { id: 3, shape: 'decision', text: `Diakhiri "!" (${lastChar === '!' ? 'YA' : 'TIDAK'})` },
        { id: 4, shape: 'io', text: `Output: ${kind}` },
        { id: 5, shape: 'terminator', text: 'Selesai' },
      ],
      summary: kind,
    };
  }, [flowPreset, flowVal1, flowVal2, flowVal3, flowSentence]);

  // --- Tab 4: Playground & Debugging state ---
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'Siswa' | 'Bot'; text: string }[]>([
    { sender: 'Bot', text: 'Halo! Saya Asisten Sekolah KKA (AP-K10-12). Coba ketik: jadwal, nilai, guru, atau keluar.' },
  ]);
  const [ageTest, setAgeTest] = useState(16);
  const [loopRows, setLoopRows] = useState(3);
  const [loopCols, setLoopCols] = useState(5);

  const [selectedDbgId, setSelectedDbgId] = useState(DEBUG_CHALLENGES[0].id);
  const activeChallenge =
    DEBUG_CHALLENGES.find((c) => c.id === selectedDbgId) ?? DEBUG_CHALLENGES[0];
  const [debugCode, setDebugCode] = useState(activeChallenge.buggyCode);
  const [debugResult, setDebugResult] = useState<{ ok: boolean; feedback: string } | null>(null);

  useEffect(() => {
    setDebugCode(activeChallenge.buggyCode);
    setDebugResult(null);
  }, [activeChallenge]);

  const handleSendChat = () => {
    const raw = chatInput.trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    let reply = 'Maaf, saya belum paham. Coba kata kunci: jadwal, nilai, guru, atau keluar.';
    if (lower.includes('keluar')) {
      reply = 'Sampai jumpa! Program chatbot berhenti (break dari loop while True).';
    } else if (lower.includes('jadwal')) {
      reply = 'Jadwal KKA Kelas X-3 & X-4: fokus persiapan PSAS Bab 1 & Bab 2.';
    } else if (lower.includes('nilai')) {
      reply = 'Target ketuntasan IKTP adalah >= 75%. Cek progresmu di tab Portofolio!';
    } else if (lower.includes('guru')) {
      reply = 'Guru pengampu KKA SMAN 1 Kersana: M. FAISAL ABDUH, M.Pd.';
    }
    setChatHistory((prev) => [...prev, { sender: 'Siswa', text: raw }, { sender: 'Bot', text: reply }]);
    setChatInput('');
  };

  const ageCategory = useMemo(() => {
    if (ageTest < 0) return 'Usia tidak valid';
    if (ageTest <= 11) return 'Anak-anak (0–11 tahun)';
    if (ageTest <= 17) return 'Remaja (12–17 tahun)';
    if (ageTest <= 59) return 'Dewasa (18–59 tahun)';
    return 'Lansia (>= 60 tahun)';
  }, [ageTest]);

  return (
    <div className="space-y-6 pb-16">
      {/* Header & Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Laboratorium Virtual, Flowchart & Playground Kode
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Bereksperimen langsung dengan simulasi Bab 1 & Bab 2 secara offline tanpa perlu
          menginstal software tambahan.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'graf', label: '1. Simulasi Graf Rute & KA', icon: MapPin },
              { id: 'algo', label: '2. Cari, Urut & ML Dasar', icon: Search },
              { id: 'flowchart', label: '3. Flowchart Interaktif', icon: GitBranch },
              { id: 'kode', label: '4. Playground & Debugging', icon: Code2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: GRAF RUTE & KA */}
      {activeTab === 'graf' && (
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Simulasi Graf Rute ke Sekolah (BK-K10-05)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Ubah kondisi lalu lintas untuk melihat bagaimana algoritma graf menyesuaikan rute
                  tercepat.
                </p>
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                {(['dijkstra', 'astar'] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setRouteAlgo(a)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold ${
                      routeAlgo === a
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {a === 'dijkstra' ? 'Dijkstra' : 'A* (Heuristik)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Condition Toggles */}
            <div className="flex flex-wrap gap-3 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={rushHour}
                  onChange={(e) => setRushHour(e.target.checked)}
                  className="accent-sky-600"
                />
                <span>Jam Sibuk Pagi (Jl. Utama +7 mnt)</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={floodRoad}
                  onChange={(e) => setFloodRoad(e.target.checked)}
                  className="accent-sky-600"
                />
                <span>Genangan Banjir di Jembatan E (+15 mnt)</span>
              </label>
            </div>

            {/* SVG Graph */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <svg viewBox="0 0 600 300" className="h-auto w-full min-w-[480px]">
                {routeResult.weights.map((edge) => {
                  const n1 = GRAPH_NODES.find((n) => n.id === edge.from)!;
                  const n2 = GRAPH_NODES.find((n) => n.id === edge.to)!;
                  const inPath = routeResult.path.some(
                    (node, idx) =>
                      idx < routeResult.path.length - 1 &&
                      ((node === edge.from && routeResult.path[idx + 1] === edge.to) ||
                        (node === edge.to && routeResult.path[idx + 1] === edge.from))
                  );
                  const mx = (n1.x + n2.x) / 2;
                  const my = (n1.y + n2.y) / 2;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={n1.x}
                        y1={n1.y}
                        x2={n2.x}
                        y2={n2.y}
                        stroke={inPath ? '#0284c7' : '#94a3b8'}
                        strokeWidth={inPath ? 4.5 : 2}
                        strokeDasharray={edge.isFloodProne && floodRoad ? '5 4' : undefined}
                      />
                      <rect
                        x={mx - 22}
                        y={my - 11}
                        width={44}
                        height={22}
                        rx={6}
                        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                      />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold tabular-nums ${
                          inPath
                            ? 'fill-sky-700 dark:fill-sky-400'
                            : 'fill-slate-700 dark:fill-slate-300'
                        }`}
                      >
                        {edge.weight}m
                      </text>
                    </g>
                  );
                })}

                {GRAPH_NODES.map((node) => {
                  const active = routeResult.path.includes(node.id);
                  return (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={20}
                        className={
                          active
                            ? 'fill-sky-600 stroke-sky-200 dark:fill-sky-500 dark:stroke-sky-900'
                            : 'fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'
                        }
                        strokeWidth={3}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        className={`text-xs font-bold ${
                          active ? 'fill-white dark:fill-slate-950' : 'fill-slate-800 dark:fill-slate-100'
                        }`}
                      >
                        {node.id}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 34}
                        textAnchor="middle"
                        className="fill-slate-600 text-[10px] font-medium dark:fill-slate-400"
                      >
                        {node.label.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs text-slate-500 dark:text-slate-400">Rute Teroptimal</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-sky-700 dark:text-sky-400">
                  {routeResult.path.join(' → ')}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs text-slate-500 dark:text-slate-400">Estimasi Waktu Total</p>
                <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {routeResult.totalMinutes} menit
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs text-slate-500 dark:text-slate-400">Simpul Dieksplorasi</p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {routeResult.visitedOrder.join(', ')} ({routeResult.visitedOrder.length} node)
                </p>
              </div>
            </div>
          </div>

          {/* 4-Layer KA Inspector */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Inspektor 4 Lapisan Integrasi KA (IKTP 1.3.2)
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Bagaimana aplikasi peta cerdas memadukan Berpikir Komputasional dan Kecerdasan
              Artifisial saat kamu mengubah kondisi di samping:
            </p>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-sky-700 dark:text-sky-400">1. Perception (Sensory)</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Mengambil data langsung dari GPS/Google Maps Traffic API & sensor cuaca/BMKG.
                  Status aktif:{' '}
                  <strong>
                    {rushHour ? 'Kemacetan terdeteksi' : 'Lalu lintas normal'} ·{' '}
                    {floodRoad ? 'Peringatan banjir di Jembatan E' : 'Cuaca aman'}
                  </strong>
                  .
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-indigo-700 dark:text-indigo-400">
                  2. Data Representation
                </p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Peta diabstraksikan menjadi graf berbobot dinamis (7 Node, 9 Edge) dan data time
                  series historis jam sibuk.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-emerald-700 dark:text-emerald-400">3. Reasoning</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Algoritma <strong>{routeAlgo === 'dijkstra' ? 'Dijkstra' : 'A* (A-Star)'}</strong>{' '}
                  menimbang bobot tiap edge dan memilih jalur{' '}
                  <span className="font-mono font-semibold">{routeResult.path.join('→')}</span> (
                  {routeResult.totalMinutes} menit).
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-amber-700 dark:text-amber-400">4. Learning</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Model seperti LSTM atau Q-Learning memperbarui estimasi bobot masa depan
                  berdasarkan umpan balik waktu tempuh aktual pengendara.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: CARI, URUT & ML DASAR */}
      {activeTab === 'algo' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Searching Visualizer */}
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Visualizer Pencarian (Searching)
                </h2>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                  {(['sequential', 'binary'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSearchMode(m);
                        setSearchStepIdx(0);
                      }}
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${
                        searchMode === m
                          ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {m === 'sequential' ? 'Sequential' : 'Binary Search'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Array Data (pisah koma):
                  </label>
                  <input
                    type="text"
                    value={searchArrayStr}
                    onChange={(e) => {
                      setSearchArrayStr(e.target.value);
                      setSearchStepIdx(0);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Target Dicari:
                  </label>
                  <input
                    type="number"
                    value={searchTarget}
                    onChange={(e) => {
                      setSearchTarget(Number(e.target.value));
                      setSearchStepIdx(0);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              {searchMode === 'binary' && !isSearchArraySorted && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Peringatan: Array belum terurut! Binary Search hanya bekerja akurat pada data
                    terurut menaik (catatan koreksi BS hlm. 51).
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {parsedSearchArray.map((val, idx) => {
                  const isMid = currentSearchStep.mid === idx;
                  const isFound = currentSearchStep.foundIdx === idx;
                  const inRange =
                    searchMode === 'binary' &&
                    idx >= currentSearchStep.low &&
                    idx <= currentSearchStep.high;
                  return (
                    <div
                      key={idx}
                      className={`flex min-w-[48px] flex-col items-center rounded-lg border px-2.5 py-2 font-mono transition-colors ${
                        isFound
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950 dark:text-emerald-200'
                          : isMid
                            ? 'border-sky-600 bg-sky-100 text-sky-900 dark:border-sky-400 dark:bg-sky-950 dark:text-sky-200'
                            : inRange
                              ? 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                              : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-600'
                      }`}
                    >
                      <span className="text-[10px]">[{idx}]</span>
                      <span className="text-sm font-bold tabular-nums">{val}</span>
                    </div>
                  );
                })}
              </div>

              <p className="rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                {currentSearchStep.message}
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Langkah {searchStepIdx + 1} / {searchSteps.length}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSearchStepIdx(0)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                  <button
                    type="button"
                    disabled={searchStepIdx >= searchSteps.length - 1}
                    onClick={() =>
                      setSearchStepIdx((p) => Math.min(searchSteps.length - 1, p + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <StepForward className="h-3.5 w-3.5" />
                    Langkah Berikutnya
                  </button>
                </div>
              </div>
            </section>

            {/* Sorting Visualizer */}
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Visualizer Pengurutan (Sorting)
                </h2>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                  {(['selection', 'insertion'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSortMode(m);
                        setSortStepIdx(0);
                      }}
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${
                        sortMode === m
                          ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {m === 'selection' ? 'Selection Sort' : 'Insertion Sort'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSortArrayStr('15, 25, 13, 5, 30, 40, 7');
                    setSortStepIdx(0);
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Preset AP-K10-08 (A)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSortArrayStr('1, 25, 13, 5, 2, 40, 7');
                    setSortStepIdx(0);
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Preset AP-K10-08 (B)
                </button>
              </div>

              <input
                type="text"
                value={sortArrayStr}
                onChange={(e) => {
                  setSortArrayStr(e.target.value);
                  setSortStepIdx(0);
                }}
                aria-label="Array pengurutan"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              {/* Visual Bars */}
              <div className="flex h-36 items-end gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                {currentSortStep.array.map((val, idx) => {
                  const maxVal = Math.max(...currentSortStep.array, 1);
                  const heightPct = Math.max(18, Math.round((val / maxVal) * 100));
                  const isActive = currentSortStep.activeIndices.includes(idx);
                  const isSorted = idx <= currentSortStep.sortedUntil;
                  return (
                    <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                      <span className="font-mono text-xs font-bold text-slate-800 tabular-nums dark:text-slate-200">
                        {val}
                      </span>
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-md transition-all ${
                          isActive
                            ? 'bg-amber-500'
                            : isSorted
                              ? 'bg-emerald-500'
                              : 'bg-sky-600 dark:bg-sky-500'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums dark:text-slate-300">
                <span>Perbandingan: {currentSortStep.comparisons}</span>
                <span>Pergeseran/Tukar: {currentSortStep.swaps}</span>
              </div>

              <p className="rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                {currentSortStep.message}
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Pass {sortStepIdx} / {sortSteps.length - 1}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSortStepIdx(0)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                  <button
                    type="button"
                    disabled={sortStepIdx >= sortSteps.length - 1}
                    onClick={() => setSortStepIdx((p) => Math.min(sortSteps.length - 1, p + 1))}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <StepForward className="h-3.5 w-3.5" />
                    Langkah Berikutnya
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Machine Learning Dasar Interaktif */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Regresi Linear Sederhana: Prediksi Berat Badan (BS hlm. 60–62)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Geser tinggi badan untuk melihat bagaimana garis regresi linear memprediksi nilai
                numerik kontinu.
              </p>
              <div className="flex items-center justify-between gap-4 pt-1">
                <label className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Tinggi Badan: <span className="font-mono tabular-nums">{heightInput} cm</span>
                </label>
                <span className="rounded-lg bg-sky-50 px-3 py-1 font-mono text-xs font-bold text-sky-700 tabular-nums dark:bg-sky-950/60 dark:text-sky-300">
                  Prediksi Berat: {predictedWeight} kg
                </span>
              </div>
              <input
                type="range"
                min={145}
                max={190}
                value={heightInput}
                onChange={(e) => setHeightInput(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Model persamaan terkalibrasi: y = 0.72 * x - 53.5
              </p>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Naive Bayes: Klasifikasi Buah (BS hlm. 69–71)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Uji probabilitas prediksi buah berdasarkan fitur rasa, tekstur kulit, dan warna.
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={nbSweet}
                    onChange={(e) => setNbSweet(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Rasa Manis
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={nbSmooth}
                    onChange={(e) => setNbSmooth(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Kulit Halus
                </label>
                <select
                  value={nbColor}
                  onChange={(e) => setNbColor(e.target.value as 'Merah' | 'Kuning' | 'Oranye')}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="Merah">Warna Merah</option>
                  <option value="Kuning">Warna Kuning</option>
                  <option value="Oranye">Warna Oranye</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {nbScores.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-center dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {item.label}
                    </p>
                    <p className="font-mono text-base font-bold text-sky-700 tabular-nums dark:text-sky-400">
                      {item.prob}%
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB 3: FLOWCHART INTERAKTIF */}
      {activeTab === 'flowchart' && (
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Simulator Tracer Flowchart
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Pilih studi kasus Buku Siswa, masukkan input uji, lalu telusuri setiap simbol
              terminator, I/O, proses, dan percabangan.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'avg', label: 'Rata-rata 3 Mapel' },
                  { id: 'lulus', label: 'Lulus >= 60' },
                  { id: 'nested', label: 'Nested If (AP-K10-07)' },
                  { id: 'kalimat', label: 'Kalimat (AP-K10-06)' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setFlowPreset(p.id);
                    setFlowStep(0);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                    flowPreset === p.id
                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {flowPreset === 'kalimat' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Masukkan Kalimat Uji:
                </label>
                <input
                  type="text"
                  value={flowSentence}
                  onChange={(e) => {
                    setFlowSentence(e.target.value);
                    setFlowStep(0);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300">
                    {flowPreset === 'avg' ? 'Nilai Mapel 1' : 'Nilai Akhir'}
                  </label>
                  <input
                    type="number"
                    value={flowVal1}
                    onChange={(e) => {
                      setFlowVal1(Number(e.target.value));
                      setFlowStep(0);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                {(flowPreset === 'avg' || flowPreset === 'nested') && (
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300">
                      {flowPreset === 'avg' ? 'Nilai Mapel 2' : 'Kehadiran (%)'}
                    </label>
                    <input
                      type="number"
                      value={flowVal2}
                      onChange={(e) => {
                        setFlowVal2(Number(e.target.value));
                        setFlowStep(0);
                      }}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                )}
                {flowPreset === 'avg' && (
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300">
                      Nilai Mapel 3
                    </label>
                    <input
                      type="number"
                      value={flowVal3}
                      onChange={(e) => {
                        setFlowVal3(Number(e.target.value));
                        setFlowStep(0);
                      }}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  setFlowStep((p) => (p + 1 >= flowSimulation.nodes.length ? 0 : p + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                <StepForward className="h-4 w-4" />
                <span>
                  {flowStep + 1 >= flowSimulation.nodes.length
                    ? 'Ulangi Trace'
                    : 'Langkah Selanjutnya'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFlowStep(flowSimulation.nodes.length - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Play className="h-3.5 w-3.5" />
                Jalankan Langsung
              </button>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              <strong>Hasil Eksekusi:</strong> {flowSimulation.summary}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-4 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Diagram Alir: {flowSimulation.title}
            </h3>

            <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              {flowSimulation.nodes.map((node, idx) => {
                const isActive = idx === flowStep;
                const shapeLabel =
                  node.shape === 'terminator'
                    ? 'Terminator (Oval)'
                    : node.shape === 'io'
                      ? 'Input/Output (Jajargenjang)'
                      : node.shape === 'decision'
                        ? 'Keputusan (Belah Ketupat)'
                        : 'Proses (Persegi Panjang)';
                const shapeClass =
                  node.shape === 'terminator'
                    ? 'rounded-full'
                    : node.shape === 'io'
                      ? '-skew-x-6 rounded-md'
                      : node.shape === 'decision'
                        ? 'rounded-xl border-2 border-dashed'
                        : 'rounded-lg';

                return (
                  <div key={node.id} className="flex w-full max-w-md flex-col items-center">
                    <div
                      className={`w-full border px-4 py-2.5 text-center transition-all ${shapeClass} ${
                        isActive
                          ? 'border-sky-600 bg-sky-600 text-white shadow-md dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                          : idx < flowStep
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      <p className="text-[10px] opacity-80">{shapeLabel}</p>
                      <p className="font-mono text-xs font-semibold">{node.text}</p>
                    </div>
                    {idx < flowSimulation.nodes.length - 1 && (
                      <div className="h-4 w-0.5 bg-slate-300 dark:bg-slate-700" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: PLAYGROUND KODE & DEBUGGING */}
      {activeTab === 'kode' && (
        <div className="space-y-6">
          {/* Challenges */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Tantangan Debugging (IKTP 2.4.1 & 2.5.1)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Pilih kasus bug, perbaiki kode pada editor di sebelah kanan, lalu uji perbaikanmu.
              </p>

              <div className="space-y-2">
                {DEBUG_CHALLENGES.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedDbgId(ch.id)}
                    className={`w-full rounded-xl border p-3 text-left text-xs transition-colors ${
                      selectedDbgId === ch.id
                        ? 'border-sky-600 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/50'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                      {ch.language} · {ch.errorType}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {ch.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <p className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
                  {activeChallenge.language} · {activeChallenge.errorType}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {activeChallenge.title}
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {activeChallenge.question}
                </p>
              </div>

              <textarea
                rows={5}
                value={debugCode}
                onChange={(e) => setDebugCode(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-slate-300 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300 dark:border-slate-700"
              />

              <p className="text-xs text-slate-500 dark:text-slate-400">
                <strong>Petunjuk:</strong> {activeChallenge.hint}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDebugResult(activeChallenge.validator(debugCode))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Uji Perbaikan Kode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDebugCode(activeChallenge.buggyCode);
                    setDebugResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Kode Awal
                </button>
              </div>

              {debugResult && (
                <div
                  className={`rounded-xl border p-3.5 text-xs ${
                    debugResult.ok
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  {debugResult.feedback}
                </div>
              )}
            </div>
          </section>

          {/* Chatbot + Nested Loop & Age Simulator */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Chatbot AP-K10-12 */}
            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Simulasi Chatbot Asisten Sekolah (AP-K10-12: while True + if-elif-else)
              </h2>
              <div className="h-48 space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
                {chatHistory.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-lg px-3 py-2 ${
                      m.sender === 'Siswa'
                        ? 'ml-8 bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'mr-8 border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-semibold">{m.sender}: </span>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendChat();
                  }}
                  placeholder='Ketik "jadwal", "nilai", "guru", atau "keluar"...'
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleSendChat}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Send className="h-3.5 w-3.5" />
                  Kirim
                </button>
              </div>
            </section>

            {/* Nested Loop & Kategori Usia */}
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Simulator Kategori Usia & Nested Loop
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">
                    Uji Usia Pasien:
                  </label>
                  <input
                    type="number"
                    value={ageTest}
                    onChange={(e) => setAgeTest(Number(e.target.value))}
                    className="w-20 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <span className="font-semibold text-sky-700 dark:text-sky-400">
                    → {ageCategory}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Simulator Nested Loop Tabel Perkalian ({loopRows} × {loopCols} ={' '}
                  <span className="tabular-nums">{loopRows * loopCols}</span> iterasi dalam)
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs">
                  <label className="text-slate-700 dark:text-slate-300">
                    Loop Luar (i):
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={loopRows}
                      onChange={(e) => setLoopRows(Math.max(1, Math.min(5, Number(e.target.value))))}
                      className="ml-2 w-14 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                  <label className="text-slate-700 dark:text-slate-300">
                    Loop Dalam (j):
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={loopCols}
                      onChange={(e) => setLoopCols(Math.max(1, Math.min(6, Number(e.target.value))))}
                      className="ml-2 w-14 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                </div>
                <div className="mt-2.5 space-y-1 rounded-lg bg-slate-900 p-3 font-mono text-xs text-emerald-300">
                  {Array.from({ length: loopRows }, (_, r) => (
                    <div key={r} className="tabular-nums">
                      i={r + 1}:{' '}
                      {Array.from({ length: loopCols }, (_, c) => `${r + 1}×${c + 1}=${(r + 1) * (c + 1)}`).join(
                        '  |  '
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
