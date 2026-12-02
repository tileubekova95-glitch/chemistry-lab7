import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, ShieldCheck } from "lucide-react";
import { VirtualLab, VirtualLabLegend } from "@/components/virtual-lab";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Виртуалды зертхана",
  description: "12 интерактивті химиялық модель: қоспа, фильтрация, бөлшектер қозғалысы, салқындау және қыздыру графиктері, индикаторлар, бейтараптану және тыныс алу.",
};

export default function VirtualLabPage() {
  return (
    <div>
      <PageHero
        eyebrow="Виртуалды зертхана"
        title="Химиялық құбылыстарды модель арқылы зерттеңіз"
        description="Реактивсіз, қауіпсіз интерактивті модельдер: параметрлерді өзгертіп, графиктер мен бөлшектердің қозғалысын бақылаңыз. Әр модельде ғылыми түсіндірме мен зертханалық жұмысқа сілтеме бар."
        chips={["12 модель", "Recharts графиктері", "Ғылыми корректілі мазмұн", "Оқу мақсатындағы визуализация"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary !py-2 !text-[13px]">
            <FlaskConical className="h-4 w-4" /> Зертханалық жұмыстар
          </Link>
          <Link href="/qauipsizdik-erejeleri" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            <ShieldCheck className="h-4 w-4" /> Қауіпсіздік ережелері
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-6">
          <VirtualLabLegend />
        </div>
        <VirtualLab />
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-[12.5px] leading-relaxed text-sky-950">
          <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-600" />
          <p>
            Модельдер нақты химиялық эксперименттерді алмастырмайды. Олар ғылыми заңдылықтарды
            түсінуге арналған оқу визуализациялары. Нақты реактивтермен жұмыс тек жабдықталған
            кабинетте, мұғалімнің басшылығымен жүргізіледі және бұл сайтта оған нұсқаулық берілмейді.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-[12.5px] text-slate-600">
            Модельдерді зерттеп болдыңыз ба? Енді біліміңізді интерактивті тапсырмалармен бекітіңіз.
          </p>
          <Link href="/bilimdi-tekseru" className="btn btn-dark !py-2 !text-[12.5px]">
            Білімді тексеру <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
