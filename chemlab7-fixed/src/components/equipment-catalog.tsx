"use client";

import { useMemo, useState } from "react";
import { Search, ShieldCheck, X } from "lucide-react";
import { equipmentDisclaimer, equipmentList } from "@/data/equipment";
import { ChemIcon } from "@/components/ui";

const accentMap: Record<string, string> = {
  teal: "from-teal-400 to-emerald-500",
  violet: "from-violet-500 to-fuchsia-500",
  blue: "from-sky-500 to-blue-600",
  cyan: "from-cyan-400 to-sky-500",
  emerald: "from-emerald-400 to-teal-500",
  rose: "from-rose-400 to-pink-500",
  amber: "from-amber-400 to-orange-500",
};

export function EquipmentCatalog() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      equipmentList.filter(
        (item) =>
          !query.trim() ||
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.purpose.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const active = equipmentList.find((item) => item.id === activeId) ?? null;

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="field !pl-9"
            placeholder="Құрал атауы бойынша іздеу…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Құрал-жабдықтарды іздеу"
          />
        </div>
        <span className="chip bg-slate-100 text-slate-600">{filtered.length} құрал</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className="card card-hover group p-4 text-left"
          >
            <span
              className={`grid h-16 w-full place-items-center rounded-xl bg-gradient-to-br ${
                accentMap[item.accent] ?? accentMap.teal
              } text-white`}
            >
              <ChemIcon name={item.icon} className="h-8 w-8" />
            </span>
            <p className="mt-3 text-[13.5px] font-bold text-slate-900 group-hover:text-teal-800">{item.name}</p>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-slate-500">{item.purpose}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-teal-700">
              Толық ақпарат →
            </span>
          </button>
        ))}
      </div>

      <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900">
        {equipmentDisclaimer}
      </p>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} туралы ақпарат`}
          onClick={() => setActiveId(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${
                    accentMap[active.accent] ?? accentMap.teal
                  } text-white`}
                >
                  <ChemIcon name={active.icon} className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-teal-600">Зертханалық құрал</p>
                  <h3 className="text-lg font-bold text-slate-900">{active.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Жабу"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Мақсаты</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-700">{active.purpose}</p>
              </div>
              <div className="rounded-xl bg-teal-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-teal-600">Жалпы мәлімет</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-teal-950">{active.facts}</p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-600">
                  <ShieldCheck className="h-3.5 w-3.5" /> Қауіпсіздік ережесі
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-rose-950">{active.safety}</p>
              </div>
            </div>

            <button type="button" onClick={() => setActiveId(null)} className="btn btn-dark mt-4 w-full !py-2 !text-[12.5px]">
              Түсінікті
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
