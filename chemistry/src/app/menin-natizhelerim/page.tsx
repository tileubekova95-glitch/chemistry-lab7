import type { Metadata } from "next";
import { ResultsView } from "@/components/results-view";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Менің нәтижелерім",
  description: "Оқушының жеке кабинеті: аяқталған және аяқталмаған жұмыстар, тест нәтижелері, балл, достижениялар, прогресс және атаулы сертификат.",
};

export default function ResultsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Менің нәтижелерім"
        title="Жеке оқу кабинеті"
        description="Жұмыс дәптерлері, тест нәтижелері, баллдар мен достижениялар. Деректер осы құрылғыда сақталады, ал дәптерді сақтағанда мұғалім есебіне де жіберіледі."
        chips={["localStorage режимі", "Жеке прогресс", "Сертификат"]}
      />
      <div className="container-x py-8">
        <ResultsView />
      </div>
    </div>
  );
}
