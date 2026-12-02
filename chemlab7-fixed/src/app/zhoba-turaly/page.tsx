import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Database,
  GraduationCap,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PageHero, SectionHeading, StatPill } from "@/components/ui";
import { totalTasks } from "@/data/works";

export const metadata: Metadata = {
  title: "Жоба туралы",
  description: "ChemLab 7 — 7-сыныпқа арналған интерактивті цифрлық химия зертханасы. Мақсаты, әдістемесі, құрылымы, қауіпсіздік саясаты және пайдалану нұсқаулығы.",
};

const missions = [
  { icon: Target, title: "Зерттеу дағдыларын дамыту", text: "Болжам жасау, бақылау, өлшеу, талдау және қорытынды шығару дағдыларын жүйелі қалыптастыру." },
  { icon: Sparkles, title: "Ғылыми-жаратылыстану сауаттылығы", text: "Күнделікті өмірдегі құбылыстарды ғылыми түсіндіруге және дәлелге сүйенуге баулу." },
  { icon: Brain, title: "Өздік ойлау", text: "Дайын жауапты емес, дәлелді тұжырымды бағалауға және өз бетінше шешім қабылдауға үйрету." },
  { icon: Rocket, title: "Химияға қызығушылық", text: "Қауіпсіз интерактивті модельдер арқылы пәнге деген мотивацияны арттыру." },
];

