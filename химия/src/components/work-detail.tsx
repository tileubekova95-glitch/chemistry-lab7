import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ClipboardList,
  FlaskConical,
  ListChecks,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TriangleAlert,
} from "lucide-react";
import type { Work } from "@/lib/types";
import { getWorks, workHref, accents } from "@/data/works";
import { WorkWorksheet } from "@/components/work-worksheet";
import { WorkTasks } from "@/components/work-tasks";
import { ChemIcon, PageHero } from "@/components/ui";

const anchors = [
  { id: "maqsat", label: "Мақсат" },
  { id: "teoriya", label: "Теория" },
  { id: "jabdyq", label: "Жабдық" },
  { id: "qauipsizdik", label: "Қауіпсіздік" },
  { id: "baqylau", label: "Бақылау" },
  { id: "dapter", label: "Дәптер" },
  { id: "tapsyrmalar", label: "Тапсырмалар" },
  { id: "qorytyndy", label: "Қорытынды" },
];

export function WorkDetail({ work }: { work: Work }) {
  const siblings = getWorks(work.kind);
  const index = siblings.findIndex((item) => item.id === work.id);
  const prev = index > 0 ? siblings[index - 1] : null;
  const next = index < siblings.length - 1 ? siblings[index + 1] : null;
  const accent = accents(work.accent);

  return (
    <div>
      <PageHero
        eyebrow={work.kind === "lab" ? "Зертханалық жұмыстар" : "Практикалық жұмыстар"}
        title={`№${work.number}. ${work.title}`}
        description={work.short}
        chips={[
          work.kind === "lab" ? "Зертханалық жұмыс" : "Практикалық жұмыс",
          work.duration,
          `${work.tasks.length} интерактивті тапсырма`,
          work.demoOnly ? "Тек қауіпсіз көрсетім" : "Қауіпсіз оқу моделі",
        ]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Link href={work.kind === "lab" ? "/zertkhanalyq-zhumystar" : "/praktikalyq-zhumystar"} className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <ArrowLeft className="h-4 w-4" /> Тізімге қайту
          </Link>
          <a href="#dapter" className="btn btn-primary !py-2 !text-[13px]">
            <NotebookPen className="h-4 w-4" /> Дәптерді ашу
          </a>
          <span className={`chip border border-white/20 bg-white/10 text-white`}>
            <Timer className="h-3.5 w-3.5" /> {work.duration}
          </span>
        </div>
      </PageHero>

      <div className="no-print sticky top-[68px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-x flex gap-1.5 overflow-x-auto py-2.5">
          {anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
            >
              {anchor.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-6 py-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-6">
          {work.demoOnly && (
            <div className="rounded-2xl border border-rose-300 bg-gradient-to-r from-rose-50 to-amber-50 p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-rose-900">
                <TriangleAlert className="h-4.5 w-4.5" /> Қауіпсіз оқу режимі
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-rose-900/85">{work.demoNote}</p>
            </div>
          )}

          <section id="maqsat" className="card p-5">
            <SectionTitle icon={<Target className="h-4 w-4" />} title="Оқу мақсаты" subtitle="Оқу бағдарламасына сәйкес мақсат тұжырымы" />
            <p className="rounded-xl bg-teal-50/80 p-3.5 text-[13.5px] font-medium leading-relaxed text-teal-950">
              {work.objective}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">Жұмыстың мақсаты</p>
                <p className="text-[13px] leading-relaxed text-slate-600">{work.purpose}</p>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-slate-500">
                  <BadgeCheck className="h-3.5 w-3.5 text-teal-600" /> Бағалау критерийлері
                </p>
                <ul className="space-y-1.5">
                  {work.criteria.map((criterion) => (
                    <li key={criterion} className="flex items-start gap-2 text-[12.5px] text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                      {criterion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="teoriya" className="card p-5">
            <SectionTitle icon={<BookOpen className="h-4 w-4" />} title="Теориялық мәлімет" subtitle="Тапсырманы орындамас бұрын мұқият оқыңыз" />
            <div className="grid gap-3">
              {work.theory.map((block) => (
                <div key={block.heading} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                  <h4 className={`mb-1 text-[13.5px] font-bold ${accent.text}`}>{block.heading}</h4>
                  <p className="text-[13px] leading-relaxed text-slate-600">{block.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="jabdyq" className="card p-5">
            <SectionTitle icon={<FlaskConical className="h-4 w-4" />} title="Құрал-жабдықтар мен реактивтер" subtitle="Тек мұғалім рұқсат еткен құралдар қолданылады" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">Құрал-жабдықтар</p>
                <div className="flex flex-wrap gap-1.5">
                  {work.equipment.map((item) => (
                    <span key={item} className={`chip ${accent.soft} ${accent.text}`}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">Реактивтер және үлгілер</p>
                <div className="flex flex-wrap gap-1.5">
                  {work.reagents.map((item) => (
                    <span key={item} className="chip bg-amber-50 text-amber-800">{item}</span>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/khimiyalyq-quraldar" className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-teal-700 hover:underline">
              Құрал-жабдықтар каталогын ашу <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          <section id="qauipsizdik" className="card border-rose-200 p-5">
            <SectionTitle icon={<ShieldCheck className="h-4 w-4" />} title="Қауіпсіздік ережелері" subtitle="Жұмыс басталмас бұрын міндетті түрде танысыңыз" />
            <ul className="grid gap-2">
              {work.safety.map((rule, ruleIndex) => (
                <li key={rule} className="flex items-start gap-2.5 rounded-xl bg-rose-50/70 p-2.5 text-[12.5px] leading-relaxed text-rose-950">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-rose-600 text-[10px] font-bold text-white">
                    {ruleIndex + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </section>

          <section id="baqylau" className="card p-5">
            <SectionTitle icon={<ListChecks className="h-4 w-4" />} title="Тәжірибені бақылау және нәтижелер" subtitle="Бақылау жазбаларын дәптерге қысқаша түсіріңіз" />
            <div className="space-y-2">
              {work.observation.map((step, stepIndex) => (
                <div key={step.step} className="grid gap-1 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-[1.1fr_1fr]">
                  <div className="flex items-start gap-2">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-slate-900 text-[10px] font-bold text-white">
                      {stepIndex + 1}
                    </span>
                    <p className="text-[12.5px] font-semibold text-slate-800">{step.step}</p>
                  </div>
                  <p className="text-[12px] leading-relaxed text-slate-500">
                    <span className="font-bold text-teal-700">Күтілетін бақылау: </span>
                    {step.expected}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-slate-500">Бақылау нәтижелері</p>
                <ul className="space-y-1.5">
                  {work.results.map((result) => (
                    <li key={result} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <p className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11.5px] font-bold uppercase tracking-wide text-slate-500">
                  Интерактивті кесте (үлгі)
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-[11.5px]">
                    <thead className="bg-white text-slate-500">
                      <tr>
                        {work.table.columns.map((column) => (
                          <th key={column} className="px-2.5 py-2 font-bold">{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {work.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-t border-slate-100 text-slate-600">
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className="px-2.5 py-2">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          <section id="dapter" className="card overflow-hidden p-0">
            <div className="border-b border-slate-200 bg-gradient-to-r from-slate-900 to-teal-900 px-5 py-4 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">Интерактивті жұмыс дәптері</p>
              <h3 className="mt-0.5 text-lg font-bold">Дәптерді толтырыңыз және сақтаңыз</h3>
              <p className="mt-1 text-[12px] text-slate-300">
                Барлық өрістер өз бетінше сақталады. График автоматты құрылады. А4 форматында басып шығаруға болады.
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <WorkWorksheet work={work} />
            </div>
          </section>

          <section id="tapsyrmalar" className="card p-5">
            <SectionTitle
              icon={<Sparkles className="h-4 w-4" />}
              title="Бекіту тапсырмалары (А · В · С)"
              subtitle="Үш деңгейдегі авторлық тапсырмалар: тест, сәйкестендіру, бос орынды толтыру, талдау"
            />
            <WorkTasks work={work} />
          </section>

          <section id="qorytyndy" className="grid gap-4 md:grid-cols-2">
            <div className="card p-5">
              <SectionTitle icon={<ClipboardList className="h-4 w-4" />} title="Қорытынды" subtitle="Ғылыми түйін" />
              <p className="rounded-xl bg-gradient-to-br from-teal-50 to-violet-50 p-3.5 text-[13px] leading-relaxed text-slate-700">
                {work.conclusion}
              </p>
            </div>
            <div className="card p-5">
              <SectionTitle icon={<BadgeCheck className="h-4 w-4" />} title="Дескрипторлар" subtitle="Өз жұмысыңызды бағалау өлшемдері" />
              <ul className="space-y-1.5">
                {work.descriptors.map((descriptor) => (
                  <li key={descriptor} className="flex items-start gap-2 text-[12.5px] text-slate-600">
                    <span className="mt-0.5 text-teal-600">✓</span>
                    {descriptor}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card p-5">
            <SectionTitle icon={<BookOpen className="h-4 w-4" />} title="Бекітуге арналған сұрақтар" subtitle="Ауызша жауап беруге немесе дәптерге жазуға арналған" />
            <ol className="grid gap-2 sm:grid-cols-2">
              {work.reinforcement.map((question, questionIndex) => (
                <li key={question} className="rounded-xl border border-slate-200 p-3 text-[12.5px] leading-relaxed text-slate-700">
                  <span className="mr-1.5 font-bold text-violet-600">{questionIndex + 1}.</span>
                  {question}
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3.5">
              <p className="text-[12px] font-bold uppercase tracking-wide text-slate-500">Рефлексия сұрақтары</p>
              <ul className="mt-2 space-y-1 text-[12.5px] text-slate-600">
                {work.reflection.map((prompt) => (
                  <li key={prompt}>• {prompt}</li>
                ))}
              </ul>
            </div>
          </section>

          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            {prev ? (
              <Link href={workHref(prev)} className="group flex items-center gap-2 text-[12.5px] font-semibold text-slate-600 hover:text-teal-700">
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" /> №{prev.number}. {prev.title}
              </Link>
            ) : (
              <span className="text-[12px] text-slate-400">Бұл — бірінші жұмыс</span>
            )}
            {next ? (
              <Link href={workHref(next)} className="group flex items-center gap-2 text-right text-[12.5px] font-semibold text-slate-600 hover:text-teal-700">
                №{next.number}. {next.title} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            ) : (
              <Link href="/bilimdi-tekseru" className="btn btn-primary !py-2 !text-[12.5px]">
                Білімді тексеруге өту <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-[130px] lg:self-start">
          <div className="card p-4">
            <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${accent.chip} text-white`}>
              <ChemIcon name={work.icon} className="h-7 w-7" />
            </div>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {work.kind === "lab" ? "Зертханалық жұмыс" : "Практикалық жұмыс"} №{work.number}
            </p>
            <h3 className="mt-1 text-[15px] font-bold leading-snug text-slate-900">{work.title}</h3>
            <div className="mt-3 space-y-1.5 text-[12px] text-slate-600">
              <p className="flex items-center gap-1.5"><Timer className="h-3.5 w-3.5 text-teal-600" /> Ұзақтығы: {work.duration}</p>
              <p className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-violet-600" /> {work.tasks.length} тапсырма · 3 деңгей</p>
              <p className="flex items-center gap-1.5"><NotebookPen className="h-3.5 w-3.5 text-sky-600" /> Электрондық дәптер</p>
              {work.chart && <p className="flex items-center gap-1.5"><ClipboardList className="h-3.5 w-3.5 text-amber-600" /> Автоматты график</p>}
            </div>
            <a href="#dapter" className="btn btn-primary mt-3 w-full !py-2 !text-[12.5px]">
              <NotebookPen className="h-4 w-4" /> Дәптерді толтыру
            </a>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-amber-950">
              <ShieldCheck className="h-4 w-4" /> Міндетті қадам
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-amber-900/85">
              Дәптерді толтыру алдында «Қауіпсіздік ережелерімен таныстым» белгісін қою қажет.
            </p>
            <Link href="/qauipsizdik-erejeleri" className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-amber-900 underline">
              Толық ережелермен танысу <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="card p-4">
            <p className="text-[12px] font-bold text-slate-800">Осы бөлімдегі жұмыстар</p>
            <ul className="mt-2 space-y-1">
              {siblings.map((item) => (
                <li key={item.id}>
                  <Link
                    href={workHref(item)}
                    className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-[12px] transition ${
                      item.id === work.id
                        ? "bg-teal-50 font-bold text-teal-800"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded bg-slate-100 text-[9px] font-bold text-slate-500">
                      {item.number}
                    </span>
                    <span className="leading-snug">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-3 flex items-start gap-2.5">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-900 text-white">{icon}</span>
      <div>
        <h3 className="text-[15px] font-bold text-slate-900">{title}</h3>
        {subtitle && <p className="text-[11.5px] text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}
