import Link from "next/link";
import { FlaskConical, GraduationCap, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";

const studyLinks = [
  { href: "/zertkhanalyq-zhumystar", label: "Зертханалық жұмыстар (11)" },
  { href: "/praktikalyq-zhumystar", label: "Практикалық жұмыстар (4)" },
  { href: "/virtual-zertkhana", label: "Виртуалды зертхана" },
  { href: "/bilimdi-tekseru", label: "Білімді тексеру" },
];

const resourceLinks = [
  { href: "/qauipsizdik-erejeleri", label: "Қауіпсіздік ережелері" },
  { href: "/khimiyalyq-quraldar", label: "Химиялық құрал-жабдықтар" },
  { href: "/zhi-komekshi", label: "ChemAI көмекші" },
  { href: "/menin-natizhelerim", label: "Менің нәтижелерім" },
];

const projectLinks = [
  { href: "/zhoba-turaly", label: "Жоба туралы" },
  { href: "/mugalim", label: "Мұғалім кабинеті" },
  { href: "/zhoba-turaly#usynym", label: "Әдістемелік ұсынымдар" },
  { href: "/zhoba-turaly#baianys", label: "Байланыс" },
];

export function SiteFooter() {
  return (
    <footer className="no-print relative mt-16 overflow-hidden bg-[#070c24] text-slate-300">
      <div className="hero-mesh absolute inset-0 opacity-70" />
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="container-x relative py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              «Химияны зертте, тәжірибені бақыла, жаңалық аш!» — 7-сынып оқушыларына арналған
              интерактивті цифрлық зертханалық жұмыс дәптері.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-[11px] font-semibold text-teal-200">
                <ShieldCheck className="h-3.5 w-3.5" /> Қауіпсіз оқу моделі
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-[11px] font-semibold text-violet-200">
                <Sparkles className="h-3.5 w-3.5" /> Оқушыға бағытталған
              </span>
            </div>
          </div>

          <FooterColumn title="Оқу бөлімдері" links={studyLinks} />
          <FooterColumn title="Ресурстар" links={resourceLinks} />
          <FooterColumn title="Жоба" links={projectLinks} />
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-slate-400 md:grid-cols-[1.7fr_1fr]">
          <p>
            <strong className="text-slate-200">Маңызды ескерту:</strong> сайттағы барлық тәжірибелер
            қауіпсіз оқу иллюстрациялары, дайын нәтижелерді талдау және виртуалды модельдер түрінде
            берілген. Нақты химиялық эксперименттер тек жабдықталған кабинетте, мұғалімнің
            басшылығымен жүргізіледі.
          </p>
          <div className="flex flex-col gap-1.5 md:items-end">
            <span className="inline-flex items-center gap-2 font-semibold text-slate-200">
              <GraduationCap className="h-4 w-4 text-teal-300" /> 7-сынып · Химия · Қазақстан
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" /> mugalim@chemlab7.kz
            </span>
            <span className="inline-flex items-center gap-2">
              <FlaskConical className="h-3.5 w-3.5" /> Оқушы деректері осы құрылғыда сақталады
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-[11.5px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ChemLab 7. Педагогикалық инновациялық жоба.</p>
          <p>Авторлық қосымша тапсырмалар — сайт әзірлеушілерінің материалы.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-slate-400 transition hover:text-teal-300">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
