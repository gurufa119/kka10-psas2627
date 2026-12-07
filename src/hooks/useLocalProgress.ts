import { useCallback, useEffect, useMemo, useState } from 'react';
import { TRACEABILITY_MATRIX } from '../data/curriculum';
import { LocalLeaderboardEntry, QuizAttempt, ReflectionEntry, StudentProgress } from '../types/mpi';

const STORAGE_KEY = 'mpi_psas_kkax_progress_v1';

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'pemula_ct',
    title: 'Pemula Berpikir Komputasional',
    description: 'Menyelesaikan minimal 1 tahapan pada seluruh IKTP Bab 1 (1.1.1 – 1.3.2).',
  },
  {
    id: 'detektif_masalah',
    title: 'Detektif Masalah',
    description: 'Menuntaskan unit Analisis Masalah (IKTP 1.2.1) & cek formatifnya.',
  },
  {
    id: 'arsitek_flowchart',
    title: 'Arsitek Flowchart',
    description: 'Menuntaskan unit Algoritma Dasar & Flowchart (IKTP 2.1.1 & 2.2.1).',
  },
  {
    id: 'master_cari_urut',
    title: 'Master Cari & Urut',
    description: 'Menyelesaikan unit Algoritma Terstruktur & meraih skor pada Game Tebak Langkah.',
  },
  {
    id: 'pemburu_bug',
    title: 'Pemburu Bug',
    description: 'Menuntaskan unit Debugging (IKTP 2.4.1 / 2.5.1) & mencetak skor di Debug Rush.',
  },
  {
    id: 'siap_psas',
    title: 'Siap PSAS KKA',
    description: 'Meraih nilai ≥ 75 pada mode Evaluasi PSAS atau menguasai ≥ 8 dari 11 IKTP.',
  },
];

function createDefaultProgress(): StudentProgress {
  return {
    studentName: 'Murid Kelas X',
    studentClass: 'X-3',
    completedStages: {},
    formativeDone: {},
    reflections: {},
    activityNotes: {},
    quizAttempts: [],
    xp: 0,
    badges: [],
    gameHighScores: {
      debugRush: 0,
      ctMatch: 0,
      algoPredict: 0,
    },
    localLeaderboard: [],
  };
}

function computeBadges(p: StudentProgress): string[] {
  const earned = new Set<string>(p.badges);

  const bab1Ids = ['1.1.1', '1.2.1', '1.3.1', '1.3.2'];
  const bab1Touched = bab1Ids.every((id) => {
    const s = p.completedStages[id];
    return Boolean(s && (s.memahami || s.mengaplikasi || s.merefleksi));
  });
  if (bab1Touched) earned.add('pemula_ct');

  const s121 = p.completedStages['1.2.1'];
  if (p.formativeDone['1.2.1'] && s121 && (s121.memahami || s121.mengaplikasi)) {
    earned.add('detektif_masalah');
  }

  if (p.formativeDone['2.1.1'] && p.formativeDone['2.2.1']) {
    earned.add('arsitek_flowchart');
  }

  if (p.formativeDone['2.3.2'] && p.gameHighScores.algoPredict > 0) {
    earned.add('master_cari_urut');
  }

  if ((p.formativeDone['2.4.1'] || p.formativeDone['2.5.1']) && p.gameHighScores.debugRush > 0) {
    earned.add('pemburu_bug');
  }

  const evalPass = p.quizAttempts.some((a) => a.mode === 'evaluasi' && a.normalizedScore >= 75);
  if (evalPass) earned.add('siap_psas');

  return Array.from(earned);
}

function syncLeaderboard(p: StudentProgress): LocalLeaderboardEntry[] {
  const bestScore = p.quizAttempts.reduce((max, a) => Math.max(max, a.normalizedScore), 0);
  const currentId = `${p.studentClass}__${p.studentName.trim().toLowerCase() || 'murid'}`;
  const now = new Date().toISOString();

  const others = p.localLeaderboard
    .filter((entry) => entry.id !== currentId)
    .map((entry) => ({ ...entry, isCurrentUser: false }));

  const currentEntry: LocalLeaderboardEntry = {
    id: currentId,
    name: p.studentName.trim() || 'Murid Kelas X',
    kelas: p.studentClass,
    xp: p.xp,
    bestScore,
    updatedAt: now,
    isCurrentUser: true,
  };

  return [...others, currentEntry].sort((a, b) => b.xp - a.xp || b.bestScore - a.bestScore);
}

