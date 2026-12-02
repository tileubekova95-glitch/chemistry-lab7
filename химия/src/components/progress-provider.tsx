"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Profile = { name: string; className: string };

export type Worksheet = {
  studentName: string;
  className: string;
  date: string;
  hypothesis: string;
  observation: string;
  result: string;
  conclusion: string;
  reflection: string;
  table: string[][];
  chart: { x: number; y: number }[];
  safetyAck: boolean;
  savedAt?: string;
  completed: boolean;
};

export type ScoreRecord = { correct: number; total: number; at: string };

export type ProgressState = {
  profile: Profile;
  worksheets: Record<string, Worksheet>;
  scores: Record<string, ScoreRecord>;
  safetyAcks: Record<string, string>;
  virtualVisits: string[];
  aiQuestions: number;
};

const STORAGE_KEY = "chemlab7:progress:v1";

const emptyState: ProgressState = {
  profile: { name: "", className: "" },
  worksheets: {},
  scores: {},
  safetyAcks: {},
  virtualVisits: [],
  aiQuestions: 0,
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  threshold: number;
  metric: string;
  unlocked: boolean;
  progress: number;
};

type Ctx = {
  state: ProgressState;
  ready: boolean;
  updateProfile: (profile: Profile) => void;
  acknowledgeSafety: (workId: string) => void;
  saveWorksheet: (workId: string, title: string, data: Worksheet) => void;
  setScore: (workId: string, correct: number, total: number) => void;
  markVirtualVisit: (id: string) => void;
  countAiQuestion: () => void;
  resetProgress: () => void;
  points: number;
  completedWorks: number;
  achievements: Achievement[];
  averageScore: number;
  serverSync: "idle" | "saving" | "saved" | "error";
};

const ProgressContext = createContext<Ctx | null>(null);

