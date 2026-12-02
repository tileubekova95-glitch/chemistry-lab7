"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Brain,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import type { Task, TaskLevel, Work } from "@/lib/types";
import { useProgress } from "@/components/progress-provider";
import { ProgressBar } from "@/components/ui";

const levelMeta: Record<TaskLevel, { title: string; hint: string; badge: string; ring: string }> = {
  A: {
    title: "А деңгейі — білу және түсіну",
    hint: "Негізгі ұғымдарды еске түсіруге арналған қарапайым тапсырмалар.",
    badge: "bg-emerald-100 text-emerald-800",
    ring: "border-emerald-200",
  },
  B: {
    title: "В деңгейі — қолдану",
    hint: "Білімді нақты мысалдар мен кестелерге қолдану қажет.",
    badge: "bg-sky-100 text-sky-800",
    ring: "border-sky-200",
  },
  C: {
    title: "С деңгейі — талдау және зерттеу",
    hint: "Бақылау нәтижелерін талдап, дәлелді тұжырым жасауға бағытталған.",
    badge: "bg-violet-100 text-violet-800",
    ring: "border-violet-200",
  },
};

type AnswerState = Record<string, string[] | string | boolean | undefined>;

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[.,;:!?"'«»()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(task: Task, answer: AnswerState[string]): boolean {
  if (task.type === "mcq") return typeof answer === "string" && Number(answer) === task.answer;
  if (task.type === "truefalse") return answer === task.answer;
  if (task.type === "match") {
    if (!Array.isArray(answer)) return false;
    return task.answer.every((expected, index) => answer[index] === String(expected));
  }
  if (!Array.isArray(answer)) return false;
  return task.answers.every((variants, index) =>
    variants.some((variant) => normalize(variant) === normalize(answer[index] ?? "")),
  );
}

function isAnswered(task: Task, answer: AnswerState[string]): boolean {
  if (task.type === "mcq") return typeof answer === "string" && answer !== "";
  if (task.type === "truefalse") return typeof answer === "boolean";
  if (task.type === "match") return Array.isArray(answer) && task.left.every((_, i) => answer[i]);
  return Array.isArray(answer) && answer.some((item) => (item ?? "").trim().length > 0);
}

