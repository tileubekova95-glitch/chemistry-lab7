import type { Metadata } from "next";
import { CertificateView } from "@/components/certificate-view";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Оқу сертификаты",
  description: "ChemLab 7 платформасының атаулы оқу сертификаты. Барлық 15 жұмысты аяқтаған оқушыға арналған.",
};

export default function CertificatePage() {
  return (
    <div>
      <div className="no-print">
        <PageHero
          eyebrow="Оқу сертификаты"
          title="Атаулы сертификат"
          description="Барлық жұмысты аяқтағаннан кейін аты-жөніңіз бен сыныбыңыз көрсетілген сертификатты ашып, А4 форматында басып шығара немесе PDF ретінде сақтай аласыз."
          chips={["Аты-жөні автоматты", "А4 формат", "PDF-ке сақтау"]}
          compact
        />
      </div>
      <CertificateView />
    </div>
  );
}
