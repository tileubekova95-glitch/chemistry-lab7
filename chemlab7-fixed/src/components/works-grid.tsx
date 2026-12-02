"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Search, Sparkles, TriangleAlert } from "lucide-react";
import type { Work } from "@/lib/types";
import { accents, workHref } from "@/data/works";
import { useProgress } from "@/components/progress-provider";
import { ChemIcon, EmptyState } from "@/components/ui";

export function WorksGrid({ works }: { works: Work[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "done" | "open">("all");
  const { state } = useProgress();

  const filtered = useMemo(() => {
    return works.filter((work) => {
      const matchesQuery =
        !query.trim() ||
        work.title.toLowerCase().includes(query.toLowerCase()) ||
        work.short.toLowerCase().includes(query.toLowerCase());
      const done = Boolean(state.worksheets[work.id]?.completed);
      const matchesFilter = filter === "all" || (filter === "done" ? done : !done);
      return matchesQuery && matchesFilter;
    });
  }, [filter, query, state.worksheets, works]);

  const doneCount = works.filter((work) => state.worksheets[work.id]?.completed).length;

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="field !pl-9"
            placeholder="Жұмыс атауы бойынша іздеу…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Жұмыстарды іздеу"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: `Барлығы (${works.length})` },
            { id: "open", label: "Аяқталмаған" },
            { id: "done", label: `Аяқталды (${doneCount})` },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id as typeof filter)}
              className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                filter === option.id
                  ? "border-teal-400 bg-teal-50 text-teal-800"
                  : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Сәйкес жұмыс табылмады"
          description="Іздеу сөзін өзгертіп немесе сүзгіні «Барлығы» күйіне қайтарып көріңіз."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((work) => {
            const accent = accents(work.accent);
            const saved = state.worksheets[work.id];
            const score = state.scores[work.id];
            return (
              <Link
                key={work.id}
                href={workHref(work)}
                className={`card card-hover group flex flex-col overflow-hidden border-slate-200 ${accent.ring}`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent.chip}`} />
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className={`grid h-11 w-11 place-items-center rounded-xl ${accent.icon}`}>
                      <ChemIcon name={work.icon} className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <span className="chip bg-slate-100 text-slate-500">№{work.number}</span>
                      {saved?.completed && (
                        <span className="chip bg-emerald-100 text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" /> Аяқталды
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-3 text-[15px] font-bold leading-snug text-slate-900 transition group-hover:text-teal-800">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-slate-500">{work.short}</p>

                  {work.demoOnly && (
                    <p className="mt-2 inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-1 text-[10.5px] font-semibold text-rose-700">
                      <TriangleAlert className="h-3 w-3" /> Тек қауіпсіз көрсетім
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {work.duration}</span>
                    <span className="inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> {work.tasks.length} тапсырма</span>
                    {saved?.completed && <span className="text-teal-700">+20 балл</span>}
                    {score && <span className="text-violet-700">Тест: {score.correct}/{score.total}</span>}
                  </div>

                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-teal-700">
                    Жұмысты ашу <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
