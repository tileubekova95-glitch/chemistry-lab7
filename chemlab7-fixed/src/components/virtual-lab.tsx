"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Beaker,
  CheckCircle2,
  CircleHelp,
  Droplets,
  Flame,
  FlaskConical,
  Gauge,
  HeartPulse,
  Info,
  RotateCcw,
  Snowflake,
  Sparkles,
  Thermometer,
  Wind,
  XCircle,
} from "lucide-react";
import { useProgress } from "@/components/progress-provider";
import { ChemIcon } from "@/components/ui";

type ModelId =
  | "mixture"
  | "filtration"
  | "signs"
  | "particles"
  | "cooling"
  | "heating"
  | "combustion"
  | "indicators"
  | "neutralization"
  | "products"
  | "respiration"
  | "nutrients";

const models: { id: ModelId; title: string; subtitle: string; icon: string; tag: string }[] = [
  { id: "mixture", title: "Таза зат пен қоспаны салыстыру", subtitle: "Бөлшектер құрамы мен қасиеттерін салыстыру", icon: "flask", tag: "1–2 жұмыс" },
  { id: "filtration", title: "Сүзу принципі", subtitle: "Гетерогенді қоспаны бөлу моделі", icon: "filter", tag: "2 жұмыс" },
  { id: "signs", title: "Физикалық және химиялық белгілер", subtitle: "Құбылыстарды дұрыс жіктеу", icon: "sparkles", tag: "3 жұмыс" },
  { id: "particles", title: "Бөлшектер қозғалысы", subtitle: "Қыздыру мен салқындату әсері", icon: "atom", tag: "4–5 жұмыс" },
  { id: "cooling", title: "Парафиннің салқындау графигі", subtitle: "Қатаю аймағын анықтау", icon: "thermometer", tag: "4 жұмыс" },
  { id: "heating", title: "Судың қыздыру графигі", subtitle: "Қайнау температурасы және қысым", icon: "droplets", tag: "5 жұмыс" },
  { id: "combustion", title: "Оттегінің жанудағы рөлі", subtitle: "Қауіпсіз оқу симуляциясы", icon: "flame", tag: "6, П2" },
  { id: "indicators", title: "Индикаторлар кестесі", subtitle: "Орта мен түс байланысы", icon: "droplets", tag: "7 жұмыс" },
  { id: "neutralization", title: "Бейтараптану моделі", subtitle: "H⁺ + OH⁻ → H₂O иондық көрінісі", icon: "scale", tag: "8 жұмыс" },
  { id: "products", title: "Реакция өнімдерін талдау", subtitle: "Өнімдерді сапалық сынақпен сәйкестендіру", icon: "bubbles", tag: "9–10 жұмыс" },
  { id: "respiration", title: "Тыныс алу моделі", subtitle: "Газ алмасу және әктас суы", icon: "lungs", tag: "11 жұмыс" },
  { id: "nutrients", title: "Қоректік заттарды жіктеу", subtitle: "Тағам құрамын талдау", icon: "microscope", tag: "П4" },
];

