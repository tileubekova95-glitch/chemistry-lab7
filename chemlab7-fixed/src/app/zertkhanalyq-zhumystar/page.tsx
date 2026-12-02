import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, ShieldCheck } from "lucide-react";
import { labWorks } from "@/data/labs";
import { WorksGrid } from "@/components/works-grid";
import { PageHero, StatPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Зертханалық жұмыстар",
  description: "7-сынып химиясы бойынша 11 зертханалық жұмыс: мақсат, теория, бақылау, дәптер және интерактивті тапсырмалар.",
};

export default function LabsPage() {
  const tasks = labWorks.reduce((sum, work) => sum + work.tasks.length, 0);
  return (
    <div>
      <PageHero
        eyebrow="Зертханалық жұмыстар"
        title="11 зертханалық жұмыс — зерттеудің толық циклі"
        description="Әр жұмыста оқу мақсаты, бағалау критерийлері, теория, қауіпсіздік ережелері, бақылау кестесі, интерактивті дәптер, А/В/С деңгейлі тапсырмалар және рефлексия бар."
        chips={["Дәптер автобақылаумен", "Графиктер автоматты", "Қауіпсіз оқу модельдері"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/praktikalyq-zhumystar" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <ClipboardList className="h-4 w-4" /> Практикалық жұмыстар
          </Link>
          <Link href="/qauipsizdik-erejeleri" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <ShieldCheck className="h-4 w-4" /> Қауіпсіздік ережелері
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Зертханалық жұмыс" value="11" icon="flask" />
          <StatPill label="Интерактивті тапсырма" value={String(tasks)} icon="sparkles" />
          <StatPill label="Графикті жұмыстар" value="2 + модельдер" icon="thermometer" />
          <StatPill label="Қауіпсіздік белгісі" value="Міндетті" icon="shield" />
        </div>
        <WorksGrid works={labWorks} />
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[12.5px] leading-relaxed text-amber-900">
          <strong>Ескерту:</strong> жұмыстардың мазмұны оқу мақсатында берілген. Қауіпті тәжірибелер
          (жану, қышқылдармен, металдармен жұмыс) тек мұғалім көрсетімі мен дайын нәтижелерді талдау
          түрінде ұсынылған; оқушыларға өз бетінше орындау жөніндегі нұсқаулық берілмейді.
        </div>
      </div>
    </div>
  );
}
