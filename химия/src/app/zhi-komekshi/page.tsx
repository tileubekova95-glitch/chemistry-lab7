import type { Metadata } from "next";
import { AiChat } from "@/components/ai-chat";
import { PageHero, StatPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "ChemAI – ЖИ көмекші",
  description: "Химиялық ұғымдарды түсіндіретін, бақылауды талдауға көмектесетін қазақ тілді оқу көмекшісі. Қосылым болмаған кезде анықтамалық режим ашық көрсетіледі.",
};

export default function AiPage() {
  return (
    <div>
      <PageHero
        eyebrow="ЖИ көмекші"
        title="ChemAI — түсінуге көмектесетін көмекші"
        description="Химиялық ұғымдарды қарапайым тілмен түсіндіреді, формулаларды оқуға көмектеседі, бақылау нәтижелерін талдауға бағыттайды. Дайын жауап бермейді — дұрыс сұрақ қоюға үйретеді."
        chips={["Қазақ тілінде", "Дұрыс бағыт береді", "Қауіпсіз оқу шектеулері"]}
      />
      <div className="container-x py-8">
        <div className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatPill label="Анықтамалық тақырып" value="13" icon="book" />
          <StatPill label="Жауап тілі" value="Қазақша" icon="atom" />
          <StatPill label="Режим" value="Автоанықтау" icon="sparkles" />
          <StatPill label="Қауіпсіздік" value="Шектеулер бар" icon="shield" />
        </div>
        <AiChat />
      </div>
    </div>
  );
}
