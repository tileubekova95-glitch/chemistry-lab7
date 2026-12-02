"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { equipmentList } from "@/data/equipment";
import { ChemIcon, ProgressBar } from "@/components/ui";

export function EquipmentQuiz() {
  const questions = useMemo(() => {
    const picks = ["synauyq", "kolba", "olsheuish-tsilindr", "quigy", "shtativ", "spirtzham", "suzgi-qagaz", "karlen-tabaqsha"];
    return picks
      .map((id) => equipmentList.find((item) => item.id === id))
      .filter((item): item is (typeof equipmentList)[number] => Boolean(item))
      .map((item) => {
        const distractors = equipmentList
          .filter((other) => other.id !== item.id)
          .slice(0, 3)
          .map((other) => other.name);
        const options = [...distractors, item.name].sort((a, b) => a.localeCompare(b, "kk"));
        return { item, options };
      });
  }, []);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const choose = (option: string) => {
    if (selected) return;
    setSelected(option);
    if (option === current.item.name) setScore((value) => value + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="rounded-2xl border border-teal-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600">Интерактивті тапсырма</p>
          <h2 className="text-lg font-bold text-slate-900">Құралды суреті мен мақсаты бойынша таныңыз</h2>
          <p className="text-[12px] text-slate-500">8 сұрақ · жауаптан кейін түсіндірме беріледі · авторлық материал</p>
        </div>
        <span className="chip bg-teal-50 text-teal-800">
          <Trophy className="h-3.5 w-3.5" /> {score} / {questions.length}
        </span>
      </div>

      {finished ? (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[13px] font-bold text-slate-900">
            Нәтиже: {score}/{questions.length} ({Math.round((score / questions.length) * 100)} %)
          </p>
          <ProgressBar value={(score / questions.length) * 100} className="mt-2" />
          <p className="mt-2 text-[12px] leading-relaxed text-slate-600">
            {score === questions.length
              ? "Керемет! Барлық құралды дұрыс таныдыңыз. Каталогтағы қауіпсіздік ережелерін де есте сақтаңыз."
              : "Каталогтағы карточкаларды ашып, құралдардың мақсаты мен қауіпсіздік ережелерін қайталап, тестті қайта орындаңыз."}
          </p>
          <button type="button" onClick={restart} className="btn btn-primary mt-3 !py-2 !text-[12px]">
            <RotateCcw className="h-3.5 w-3.5" /> Қайта орындау
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr]">
          <div className="rounded-xl bg-gradient-to-br from-slate-900 to-teal-900 p-3 text-center text-white">
            <div className="mx-auto grid h-24 w-full place-items-center rounded-lg bg-white/10">
              <ChemIcon name={current.item.icon} className="h-12 w-12 text-teal-200" />
            </div>
            <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-wide text-teal-300">
              Сұрақ {index + 1} / {questions.length}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-300">{current.item.purpose}</p>
          </div>
          <div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {current.options.map((option) => {
                const isRight = option === current.item.name;
                const state = selected
                  ? isRight
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900 font-bold"
                    : option === selected
                      ? "border-rose-400 bg-rose-50 text-rose-900"
                      : "border-slate-200 text-slate-500"
                  : "border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-teal-50/40";
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(option)}
                    className={`rounded-lg border px-2.5 py-2 text-left text-[12px] transition ${state}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {selected && (
              <div className="mt-2 rounded-lg bg-slate-50 p-2.5">
                <p className={`flex items-center gap-1.5 text-[12px] font-bold ${selected === current.item.name ? "text-emerald-700" : "text-rose-700"}`}>
                  {selected === current.item.name ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                  {selected === current.item.name ? "Дұрыс!" : `Дұрыс жауап: ${current.item.name}`}
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">{current.item.safety}</p>
                <button type="button" onClick={next} className="btn btn-dark mt-2 !py-1.5 !text-[11.5px]">
                  {index + 1 >= questions.length ? "Нәтижені көру" : "Келесі сұрақ"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