export function useLocalProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    if (typeof window === 'undefined') return createDefaultProgress();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultProgress();
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      return { ...createDefaultProgress(), ...parsed };
    } catch {
      return createDefaultProgress();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const updateWith = useCallback((updater: (prev: StudentProgress) => StudentProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const badges = computeBadges(next);
      const withBadges = { ...next, badges };
      return {
        ...withBadges,
        localLeaderboard: syncLeaderboard(withBadges),
      };
    });
  }, []);

  const setIdentity = useCallback(
    (studentName: string, studentClass: 'X-3' | 'X-4') => {
      updateWith((prev) => ({
        ...prev,
        studentName,
        studentClass,
      }));
    },
    [updateWith]
  );

  const toggleStage = useCallback(
    (iktpId: string, stage: 'memahami' | 'mengaplikasi' | 'merefleksi') => {
      updateWith((prev) => {
        const current = prev.completedStages[iktpId] ?? {
          memahami: false,
          mengaplikasi: false,
          merefleksi: false,
        };
        const nextVal = !current[stage];
        const xpDelta = nextVal ? 15 : -15;
        return {
          ...prev,
          xp: Math.max(0, prev.xp + xpDelta),
          completedStages: {
            ...prev.completedStages,
            [iktpId]: {
              ...current,
              [stage]: nextVal,
            },
          },
        };
      });
    },
    [updateWith]
  );

  const markFormativeComplete = useCallback(
    (iktpId: string) => {
      updateWith((prev) => {
        if (prev.formativeDone[iktpId]) return prev;
        return {
          ...prev,
          xp: prev.xp + 25,
          formativeDone: {
            ...prev.formativeDone,
            [iktpId]: true,
          },
        };
      });
    },
    [updateWith]
  );

  const saveActivityNote = useCallback(
    (iktpId: string, note: string) => {
      updateWith((prev) => ({
        ...prev,
        activityNotes: {
          ...prev.activityNotes,
          [iktpId]: note,
        },
      }));
    },
    [updateWith]
  );

  const saveReflection = useCallback(
    (entry: ReflectionEntry) => {
      updateWith((prev) => {
        const isFirst = !prev.reflections[entry.iktpId];
        return {
          ...prev,
          xp: prev.xp + (isFirst ? 20 : 0),
          reflections: {
            ...prev.reflections,
            [entry.iktpId]: entry,
          },
        };
      });
    },
    [updateWith]
  );

  const recordQuizAttempt = useCallback(
    (attempt: QuizAttempt) => {
      updateWith((prev) => {
        const xpEarned = Math.max(10, Math.round(attempt.normalizedScore / 2));
        return {
          ...prev,
          xp: prev.xp + xpEarned,
          quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 30),
        };
      });
    },
    [updateWith]
  );

  const recordGameScore = useCallback(
    (game: 'debugRush' | 'ctMatch' | 'algoPredict', score: number) => {
      updateWith((prev) => {
        const best = Math.max(prev.gameHighScores[game], score);
        const xpGain = score > 0 ? Math.min(40, Math.round(score / 5)) : 0;
        return {
          ...prev,
          xp: prev.xp + xpGain,
          gameHighScores: {
            ...prev.gameHighScores,
            [game]: best,
          },
        };
      });
    },
    [updateWith]
  );

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  }, []);

  const importProgressJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudentProgress>;
      if (!parsed || typeof parsed !== 'object' || !('studentName' in parsed)) {
        return false;
      }
      const merged = { ...createDefaultProgress(), ...parsed };
      merged.badges = computeBadges(merged);
      merged.localLeaderboard = syncLeaderboard(merged);
      setProgress(merged);
      return true;
    } catch {
      return false;
    }
  }, []);

  const overallStats = useMemo(() => {
    const totalIktps = TRACEABILITY_MATRIX.length; // 11
    let completedSteps = 0;
    const totalSteps = totalIktps * 4; // memahami, mengaplikasi, merefleksi, formativeDone

    TRACEABILITY_MATRIX.forEach((item) => {
      const s = progress.completedStages[item.id];
      if (s?.memahami) completedSteps += 1;
      if (s?.mengaplikasi) completedSteps += 1;
      if (s?.merefleksi) completedSteps += 1;
      if (progress.formativeDone[item.id]) completedSteps += 1;
    });

    const iktpMastery: Record<string, { earned: number; max: number; percent: number }> = {};
    TRACEABILITY_MATRIX.forEach((item) => {
      iktpMastery[item.id] = { earned: 0, max: 0, percent: 0 };
    });

    progress.quizAttempts.forEach((attempt) => {
      Object.entries(attempt.iktpBreakdown).forEach(([iktpId, data]) => {
        if (!iktpMastery[iktpId]) return;
        iktpMastery[iktpId].earned += data.earned;
        iktpMastery[iktpId].max += data.max;
      });
    });

    Object.keys(iktpMastery).forEach((id) => {
      const row = iktpMastery[id];
      row.percent = row.max > 0 ? Math.round((row.earned / row.max) * 100) : 0;
    });

    const latestEval = progress.quizAttempts.find((a) => a.mode === 'evaluasi');
    const bestScore = progress.quizAttempts.reduce(
      (max, a) => Math.max(max, a.normalizedScore),
      0
    );

    return {
      learningPercent: Math.round((completedSteps / totalSteps) * 100),
      completedSteps,
      totalSteps,
      iktpMastery,
      latestEvalScore: latestEval?.normalizedScore ?? null,
      bestScore,
    };
  }, [progress]);

  return {
    progress,
    overallStats,
    setIdentity,
    toggleStage,
    markFormativeComplete,
    saveActivityNote,
    saveReflection,
    recordQuizAttempt,
    recordGameScore,
    resetProgress,
    importProgressJson,
  };
}