const structure = [
  "Оқу мақсаты және бағалау критерийлері",
  "Жұмыстың мақсаты мен теориялық мәлімет",
  "Құрал-жабдықтар мен реактивтер (қауіпсіз үлгілер)",
  "Қауіпсіздік ережелері және міндетті танысу белгісі",
  "Бақылау кезеңдері, нәтижелер және интерактивті кесте",
  "Электрондық жұмыс дәптері (автосақтау, график, А4 басылым)",
  "А, В, С деңгейлі интерактивті тапсырмалар",
  "Қорытынды, дескрипторлар, рефлексия",
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Жоба туралы"
        title="ChemLab 7 — химияны зерттеуге арналған цифрлық платформа"
        description="«Химияны зертте, тәжірибені бақыла, жаңалық аш!» — 7-сынып оқушыларына арналған, қазақ тіліндегі толық оқу-әдістемелік кешен. Мақсаты — зерттеушілік дағдыларды, ғылыми сауаттылықты және өздік ойлауды дамыту."
        chips={["11 + 4 жұмыс", `${totalTasks()}+ тапсырма`, "12 виртуалды модель", "Қазақ тілінде"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary !py-2 !text-[13px]">
            <BookOpen className="h-4 w-4" /> Материалдарды ашу
          </Link>
          <Link href="/mugalim" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <Users className="h-4 w-4" /> Мұғалім кабинеті
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Зертханалық жұмыс" value="11" icon="flask" />
          <StatPill label="Практикалық жұмыс" value="4" icon="beaker" />
          <StatPill label="Виртуалды модель" value="12" icon="atom" />
          <StatPill label="Дәстүрлі бағалау" value="Дескриптор" icon="check" />
        </div>

        <section className="mb-10">
          <SectionHeading
            eyebrow="Миссия"
            title="Оқушыны зерттеушіге айналдыру"
            description="Платформа пәндік білімді ғылыми әрекетпен ұштастырады: әр жұмыс болжамнан басталып, дәлелденген қорытындымен аяқталады."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {missions.map((mission) => {
              const Icon = mission.icon;
              return (
                <div key={mission.title} className="card card-hover p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-violet-500 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-[14px] font-bold text-slate-900">{mission.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">{mission.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-10 grid gap-4 lg:grid-cols-2">
          <div className="card p-5">
            <SectionHeading eyebrow="Құрылым" title="Әр жұмыстың толық құрылымы" />
            <ol className="space-y-1.5">
              {structure.map((item, index) => (
                <li key={item} className="flex items-start gap-2.5 rounded-lg bg-slate-50 p-2 text-[12.5px] text-slate-700">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-teal-600 text-[10px] font-bold text-white">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <div className="card p-5">
              <SectionHeading eyebrow="Әдістеме" title="Критериалды бағалау және деңгейлеп оқыту" />
              <div className="space-y-2 text-[12.5px] leading-relaxed text-slate-600">
                <p>
                  <strong className="text-slate-800">А деңгейі</strong> — білу және түсіну: анықтамалар, ұғымдарды тану, қарапайым тест тапсырмалары.
                </p>
                <p>
                  <strong className="text-slate-800">В деңгейі</strong> — қолдану: сәйкестендіру, кестені толтыру, өлшеу нәтижелерін қолдану.
                </p>
                <p>
                  <strong className="text-slate-800">С деңгейі</strong> — талдау және зерттеу: графикті талдау, функционалдық сауаттылық, дәлелді тұжырым.
                </p>
                <p className="rounded-lg bg-teal-50 p-2.5 text-teal-900">
                  Әр тапсырмадан кейін түсіндірме, қате талдауы және жеке ұсыныс беріледі. Бұл — қалыптастырушы бағалаудың құралы.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
              <p className="flex items-center gap-2 text-[13px] font-bold text-violet-950">
                <Sparkles className="h-4 w-4" /> Авторлық материалдар
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-violet-900/85">
                Интерактивті тапсырмалар, виртуалды модельдер, геймификация және дәптердің автоматты
                тексеруі — сайт әзірлеушілерінің авторлық материалдары. Олар 7-сынып химия
                бағдарламасының мазмұнына сүйеніп құрылған және оқу мақсатында ғана қолданылады.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-amber-50 p-5">
          <p className="flex items-center gap-2 text-[14px] font-bold text-rose-950">
            <ShieldCheck className="h-5 w-5" /> Қауіпсіздік саясаты
          </p>
          <div className="mt-2 grid gap-2 text-[12.5px] leading-relaxed text-rose-950/85 md:grid-cols-2">
            <p>
              Платформа қауіпті эксперименттерді тек қауіпсіз оқу иллюстрациялары, ғылыми түсіндірме
              және алдын ала дайындалған нәтижелерді талдау түрінде ұсынады.
            </p>
            <p>
              Оқушыларға қышқылдармен, сілтілермен, жанғыш газдармен және ашық жалынмен өз бетінше
              жұмыс істеу жөніндегі қадамдық нұсқаулық берілмейді.
            </p>
            <p>
              Нақты химиялық тәжірибелер тек жабдықталған химия кабинетінде, мұғалімнің басшылығымен
              және қорғаныс құралдарын қолдана отырып жүргізіледі.
            </p>
            <p>
              Әр жұмыс бетінде «Қауіпсіздік ережелерімен таныстым» міндетті белгісі бар, ол
              дәптерді толтыруға рұқсат беретін шарт болып табылады.
            </p>
          </div>
        </section>

        <section id="usynym" className="mb-10 scroll-mt-24">
          <SectionHeading
            eyebrow="Әдістемелік ұсынымдар"
            title="Сайтты сабақта қалай қолдануға болады"
            description="40–45 минуттық сабаққа арналған үлгі сценарий және қосымша мүмкіндіктер."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { time: "0–5 мин", title: "Қауіпсіздік", text: "Қауіпсіздік бөліміндегі тестті орындау, танысу белгісін қою." },
              { time: "5–12 мин", title: "Теория", text: "Оқу мақсаты мен теориялық мәліметті талқылау, болжам тұжырымдау." },
              { time: "12–28 мин", title: "Зерттеу", text: "Виртуалды модельмен жұмыс, кестені толтыру, график құру." },
              { time: "28–45 мин", title: "Талдау", text: "Қорытынды жазу, А/В/С тапсырмаларын орындау, рефлексия." },
            ].map((item) => (
              <div key={item.time} className="card p-4">
                <span className="chip bg-teal-50 text-teal-800">{item.time}</span>
                <p className="mt-2 text-[13px] font-bold text-slate-800">{item.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="card p-4">
              <p className="flex items-center gap-2 text-[12.5px] font-bold text-slate-800">
                <GraduationCap className="h-4 w-4 text-teal-600" /> Оқушыға арналған жадынама
              </p>
              <ul className="mt-1.5 space-y-1 text-[12px] text-slate-600">
                {[
                  "Жұмысты бастамас бұрын қауіпсіздік белгісін қойыңыз.",
                  "Болжамды өз сөзіңізбен жазыңыз — бұл бағаланады.",
                  "Кесте мен графикке нақты мәндерді енгізіңіз.",
                  "«Жауапты тексеру» түймесімен дәптерді тексеріп, ұсыныстарды орындаңыз.",
                  "Дәптерді сақтап, қажет болса PDF ретінде жүктеңіз.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <p className="flex items-center gap-2 text-[12.5px] font-bold text-slate-800">
                <Users className="h-4 w-4 text-violet-600" /> Мұғалімге арналған жадынама
              </p>
              <ul className="mt-1.5 space-y-1 text-[12px] text-slate-600">
                {[
                  "Мұғалім кабинетіндегі басып шығару арқылы А4 жұмыс парағын дайындаңыз.",
                  "Дескрипторларды тақтаға шығарып, бағалау өлшемдерін түсіндіріңіз.",
                  "Қауіпті тәжірибелерді тек өз көрсетіміңізде, қауіпсіздік ережелерімен өткізіңіз.",
                  "Оқушы есептерін CSV форматында экспорттап, мониторинг жүргізіңіз.",
                  "Авторлық тапсырмаларды қосып, оқушыларға қосымша жаттығу ұсыныңыз.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-10 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div className="card p-5">
            <SectionHeading eyebrow="Техникалық негіз" title="Заманауи технологиялар" />
            <div className="flex flex-wrap gap-2">
              {["Next.js App Router", "React", "TypeScript", "Tailwind CSS", "Recharts", "Lucide Icons", "Drizzle ORM", "PostgreSQL", "localStorage", "Vercel-ге дайын"].map((tech) => (
                <span key={tech} className="chip bg-slate-100 text-slate-700">{tech}</span>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-600">
              Оқушы жұмыстары браузерде (localStorage) сақталады, ал мұғалім есептері үшін серверлік
              PostgreSQL дерекқоры қолданылады. ЖИ кілті тек серверлік ортада оқылады, клиенттік
              кодқа ешқашан жазылмайды.
            </p>
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11.5px] text-slate-600">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              Визуалды серверде орналастыру үшін қоршаған орта айнымалысы <code className="rounded bg-white px-1 text-teal-700">DATABASE_URL</code> қажет.
              ЖИ қосылымы үшін <code className="rounded bg-white px-1 text-teal-700">OPENAI_API_KEY</code> қосымша қосылады.
            </div>
          </div>
          <div id="baianys" className="scroll-mt-24 rounded-2xl bg-[#070c24] p-5 text-white">
            <p className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wide text-teal-300">
              <Mail className="h-4 w-4" /> Байланыс
            </p>
            <h3 className="mt-2 text-xl font-bold">Ынтымақтастыққа ашықпыз</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-slate-300">
              Платформаны мектептің оқу-тәрбие процесіне енгізу, ашық сабақтар мен педагогикалық
              конкурстарға пайдалану бойынша ұсыныстар қабылданады.
            </p>
            <div className="mt-3 space-y-1.5 text-[12.5px] text-slate-300">
              <p>✉ mugalim@chemlab7.kz</p>
              <p>🏫 7-сынып химиясы · Қазақстан Республикасы</p>
              <p>📚 Оқу мақсаттары — оқу бағдарламасы негізінде</p>
            </div>
            <Link href="/mugalim" className="btn btn-primary mt-4 !py-2 !text-[12px]">
              Мұғалім кабинетіне өту <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
          <p className="text-[13px] font-bold text-slate-800">Химияны зертте, тәжірибені бақыла, жаңалық аш!</p>
          <p className="mt-1 text-[12px] text-slate-500">ChemLab 7 — әр оқушының жеке зертханасы.</p>
          <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary mt-3 !py-2 !text-[12.5px]">
            Зерттеуді бастау <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