export function VirtualLab() {
  const [active, setActive] = useState<ModelId>("mixture");
  const { markVirtualVisit, state } = useProgress();

  const open = (id: ModelId) => {
    setActive(id);
    markVirtualVisit(id);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
      <aside className="no-print lg:sticky lg:top-[92px] lg:self-start">
        <div className="mb-3 rounded-xl border border-teal-200 bg-teal-50/70 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wide text-teal-700">Зерттелген модельдер</p>
          <p className="mt-0.5 text-lg font-bold text-teal-900">
            {state.virtualVisits.length} / {models.length}
          </p>
          <p className="text-[11px] text-teal-700/80">Әр модельді ашып зерттегеніңіз есепке алынады (+2 балл).</p>
        </div>
        <div className="max-h-[62vh] space-y-1.5 overflow-y-auto pr-1">
          {models.map((model) => {
            const isActive = active === model.id;
            const visited = state.virtualVisits.includes(model.id);
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => open(model.id)}
                className={`w-full rounded-xl border p-2.5 text-left transition ${
                  isActive
                    ? "border-teal-400 bg-teal-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/40"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                      isActive ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChemIcon name={model.icon} className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className={`text-[12px] font-bold leading-snug ${isActive ? "text-teal-900" : "text-slate-700"}`}>
                      {model.title}
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-slate-500">{model.subtitle}</p>
                  </div>
                  {visited && <CheckCircle2 className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600">Виртуалды модель</p>
              <h3 className="text-lg font-bold text-slate-900">{models.find((m) => m.id === active)?.title}</h3>
            </div>
            <span className="chip bg-slate-100 text-slate-600">
              <Info className="h-3 w-3" /> Оқу мақсатындағы қауіпсіз визуализация
            </span>
          </div>
        </div>

        {active === "mixture" && <MixtureModel />}
        {active === "filtration" && <FiltrationModel />}
        {active === "signs" && <SignsModel />}
        {active === "particles" && <ParticleModel />}
        {active === "cooling" && <CoolingModel />}
        {active === "heating" && <HeatingModel />}
        {active === "combustion" && <CombustionModel />}
        {active === "indicators" && <IndicatorsModel />}
        {active === "neutralization" && <NeutralizationModel />}
        {active === "products" && <ProductsModel />}
        {active === "respiration" && <RespirationModel />}
        {active === "nutrients" && <NutrientsModel />}
      </div>
    </div>
  );
}

function Panel({ title, children, footer }: { title: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <p className="mb-3 text-[13px] font-bold text-slate-800">{title}</p>
      {children}
      {footer && <div className="mt-3 rounded-xl bg-slate-50 p-3 text-[12px] leading-relaxed text-slate-600">{footer}</div>}
    </div>
  );
}

function MixtureModel() {
  const options = [
    { id: "pure", title: "Таза зат (дистилденген су)", particles: 36, same: true, note: "Барлық бөлшек бірдей — тек су молекулалары. Құрамы тұрақты." },
    { id: "mix", title: "Гетерогенді қоспа (су + құм)", particles: 36, same: false, note: "Әртүрлі бөлшектер жеке көрінеді, сүзумен бөлінеді." },
    { id: "solution", title: "Гомогенді қоспа (тұз ерітіндісі)", particles: 36, same: true, note: "Сырттай біртекті, бірақ екі зат бар; буландырумен бөлінеді." },
    { id: "compound", title: "Химиялық қосылыс (FeS)", particles: 36, same: true, note: "Жаңа қасиеттері бар біртұтас зат; физикалық әдіспен бөлінбейді." },
  ];
  const [selected, setSelected] = useState(options[1]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setSelected(option)}
            className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition ${
              selected.id === option.id
                ? "border-teal-400 bg-teal-50 text-teal-900"
                : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
            }`}
          >
            {option.title}
          </button>
        ))}
      </div>
      <Panel
        title={selected.title}
        footer={selected.note}
      >
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4">
          <div className="grid grid-cols-9 gap-2 sm:grid-cols-12">
            {Array.from({ length: selected.particles }).map((_, index) => {
              const isImpurity = !selected.same && index % 5 === 0;
              return (
                <span
                  key={index}
                  className={`h-5 w-5 rounded-full ${
                    selected.id === "compound"
                      ? "bg-gradient-to-br from-slate-400 to-slate-600"
                      : isImpurity
                        ? "bg-gradient-to-br from-amber-300 to-orange-500"
                        : "bg-gradient-to-br from-cyan-300 to-teal-500"
                  } ${index % 3 === 0 ? "animate-float-fast" : ""}`}
                  style={{ animationDelay: `${(index % 7) * 0.25}s` }}
                />
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[10.5px] text-slate-300">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-teal-400" /> негізгі зат</span>
            {!selected.same && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> қоспа бөлшегі</span>}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function FiltrationModel() {
  const [filter, setFilter] = useState(true);
  const [poured, setPoured] = useState(false);
  return (
    <Panel
      title="Сүзу моделі: сүзгі қағаз бар ма, жоқ па?"
      footer={
        filter
          ? "Сүзгі қағаз ерімейтін бөлшектерді ұстап қалады. Сүзінді мөлдір, тұнба сүзгіде қалады. Бұл — физикалық бөлу әдісі."
          : "Сүзгісіз қоспа тұтас өтеді: ерімейтін бөлшектер сүзіндіде қалады, бөлу болмайды."
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setFilter((value) => !value)}
          className={`btn !py-2 !text-[12.5px] ${filter ? "btn-primary" : "btn-soft"}`}
        >
          <FlaskConical className="h-4 w-4" /> Сүзгі қағаз: {filter ? "бар" : "жоқ"}
        </button>
        <button type="button" onClick={() => setPoured((value) => !value)} className="btn btn-dark !py-2 !text-[12.5px]">
          <Droplets className="h-4 w-4" /> {poured ? "Қайта бастау" : "Қоспаны құю"}
        </button>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-900 p-3 text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-400">Бастапқы қоспа</p>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: 14 }).map((_, index) => (
              <span key={index} className={`h-3.5 w-3.5 rounded-full ${index % 4 === 0 ? "bg-amber-400" : "bg-cyan-400"}`} />
            ))}
          </div>
          <p className="mt-2 text-[10.5px] text-slate-400">су + ерімейтін құм</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">Құйғы + сүзгі</p>
          <svg viewBox="0 0 100 90" className="mx-auto mt-2 h-20 w-20">
            <path d="M18 10h64L56 48v28H44V48Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            {filter && <path d="M22 14h56L54 42H46Z" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />}
            <circle cx="50" cy="36" r="3" fill="#0ea5e9" opacity={poured ? 1 : 0.25} className={poured ? "animate-bounce" : ""} />
            <circle cx="50" cy="66" r="2.5" fill="#0ea5e9" opacity={poured ? 1 : 0.15} />
          </svg>
          <p className="mt-1 text-[10.5px] text-slate-500">{filter ? "бөлшектер ұсталады" : "бөлшектер өтеді"}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">Сүзінді</p>
          <div className={`mx-auto mt-2 h-16 w-14 rounded-b-xl rounded-t-md border-2 border-slate-300 ${poured ? (filter ? "bg-sky-100" : "bg-amber-100") : "bg-slate-50"}`}>
            {poured && filter && <div className="mt-8 flex justify-center"><span className="h-2 w-2 rounded-full bg-emerald-400" /></div>}
          </div>
          <p className="mt-2 text-[10.5px] text-slate-500">{poured ? (filter ? "мөлдір сүзінді" : "лас, бөлшекті") : "күтуде"}</p>
        </div>
      </div>
    </Panel>
  );
}

const phenomena = [
  { id: "ice", label: "Мұздың еруі", chemical: false },
  { id: "paper", label: "Қағаздың жыртылуы", chemical: false },
  { id: "soda", label: "Сода + сірке қышқылы", chemical: true },
  { id: "rust", label: "Темірдің тоттануы", chemical: true },
  { id: "boil", label: "Судың қайнауы", chemical: false },
  { id: "milk", label: "Сүттің ашуы", chemical: true },
  { id: "dissolve", label: "Қанттың суда еруі", chemical: false },
  { id: "burn", label: "Ағаштың жануы", chemical: true },
];

function SignsModel() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);
  const correct = phenomena.filter((item) => answers[item.id] === item.chemical).length;

  return (
    <Panel
      title="Құбылысты физикалық немесе химиялық деп жіктеңіз"
      footer="Химиялық құбылыстың басты белгісі — жаңа заттың түзілуі. Егер заттың құрамы өзгермесе, құбылыс физикалық."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {phenomena.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5">
            <span className="text-[12px] font-medium text-slate-700">{item.label}</span>
            <div className="flex gap-1">
              {[
                { value: false, label: "Физикалық" },
                { value: true, label: "Химиялық" },
              ].map((option) => {
                const selected = answers[item.id] === option.value;
                const isRight = checked && option.value === item.chemical;
                const isWrong = checked && selected && option.value !== item.chemical;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [item.id]: option.value }));
                      setChecked(false);
                    }}
                    className={`rounded-md border px-2 py-1 text-[10.5px] font-semibold transition ${
                      isRight
                        ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                        : isWrong
                          ? "border-rose-400 bg-rose-50 text-rose-800"
                          : selected
                            ? "border-teal-400 bg-teal-50 text-teal-800"
                            : "border-slate-200 text-slate-500 hover:border-teal-300"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setChecked(true)} className="btn btn-dark !py-2 !text-[12px]">
          Тексеру
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers({});
            setChecked(false);
          }}
          className="btn btn-soft !py-2 !text-[12px]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Тазарту
        </button>
        {checked && (
          <span className={`chip ${correct === phenomena.length ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
            {correct} / {phenomena.length} дұрыс
          </span>
        )}
      </div>
    </Panel>
  );
}

