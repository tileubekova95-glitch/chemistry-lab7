"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CheckCircle2,
  Download,
  Info,
  Plus,
  Printer,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  XCircle,
} from "lucide-react";
import type { Work } from "@/lib/types";
import { useProgress, type Worksheet } from "@/components/progress-provider";
import { ProgressBar } from "@/components/ui";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function defaultWorksheet(work: Work, name = "", className = ""): Worksheet {
  return {
    studentName: name,
    className,
    date: "",
    hypothesis: "",
    observation: "",
    result: "",
    conclusion: "",
    reflection: "",
    table: work.table.rows.map((row) => [...row]),
    chart: work.chart ? work.chart.prefill.map((point) => ({ ...point })) : [],
    safetyAck: false,
    completed: false,
  };
}

type Check = { label: string; ok: boolean; hint: string };

export function WorkWorksheet({ work }: { work: Work }) {
  const { state, ready, acknowledgeSafety, saveWorksheet, serverSync } = useProgress();
  const [data, setData] = useState<Worksheet>(() => defaultWorksheet(work));
  const [checks, setChecks] = useState<Check[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hydrated = useRef(false);

  const safetyAckDate = state.safetyAcks[work.id];

  useEffect(() => {
    if (!ready || hydrated.current) return;
    hydrated.current = true;
    const saved = state.worksheets[work.id];
    if (saved) {
      setData({
        ...defaultWorksheet(work, state.profile.name, state.profile.className),
        ...saved,
        date: saved.date || today(),
        table: saved.table?.length ? saved.table : defaultWorksheet(work).table,
        chart: saved.chart?.length ? saved.chart : defaultWorksheet(work).chart,
      });
    } else {
      setData({ ...defaultWorksheet(work, state.profile.name, state.profile.className), date: today() });
    }
  }, [ready, state.profile.className, state.profile.name, state.worksheets, work]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  const update = <K extends keyof Worksheet>(key: K, value: Worksheet[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    setData((prev) => {
      const table = prev.table.map((row) => [...row]);
      if (!table[rowIndex]) return prev;
      table[rowIndex][colIndex] = value;
      return { ...prev, table };
    });
  };

  const addRow = () => {
    setData((prev) => ({ ...prev, table: [...prev.table, work.table.columns.map(() => "")] }));
  };

  const removeRow = (index: number) => {
    setData((prev) => ({ ...prev, table: prev.table.filter((_, i) => i !== index) }));
  };

  const updateChartPoint = (index: number, key: "x" | "y", value: string) => {
    setData((prev) => {
      const chart = prev.chart.map((point, i) =>
        i === index ? { ...point, [key]: Number(value) || 0 } : point,
      );
      return { ...prev, chart };
    });
  };

  const chartSorted = useMemo(
    () => [...data.chart].sort((a, b) => a.x - b.x),
    [data.chart],
  );

  const plateau = useMemo(() => {
    if (!chartSorted.length) return null;
    const counts = new Map<number, number>();
    chartSorted.forEach((point) => counts.set(point.y, (counts.get(point.y) ?? 0) + 1));
    let bestValue = chartSorted[0].y;
    let bestCount = 0;
    counts.forEach((count, value) => {
      if (count > bestCount) {
        bestCount = count;
        bestValue = value;
      }
    });
    return bestCount >= 2 ? bestValue : null;
  }, [chartSorted]);

  const hasChart = Boolean(work.chart);

  const runCheck = () => {
    const result: Check[] = [
      {
        label: "Оқушының аты-жөні мен сыныбы толтырылды",
        ok: data.studentName.trim().length > 2 && data.className.trim().length > 0,
        hint: "Аты-жөнін және сыныбын жазыңыз — бұл дәптерді тексеруге қажет.",
      },
      {
        label: "Қауіпсіздік ережелерімен танысу белгіленді",
        ok: data.safetyAck || Boolean(safetyAckDate),
        hint: "Жұмысты бастамас бұрын «Қауіпсіздік ережелерімен таныстым» белгісін қойыңыз.",
      },
      {
        label: "Болжам тұжырымдалды",
        ok: data.hypothesis.trim().length >= 15,
        hint: "Болжамды «Егер … болса, онда …» құрылымымен 1–2 сөйлем етіп жазыңыз.",
      },
      {
        label: "Бақылау нәтижесі сипатталды",
        ok: data.observation.trim().length >= 25,
        hint: "Не көргеніңізді нақты белгілермен (түс, газ, тұнба, температура) жазыңыз.",
      },
      {
        label: "Нәтиже қорытылды",
        ok: data.result.trim().length >= 15,
        hint: "Кестедегі мәндерге сүйеніп, нәтижені бір-екі сөйлеммен түсіндіріңіз.",
      },
      {
        label: "Қорытынды мақсатпен байланысты",
        ok: data.conclusion.trim().length >= 25,
        hint: "Қорытындыда мақсатқа жеткеніңізді және себебін көрсетіңіз.",
      },
      {
        label: "Кесте толтырылды",
        ok: data.table.some((row) => row.some((cell) => cell.trim().length > 0)),
        hint: "Бақылау кестесіне өлшеу мәндерін немесе сипаттамаларды жазыңыз.",
      },
      {
        label: "Рефлексия жазылды",
        ok: data.reflection.trim().length >= 10,
        hint: "Нені үйренгеніңізді және нені әлі зерттегіңіз келетінін қысқаша жазыңыз.",
      },
    ];
    setChecks(result);
    const allOk = result.every((item) => item.ok);
    if (allOk) {
      const completed = { ...data, completed: true, safetyAck: true };
      setData(completed);
      saveWorksheet(work.id, work.title, completed);
      setToast("Барлық критерий орындалды! Жұмыс аяқталды деп белгіленді. +20 балл.");
    } else {
      saveWorksheet(work.id, work.title, { ...data, safetyAck: data.safetyAck || Boolean(safetyAckDate) });
      setToast("Дәптер сақталды. Төмендегі ұсыныстарды орындап, қайта тексеріңіз.");
    }
  };

  const handleSave = () => {
    const payload = { ...data, safetyAck: data.safetyAck || Boolean(safetyAckDate) };
    saveWorksheet(work.id, work.title, payload);
    setToast(
      payload.studentName && payload.className
        ? "Дәптер осы құрылғыға сақталды және мұғалім есебіне жіберілді."
        : "Дәптер сақталды. Аты-жөні мен сыныпты толтырсаңыз, мұғалім есебінде де көрінеді.",
    );
  };

  const handleReset = () => {
    const fresh = { ...defaultWorksheet(work, data.studentName, data.className), date: today() };
    setData({ ...fresh, safetyAck: Boolean(safetyAckDate) });
    setChecks(null);
    saveWorksheet(work.id, work.title, { ...fresh, safetyAck: Boolean(safetyAckDate) });
    setToast("Дәптер бастапқы күйге қайтарылды. Жаңа болжаммен қайта орындай аласыз.");
  };

  const handlePrint = () => {
    setToast("Басып шығару терезесі ашылды. А4 пішімі автоматты түрде таңдалады.");
    setTimeout(() => window.print(), 250);
  };

  const handlePdf = () => {
    setToast("PDF алу үшін ашылған терезеде «PDF ретінде сақтау» мәзірін таңдаңыз.");
    setTimeout(() => window.print(), 250);
  };

  const passed = checks?.filter((c) => c.ok).length ?? 0;
  const ackChecked = data.safetyAck || Boolean(safetyAckDate);

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 via-white to-teal-50 p-4">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">Электрондық жұмыс дәптері</p>
            <p className="mt-0.5 text-[12px] text-slate-500">
              Деректер осы құрылғыда (localStorage) сақталады. «Сақтау» түймесі мұғалім есебіне де жібереді.
            </p>
          </div>
        </div>
        <span className="chip bg-white text-slate-600 ring-1 ring-slate-200">
          {serverSync === "saving" && "Серверге жіберілуде…"}
          {serverSync === "saved" && "Серверге сақталды ✓"}
          {serverSync === "error" && "Серверге жіберу мүмкін болмады"}
          {serverSync === "idle" && "Локалдық режим"}
        </span>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/70 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 accent-teal-600"
            checked={ackChecked}
            disabled={Boolean(safetyAckDate)}
            onChange={(e) => {
              update("safetyAck", e.target.checked);
              if (e.target.checked) acknowledgeSafety(work.id);
            }}
          />
          <span>
            <span className="block text-sm font-bold text-amber-950">
              Қауіпсіздік ережелерімен таныстым <span className="text-rose-600">*</span>
            </span>
            <span className="mt-0.5 block text-[12.5px] leading-relaxed text-amber-900/80">
              Мен жұмыс басталмас бұрын қауіпсіздік ережелерімен танысып, нақты тәжірибені тек
              мұғалімнің басшылығымен және жабдықталған кабинетте орындайтынын түсіндім. Сайттағы
              модельдер қауіпсіз оқу визуализациялары болып табылады.
            </span>
            {safetyAckDate && (
              <span className="mt-1 block text-[11px] font-semibold text-emerald-700">
                Танысу белгіленді ✓
              </span>
            )}
          </span>
        </label>
      </div>

      {!ackChecked && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[12.5px] text-rose-800">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Дәптерді толтыру үшін алдымен қауіпсіздік ережелерімен танысу белгісін қою қажет.
        </div>
      )}

      <div className={`space-y-5 ${ackChecked ? "" : "pointer-events-none select-none opacity-55"}`}>
        <div className="print-area rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                №{work.number} · {work.kind === "lab" ? "Зертханалық жұмыс" : "Практикалық жұмыс"}
              </p>
              <h3 className="text-lg font-bold text-slate-900">{work.title}</h3>
            </div>
            <span className="hidden text-[11px] font-semibold text-slate-400 sm:block">ChemLab 7 · А4</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Оқушының аты-жөні">
              <input
                className="field"
                value={data.studentName}
                onChange={(e) => update("studentName", e.target.value)}
                placeholder="Мысалы: Айя Нұрланқызы"
              />
            </Field>
            <Field label="Сыныбы">
              <input
                className="field"
                value={data.className}
                onChange={(e) => update("className", e.target.value)}
                placeholder="7 «А»"
              />
            </Field>
            <Field label="Күні">
              <input
                type="date"
                className="field"
                value={data.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </Field>
          </div>

          <div className="mt-4 grid gap-3">
            <Field label="Болжам" hint="Тәжірибе нәтижесі қандай болады деп ойлайсыз?">
              <textarea
                className="field min-h-[74px]"
                value={data.hypothesis}
                onChange={(e) => update("hypothesis", e.target.value)}
                placeholder="Егер … болса, онда … болады, себебі …"
              />
            </Field>
            <Field label="Не байқадым?" hint="Көрген, естіген, өлшеген белгілеріңізді нақты жазыңыз.">
              <textarea
                className="field min-h-[88px]"
                value={data.observation}
                onChange={(e) => update("observation", e.target.value)}
                placeholder="Мысалы: ерітінді түсі өзгерді, газ көпіршіктері пайда болды…"
              />
            </Field>
            <Field label="Нәтиже" hint="Бақылау негізінде алынған тұжырым.">
              <textarea
                className="field min-h-[74px]"
                value={data.result}
                onChange={(e) => update("result", e.target.value)}
                placeholder="Нәтижені сандармен немесе нақты белгілермен сипаттаңыз."
              />
            </Field>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-bold text-slate-800">Интерактивті бақылау кестесі</p>
              <button type="button" onClick={addRow} className="no-print btn btn-soft !px-2.5 !py-1.5 !text-xs">
                <Plus className="h-3.5 w-3.5" /> Жол қосу
              </button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-[12.5px]">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                  <tr>
                    {work.table.columns.map((column) => (
                      <th key={column} className="whitespace-nowrap px-3 py-2 font-bold">
                        {column}
                      </th>
                    ))}
                    <th className="no-print px-2 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {data.table.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-t border-slate-100">
                      {work.table.columns.map((_, colIndex) => (
                        <td key={colIndex} className="p-1.5">
                          <input
                            className="w-full min-w-[92px] rounded-lg border border-transparent bg-slate-50/70 px-2 py-1.5 text-[12.5px] outline-none focus:border-teal-300 focus:bg-white"
                            value={row[colIndex] ?? ""}
                            onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                          />
                        </td>
                      ))}
                      <td className="no-print px-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow(rowIndex)}
                          className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          aria-label="Жолды жою"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {hasChart && (
            <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">{work.chart?.title}</p>
                  <p className="text-[11.5px] text-slate-500">
                    Уақыт пен температура мәндерін өзгертіңіз — график автоматты түрде құрылады.
                  </p>
                </div>
                <button
                  type="button"
                  className="no-print btn btn-soft !px-2.5 !py-1.5 !text-xs"
                  onClick={() => update("chart", work.chart?.prefill.map((p) => ({ ...p })) ?? [])}
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Үлгі деректер
                </button>
              </div>

              <div className="mt-3 h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartSorted} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                    <defs>
                      <linearGradient id={`chart-${work.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#cbd5e1" />
                    <XAxis
                      dataKey="x"
                      tick={{ fontSize: 11, fill: "#64748b" }}
                      label={{ value: work.chart?.xLabel, position: "insideBottom", offset: -2, fontSize: 11, fill: "#64748b" }}
                    />
                    <YAxis tick={{ fontSize: 11, fill: "#64748b" }} width={44} />
                    <Tooltip
                      formatter={(value) => [`${String(value)}`, work.chart?.yLabel ?? ""]}
                      labelFormatter={(label) => `${work.chart?.xLabel}: ${String(label)}`}
                    />
                    <Area
                      type="monotone"
                      dataKey="y"
                      stroke="#0284c7"
                      strokeWidth={2.6}
                      fill={`url(#chart-${work.id})`}
                      dot={{ r: 3, fill: "#0ea5e9" }}
                      activeDot={{ r: 5 }}
                      isAnimationActive
                    />
                    {plateau !== null && (
                      <ReferenceDot
                        x={chartSorted.find((p) => p.y === plateau)?.x ?? 0}
                        y={plateau}
                        r={5}
                        fill="#7c3aed"
                        stroke="#fff"
                        strokeWidth={2}
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="no-print mt-2 grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {data.chart.map((point, index) => (
                  <div key={index} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5 ring-1 ring-slate-200">
                    <span className="text-[10px] font-bold text-slate-400">#{index + 1}</span>
                    <input
                      type="number"
                      className="w-full rounded border border-slate-200 px-1.5 py-1 text-[11.5px]"
                      value={point.x}
                      aria-label="Уақыт"
                      onChange={(e) => updateChartPoint(index, "x", e.target.value)}
                    />
                    <input
                      type="number"
                      className="w-full rounded border border-slate-200 px-1.5 py-1 text-[11.5px]"
                      value={point.y}
                      aria-label="Температура"
                      onChange={(e) => updateChartPoint(index, "y", e.target.value)}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-slate-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" />
                {work.chart?.note}
                {plateau !== null && (
                  <span className="font-semibold text-violet-700">
                    {" "}Графиктегі байқалған тұрақты мән: {plateau}.
                  </span>
                )}
              </p>
            </div>
          )}

          <div className="mt-4 grid gap-3">
            <Field label="Қорытынды" hint="Мақсатқа жеткеніңізді дәлелдеңіз.">
              <textarea
                className="field min-h-[84px]"
                value={data.conclusion}
                onChange={(e) => update("conclusion", e.target.value)}
                placeholder="Осы жұмыста … анықталды, себебі …"
              />
            </Field>
            <Field label="Рефлексия" hint="Нені үйрендіңіз? Не қиын болды? Не зерттегіңіз келеді?">
              <textarea
                className="field min-h-[64px]"
                value={data.reflection}
                onChange={(e) => update("reflection", e.target.value)}
                placeholder="Бүгін мен … түсіндім. Келесіде … зерттегім келеді."
              />
            </Field>
          </div>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          <button type="button" onClick={handleSave} className="btn btn-primary">
            <Save className="h-4 w-4" /> Сақтау
          </button>
          <button type="button" onClick={runCheck} className="btn btn-dark">
            <CheckCircle2 className="h-4 w-4" /> Жауапты тексеру
          </button>
          <button type="button" onClick={handleReset} className="btn btn-soft">
            <RotateCcw className="h-4 w-4" /> Қайта орындау
          </button>
          <button type="button" onClick={handlePdf} className="btn btn-ghost">
            <Download className="h-4 w-4" /> PDF жүктеу
          </button>
          <button type="button" onClick={handlePrint} className="btn btn-ghost">
            <Printer className="h-4 w-4" /> Басып шығару
          </button>
        </div>

        {toast && (
          <div className="no-print animate-rise rounded-xl border border-teal-200 bg-teal-50 p-3 text-[12.5px] font-medium text-teal-900">
            {toast}
          </div>
        )}

        {checks && (
          <div className="no-print rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900">
                Тексеру нәтижесі: {passed}/{checks.length} критерий
              </p>
              <span
                className={`chip ${
                  passed === checks.length ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                }`}
              >
                {passed === checks.length ? "Жұмыс аяқталды" : "Толықтыру қажет"}
              </span>
            </div>
            <ProgressBar value={(passed / checks.length) * 100} />
            <ul className="mt-3 space-y-2">
              {checks.map((check) => (
                <li key={check.label} className="flex items-start gap-2 text-[12.5px]">
                  {check.ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  )}
                  <span>
                    <span className={check.ok ? "font-semibold text-slate-700" : "font-semibold text-slate-800"}>
                      {check.label}
                    </span>
                    {!check.ok && <span className="mt-0.5 block text-slate-500">{check.hint}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[12.5px] font-bold text-slate-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] leading-relaxed text-slate-400">{hint}</span>}
    </label>
  );
}
