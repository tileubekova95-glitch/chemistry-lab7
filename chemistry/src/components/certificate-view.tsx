"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ArrowLeft, Info, Printer, Sparkles } from "lucide-react";
import { allWorks } from "@/data/works";
import { useProgress } from "@/components/progress-provider";

export function CertificateView() {
  const { state, ready, completedWorks, points, averageScore, achievements } = useProgress();
  const total = allWorks.length;
  const complete = completedWorks >= total;
  const unlocked = achievements.filter((achievement) => achievement.unlocked);
  const name = state.profile.name.trim() || "Оқушының аты-жөні";
  const className = state.profile.className.trim() || "7-сынып";
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("kk-KZ", { day: "2-digit", month: "long", year: "numeric" }));
  }, []);

  return (
    <div className="container-x py-8">
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/menin-natizhelerim" className="btn btn-ghost !py-2 !text-[12.5px]">
          <ArrowLeft className="h-4 w-4" /> Нәтижелерге қайту
        </Link>
        <button type="button" onClick={() => window.print()} className="btn btn-primary !py-2 !text-[12.5px]">
          <Printer className="h-4 w-4" /> Басып шығару / PDF
        </button>
      </div>

      {!ready ? (
        <div className="card p-8 text-center text-sm text-slate-500">Деректер жүктелуде…</div>
      ) : (
        <>
          {!complete && (
            <div className="no-print mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              Бұл — сертификаттың үлгісі. Толық сертификат алу үшін барлық {total} жұмысты аяқтау
              қажет (қазір {completedWorks}/{total}). Үлгіде «ҮЛГІ» белгісі көрсетіледі.
            </div>
          )}

          <div className="print-area relative overflow-hidden rounded-3xl border-[10px] border-double border-teal-700/30 bg-white p-6 shadow-xl sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-200/30 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-violet-200/30 blur-2xl" />
            {!complete && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rotate-[-24deg] text-[64px] font-bold tracking-widest text-slate-900/5 sm:text-[110px]">
                  ҮЛГІ
                </span>
              </span>
            )}

            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-500 to-violet-600 text-white shadow-lg">
                <Award className="h-8 w-8" />
              </div>
              <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.28em] text-teal-700">
                ChemLab 7 · Виртуалды химия зертханасы
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900 sm:text-4xl">
                Оқу сертификаты
              </h1>
              <p className="mt-1 text-[12px] text-slate-500">7-сынып химиясы · зертханалық-практикалық курс</p>

              <p className="mt-8 text-[12px] uppercase tracking-wide text-slate-400">Осы сертификат</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-teal-800 sm:text-3xl">
                {name}
              </p>
              <p className="mt-1 text-[13px] font-semibold text-slate-600">{className}</p>

              <p className="mx-auto mt-6 max-w-xl text-[12.5px] leading-relaxed text-slate-600">
                «Химияны зертте, тәжірибені бақыла, жаңалық аш!» бағдарламасы бойынша 11 зертханалық
                және 4 практикалық жұмысты аяқтап, интерактивті тапсырмаларды орындағаны үшін берілді.
              </p>

              <div className="mx-auto mt-6 grid max-w-lg grid-cols-3 gap-2 text-center">
                {[
                  { label: "Аяқталған жұмыс", value: `${completedWorks}/${total}` },
                  { label: "Жалпы балл", value: String(points) },
                  { label: "Орташа тест", value: `${averageScore}%` },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                    <p className="text-base font-bold text-slate-900">{item.value}</p>
                    <p className="text-[9.5px] font-semibold uppercase tracking-wide text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-1.5">
                {unlocked.length ? (
                  unlocked.map((achievement) => (
                    <span key={achievement.id} className="chip bg-teal-50 text-teal-800">
                      <Sparkles className="h-3 w-3" /> {achievement.title}
                    </span>
                  ))
                ) : (
                  <span className="chip bg-slate-100 text-slate-500">Жетістіктер әзірге ашылмаған</span>
                )}
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 text-left sm:flex-row">
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-slate-400">Берілген күні</p>
                  <p className="text-[12.5px] font-semibold text-slate-700">{today}</p>
                </div>
                <div className="text-center">
                  <p className="font-[family-name:var(--font-display)] text-lg italic text-teal-800">ChemLab 7</p>
                  <p className="border-t border-slate-300 pt-1 text-[10.5px] text-slate-400">Платформа әкімшілігі</p>
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-slate-400">Мұғалім</p>
                  <p className="border-t border-slate-300 pt-1 text-[12px] text-slate-500">_______________</p>
                </div>
              </div>

              <p className="mt-6 text-[9.5px] leading-relaxed text-slate-400">
                Сертификат оқу жетістігін растайды және қауіпсіздік ережелерінің сақталуын
                куәландырмайды. Нақты химиялық тәжірибелер тек мұғалімнің басшылығымен жүргізіледі.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
