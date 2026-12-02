"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, RefreshCw, ShieldCheck, Sparkles, Subscript, Trophy } from "lucide-react";
import { allWorks, workHref } from "@/data/works";
import { useProgress } from "@/components/progress-provider";
import { WorkTasks } from "@/components/work-tasks";
import { EmptyState, ProgressBar } from "@/components/ui";

type CustomTask = {
  id: number;
  workId: string;
  level: string;
  prompt: string;
  answer: string;
  explanation: string;
};

export function TestHub() {
  const [workId, setWorkId] = useState(allWorks[0].id);
  const [customTasks, setCustomTasks] = useState<CustomTask[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [tasksError, setTasksError] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const { state, averageScore } = useProgress();

  const loadTasks = () => {
    setLoadingTasks(true);
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data: { tasks?: CustomTask[]; error?: string }) => {
        setCustomTasks(data.tasks ?? []);
        setTasksError(data.error ?? null);
      })
      .catch(() => setTasksError("Авторлық тапсырмаларды жүктеу мүмкін болмады."))
      .finally(() => setLoadingTasks(false));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const work = allWorks.find((item) => item.id === workId) ?? allWorks[0];
  const workCustomTasks = customTasks.filter((task) => task.workId === work.id || task.workId === "all");
  const scored = Object.values(state.scores);
  const testedCount = scored.length;
  const totalCorrect = scored.reduce((sum, score) => sum + score.correct, 0);
  const totalMax = scored.reduce((sum, score) => sum + score.total, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="min-w-0 space-y-4">
        <div className="card p-4">
          <label className="block">
            <span className="mb-1 block text-[12px] font-bold text-slate-700">Жұмысты таңдаңыз</span>
            <select className="field" value={workId} onChange={(event) => setWorkId(event.target.value)}>
              <optgroup label="Зертханалық жұмыстар">
                {allWorks
                  .filter((item) => item.kind === "lab")
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      №{item.number}. {item.title}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Практикалық жұмыстар">
                {allWorks
                  .filter((item) => item.kind === "practice")
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      №{item.number}. {item.title}
                    </option>
                  ))}
              </optgroup>
            </select>
          </label>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5">
            <div>
              <p className="text-[12px] font-bold text-slate-800">{work.title}</p>
              <p className="text-[11px] text-slate-500">{work.tasks.length} тапсырма · А/В/С деңгейлері · {work.duration}</p>
            </div>
            <Link href={workHref(work)} className="inline-flex items-center gap-1 text-[11.5px] font-bold text-teal-700 hover:underline">
              Теорияны ашу <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <WorkTasks key={work.id} work={work} />

        <div className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-slate-800">
                <Subscript className="h-4 w-4 text-violet-600" /> Мұғалім қосқан тапсырмалар
              </p>
              <p className="text-[11.5px] text-slate-500">
                Серверлік дерекқордан жүктеледі. Тапсырмаларды мұғалім кабинетінде қосуға болады.
              </p>
            </div>
            <button type="button" onClick={loadTasks} className="btn btn-soft !py-1.5 !text-[11.5px]">
              <RefreshCw className="h-3.5 w-3.5" /> Жаңарту
            </button>
          </div>

          {loadingTasks ? (
            <p className="mt-3 flex items-center gap-2 text-[12px] text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" /> Жүктелуде…
            </p>
          ) : tasksError ? (
            <p className="mt-3 rounded-lg bg-amber-50 p-2.5 text-[11.5px] text-amber-900">{tasksError}</p>
          ) : workCustomTasks.length === 0 ? (
            <div className="mt-3">
              <EmptyState
                title="Әзірге авторлық тапсырма қосылмаған"
                description="Мұғалім кабинетінде жаңа тапсырма қосып, оны осы бөлімде көруге болады. Жалған деректер көрсетілмейді."
              />
            </div>
          ) : (
            <ul className="mt-3 space-y-2">
              {workCustomTasks.map((task) => (
                <li key={task.id} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[12.5px] font-semibold text-slate-800">{task.prompt}</p>
                    <span className="chip bg-violet-100 text-violet-800">{task.level}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => ({ ...prev, [task.id]: !prev[task.id] }))}
                    className="mt-1.5 text-[11.5px] font-bold text-teal-700 hover:underline"
                  >
                    {revealed[task.id] ? "Жасыру" : "Жауап пен түсіндірмені көрсету"}
                  </button>
                  {revealed[task.id] && (
                    <div className="mt-1.5 rounded-lg bg-slate-50 p-2 text-[11.5px] text-slate-600">
                      {task.answer && <p><strong>Жауап:</strong> {task.answer}</p>}
                      {task.explanation && <p className="mt-0.5"><strong>Түсіндірме:</strong> {task.explanation}</p>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <aside className="space-y-3">
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800">
            <Trophy className="h-4 w-4 text-amber-500" /> Менің статистикам
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-50 p-2 text-center">
              <p className="text-lg font-bold text-slate-800">{testedCount}</p>
              <p className="text-[10px] font-semibold uppercase text-slate-400">тестіленді</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2 text-center">
              <p className="text-lg font-bold text-slate-800">{totalMax ? `${totalCorrect}/${totalMax}` : "—"}</p>
              <p className="text-[10px] font-semibold uppercase text-slate-400">дұрыс жауап</p>
            </div>
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-500">
              <span>Орташа нәтиже</span>
              <span>{averageScore}%</span>
            </div>
            <ProgressBar value={averageScore} className="mt-1" />
          </div>
          <Link href="/menin-natizhelerim" className="btn btn-ghost mt-3 w-full !py-1.5 !text-[11.5px]">
            Толық нәтижелер
          </Link>
        </div>

        <div className="rounded-xl border border-teal-200 bg-teal-50 p-3">
          <p className="flex items-center gap-1.5 text-[12px] font-bold text-teal-900">
            <ShieldCheck className="h-3.5 w-3.5" /> Алдын ала тексеру
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-teal-800">
            Зертханалық жұмысты бастар алдында қауіпсіздік тестінен өту ұсынылады.
          </p>
          <Link href="/qauipsizdik-erejeleri#test" className="btn btn-primary mt-2 w-full !py-1.5 !text-[11.5px]">
            Тестті ашу
          </Link>
        </div>

        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800">
            <Sparkles className="h-4 w-4 text-violet-600" /> Пайдалы кеңес
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
            Қате жауаптан кейін «Түсіндірме» блогын оқып, теорияға қайта оралыңыз. Әр тапсырмада
            «кеңес алу» түймесі бар — ол дайын жауапты көрсетпейді, бағыт береді.
          </p>
        </div>
      </aside>
    </div>
  );
}