function loadState(): ProgressState {
  if (typeof window === "undefined") return emptyState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...emptyState,
      ...parsed,
      profile: { ...emptyState.profile, ...(parsed.profile ?? {}) },
      worksheets: parsed.worksheets ?? {},
      scores: parsed.scores ?? {},
      safetyAcks: parsed.safetyAcks ?? {},
      virtualVisits: parsed.virtualVisits ?? [],
      aiQuestions: parsed.aiQuestions ?? 0,
    };
  } catch {
    return emptyState;
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(emptyState);
  const [ready, setReady] = useState(false);
  const [serverSync, setServerSync] = useState<Ctx["serverSync"]>("idle");

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* localStorage қолжетімсіз болса, прогресс тек сессияда сақталады */
    }
  }, [ready, state]);

  const updateProfile = useCallback((profile: Profile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const acknowledgeSafety = useCallback((workId: string) => {
    setState((prev) => ({
      ...prev,
      safetyAcks: { ...prev.safetyAcks, [workId]: new Date().toISOString() },
    }));
  }, []);

  const saveWorksheet = useCallback((workId: string, title: string, data: Worksheet) => {
    setState((prev) => ({
      ...prev,
      worksheets: {
        ...prev.worksheets,
        [workId]: { ...data, savedAt: new Date().toISOString() },
      },
    }));

    const name = data.studentName.trim();
    const className = data.className.trim();
    if (!name || !className) return;

    setServerSync("saving");
    fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentName: name,
        className,
        workId,
        workTitle: title,
        kind: workId.startsWith("practice") ? "practice" : "lab",
        completed: data.completed,
        answers: {
          hypothesis: data.hypothesis,
          observation: data.observation,
          result: data.result,
          conclusion: data.conclusion,
          reflection: data.reflection,
          table: data.table,
          chart: data.chart,
          date: data.date,
        },
      }),
    })
      .then((res) => {
        setServerSync(res.ok ? "saved" : "error");
      })
      .catch(() => setServerSync("error"));
  }, []);

  const setScore = useCallback((workId: string, correct: number, total: number) => {
    setState((prev) => {
      const previous = prev.scores[workId];
      const nextRatio = correct / Math.max(total, 1);
      const previousRatio = previous ? previous.correct / Math.max(previous.total, 1) : -1;
      return {
        ...prev,
        scores: {
          ...prev.scores,
          [workId]: nextRatio >= previousRatio ? { correct, total, at: new Date().toISOString() } : previous,
        },
      };
    });
  }, []);

  const markVirtualVisit = useCallback((id: string) => {
    setState((prev) =>
      prev.virtualVisits.includes(id)
        ? prev
        : { ...prev, virtualVisits: [...prev.virtualVisits, id] },
    );
  }, []);

  const countAiQuestion = useCallback(() => {
    setState((prev) => ({ ...prev, aiQuestions: prev.aiQuestions + 1 }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(emptyState);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const points = useMemo(() => {
    let total = 0;
    for (const work of Object.values(state.worksheets)) {
      if (work.completed) total += 20;
      else if (work.savedAt) total += 8;
    }
    for (const score of Object.values(state.scores)) {
      total += score.correct * 5;
    }
    total += state.virtualVisits.length * 2;
    return total;
  }, [state]);

  const completedWorks = useMemo(
    () =>
      Object.values(state.worksheets).filter(
        (work) => work.completed && work.observation.trim() && work.conclusion.trim(),
      ).length,
    [state.worksheets],
  );

  const averageScore = useMemo(() => {
    const scores = Object.values(state.scores);
    if (!scores.length) return 0;
    const percent =
      scores.reduce((sum, score) => sum + (score.correct / Math.max(score.total, 1)) * 100, 0) /
      scores.length;
    return Math.round(percent);
  }, [state.scores]);

  const achievements = useMemo<Achievement[]>(() => {
    const highScores = Object.values(state.scores).filter(
      (s) => s.correct / Math.max(s.total, 1) >= 0.7,
    ).length;
    const list = [
      {
        id: "young-chemist",
        title: "Жас химик",
        description: "Алғашқы 30 баллды жинап, химия әлеміне қадам басыңыз.",
        icon: "flask",
        threshold: 30,
        metric: `${points} / 30 балл`,
        value: points,
      },
      {
        id: "researcher",
        title: "Зерттеуші",
        description: "Кемінде 3 жұмыс дәптерін толық аяқтаңыз.",
        icon: "microscope",
        threshold: 3,
        metric: `${completedWorks} / 3 жұмыс`,
        value: completedWorks,
      },
      {
        id: "experiment-master",
        title: "Тәжірибе шебері",
        description: "5 өлшеу/зерттеу моделін виртуалды зертханада қолданып көріңіз.",
        icon: "beaker",
        threshold: 5,
        metric: `${state.virtualVisits.length} / 5 модель`,
        value: state.virtualVisits.length,
      },
      {
        id: "chemistry-expert",
        title: "Химия білгірі",
        description: "Кемінде 5 тапсырма жиынтығын 70 %-дан жоғары орындаңыз.",
        icon: "brain",
        threshold: 5,
        metric: `${highScores} / 5 нәтиже`,
        value: highScores,
      },
      {
        id: "top-researcher",
        title: "Үздік зерттеуші",
        description: "Барлық 15 жұмыстың дәптерін толық аяқтаңыз.",
        icon: "trophy",
        threshold: 15,
        metric: `${completedWorks} / 15 жұмыс`,
        value: completedWorks,
      },
    ];
    return list.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      icon: item.icon,
      threshold: item.threshold,
      metric: item.metric,
      unlocked: item.value >= item.threshold,
      progress: Math.min(100, Math.round((item.value / item.threshold) * 100)),
    }));
  }, [completedWorks, points, state.virtualVisits.length]);

  const value = useMemo<Ctx>(
    () => ({
      state,
      ready,
      updateProfile,
      acknowledgeSafety,
      saveWorksheet,
      setScore,
      markVirtualVisit,
      countAiQuestion,
      resetProgress,
      points,
      completedWorks,
      achievements,
      averageScore,
      serverSync,
    }),
    [
      state,
      ready,
      updateProfile,
      acknowledgeSafety,
      saveWorksheet,
      setScore,
      markVirtualVisit,
      countAiQuestion,
      resetProgress,
      points,
      completedWorks,
      achievements,
      averageScore,
      serverSync,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress тек ProgressProvider ішінде қолданылады");
  return ctx;
}
