import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, NotebookPen } from "lucide-react";
import { practiceWorks } from "@/data/practices";
import { WorksGrid } from "@/components/works-grid";
import { PageHero, StatPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Практикалық жұмыстар",
  description: "4 практикалық жұмыс: қауіпсіздік техникасы, жануды салыстыру, карбонаттар және қоректік заттарды анықтау.",
};

export default function PracticesPage() {
  const tasks = practiceWorks.reduce((sum, work) => sum + work.tasks.length, 0);
  return (
    <div>
      <PageHero
        eyebrow="Практикалық жұмыстар"
        title="4 практикалық жұмыс — білімді тәжірибемен байланыстыру"
        description="Практикалық жұмыстар қауіпсіздік мәдениетін, салыстырмалы талдауды және тағам құрамын зерттеуді қамтиды. Әр жұмыста толық дәптер және үш деңгейлі тапсырмалар бар."
        chips={["Қауіпсіздік техникасы", "Салыстырмалы талдау", "Функционалдық сауаттылық"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/zertkhanalyq-zhumystar" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <FlaskConical className="h-4 w-4" /> Зертханалық жұмыстар
          </Link>
          <Link href="/virtual-zertkhana" className="btn btn-primary !py-2 !text-[13px]">
            <NotebookPen className="h-4 w-4" /> Виртуалды зертхана
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Практикалық жұмыс" value="4" icon="beaker" />
          <StatPill label="Интерактивті тапсырма" value={String(tasks)} icon="sparkles" />
          <StatPill label="Қауіпсіз көрсетім" value="3 жұмыс" icon="shield" />
          <StatPill label="Электрондық дәптер" value="Барлығында" icon="book" />
        </div>
        <WorksGrid works={practiceWorks} />
        <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-[12.5px] leading-relaxed text-teal-900">
          <strong>Ұсыным:</strong> практикалық жұмысты бастар алдында «Қауіпсіздік ережелері»
          бөліміндегі интерактивті тестті орындап, 10 сұрақтың кемінде 8-іне дұрыс жауап беру ұсынылады.
        </div>
      </div>
    </div>
  );
}
