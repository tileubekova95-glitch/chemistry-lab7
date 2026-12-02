"use client";

import Link from "next/link";
import { ArrowRight, Award, Flame, Sparkles, Target } from "lucide-react";
import { allWorks, workHref } from "@/data/works";
import { useProgress } from "@/components/progress-provider";
import { ProgressBar } from "@/components/ui";

export function HomeProgress() {
  const { state, ready, points, completedWorks, achievements, averageScore } = useProgress();
  const total = allWorks.length;
  const percent = Math.round((completedWorks / total) * 100);
  const nextWork = allWorks.find((work) => !state.worksheets[work.id]?.completed) ?? allWorks[0];
  const unlocked = achievements.filter((achievement) => achievement.unlocked);
  const name = state.profile.name.trim();

  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <div className="card overflow-hidden p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-600">Жеке оқу жолы</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {ready && name ? `Сәлем, ${name}!` : "Оқу жолыңызды бастаңыз"}
            </h3>
            <p className="mt-1 text-[12.5px] text-slate-500">
              {ready
                ? `Аяқталған жұмыс: ${completedWorks}/${total} · Орташа тест нәтижесі: ${averageScore}%`
                : "Деректер осы құрылғыдан жүктелуде…"}
            </p>
          </div>
          <span className="chip bg-gradient-to-r from-teal-500 to-violet-600 text-white">
            <Flame className="h-3.5 w-3.5" /> {ready ? points : 0} балл
          </span>
        </div>
        <div className="mt-3">
          <ProgressBar value={percent} />
          <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-400">
            <span>Оқу прогресі</span>
            <span>{percent}%</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={workHref(nextWork)} className="btn btn-primary !py-2 !text-[12.5px]">
            <Target className="h-4 w-4" />
            {completedWorks ? "Келесі жұмысқа өту" : "Бірінші жұмысты ашу"}
          </Link>
          <Link href="/menin-natizhelerim" className="btn btn-ghost !py-2 !text-[12.5px]">
            Менің нәтижелерім <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "Ұпай", value: points },
            { label: "Аяқталды", value: `${completedWorks}/${total}` },
            { label: "Модель", value: `${state.virtualVisits.length}/12` },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-slate-50 p-2 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{item.label}</p>
              <p className="text-sm font-bold text-slate-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800">
            <Award className="h-4 w-4 text-violet-600" /> Жетістіктер
          </p>
          <span className="chip bg-violet-50 text-violet-700">
            {unlocked.length}/{achievements.length}
          </span>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {achievements.map((achievement) => (
            <li
              key={achievement.id}
              className={`flex items-center gap-2 rounded-lg border p-2 ${
                achievement.unlocked ? "border-teal-200 bg-teal-50/60" : "border-slate-200 bg-white"
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                  achievement.unlocked ? "bg-gradient-to-br from-teal-400 to-violet-500 text-white" : "bg-slate-100 text-slate-400"
                }`}
              >
                {achievement.unlocked ? <Sparkles className="h-3.5 w-3.5" /> : <Award className="h-3.5 w-3.5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className={`text-[11.5px] font-bold ${achievement.unlocked ? "text-teal-900" : "text-slate-600"}`}>
                  {achievement.title}
                </p>
                <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-violet-500"
                    style={{ width: `${achievement.progress}%` }}
                  />
                </div>
              </div>
              <span className="shrink-0 text-[10px] font-semibold text-slate-400">{achievement.metric}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
