"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
  ShieldCheck,
  TriangleAlert,
  XCircle,
} from "lucide-react";
import { ppeItems, safetyNote, safetyQuiz, safetyRules, safetySigns } from "@/data/safety";
import { ChemIcon, ProgressBar } from "@/components/ui";

const toneStyles: Record<string, string> = {
  danger: "border-rose-200 bg-rose-50 text-rose-700",
  warn: "border-amber-200 bg-amber-50 text-amber-700",
  info: "border-sky-200 bg-sky-50 text-sky-700",
  ok: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function SafetyView() {
  const [openRule, setOpenRule] = useState<number | null>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const correct = safetyQuiz.filter((question) => answers[question.id] === String(question.answer)).length;
  const percent = Math.round((correct / safetyQuiz.length) * 100);

  return (
    <div className="space-y-10">
      <section>
        <div className="mb-4 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-100 text-rose-600">
            <ShieldCheck className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Қауіпсіздік белгілері</h2>
            <p className="text-[12px] text-slate-500">Белгілердің мағынасын білу — қауіптің алдын алудың бірінші қадамы.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {safetySigns.map((sign) => (
            <div key={sign.id} className={`rounded-2xl border p-3.5 ${toneStyles[sign.tone]}`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/80 shadow-sm">
                <ChemIcon name={sign.icon} className="h-5 w-5" />
              </span>
              <p className="mt-2 text-[12.5px] font-bold">{sign.title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed opacity-85">{sign.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
        <div className="card p-5">
          <h2 className="text-lg font-bold text-slate-900">Жеке қорғаныс құралдары</h2>
          <div className="mt-3 space-y-2">
            {ppeItems.map((item) => (
              <div key={item.name} className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-600">
                  <ChemIcon name={item.icon} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold text-slate-800">{item.name}</p>
                  <p className="text-[11.5px] leading-snug text-slate-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/khimiyalyq-quraldar" className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-teal-700 hover:underline">
            Құрал-жабдықтар каталогы <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-bold text-slate-900">Химия кабинетіндегі 10 негізгі ереже</h2>
          <p className="mt-1 text-[12px] text-slate-500">Ережені ашу үшін басыңыз. Нақты тәжірибе тек мұғаліммен орындалады.</p>
          <div className="mt-3 space-y-2">
            {safetyRules.map((rule, index) => {
              const isOpen = openRule === index;
              return (
                <div key={rule.title} className="overflow-hidden rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setOpenRule(isOpen ? null : index)}
                    className="flex w-full items-center gap-2.5 bg-white px-3 py-2.5 text-left hover:bg-slate-50"
                    aria-expanded={isOpen}
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-slate-900 text-[10px] font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="flex-1 text-[12.5px] font-semibold text-slate-800">{rule.title}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="animate-rise border-t border-slate-100 bg-slate-50/70 px-3 py-2.5 text-[12px] leading-relaxed text-slate-600">
                      <ChemIcon name={rule.icon} className="mb-1 h-4 w-4 text-teal-600" />
                      {rule.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="test" className="scroll-mt-24">
        <div className="rounded-2xl border border-teal-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600">Интерактивті тест</p>
              <h2 className="text-xl font-bold text-slate-900">Қауіпсіздік ережелері: 10 сұрақ</h2>
              <p className="mt-1 text-[12px] text-slate-500">Әр сұраққа бір жауап. Аяқтаған соң түсіндірме мен ұсыныс аласыз.</p>
            </div>
            <button type="button" onClick={() => { setAnswers({}); setChecked(false); }} className="btn btn-soft !py-2 !text-[12px]">
              <RotateCcw className="h-3.5 w-3.5" /> Қайта бастау
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {safetyQuiz.map((question, index) => (
              <div key={question.id} className="rounded-xl border border-slate-200 p-3">
                <p className="text-[12.5px] font-semibold text-slate-800">
                  <span className="mr-1.5 font-bold text-teal-600">{index + 1}.</span>
                  {question.prompt}
                </p>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[question.id] === String(optionIndex);
                    const isRight = checked && optionIndex === question.answer;
                    const isWrong = checked && selected && optionIndex !== question.answer;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [question.id]: String(optionIndex) }));
                          setChecked(false);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-[12px] transition ${
                          isRight
                            ? "border-emerald-400 bg-emerald-50 font-semibold text-emerald-900"
                            : isWrong
                              ? "border-rose-400 bg-rose-50 text-rose-900"
                              : selected
                                ? "border-teal-400 bg-teal-50 font-semibold text-teal-900"
                                : "border-slate-200 text-slate-600 hover:border-teal-300"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <p className="mt-1.5 text-[11.5px] text-slate-500">
                    <span className="font-bold text-slate-700">Түсіндірме: </span>
                    {question.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => setChecked(true)} className="btn btn-primary !py-2 !text-[13px]">
              <ShieldCheck className="h-4 w-4" /> Тестті тексеру
            </button>
            {checked && (
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div className="min-w-[160px] flex-1">
                  <div className="flex justify-between text-[11.5px] font-semibold text-slate-600">
                    <span>Дұрыс жауап: {correct}/{safetyQuiz.length}</span>
                    <span>{percent} %</span>
                  </div>
                  <ProgressBar value={percent} className="mt-1" />
                </div>
                <span
                  className={`chip ${
                    percent >= 80 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {percent >= 80 ? (
                    <><CheckCircle2 className="h-3.5 w-3.5" /> Тесттен өттіңіз</>
                  ) : (
                    <><XCircle className="h-3.5 w-3.5" /> Ережелерді қайталаңыз</>
                  )}
                </span>
              </div>
            )}
          </div>
          {checked && (
            <p className="mt-2 rounded-xl bg-slate-50 p-3 text-[12px] leading-relaxed text-slate-600">
              {percent >= 80
                ? "Тамаша! Ережелерді меңгердіңіз. Енді зертханалық жұмыс бетіндегі «Қауіпсіздік ережелерімен таныстым» белгісін қоюға болады."
                : "80 %-дан жоғары нәтижеге жету үшін ережелерді қайта оқып, тестті қайта орындаңыз. Қауіпсіздік — зерттеудің басты шарты."}
            </p>
          )}
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4">
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="text-[13px] font-bold text-amber-950">Маңызды мәлімдеме</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-amber-900/85">{safetyNote}</p>
        </div>
      </div>
    </div>
  );
}