function ParticleModel() {
  const [temperature, setTemperature] = useState(25);
  const speed = Math.max(0.6, 5 - temperature / 25);
  const stateLabel = temperature < 0 ? "Қатты күй (бөлшектер орнында тербеледі)" : temperature < 100 ? "Сұйық күй (бөлшектер орын ауыстырады)" : "Газ күйі (бөлшектер еркін қозғалады)";

  return (
    <Panel
      title="Температураны өзгертіп, бөлшектер қозғалысын бақылаңыз"
      footer={`${stateLabel}. Қыздырғанда бөлшектердің кинетикалық энергиясы артады, олардың қозғалыс жылдамдығы өседі. Бұл — заттың агрегаттық күйінің өзгеруінің моделі.`}
    >
      <div className="flex items-center gap-3">
        <Thermometer className="h-4 w-4 text-rose-500" />
        <input
          type="range"
          min={-20}
          max={140}
          value={temperature}
          onChange={(event) => setTemperature(Number(event.target.value))}
          className="h-2 w-full accent-teal-600"
          aria-label="Температура"
        />
        <span className="w-20 shrink-0 text-right text-sm font-bold text-slate-800">{temperature} °C</span>
      </div>
      <div className="relative mt-3 h-56 overflow-hidden rounded-xl bg-gradient-to-br from-sky-950 via-slate-900 to-violet-950">
        <div className="absolute inset-3">
          {Array.from({ length: 26 }).map((_, index) => {
            const left = (index * 37) % 92;
            const top = (index * 53) % 84;
            const size = temperature > 100 ? 8 : temperature < 0 ? 13 : 10;
            return (
              <span
                key={index}
                className="absolute rounded-full bg-gradient-to-br from-cyan-300 to-teal-500 shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: size,
                  height: size,
                  animation: `float-fast ${speed}s ease-in-out infinite alternate`,
                  animationDelay: `${(index % 9) * 0.12}s`,
                }}
              />
            );
          })}
        </div>
        <div className="absolute bottom-2 left-3 rounded-md bg-black/40 px-2 py-1 text-[10.5px] font-semibold text-teal-200">
          {stateLabel}
        </div>
      </div>
    </Panel>
  );
}