export function WorkTasks({ work }: { work: Work }) {
  const { setScore } = useProgress();
  const [answers, setAnswers] = useState<AnswerState>({});
  const [checked, setChecked] = useState(false);
  const [hints, setHints] = useState<Record<string, boolean>>({});

  const levels: TaskLevel[] = ["A", "B", "C"];
  const correctCount = useMemo(
    () => work.tasks.filter((task) => isCorrect(task, answers[task.id])).length,
    [answers, work.tasks],
  );
  const answeredCount = useMemo(
    () => work.tasks.filter((task) => isAnswered(task, answers[task.id])).length,
    [answers, work.tasks],
  );
  const percent = Math.round((correctCount / work.tasks.length) * 100);

  const setAnswer = (id: string, value: AnswerState[string]) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setChecked(false);
  };

  const handleCheck = () => {
    setChecked(true);
    setScore(work.id, correctCount, work.tasks.length);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
    setHints({});
  };

  const recommendation =
    percent >= 90
      ? "Тамаша! Материалды толық меңгердіңіз. С деңгейіндегі қосымша зерттеу тапсырмаларын орындап көріңіз."
      : percent >= 70
        ? "Жақсы нәтиже. Қате кеткен тапсырмалардың түсіндірмесін оқып, ұғымдарды бекітіңіз."
        : percent >= 50
          ? "Жартысынан көбін дұрыс орындадыңыз. Теория бөліміне қайта оралып, кестені қарап шығыңыз."
          : "Әзірге теорияны қайталау қажет. «Теориялық мәлімет» бөлімін оқып, содан кейін тапсырманы қайта орындаңыз. ChemAI көмекшісінен кеңес сұрауға болады.";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600 text-white">
            <Brain className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">Интерактивті тапсырмалар</p>
            <p className="text-[12px] text-slate-600">
              {answeredCount}/{work.tasks.length} тапсырма белгіленді · авторлық материал
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={handleCheck} className="btn btn-dark !py-2 !text-[13px]">
            <BadgeCheck className="h-4 w-4" /> Нәтижені тексеру
          </button>
          <button type="button" onClick={handleReset} className="btn btn-soft !py-2 !text-[13px]">
            <RotateCcw className="h-4 w-4" /> Қайта
          </button>
        </div>
      </div>

      {checked && (
        <div className="animate-rise rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Target className="h-4 w-4 text-teal-600" />
              Нәтиже: {correctCount}/{work.tasks.length} ({percent} %)
            </p>
            <span
              className={`chip ${
                percent >= 70 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
              }`}
            >
              {percent >= 70 ? "Мақсатқа жеттіңіз" : "Жетілдіру қажет"}
            </span>
          </div>
          <ProgressBar value={percent} className="mt-2" />
          <p className="mt-2 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-600">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
            {recommendation}
          </p>
        </div>
      )}

      {levels.map((level) => {
        const tasks = work.tasks.filter((task) => task.level === level);
        if (!tasks.length) return null;
        const meta = levelMeta[level];
        return (
          <section key={level} className={`rounded-2xl border bg-white p-4 ${meta.ring}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className={`chip ${meta.badge}`}>{level} деңгейі</span>
                <h4 className="mt-1.5 text-[15px] font-bold text-slate-900">{meta.title}</h4>
              </div>
              <p className="max-w-sm text-[11.5px] text-slate-500">{meta.hint}</p>
            </div>

            <ol className="space-y-4">
              {tasks.map((task, index) => {
                const answer = answers[task.id];
                const ok = isCorrect(task, answer);
                const answered = isAnswered(task, answer);
                return (
                  <li key={task.id} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white text-[11px] font-bold text-slate-500 ring-1 ring-slate-200">
                        {index + 1}
                      </span>
                      <div className="w-full">
                        <p className="text-[13.5px] font-semibold leading-relaxed text-slate-800">{task.prompt}</p>

                        {task.type === "mcq" && (
                          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                            {task.options.map((option, optionIndex) => {
                              const selected = answer === String(optionIndex);
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  onClick={() => setAnswer(task.id, String(optionIndex))}
                                  className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12.5px] transition ${
                                    selected
                                      ? "border-teal-400 bg-teal-50 font-semibold text-teal-900"
                                      : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"
                                  }`}
                                >
                                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[10px] font-bold">
                                    {String.fromCharCode(65 + optionIndex)}
                                  </span>
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {task.type === "truefalse" && (
                          <div className="mt-2 flex gap-2">
                            {[true, false].map((value) => (
                              <button
                                key={String(value)}
                                type="button"
                                onClick={() => setAnswer(task.id, value)}
                                className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-semibold transition ${
                                  answer === value
                                    ? "border-teal-400 bg-teal-50 text-teal-900"
                                    : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"
                                }`}
                              >
                                {value ? "Дұрыс" : "Бұрыс"}
                              </button>
                            ))}
                          </div>
                        )}

                        {task.type === "match" && (
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            <div className="space-y-1.5">
                              {task.left.map((left) => (
                                <div key={left} className="rounded-lg bg-white p-2 text-[12.5px] text-slate-700 ring-1 ring-slate-200">
                                  {left}
                                </div>
                              ))}
                            </div>
                            <div className="space-y-1.5">
                              {task.left.map((left, leftIndex) => {
                                const current = Array.isArray(answer) ? answer[leftIndex] ?? "" : "";
                                return (
                                  <select
                                    key={`${left}-select`}
                                    className="field !py-1.5 !text-[12.5px]"
                                    value={current}
                                    aria-label={`${left} үшін сәйкестік`}
                                    onChange={(e) => {
                                      const next = Array.isArray(answer) ? [...answer] : task.left.map(() => "");
                                      next[leftIndex] = e.target.value;
                                      setAnswer(task.id, next);
                                    }}
                                  >
                                    <option value="">— таңдаңыз —</option>
                                    {task.right.map((right, rightIndex) => (
                                      <option key={right} value={String(rightIndex)}>
                                        {String.fromCharCode(1040 + rightIndex)}) {right}
                                      </option>
                                    ))}
                                  </select>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {task.type === "blanks" && (
                          <div className="mt-2 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[13px] leading-relaxed text-slate-700">
                              {task.template.split("___").map((part, partIndex, arr) => (
                                <span key={partIndex} className="contents">
                                  <span>{part}</span>
                                  {partIndex < arr.length - 1 && (
                                    <input
                                      className="w-28 rounded-md border border-teal-200 bg-teal-50/40 px-2 py-1 text-[12.5px] outline-none focus:border-teal-500 focus:bg-white"
                                      value={(Array.isArray(answer) ? answer[partIndex] : "") ?? ""}
                                      aria-label={`Бос орын ${partIndex + 1}`}
                                      onChange={(e) => {
                                        const next = Array.isArray(answer)
                                          ? [...answer]
                                          : Array.from({ length: arr.length - 1 }, () => "");
                                        next[partIndex] = e.target.value;
                                        setAnswer(task.id, next);
                                      }}
                                    />
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          {task.hint && (
                            <button
                              type="button"
                              onClick={() => setHints((prev) => ({ ...prev, [task.id]: !prev[task.id] }))}
                              className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100"
                            >
                              <Lightbulb className="h-3 w-3" /> {hints[task.id] ? "Кеңесті жасыру" : "Кеңес алу"}
                            </button>
                          )}
                          {checked && answered && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                                ok ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {ok ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                              {ok ? "Дұрыс" : "Қате"}
                            </span>
                          )}
                          {checked && !answered && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                              Жауап берілмеді
                            </span>
                          )}
                        </div>

                        {hints[task.id] && task.hint && (
                          <p className="mt-2 rounded-lg bg-amber-50 p-2 text-[12px] text-amber-900 ring-1 ring-amber-200">
                            Кеңес: {task.hint}
                          </p>
                        )}

                        {checked && (
                          <p className="mt-2 rounded-lg bg-slate-100 p-2 text-[12px] leading-relaxed text-slate-700">
                            <span className="font-bold">Түсіндірме: </span>
                            {task.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
