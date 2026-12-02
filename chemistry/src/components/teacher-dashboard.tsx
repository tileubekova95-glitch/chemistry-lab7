"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Download,
  FileSpreadsheet,
  Info,
  Loader2,
  Plus,
  Printer,
  Save,
  Search,
  Trash2,
  UserCheck2,
  X,
} from "lucide-react";
import { allWorks, workHref } from "@/data/works";
import { EmptyState, ProgressBar } from "@/components/ui";

export type SubmissionItem = {
  id: number;
  studentName: string;
  className: string;
  workId: string;
  workTitle: string;
  kind: string;
  completed: boolean;
  updatedAt: string;
};

export type TaskItem = {
  id: number;
  workId: string;
  level: string;
  prompt: string;
  answer: string;
  explanation: string;
  createdAt: string;
};

const emptyForm = { workId: "all", level: "A", prompt: "", answer: "", explanation: "" };

export function TeacherDashboard({
  initialSubmissions,
  initialTasks,
  dbError,
}: {
  initialSubmissions: SubmissionItem[];
  initialTasks: TaskItem[];
  dbError: string | null;
}) {
  const [submissions] = useState(initialSubmissions);
  const [tasks, setTasks] = useState(initialTasks);
  const [taskFilter, setTaskFilter] = useState("");
  const [search, setSearch] = useState("");
  const [workFilter, setWorkFilter] = useState("all");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(dbError);

  const filteredSubmissions = useMemo(
    () =>
      submissions.filter((row) => {
        const matchesWork = workFilter === "all" || row.workId === workFilter;
        const matchesSearch =
          !search.trim() ||
          row.studentName.toLowerCase().includes(search.toLowerCase()) ||
          row.className.toLowerCase().includes(search.toLowerCase());
        return matchesWork && matchesSearch;
      }),
    [search, submissions, workFilter],
  );

  const students = new Set(submissions.map((row) => `${row.studentName}|${row.className}`));
  const completed = submissions.filter((row) => row.completed).length;
  const classes = new Set(submissions.map((row) => row.className));

  const exportCsv = () => {
    const header = ["Оқушы", "Сынып", "Жұмыс", "Түрі", "Мәртебесі", "Соңғы сақтау"];
    const rows = filteredSubmissions.map((row) => [
      row.studentName,
      row.className,
      row.workTitle,
      row.kind === "lab" ? "Зертханалық" : "Практикалық",
      row.completed ? "Аяқталды" : "Аяқталмаған",
      new Date(row.updatedAt).toLocaleString("kk-KZ"),
    ]);
    const csv = [header, ...rows].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "chemlab7-esepter.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const submitTask = async () => {
    if (form.prompt.trim().length < 5) {
      setMessage("Тапсырма мәтіні кемінде 5 таңбадан тұруы керек.");
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/tasks", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { ...form, id: editingId } : form),
      });
      const data = (await response.json()) as { ok?: boolean; task?: TaskItem; error?: string };
      if (!response.ok || !data.ok || !data.task) {
        setMessage(data.error ?? "Сақтау мүмкін болмады.");
        return;
      }
      setTasks((prev) =>
        editingId ? prev.map((task) => (task.id === editingId ? data.task! : task)) : [data.task!, ...prev],
      );
      setMessage(editingId ? "Тапсырма жаңартылды." : "Тапсырма қосылды.");
      setForm(emptyForm);
      setEditingId(null);
      setError(null);
    } catch {
      setMessage("Желі қатесі. Дерекқор қосылымын тексеріңіз.");
    } finally {
      setBusy(false);
    }
  };

  const deleteTask = async (id: number) => {
    setBusy(true);
    try {
      const response = await fetch(`/api/tasks?id=${id}`, { method: "DELETE" });
      if (response.ok) {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        setMessage("Тапсырма жойылды.");
      } else {
        setMessage("Жою мүмкін болмады.");
      }
    } catch {
      setMessage("Желі қатесі.");
    } finally {
      setBusy(false);
    }
  };

  const filteredTasks = tasks.filter(
    (task) => !taskFilter || task.workId === taskFilter || task.workId === "all",
  );

  return (
    <div className="space-y-5">
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          {error} Локалдық режимде оқушы нәтижелері тек оның құрылғысында қалады және мұғалімге
          автоматты түрде көрінбейді. Бұл бөлімде фиктивті статистика көрсетілмейді.
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Сақталған дәптер", value: submissions.length, icon: <FileSpreadsheet className="h-4 w-4" />, tone: "from-teal-400 to-emerald-500" },
          { label: "Оқушы", value: students.size, icon: <UserCheck2 className="h-4 w-4" />, tone: "from-sky-400 to-blue-500" },
          { label: "Аяқталған жұмыс", value: completed, icon: <Save className="h-4 w-4" />, tone: "from-violet-400 to-fuchsia-500" },
          { label: "Сынып", value: classes.size, icon: <Search className="h-4 w-4" />, tone: "from-amber-400 to-orange-500" },
        ].map((stat) => (
          <div key={stat.label} className="card p-3.5">
            <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${stat.tone} text-white`}>{stat.icon}</span>
            <p className="mt-2 text-xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 p-3.5">
          <div>
            <p className="text-[13px] font-bold text-slate-900">Оқушы дәптерлерінен түскен есептер</p>
            <p className="text-[11px] text-slate-500">Тек «Сақтау» басылған жазбалар көрсетіледі. Деректер нақты.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={exportCsv} className="btn btn-soft !py-1.5 !text-[11.5px]" disabled={!filteredSubmissions.length}>
              <Download className="h-3.5 w-3.5" /> CSV экспорт
            </button>
            <button type="button" onClick={() => window.print()} className="btn btn-ghost !py-1.5 !text-[11.5px]">
              <Printer className="h-3.5 w-3.5" /> Есепті басып шығару
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 p-3">
          <div className="relative min-w-[180px] flex-1">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              className="field !py-1.5 !pl-8 !text-[12px]"
              placeholder="Оқушы немесе сынып…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select className="field !w-auto !py-1.5 !text-[12px]" value={workFilter} onChange={(event) => setWorkFilter(event.target.value)}>
            <option value="all">Барлық жұмыстар</option>
            {allWorks.map((work) => (
              <option key={work.id} value={work.id}>№{work.number}. {work.title}</option>
            ))}
          </select>
        </div>

        {filteredSubmissions.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title="Әзірге сақталған дәптер жоқ"
              description="Оқушы жұмыс бетінде аты-жөнін, сыныбын жазып, «Сақтау» түймесін басқанда жазба осында пайда болады. Жүйе бос кестені жалған деректермен толтырмайды."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-[12px]">
              <thead className="bg-white text-[10.5px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-bold">Оқушы</th>
                  <th className="px-3 py-2 font-bold">Сынып</th>
                  <th className="px-3 py-2 font-bold">Жұмыс</th>
                  <th className="px-3 py-2 font-bold">Мәртебесі</th>
                  <th className="px-3 py-2 font-bold">Жаңартылды</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((row) => (
                  <tr key={row.id} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-semibold text-slate-800">{row.studentName}</td>
                    <td className="px-3 py-2 text-slate-600">{row.className}</td>
                    <td className="px-3 py-2 text-slate-600">{row.workTitle}</td>
                    <td className="px-3 py-2">
                      <span className={`chip ${row.completed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                        {row.completed ? "Аяқталды" : "Орындалуда"}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-slate-500">{new Date(row.updatedAt).toLocaleString("kk-KZ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
        <div className="card p-4">
          <p className="text-[13px] font-bold text-slate-900">
            {editingId ? "Тапсырманы өңдеу" : "Авторлық тапсырма қосу"}
          </p>
          <p className="text-[11.5px] text-slate-500">Қосылған тапсырмалар «Білімді тексеру» бөлімінде көрінеді.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[11px] font-bold text-slate-600">Жұмыс</span>
              <select className="field !py-1.5 !text-[12px]" value={form.workId} onChange={(event) => setForm({ ...form, workId: event.target.value })}>
                <option value="all">Барлық жұмыстарға ортақ</option>
                {allWorks.map((work) => (
                  <option key={work.id} value={work.id}>№{work.number}. {work.title}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold text-slate-600">Деңгей</span>
              <select className="field !py-1.5 !text-[12px]" value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })}>
                <option value="A">А — білу</option>
                <option value="B">В — қолдану</option>
                <option value="C">С — талдау</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold text-slate-600">Жауап (қысқа)</span>
              <input className="field !py-1.5 !text-[12px]" value={form.answer} onChange={(event) => setForm({ ...form, answer: event.target.value })} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[11px] font-bold text-slate-600">Тапсырма мәтіні</span>
              <textarea className="field min-h-[64px] !text-[12px]" value={form.prompt} onChange={(event) => setForm({ ...form, prompt: event.target.value })} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[11px] font-bold text-slate-600">Түсіндірме</span>
              <textarea className="field min-h-[54px] !text-[12px]" value={form.explanation} onChange={(event) => setForm({ ...form, explanation: event.target.value })} />
            </label>
          </div>
          {message && <p className="mt-2 rounded-lg bg-slate-50 p-2 text-[11.5px] text-slate-600">{message}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => void submitTask()} className="btn btn-primary !py-2 !text-[12px]" disabled={busy}>
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : editingId ? <Save className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {editingId ? "Жаңарту" : "Қосу"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="btn btn-soft !py-2 !text-[12px]"
              >
                <X className="h-3.5 w-3.5" /> Болдырмау
              </button>
            )}
          </div>
        </div>

        <div className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-bold text-slate-900">Авторлық тапсырмалар ({tasks.length})</p>
            <select className="field !w-auto !py-1 !text-[11px]" value={taskFilter} onChange={(event) => setTaskFilter(event.target.value)}>
              <option value="">Барлық жұмыс</option>
              {allWorks.map((work) => (
                <option key={work.id} value={work.id}>№{work.number}</option>
              ))}
            </select>
          </div>
          {filteredTasks.length === 0 ? (
            <p className="mt-3 rounded-lg bg-slate-50 p-2.5 text-[11.5px] text-slate-500">
              Тапсырма қосылмаған. Сол жақтағы форманы толтырып, «Қосу» түймесін басыңыз.
            </p>
          ) : (
            <ul className="mt-2 max-h-[320px] space-y-1.5 overflow-y-auto">
              {filteredTasks.map((task) => (
                <li key={task.id} className="rounded-lg border border-slate-200 p-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[11.5px] font-semibold text-slate-700">{task.prompt}</p>
                    <span className="chip bg-violet-100 text-violet-800">{task.level}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10.5px] text-slate-400">{task.workId === "all" ? "Барлық жұмыс" : allWorks.find((w) => w.id === task.workId)?.title ?? task.workId}</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(task.id);
                          setForm({ workId: task.workId, level: task.level, prompt: task.prompt, answer: task.answer, explanation: task.explanation });
                        }}
                        className="rounded px-1.5 py-0.5 text-[10.5px] font-bold text-teal-700 hover:bg-teal-50"
                      >
                        Өңдеу
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteTask(task.id)}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Тапсырманы жою"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card p-4">
        <p className="text-[13px] font-bold text-slate-900">Оқу материалдары, дескрипторлар және жұмыс парақтары</p>
        <p className="text-[11.5px] text-slate-500">Жұмысты ашып, дәптерді А4 форматында басып шығаруға болады. Дескрипторлар әр жұмыстың бетінде.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {allWorks.map((work) => (
            <div key={work.id} className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11.5px] font-bold leading-snug text-slate-800">№{work.number}. {work.title}</p>
                <span className="chip bg-slate-100 text-slate-500">{work.kind === "lab" ? "З" : "П"}</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">{work.descriptors.length} дескриптор</span>
                <Link href={workHref(work)} className="text-[10.5px] font-bold text-teal-700 hover:underline">
                  Ашу →
                </Link>
              </div>
              <ProgressBar value={work.tasks.length * 16} className="mt-1.5 h-1" barClassName="from-teal-400 to-sky-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