const coolingData = [
  { x: 0, y: 70 }, { x: 1, y: 64 }, { x: 2, y: 60 }, { x: 3, y: 57 }, { x: 4, y: 55 },
  { x: 5, y: 54 }, { x: 6, y: 54 }, { x: 7, y: 53 }, { x: 8, y: 53 }, { x: 9, y: 51 },
  { x: 10, y: 49 }, { x: 11, y: 47 }, { x: 12, y: 45 },
];

function MiniChart({
  data,
  color,
  reference,
  referenceLabel,
  yDomain,
}: {
  data: { x: number; y: number }[];
  color: string;
  reference?: number;
  referenceLabel?: string;
  yDomain?: [number, number];
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: -14, bottom: 6 }}>
          <defs>
            <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#dbe3ef" />
          <XAxis dataKey="x" tick={{ fontSize: 11, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={yDomain ?? ["auto", "auto"]} width={42} />
          <Tooltip />
          {reference !== undefined && (
            <ReferenceLine
              y={reference}
              stroke="#7c3aed"
              strokeDasharray="6 4"
              label={{ value: referenceLabel ?? `${reference}`, position: "insideTopRight", fontSize: 10, fill: "#6d28d9" }}
            />
          )}
          <Area type="monotone" dataKey="y" stroke={color} strokeWidth={2.6} fill={`url(#grad-${color.replace("#", "")})`} dot={{ r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function CoolingModel() {
  const [ambient, setAmbient] = useState(22);
  const data = useMemo(() => {
    const factor = 1 + (22 - ambient) / 45;
    return coolingData.map((point) => ({
      x: point.x,
      y: Math.max(ambient, Math.round((ambient + (point.y - ambient) * Math.min(1.35, Math.max(0.7, factor))) * 10) / 10),
    }));
  }, [ambient]);

  return (
    <Panel
      title="Парафиннің салқындау қисығы"
      footer="Температура баяу өзгеретін бөлік — қатаю (кристалдану) аймағы. Бөлме температурасы төмен болса, салқындау тезірек жүреді және қисық тіктеу болады. Нақты өлшеу тек мұғалім жүргізетін тәжірибеде алынады."
    >
      <div className="mb-2 flex flex-wrap items-center gap-3">
        <Snowflake className="h-4 w-4 text-sky-500" />
        <label className="text-[12px] font-semibold text-slate-600">Қоршаған орта температурасы</label>
        <input
          type="range"
          min={5}
          max={35}
          value={ambient}
          onChange={(event) => setAmbient(Number(event.target.value))}
          className="h-2 flex-1 accent-sky-600"
          aria-label="Қоршаған орта температурасы"
        />
        <span className="text-sm font-bold text-slate-800">{ambient} °C</span>
      </div>
      <MiniChart data={data} color="#0ea5e9" reference={54} referenceLabel="қатаю аймағы ≈ 54 °C" />
    </Panel>
  );
}

function HeatingModel() {
  const [pressure, setPressure] = useState<"low" | "normal" | "high">("normal");
  const plateau = pressure === "low" ? 90 : pressure === "high" ? 110 : 100;
  const data = useMemo(() => {
    const base = [20, 34, 48, 62, 74, 84, 91, 96, 99, 100, 100, 100];
    return base.map((value, index) => ({
      x: index,
      y: index >= 7 ? Math.min(plateau, value + (plateau - 100)) : Math.round((value / 100) * plateau * 0.99),
    }));
  }, [plateau]);

  return (
    <Panel
      title="Суды қыздыру графигі және қысымның әсері"
      footer={`Қысым ${pressure === "low" ? "төмен (тау)" : pressure === "high" ? "жоғары (қысымдық ыдыс)" : "қалыпты (теңіз деңгейі)"}: қайнау температурасы ≈ ${plateau} °C. Қысым артқанда қайнау температурасы жоғарылайды, төмендегенде — төмендейді.`}
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {[
          { id: "low", label: "Тау (қысым төмен)", icon: "⛰" },
          { id: "normal", label: "Қалыпты жағдай", icon: "🌊" },
          { id: "high", label: "Қысымдық ыдыс", icon: "🍲" },
        ].map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setPressure(option.id as typeof pressure)}
            className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition ${
              pressure === option.id
                ? "border-teal-400 bg-teal-50 text-teal-900"
                : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
            }`}
          >
            {option.icon} {option.label}
          </button>
        ))}
      </div>
      <MiniChart
        data={data}
        color="#14b8a6"
        reference={plateau}
        referenceLabel={`қайнау ≈ ${plateau} °C`}
        yDomain={[0, 125]}
      />
    </Panel>
  );
}

function CombustionModel() {
  const [oxygen, setOxygen] = useState(21);
  const intensity = oxygen / 100;
  return (
    <Panel
      title="Оттегі концентрациясының жануға әсері (қауіпсіз модель)"
      footer="Бұл — оқу моделі, нақты от жағу нұсқаулығы емес. Оттегі үлесі артқанда жану қарқындырақ жүреді, өнімдері (CO₂, H₂O) сол күйінде қалады. Ашық жалынмен тәжірибе жасауға болмайды."
    >
      <div className="flex items-center gap-3">
        <Wind className="h-4 w-4 text-sky-500" />
        <input
          type="range"
          min={21}
          max={100}
          value={oxygen}
          onChange={(event) => setOxygen(Number(event.target.value))}
          className="h-2 w-full accent-orange-500"
          aria-label="Оттегі үлесі"
        />
        <span className="w-24 shrink-0 text-right text-sm font-bold text-slate-800">{oxygen} % O₂</span>
      </div>
      <div className="relative mt-4 h-44 overflow-hidden rounded-xl bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-6 pb-4">
          <div className="relative">
            <div
              className="mx-auto rounded-b-full bg-gradient-to-t from-amber-600 to-amber-300 transition-all duration-500"
              style={{ width: `${34 + intensity * 34}px`, height: `${48 + intensity * 72}px`, filter: `blur(${2 - intensity}px)` }}
            />
            <div
              className="absolute inset-x-0 bottom-0 mx-auto rounded-b-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 transition-all duration-500"
              style={{ width: `${18 + intensity * 20}px`, height: `${28 + intensity * 48}px` }}
            />
            <div className="mx-auto mt-1 h-3 w-16 rounded bg-slate-600" />
          </div>
          <div className="text-left text-[11px] text-slate-300">
            <p className="font-bold text-teal-300">Жану белгілері</p>
            <p>Жылу бөлінуі: {oxygen >= 60 ? "қарқынды" : oxygen >= 35 ? "орташа" : "әлсіз"}</p>
            <p>Жарық: {oxygen >= 60 ? "ашық" : "әлсіз"}</p>
            <p>Өнімдер: CO₂ + H₂O</p>
          </div>
        </div>
        <div className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[10.5px] font-semibold text-slate-200">
          тек оқу визуализациясы
        </div>
      </div>
    </Panel>
  );
}

const solutions = [
  { name: "Лимон шырыны", ph: 2, color: "Қызыл", methyl: "Қызыл", phenol: "Түссіз" },
  { name: "Сірке қышқылы", ph: 3, color: "Қызыл", methyl: "Қызғылт", phenol: "Түссіз" },
  { name: "Сүт", ph: 6, color: "Қызғылт күлгін", methyl: "Сары", phenol: "Түссіз" },
  { name: "Таза су", ph: 7, color: "Күлгін", methyl: "Сары", phenol: "Түссіз" },
  { name: "Сода ерітіндісі", ph: 9, color: "Көк", methyl: "Сары", phenol: "Ақшыл таңқурай" },
  { name: "Сабын ерітіндісі", ph: 10, color: "Көк", methyl: "Сары", phenol: "Таңқурай" },
  { name: "Асқазан сөлі (үлгі)", ph: 1, color: "Қызыл", methyl: "Қызыл", phenol: "Түссіз" },
];

function IndicatorsModel() {
  const [index, setIndex] = useState(3);
  const [indicator, setIndicator] = useState<"lakmus" | "methyl" | "phenol">("lakmus");
  const solution = solutions[index];
  const color = indicator === "lakmus" ? solution.color : indicator === "methyl" ? solution.methyl : solution.phenol;
  const colorMap: Record<string, string> = {
    "Қызыл": "#ef4444",
    "Қызғылт": "#f472b6",
    "Күлгін": "#8b5cf6",
    "Көк": "#3b82f6",
    "Сары": "#facc15",
    "Түссіз": "#e2e8f0",
    "Ақшыл таңқурай": "#f9a8d4",
    "Таңқурай": "#db2777",
    "Қызғылт күлгін": "#c084fc",
  };
  const medium = solution.ph < 7 ? "Қышқылдық" : solution.ph === 7 ? "Бейтарап" : "Сілтілік";

  return (
    <Panel
      title="Ерітінді мен индикаторды таңдап, түсті бақылаңыз"
      footer={`${solution.name}: pH ≈ ${solution.ph}, орта — ${medium}. Индикатор түсі ортаға байланысты өзгереді. Бұл — сапалық бағалау; дәл мән үшін pH-метр қажет.`}
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {solutions.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(itemIndex)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-semibold transition ${
                  index === itemIndex
                    ? "border-teal-400 bg-teal-50 text-teal-900"
                    : "border-slate-200 text-slate-600 hover:border-teal-300"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-1.5">
            {[
              { id: "lakmus", label: "Лакмус" },
              { id: "methyl", label: "Метилоранж" },
              { id: "phenol", label: "Фенолфталеин" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndicator(item.id as typeof indicator)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-semibold ${
                  indicator === item.id
                    ? "border-violet-400 bg-violet-50 text-violet-900"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="text-[10.5px] uppercase text-slate-400">pH мәні</p>
              <p className="font-bold text-slate-800">{solution.ph}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="text-[10.5px] uppercase text-slate-400">Орта</p>
              <p className={`font-bold ${medium === "Қышқылдық" ? "text-rose-600" : medium === "Сілтілік" ? "text-sky-600" : "text-emerald-600"}`}>{medium}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 p-3 text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">Бақыланатын түс</p>
          <div className="mx-auto mt-2 h-24 w-16 rounded-b-2xl rounded-t-md border-2 border-slate-300 transition-colors duration-500" style={{ backgroundColor: colorMap[color] ?? "#e2e8f0" }} />
          <p className="mt-2 text-[12.5px] font-bold text-slate-800">{color}</p>
        </div>
      </div>
    </Panel>
  );
}

function NeutralizationModel() {
  const [added, setAdded] = useState(0);
  const total = 12;
  const hPlus = Math.max(0, total - added);
  const ohMinus = Math.max(0, added - total);
  const water = Math.min(total, added);
  const ph = added === total ? 7 : added < total ? Math.max(1, 2 + added * 0.45) : Math.min(12, 7 + (added - total) * 0.7);
  const medium = ph < 6.8 ? "Қышқылдық" : ph > 7.2 ? "Сілтілік" : "Бейтарап";

  return (
    <Panel
      title="H⁺ + OH⁻ → H₂O молекулалық моделі"
      footer={`Қосылған сілті: ${added} бірлік. pH ≈ ${ph.toFixed(1)}, орта — ${medium}. Қышқыл иондары мен сілті иондары қосылып су молекуласын түзеді, сондықтан орта бейтараптанады.`}
    >
      <div className="flex items-center gap-3">
        <Gauge className="h-4 w-4 text-violet-500" />
        <input
          type="range"
          min={0}
          max={20}
          value={added}
          onChange={(event) => setAdded(Number(event.target.value))}
          className="h-2 w-full accent-violet-600"
          aria-label="Қосылған сілті мөлшері"
        />
        <span className="w-24 text-right text-sm font-bold text-slate-800">{added} OH⁻</span>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {[
          { label: "H⁺ иондары", value: hPlus, color: "bg-rose-500" },
          { label: "OH⁻ иондары", value: ohMinus, color: "bg-sky-500" },
          { label: "H₂O молекулалары", value: water, color: "bg-teal-500" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 p-2.5">
            <p className="text-[10.5px] uppercase tracking-wide text-slate-400">{item.label}</p>
            <p className="text-lg font-bold text-slate-800">{item.value}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {Array.from({ length: item.value }).map((_, i) => (
                <span key={i} className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-5 overflow-hidden rounded-full bg-slate-200">
        <div className="bg-gradient-to-r from-rose-400 to-violet-400 transition-all duration-500" style={{ width: `${Math.min(100, (ph / 14) * 100)}%` }} />
      </div>
      <p className="mt-1 text-[11px] font-semibold text-slate-500">pH шкаласы: 0 (қышқыл) — 7 (бейтарап) — 14 (сілті)</p>
    </Panel>
  );
}

const reactions = [
  {
    id: "zn",
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    products: ["ZnCl₂ — тұз", "H₂ — газ"],
    test: "Газ көпіршіктері; сутектің «лап ету» сынағы тек мұғалім көрсетімінде.",
  },
  {
    id: "carbonate",
    equation: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑",
    products: ["CaCl₂ — тұз", "H₂O — су", "CO₂ — газ"],
    test: "Әктас суының лайлануы CO₂-ні дәлелдейді.",
  },
  {
    id: "neutral",
    equation: "HCl + NaOH → NaCl + H₂O",
    products: ["NaCl — тұз", "H₂O — су"],
    test: "pH 7-ге жақындайды, индикатор түсі өзгереді.",
  },
  {
    id: "combustion",
    equation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
    products: ["CO₂ — газ", "H₂O — су"],
    test: "Әктас суы лайланады, суық бетте су тамшылары пайда болады.",
  },
  {
    id: "respiration",
    equation: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + энергия",
    products: ["CO₂ — газ", "H₂O — су", "энергия"],
    test: "Дем шығарған ауа әктас суын тезірек лайландырады.",
  },
];

function ProductsModel() {
  const [selected, setSelected] = useState(reactions[0]);
  const [guess, setGuess] = useState<string>("");
  const [checked, setChecked] = useState(false);
  const isCorrect = selected.products.some((product) => product.includes(guess));

  return (
    <Panel
      title="Реакцияны таңдап, өнімдерін талдаңыз"
      footer="Реакция теңдеуіндегі көрсеткіштен кейінгі заттар — өнімдер. Оларды сапалық сынақтар арқылы анықтайды. Бұл модель теориялық талдауға арналған."
    >
      <div className="flex flex-wrap gap-1.5">
        {reactions.map((reaction) => (
          <button
            key={reaction.id}
            type="button"
            onClick={() => {
              setSelected(reaction);
              setGuess("");
              setChecked(false);
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold ${
              selected.id === reaction.id ? "border-teal-400 bg-teal-50 text-teal-900" : "border-slate-200 text-slate-600"
            }`}
          >
            {reaction.equation.split("→")[0]}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-slate-900 p-3 text-center font-mono text-[13px] text-teal-200">
        {selected.equation}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-2.5">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-teal-700">Түзілетін өнімдер</p>
          <ul className="mt-1 space-y-1 text-[12px] text-teal-950">
            {selected.products.map((product) => (
              <li key={product}>• {product}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 p-2.5">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-500">Сапалық бақылау</p>
          <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{selected.test}</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-dashed border-violet-300 bg-violet-50/50 p-3">
        <p className="text-[12px] font-bold text-violet-900">Шағын өзін-өзі тексеру</p>
        <p className="text-[11.5px] text-violet-800/80">Осы реакцияда қандай газ түзіледі?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["H₂", "CO₂", "O₂", "Газ жоқ"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setGuess(option);
                setChecked(true);
              }}
              className={`rounded-md border px-2.5 py-1 text-[11.5px] font-semibold ${
                guess === option ? "border-violet-400 bg-white text-violet-900" : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        {checked && (
          <p className={`mt-2 flex items-center gap-1.5 text-[11.5px] font-semibold ${isCorrect ? "text-emerald-700" : "text-rose-700"}`}>
            {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
            {isCorrect ? "Дұрыс! Өнімдер қатарында газ бар." : "Дұрыс емес. Өнімдер тізіміне қарап, газды табыңыз."}
          </p>
        )}
      </div>
    </Panel>
  );
}

function RespirationModel() {
  const [mode, setMode] = useState<"inhale" | "exhale">("inhale");
  const isExhale = mode === "exhale";
  return (
    <Panel
      title="Жұтқан және шығарған ауаны салыстыру"
      footer={`${isExhale ? "Шығарған ауада CO₂ шамамен 4 %-ға жетеді" : "Жұтқан ауада CO₂ өте аз (≈ 0,04 %)"}. Әктас суының лайлануы көмірқышқыл газын дәлелдейді. Тыныс алу — оттегі қатысатын баяу тотығу процесі.`}
    >
      <div className="flex flex-wrap gap-2">
        {[
          { id: "inhale", label: "Жұтқан ауа", icon: "🌬" },
          { id: "exhale", label: "Шығарған ауа", icon: "💨" },
        ].map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setMode(option.id as typeof mode)}
            className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold ${
              mode === option.id ? "border-teal-400 bg-teal-50 text-teal-900" : "border-slate-200 text-slate-600"
            }`}
          >
            {option.icon} {option.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <div className="space-y-2 rounded-xl border border-slate-200 p-3">
          {[
            { label: "Оттегі (O₂)", value: isExhale ? 16 : 21, color: "bg-sky-400" },
            { label: "Көмірқышқыл газы (CO₂)", value: isExhale ? 4 : 0.04, color: "bg-rose-400" },
            { label: "Азот (N₂)", value: 78, color: "bg-slate-400" },
          ].map((gas) => (
            <div key={gas.label}>
              <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                <span>{gas.label}</span>
                <span>{gas.value} %</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${gas.color} transition-all duration-500`} style={{ width: `${Math.max(2, gas.value)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 p-3 text-center">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-500">Әктас суының күйі</p>
          <div className={`mx-auto mt-2 flex h-20 w-16 items-end justify-center rounded-b-xl border-2 border-slate-300 ${isExhale ? "bg-slate-200" : "bg-sky-50"}`}>
            <span className={`mb-2 h-6 w-10 rounded-full ${isExhale ? "bg-slate-400/70" : "bg-sky-100"}`} />
          </div>
          <p className={`mt-2 text-[12px] font-bold ${isExhale ? "text-slate-600" : "text-sky-600"}`}>
            {isExhale ? "Қатты лайлану" : "Лайлану жоқ"}
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-[10.5px] text-slate-500">
            <HeartPulse className="h-3 w-3" /> тыныс алу жиілігі: {isExhale ? "16–20/мин" : "12–16/мин"}
          </p>
        </div>
      </div>
    </Panel>
  );
}

const foods = [
  { name: "Нан", class: "Көмірсу (крахмал)", test: "Йод → көк-күлгін", icon: "🍞", correct: "carb" },
  { name: "Картоп", class: "Көмірсу (крахмал)", test: "Йод → қою көк", icon: "🥔", correct: "carb" },
  { name: "Өсімдік майы", class: "Май", test: "Қағазда мөлдір дақ", icon: "🫒", correct: "fat" },
  { name: "Жұмыртқа ақуызы", class: "Ақуыз", test: "Биурет → күлгін", icon: "🥚", correct: "protein" },
  { name: "Бал", class: "Көмірсу (глюкоза)", test: "Фелинг → қызғылт тұнба", icon: "🍯", correct: "carb" },
  { name: "Жаңғақ", class: "Май және ақуыз", test: "Қағаздағы дақ + биурет", icon: "🥜", correct: "fat" },
];

function NutrientsModel() {
  const [selected, setSelected] = useState(foods[0]);
  const [choice, setChoice] = useState<string>("");
  const [checked, setChecked] = useState(false);

  return (
    <Panel
      title="Тағамды таңдап, қоректік заттар тобын анықтаңыз"
      footer="Крахмал йодпен, май қағазбен, ақуыз биурет реактивімен, глюкоза Фелинг реактивімен анықталады. Реактивтермен нақты жұмыс тек мұғалім көрсетімінде орындалады."
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {foods.map((food) => (
          <button
            key={food.name}
            type="button"
            onClick={() => {
              setSelected(food);
              setChoice("");
              setChecked(false);
            }}
            className={`flex items-center gap-2 rounded-xl border p-2 text-left transition ${
              selected.name === food.name ? "border-teal-400 bg-teal-50" : "border-slate-200 bg-white hover:border-teal-300"
            }`}
          >
            <span className="text-xl">{food.icon}</span>
            <span className="text-[12px] font-semibold text-slate-700">{food.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-slate-200 p-3">
        <p className="text-[12.5px] font-bold text-slate-800">{selected.name} — құрамында қандай қоректік зат бар?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            { id: "carb", label: "Көмірсу" },
            { id: "fat", label: "Май" },
            { id: "protein", label: "Ақуыз" },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setChoice(option.id);
                setChecked(true);
              }}
              className={`rounded-md border px-2.5 py-1 text-[11.5px] font-semibold ${
                choice === option.id ? "border-violet-400 bg-violet-50 text-violet-900" : "border-slate-200 text-slate-600"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {checked && (
          <div className={`mt-2 rounded-lg p-2 text-[12px] ${choice === selected.correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
            <p className="font-bold">
              {choice === selected.correct ? "Дұрыс!" : "Назар аударыңыз:"} Негізгі топ — {selected.class}.
            </p>
            <p className="mt-0.5">Сапалық сынақ: {selected.test}.</p>
          </div>
        )}
      </div>
    </Panel>
  );
}

export function VirtualLabLegend() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        { icon: <Sparkles className="h-4 w-4" />, title: "12 интерактивті модель", text: "Әр модель бір немесе бірнеше зертханалық жұмыспен байланысқан." },
        { icon: <CircleHelp className="h-4 w-4" />, title: "Ғылыми түсіндірме", text: "Әр модельде қорытынды түсіндірме мен дұрыс түсінік берілген." },
        { icon: <Beaker className="h-4 w-4" />, title: "Қауіпсіз орта", text: "Реактивтер қолданылмайды, нәтижелер оқу мақсатында модельденеді." },
      ].map((item) => (
        <div key={item.title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-600">{item.icon}</span>
          <div>
            <p className="text-[12.5px] font-bold text-slate-800">{item.title}</p>
            <p className="text-[11.5px] leading-snug text-slate-500">{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorkLinkToLab({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-1 text-[12px] font-bold text-teal-700 hover:underline">
      {label} <ArrowRight className="h-3.5 w-3.5" />
    </a>
  );
}
