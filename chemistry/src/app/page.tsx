import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Atom,
  Award,
  Beaker,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Layers,
  Microscope,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { labWorks } from "@/data/labs";
import { practiceWorks } from "@/data/practices";
import { accents, allWorks, totalTasks, workHref } from "@/data/works";
import { HomeProgress } from "@/components/home-progress";
import { ChemIcon, ProgressBar, SectionHeading } from "@/components/ui";

const infoCards = [
  { value: "11", label: "Зертханалық жұмыс", text: "Толық цикл: мақсат, теория, бақылау, дәптер, тапсырмалар.", icon: FlaskConical, accent: "from-teal-400 to-cyan-500", href: "/zertkhanalyq-zhumystar" },
  { value: "4", label: "Практикалық жұмыс", text: "Қауіпсіздік, жану, карбонаттар, қоректік заттар.", icon: Beaker, accent: "from-violet-500 to-fuchsia-500", href: "/praktikalyq-zhumystar" },
  { value: "66+", label: "Интерактивті тапсырма", text: "А, В, С деңгейлері: тест, сәйкестендіру, талдау.", icon: Target, accent: "from-sky-500 to-blue-600", href: "/bilimdi-tekseru" },
  { value: "12", label: "Виртуалды модель", text: "Графиктер, бөлшектер, индикаторлар, реакциялар.", icon: Atom, accent: "from-cyan-400 to-teal-500", href: "/virtual-zertkhana" },
  { value: "ChemAI", label: "Жасанды интеллект көмекшісі", text: "ChemAI: түсіндіру, кеңес, қорытынды құруға көмек.", icon: Brain, accent: "from-violet-500 to-indigo-600", href: "/zhi-komekshi" },
  { value: "100%", label: "Жеке нәтижелер", text: "Балл, прогресс, достижениялар және сертификат.", icon: Award, accent: "from-amber-400 to-orange-500", href: "/menin-natizhelerim" },
];

const features = [
  { icon: NotebookPen, title: "Электрондық жұмыс дәптері", text: "Болжам, бақылау, нәтиже, қорытынды және кестені толтырып, автоматты тексеру алыңыз.", accent: "text-teal-600 bg-teal-50" },
  { icon: Layers, title: "Үш деңгейлі тапсырмалар", text: "Білу, қолдану, талдау — әр деңгейде түсіндірме мен жеке ұсыныстар.", accent: "text-violet-600 bg-violet-50" },
  { icon: Microscope, title: "Виртуалды зертхана", text: "Реактивсіз, қауіпсіз модельдер: фильтрация, қыздыру, бейтараптану.", accent: "text-sky-600 bg-sky-50" },
  { icon: ShieldCheck, title: "Қауіпсіздік мәдениеті", text: "Интерактивті ережелер, қорғаныс құралдары және 10 сұрақтық тест.", accent: "text-rose-600 bg-rose-50" },
  { icon: Sparkles, title: "ChemAI көмекші", text: "Түсініксіз ұғымды қарапайым тілмен түсіндіреді, жауапты өзіңізге қалдырады.", accent: "text-indigo-600 bg-indigo-50" },
  { icon: Award, title: "Геймификация", text: "5 жетістік, балл жүйесі, прогресс индикаторы және сертификат.", accent: "text-amber-600 bg-amber-50" },
];

const steps = [
  { number: "01", title: "Танысу", text: "Қауіпсіздік ережелерімен танысып, міндетті белгіні қоясыз." },
  { number: "02", title: "Болжам", text: "Тәжірибе нәтижесі туралы ғылыми болжам тұжырымдайсыз." },
  { number: "03", title: "Бақылау", text: "Модельді зерттеп, кесте мен графикті толтырасыз." },
  { number: "04", title: "Қорытынды", text: "Ғылыми тұжырым жасап, үш деңгейлі тапсырманы орындайсыз." },
];

