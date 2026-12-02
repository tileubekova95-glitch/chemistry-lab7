import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { TestHub } from "@/components/test-hub";
import { PageHero, StatPill } from "@/components/ui";
import { totalTasks } from "@/data/works";

export const metadata: Metadata = {
  title: "Білімді тексеру",
  description: "Барлық 15 жұмыс бойынша А, В, С деңгейлі интерактивті тапсырмалар: тест, сәйкестендіру, бос орындар, талдау. Нәтиже, түсіндірме және ұсыныспен.",
};

export default function TestPage() {
  return (
    <div>
      <PageHero
        eyebrow="Білімді тексеру"
        title="Интерактивті тапсырмалар: А · В · С деңгейлері"
        description="Жұмысты таңдап, деңгей бойынша сүзгілеңіз. Әр жауаптан кейін түсіндірме, қате талдауы және жеке ұсыныс беріледі. Барлық тапсырмалар — сайттың авторлық материалдары."
        chips={["Тест", "Сәйкестендіру", "Бос орынды толтыру", "Функционалдық сауаттылық"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/qauipsizdik-erejeleri#test" className="btn btn-primary !py-2 !text-[13px]">
            <ClipboardCheck className="h-4 w-4" /> Қауіпсіздік тесті (10 сұрақ)
          </Link>
          <Link href="/menin-natizhelerim" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            Нәтижелерім <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </PageHero>
      <div className="container-x py-8">
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Барлық тапсырма" value={`${totalTasks()}+`} icon="sparkles" />
          <StatPill label="Деңгей" value="A · B · C" icon="target" />
          <StatPill label="Жұмыс" value="15" icon="book" />
          <StatPill label="Автоматты тексеру" value="Бар" icon="check" />
        </div>
        <TestHub />
      </div>
    </div>
  );
}
