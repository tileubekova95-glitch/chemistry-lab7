export type WorkKind = "lab" | "practice";

export type TaskLevel = "A" | "B" | "C";

export type Task =
  | {
      type: "mcq";
      id: string;
      level: TaskLevel;
      prompt: string;
      options: string[];
      answer: number;
      explanation: string;
      hint?: string;
    }
  | {
      type: "truefalse";
      id: string;
      level: TaskLevel;
      prompt: string;
      answer: boolean;
      explanation: string;
      hint?: string;
    }
  | {
      type: "match";
      id: string;
      level: TaskLevel;
      prompt: string;
      left: string[];
      right: string[];
      /** right индексі әр left жазбасы үшін */
      answer: number[];
      explanation: string;
      hint?: string;
    }
  | {
      type: "blanks";
      id: string;
      level: TaskLevel;
      prompt: string;
      /** «___» таңбалары бос орынды білдіреді */
      template: string;
      answers: string[][];
      explanation: string;
      hint?: string;
    };

export type ChartSpec = {
  kind: "cooling" | "heating";
  title: string;
  xLabel: string;
  yLabel: string;
  prefill: { x: number; y: number }[];
  note: string;
};

export type Work = {
  id: string;
  slug: string;
  kind: WorkKind;
  number: number;
  title: string;
  short: string;
  objective: string;
  criteria: string[];
  purpose: string;
  theory: { heading: string; body: string }[];
  equipment: string[];
  reagents: string[];
  safety: string[];
  observation: { step: string; expected: string }[];
  results: string[];
  table: { columns: string[]; rows: string[][] };
  conclusion: string;
  descriptors: string[];
  reinforcement: string[];
  reflection: string[];
  tasks: Task[];
  chart?: ChartSpec;
  /** Қауіпті тәжірибе: тек иллюстрация/дайын нәтиже талдауы */
  demoOnly?: boolean;
  demoNote?: string;
  icon: string;
  accent: string;
  duration: string;
  gradeNote?: string;
};

export type Equipment = {
  id: string;
  name: string;
  purpose: string;
  safety: string;
  facts: string;
  icon: string;
  accent: string;
};

export type SafetySign = {
  id: string;
  title: string;
  meaning: string;
  icon: string;
  tone: "danger" | "warn" | "info" | "ok";
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};