export default function HomePage() {
  const tasks = totalTasks();
  return (
    <div>
      {/* HERO */}
      <section className="hero-mesh relative overflow-hidden text-white">
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 top-40 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-3.5 py-1.5 text-[11.5px] font-bold text-teal-200">
              <GraduationCap className="h-3.5 w-3.5" /> 7-сынып · Химия · Қазақстан Республикасы
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-[3.7rem]">
              ChemLab <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent">7</span>
              <span className="mt-2 block text-2xl font-semibold text-white/90 sm:text-[1.9rem]">
                Виртуалды химия зертханасы
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-lg font-semibold text-teal-200">
              «Химияны зертте, тәжірибені бақыла, жаңалық аш!»
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              11 зертханалық және 4 практикалық жұмысты біріктіретін интерактивті цифрлық дәптер.
              Болжам жасаңыз, қауіпсіз модельдерді зерттеңіз, график құрыңыз және өз қорытындыңызды
              дәлелдеңіз — барлығы қазақ тілінде.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary">
                <FlaskConical className="h-4 w-4" /> Зерттеуді бастау
              </Link>
              <Link href="/virtual-zertkhana" className="btn glass text-white hover:bg-white/15">
                <Atom className="h-4 w-4" /> Виртуалды зертхана
              </Link>
              <Link href="/zhi-komekshi" className="btn glass text-white hover:bg-white/15">
                <Sparkles className="h-4 w-4" /> ChemAI көмекші
              </Link>
            </div>
            <div className="mt-6 grid max-w-lg grid-cols-3 gap-2">
              {[
                { value: "15", label: "жұмыс" },
                { value: `${tasks}+`, label: "тапсырма" },
                { value: "12", label: "модель" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl px-3 py-2">
                  <p className="text-lg font-bold text-white">{item.value}</p>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide text-teal-200/90">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-rise" style={{ animationDelay: "120ms" }}>
            <div className="relative mx-auto max-w-[460px]">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-400/20 to-violet-500/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/5 p-2 backdrop-blur">
                <Image
                  src="/images/hero-lab.png"
                  alt="Виртуалды химия зертханасы: колбалар, сынауықтар және молекулалар"
                  width={900}
                  height={900}
                  className="h-auto w-full rounded-[1.4rem] object-cover"
                  priority
                />
              </div>
              <div className="animate-float absolute -left-3 top-8 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-xl sm:-left-6">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Қауіпсіз оқу</p>
                <p className="flex items-center gap-1.5 text-[12px] font-bold text-slate-800">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-600" /> Реактивсіз модельдер
                </p>
              </div>
              <div className="animate-float-fast absolute -right-2 bottom-8 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-xl sm:-right-4">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Автоматты график</p>
                <p className="flex items-center gap-1.5 text-[12px] font-bold text-slate-800">
                  <Zap className="h-3.5 w-3.5 text-violet-600" /> Уақыт → температура
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container-x relative pb-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="group rounded-2xl border border-white/12 bg-white/[0.07] p-3.5 backdrop-blur transition hover:-translate-y-1 hover:border-teal-300/40 hover:bg-white/[0.12]"
                >
                  <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${card.accent} text-white`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="mt-2.5 text-xl font-bold text-white">{card.value}</p>
                  <p className="text-[11.5px] font-bold leading-tight text-teal-100">{card.label}</p>
                  <p className="mt-1 text-[10.5px] leading-snug text-slate-300/80">{card.text}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-bold text-teal-300 opacity-0 transition group-hover:opacity-100">
                    Ашу <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRESS */}
      <section className="container-x -mt-1 py-10">
        <SectionHeading
          eyebrow="Жеке кабинет"
          title="Оқуыңызды жеке бақылаңыз"
          description="Барлық нәтижелер осы құрылғыда сақталады. Мұғалім кабинетінде есептерді қарау үшін дәптерді сақтау жеткілікті."
          action={
            <Link href="/menin-natizhelerim" className="btn btn-ghost !py-2 !text-[12.5px]">
              Нәтижелерім <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <HomeProgress />
      </section>

      {/* FEATURES */}
      <section className="relative overflow-hidden bg-white py-12">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Платформа мүмкіндіктері"
            title="Зертханалық жұмыстың толық цифрлық циклі"
            description="Мұғалім мен оқушыға бірдей ыңғайлы: дайын материал, интерактивті дәптер, автоматты тексеру және бақылау."
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="card card-hover p-5">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${feature.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-[15px] font-bold text-slate-900">{feature.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{feature.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-teal-500/60">{step.number}</span>
                <p className="mt-1 text-[13px] font-bold text-slate-800">{step.title}</p>
                <p className="mt-1 text-[11.5px] leading-snug text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LABS PREVIEW */}
      <section className="container-x py-12">
        <SectionHeading
          eyebrow="Зертханалық жұмыстар"
          title="Зерттеуді осы жерден бастаңыз"
          description="11 жұмыстың әрқайсысы жеке бет, толық теория, қауіпсіздік ережелері, интерактивті дәптер және үш деңгейлі тапсырмалардан тұрады."
          action={
            <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary !py-2 !text-[12.5px]">
              Барлық 11 жұмыс <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labWorks.slice(0, 6).map((work) => {
            const accent = accents(work.accent);
            return (
              <Link key={work.id} href={workHref(work)} className={`card card-hover group border-slate-200 p-4 ${accent.ring}`}>
                <div className="flex items-start justify-between">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${accent.icon}`}>
                    <ChemIcon name={work.icon} className="h-5 w-5" />
                  </span>
                  <span className="chip bg-slate-100 text-slate-500">№{work.number}</span>
                </div>
                <h3 className="mt-3 text-[14px] font-bold leading-snug text-slate-900 group-hover:text-teal-800">
                  {work.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">{work.short}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                  <span>{work.duration}</span>
                  <span className="inline-flex items-center gap-1 text-teal-700">
                    Ашу <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5">
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-violet-700">
              <ClipboardCheck className="h-4 w-4" /> Практикалық жұмыстар
            </p>
            <h3 className="mt-1.5 text-lg font-bold text-slate-900">4 практикалық жұмыс</h3>
            <ul className="mt-2 grid gap-1.5">
              {practiceWorks.map((work) => (
                <li key={work.id} className="flex items-start gap-2 text-[12px] text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                  <Link href={workHref(work)} className="hover:text-violet-800 hover:underline">
                    №{work.number}. {work.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/praktikalyq-zhumystar" className="btn btn-ghost mt-3 !py-2 !text-[12px]">
              Бөлімді ашу <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-5 text-white">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-teal-500/20 blur-2xl" />
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-teal-300">
              <ShieldCheck className="h-4 w-4" /> Қауіпсіздік
            </p>
            <h3 className="mt-1.5 text-lg font-bold">Зертхана — білім мен жауапкершілік орны</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-slate-300">
              Нақты химиялық тәжірибелер тек жабдықталған кабинетте, мұғалімнің басшылығымен
              жүргізіледі. Сайттағы модельдер — оқу мақсатындағы қауіпсіз визуализациялар.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/qauipsizdik-erejeleri" className="btn btn-primary !py-2 !text-[12px]">
                Ережелерді оқу
              </Link>
              <Link href="/qauipsizdik-erejeleri#test" className="btn glass !py-2 !text-[12px] text-white hover:bg-white/15">
                10 сұрақтық тест
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VIRTUAL LAB */}
      <section className="relative overflow-hidden bg-[#060b23] py-12 text-white">
        <div className="hero-mesh absolute inset-0 opacity-80" />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="chip border border-teal-300/30 bg-teal-400/10 text-teal-200">
              <Atom className="h-3.5 w-3.5" /> Виртуалды зертхана
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Химияны реактивсіз, қауіпсіз зерттеңіз</h2>
            <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-slate-300">
              12 научно корректілі модель: қоспа мен таза зат, фильтрация, бөлшектер қозғалысы,
              парафиннің салқындау графигі, судың қайнауы, индикаторлар, бейтараптану, газ өнімдері
              және тыныс алу. Әр модельде ғылыми түсіндірме бар.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Салқындау графигі", "Индикаторлар", "Бейтараптану", "Тыныс алу", "Қоректік заттар"].map((tag) => (
                <span key={tag} className="chip border border-white/15 bg-white/10 text-slate-200">{tag}</span>
              ))}
            </div>
            <Link href="/virtual-zertkhana" className="btn btn-primary mt-5">
              Модельдерді зерттеу <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2">
            <Image
              src="/images/virtual-lab.png"
              alt="Виртуалды зертхана интерфейсінің иллюстрациясы"
              width={900}
              height={700}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="container-x py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative order-2 mx-auto w-full max-w-sm lg:order-1">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-300/30 to-violet-400/30 blur-2xl" />
            <Image
              src="/images/ai-helper.png"
              alt="ChemAI көмекші роботы"
              width={700}
              height={700}
              className="relative h-auto w-full rounded-3xl"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="chip bg-violet-100 text-violet-800">
              <Brain className="h-3.5 w-3.5" /> ChemAI — ЖИ көмекші
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Түсінбей қалған жерде — дұрыс бағыт</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
              ChemAI ұғымдарды қарапайым тілмен түсіндіреді, бақылауды талдауға көмектеседі және
              дайын жауап бермей, өз қорытындыңызды құруға бағыттайды. Қосылым жоқ кезде жүйе
              анықтамалық режимде жұмыс істейді — бұл ашық көрсетіледі.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "Химиялық ұғымдарды қарапайым тілмен түсіндіру",
                "Формулалар мен теңдеулерді оқуға көмек",
                "Бақылау нәтижелерін талдау",
                "Қорытындыны өз бетінше тұжырымдау",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-[12px] text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-500" /> {item}
                </div>
              ))}
            </div>
            <Link href="/zhi-komekshi" className="btn btn-primary mt-4">
              ChemAI-мен сөйлесу <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GAMIFICATION & TEACHER */}
      <section className="bg-white py-12">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Геймификация"
              title="Жетістікке қарай бес атақ"
              description="Тапсырмаларды орындаған сайын балл жинап, атақтарды ашыңыз. Барлық жұмысты аяқтаған соң — атқа сертификат."
            />
            <div className="space-y-2">
              {[
                { title: "Жас химик", desc: "30 балл", icon: FlaskConical },
                { title: "Зерттеуші", desc: "3 аяқталған жұмыс", icon: Microscope },
                { title: "Тәжірибе шебері", desc: "5 виртуалды модель", icon: Beaker },
                { title: "Химия білгірі", desc: "5 тапсырма 70 %+", icon: Brain },
                { title: "Үздік зерттеуші", desc: "15 жұмыс", icon: Award },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-teal-400 to-violet-500 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <p className="text-[12.5px] font-bold text-slate-800">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                    <ProgressBar value={(index + 1) * 18} className="w-24" />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <span className="chip bg-sky-100 text-sky-800">
              <Users className="h-3.5 w-3.5" /> Мұғалімге
            </span>
            <h3 className="mt-3 text-xl font-bold text-slate-900">Кабинет мұғалімі үшін толық құрал</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              Оқу материалдары, дескрипторлар, А4 форматтағы жұмыс парақтары, серверлік есептер және
              авторлық тапсырмаларды қосу мүмкіндігі. Оқушы дәптерін сақтағанда нәтиже серверге түседі.
            </p>
            <ul className="mt-3 space-y-1.5 text-[12px] text-slate-600">
              {["Материалдарды қарау және басып шығару", "Дескрипторлар мен критерийлер", "Оқушы есептерін экспорттау (CSV)", "Тапсырмаларды қосу және өңдеу"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" /> {item}
                </li>
              ))}
            </ul>
            <Link href="/mugalim" className="btn btn-dark mt-4 !py-2 !text-[12.5px]">
              Мұғалім кабинеті <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x my-12">
        <div className="hero-mesh relative overflow-hidden rounded-3xl p-8 text-white">
          <div className="grid-lines absolute inset-0 opacity-40" />
          <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-teal-300">Бүгін бастаңыз</p>
              <h2 className="mt-1.5 text-2xl font-bold sm:text-3xl">Химияны зертте, тәжірибені бақыла, жаңалық аш!</h2>
              <p className="mt-2 max-w-2xl text-[13px] text-slate-300">
                {allWorks.length} жұмыс, {tasks}+ интерактивті тапсырма және 12 виртуалды модель —
                мұның барлығы тегін, қазақ тілінде, кез келген құрылғыда.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary">
                Зерттеуді бастау <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/zhoba-turaly" className="btn glass text-white hover:bg-white/15">
                Жоба туралы
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
