import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Microscope } from "lucide-react";
import { EquipmentCatalog } from "@/components/equipment-catalog";
import { EquipmentQuiz } from "@/components/equipment-quiz";
import { PageHero, StatPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Химиялық құрал-жабдықтар",
  description: "12 зертханалық құрал: сынауық, колба, стақан, өлшеуіш цилиндр, құйғы, тамшуыр, штатив, термометр, шпатель, сүзгі қағаз, кәрлен табақша, спиртшам.",
};

export default function EquipmentPage() {
  return (
    <div>
      <PageHero
        eyebrow="Химиялық құрал-жабдықтар"
        title="Зертханалық құралдар каталогы"
        description="Әр құралдың суреті, мақсаты, жалпы мәліметі және қауіпсіздік ережесі. Карточканы басып, толық ақпаратты оқыңыз — бұл каталог зертханалық жұмысқа дайындыққа көмектеседі."
        chips={["12 құрал", "Мақсаты мен қауіпсіздігі", "Интерактивті каталог"]}
      >
        <Link href="/qauipsizdik-erejeleri" className="btn btn-primary !py-2 !text-[13px]">
          <Microscope className="h-4 w-4" /> Қауіпсіздік ережелері <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </PageHero>

      <div className="container-x py-8">
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Шыны ыдыстар" value="5" icon="testTube" />
          <StatPill label="Өлшеу құралдары" value="3" icon="ruler" />
          <StatPill label="Көмекші құралдар" value="4" icon="filter" />
          <StatPill label="Тек мұғалім" value="Спиртшам" icon="burner" />
        </div>
        <EquipmentCatalog />
        <div className="mt-8">
          <EquipmentQuiz />
        </div>
      </div>
    </div>
  );
}
