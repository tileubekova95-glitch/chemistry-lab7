import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, TriangleAlert } from "lucide-react";
import { SafetyView } from "@/components/safety-view";
import { PageHero, StatPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Қауіпсіздік ережелері",
  description: "Химия кабинетіндегі қауіпсіздік белгілері, жеке қорғаныс құралдары, 10 негізгі ереже және 10 сұрақтық интерактивті тест.",
};

export default function SafetyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Қауіпсіздік ережелері"
        title="Қауіпсіздік — зерттеудің бірінші шарты"
        description="Химия кабинетіндегі белгілер, қорғаныс құралдары және мінез-құлық ережелері. Бөлім соңында 10 сұрақтық интерактивті тест бар. Нақты тәжірибелер тек мұғалімнің басшылығымен жүргізіледі."
        chips={["8 қауіпсіздік белгісі", "10 негізгі ереже", "10 сұрақтық тест"]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="#test" className="btn btn-primary !py-2 !text-[13px]">
            <ShieldCheck className="h-4 w-4" /> Тестті орындау
          </Link>
          <Link href="/zertkhanalyq-zhumystar" className="btn glass !py-2 !text-[13px] text-white hover:bg-white/15">
            Жұмыстарға өту <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Қорғаныс құралы" value="4" icon="goggles" />
          <StatPill label="Қауіпсіздік белгісі" value="8" icon="alert" />
          <StatPill label="Негізгі ереже" value="10" icon="shield" />
          <StatPill label="Тест сұрағы" value="10" icon="check" />
        </div>

        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-amber-50 p-4">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <p className="text-[12.5px] leading-relaxed text-rose-950">
            <strong>Назар аударыңыз:</strong> сайт ешқашан реактивтерді өз бетінше араластыруға,
            жалынды қолдануға немесе қауіпті заттармен тәжірибе жасауға шақырмайды. Барлық
            қауіпті әрекеттер тек мұғалім көрсетімі және дайын нәтижелерді талдау түрінде беріледі.
          </p>
        </div>

        <SafetyView />
      </div>
    </div>
  );
}
