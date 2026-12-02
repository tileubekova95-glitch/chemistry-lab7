"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CircleDashed,
  Download,
  Flame,
  Info,
  RotateCcw,
  Save,
  Sparkles,
  Target,
  Trophy,
  User,
} from "lucide-react";
import { allWorks, workHref } from "@/data/works";
import { useProgress } from "@/components/progress-provider";
import { ChemIcon, EmptyState, ProgressBar } from "@/components/ui";

export function ResultsView() {
  const {
    state,
    ready,
    updateProfile,
    points,
    completedWorks,
    achievements,
    averageScore,
    resetProgress,
    serverSync,
  } = useProgress();

  const [name, setName] = useState(state.profile.name);
  const [className, setClassName] = useState(state.profile.className);
  const [saved, setSaved] = useState(false);

  const total = allWorks.length;
  const percent = Math.round((completedWorks / total) * 100);
  const completed = allWorks.filter((work) => state.worksheets[work.id]?.completed);
  const inProgress = allWorks.filter((work) => {
    const sheet = state.worksheets[work.id];
    return sheet && !sheet.completed && (sheet.savedAt || sheet.observation || sheet.hypothesis);
  });
  const notStarted = allWorks.filter((work) => !state.worksheets[work.id]);
  const scored = allWorks.filter((work) => state.scores[work.id]);
  const certificateReady = completedWorks >= total;

  const handleSaveProfile = () => {
    updateProfile({ name: name.trim(), className: className.trim() });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm("Барлық нәтижелер мен дәптер жазбалары осы құрылғыдан жойылады. Жалғастырасыз ба?")) {
      resetProgress();
    }
  };

  if (!ready) {
    return (
      <div className="card p-6 text-center text-sm text-slate-500">Деректер жүктелуде…</div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white">
              <User className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-slate-900">Оқушы профилі</p>
              <p className="text-[11px] text-slate-500">Аты-жөні мен сыныбы дәптерге және сертификатқа қойылады.</p>
            </div>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[11.5px] font-bold text-slate-600">Аты-жөні</span>
              <input className="field" value={name} onChange={(event) => setName(event.target.value)} placeholder="Айя Нұрланқызы" />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11.5px] font-bold text-slate-600">Сыныбы</span>
              <input className="field" value={className} onChange={(event) => setClassName(event.target.value)} placeholder="7 «А»" />
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleSaveProfile} className="btn btn-primary !py-2 !text-[12px]">
              <Save className="h-3.5 w-3.5" /> Профильді сақтау
            </button>
            {saved && <span className="chip bg-emerald-100 text-emerald-800">Сақталды ✓</span>}
          </div>
          <p className="mt-3 rounded-lg bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-500">
            Деректер браузердің localStorage жадында сақталады. Серверлік режим: {serverSync === "saved" ? "соңғы дәптер жіберілді" : serverSync === "error" ? "жіберу мүмкін болмады" : "күтуде"}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
          {[
            { label: "Балл", value: points, icon: <Flame className="h-4 w-4" />, tone: "from-amber-400 to-orange-500" },
            { label: "Аяқталған жұмыс", value: `${completedWorks}/${total}`, icon: <CheckCircle2 className="h-4 w-4" />, tone: "from-teal-400 to-emerald-500" },
            { label: "Орташа тест", value: `${averageScore}%`, icon: <Target className="h-4 w-4" />, tone: "from-sky-400 to-blue-500" },
            { label: "Жетістік", value: `${achievements.filter((a) => a.unlocked).length}/5`, icon: <Trophy className="h-4 w-4" />, tone: "from-violet-400 to-fuchsia-500" },
          ].map((stat) => (
            <div key={stat.label} className="card p-3.5">
              <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${stat.tone} text-white`}>{stat.icon}</span>
              <p className="mt-2 text-xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[13px] font-bold text-slate-900">Оқу прогресі</p>
            <p className="text-[11.5px] text-slate-500">
              15 жұмыстың {completedWorks}-і толық аяқталды · {state.virtualVisits.length}/12 виртуалды модель зерттелді
            </p>
          </div>
          <span className="chip bg-teal-50 text-teal-800">{percent}%</span>
        </div>
        <ProgressBar value={percent} className="mt-2" />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" /> Аяқталған жұмыстар ({completed.length})
            </p>
            {completed.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-2.5 text-[11.5px] text-slate-500">Әзірге аяқталған жұмыс жоқ.</p>
            ) : (
              <ul className="space-y-1">
                {completed.map((work) => (
                  <li key={work.id}>
                    <Link href={workHref(work)} className="flex items-center justify-between gap-2 rounded-lg border border-emerald-100 bg-emerald-50/50 px-2.5 py-1.5 text-[11.5px] text-emerald-950 hover:border-emerald-300">
                      <span className="truncate">№{work.number}. {work.title}</span>
                      <span className="shrink-0 font-bold">+20</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-amber-700">
              <CircleDashed className="h-3.5 w-3.5" /> Аяқталмаған жұмыстар ({inProgress.length + notStarted.length})
            </p>
            <ul className="space-y-1">
              {inProgress.map((work) => (
                <li key={work.id}>
                  <Link href={workHref(work)} className="flex items-center justify-between gap-2 rounded-lg border border-amber-100 bg-amber-50/50 px-2.5 py-1.5 text-[11.5px] text-amber-950 hover:border-amber-300">
                    <span className="truncate">№{work.number}. {work.title}</span>
                    <span className="shrink-0 font-semibold">жалғастыру</span>
                  </Link>
                </li>
              ))}
              {notStarted.slice(0, 4).map((work) => (
                <li key={work.id}>
                  <Link href={workHref(work)} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11.5px] text-slate-600 hover:border-teal-300">
                    <span className="truncate">№{work.number}. {work.title}</span>
                    <span className="shrink-0 text-slate-400">бастау</span>
                  </Link>
                </li>
              ))}
              {notStarted.length > 4 && (
                <li className="px-2.5 text-[11px] text-slate-400">және тағы {notStarted.length - 4} жұмыс…</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <p className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
            <Award className="h-4 w-4 text-violet-600" /> Жетістіктер
          </p>
          <div className="mt-2.5 space-y-2">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-xl border p-2.5 ${
                  achievement.unlocked ? "border-teal-200 bg-teal-50/60" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`grid h-8 w-8 place-items-center rounded-lg ${achievement.unlocked ? "bg-gradient-to-br from-teal-400 to-violet-500 text-white" : "bg-slate-100 text-slate-400"}`}>
                    <ChemIcon name={achievement.icon} className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[12px] font-bold text-slate-800">{achievement.title}</p>
                    <p className="text-[10.5px] leading-snug text-slate-500">{achievement.description}</p>
                  </div>
                  <span className={`chip ${achievement.unlocked ? "bg-teal-100 text-teal-800" : "bg-slate-100 text-slate-500"}`}>
                    {achievement.unlocked ? "Ашылды" : achievement.metric}
                  </span>
                </div>
                <ProgressBar value={achievement.progress} className="mt-1.5 h-1.5" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 ${certificateReady ? "border-teal-300 bg-gradient-to-br from-teal-50 to-violet-50" : "border-slate-200 bg-white"}`}>
            <p className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
              <Trophy className="h-4 w-4 text-amber-500" /> Атаулы сертификат
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
              {certificateReady
                ? "Барлық 15 жұмыс аяқталды! Енді аты-жөніңіз жазылған оқу сертификатын ашып, басып шығара аласыз."
                : `Сертификат алу үшін тағы ${total - completedWorks} жұмысты толық аяқтау қажет. Қазір үлгі түрінде қарауға болады.`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/sertifikat" className="btn btn-primary !py-2 !text-[12px]">
                <Download className="h-3.5 w-3.5" /> Сертификатты ашу
              </Link>
              <Link href="/zertkhanalyq-zhumystar" className="btn btn-ghost !py-2 !text-[12px]">
                Жұмыстарға өту <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="card p-5">
            <p className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
              <BookOpen className="h-4 w-4 text-sky-600" /> Тест нәтижелері
            </p>
            {scored.length === 0 ? (
              <div className="mt-2">
                <EmptyState title="Тест нәтижелері жоқ" description="Білімді тексеру бөлімінде тапсырма орындаған соң нәтиже осында көрінеді." />
              </div>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {scored.map((work) => {
                  const score = state.scores[work.id];
                  const percentWork = Math.round((score.correct / Math.max(score.total, 1)) * 100);
                  return (
                    <li key={work.id} className="rounded-lg border border-slate-200 p-2">
                      <div className="flex items-center justify-between gap-2 text-[11.5px]">
                        <span className="truncate font-semibold text-slate-700">№{work.number}. {work.title}</span>
                        <span className={`shrink-0 font-bold ${percentWork >= 70 ? "text-emerald-700" : "text-amber-700"}`}>
                          {score.correct}/{score.total} ({percentWork}%)
                        </span>
                      </div>
                      <ProgressBar value={percentWork} className="mt-1 h-1" />
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <p className="max-w-2xl text-[11.5px] leading-relaxed text-slate-500">
              Локалдық режим: нәтижелер осы браузерде сақталады және басқа құрылғыға автоматты
              түрде көшпейді. Мұғалімге есеп беру үшін дәптердегі «Сақтау» түймесін басыңыз —
              жазба серверлік дерекқорға жіберіледі.
            </p>
          </div>
          <button type="button" onClick={handleReset} className="btn btn-soft !py-1.5 !text-[11.5px] !text-rose-700">
            <RotateCcw className="h-3.5 w-3.5" /> Прогресті тазарту
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
        <Sparkles className="h-3.5 w-3.5" /> Балдар: аяқталған дәптер +20, тапсырманың әр дұрыс жауабы +5, зерттелген модель +2.
      </div>
    </div>
  );
}
