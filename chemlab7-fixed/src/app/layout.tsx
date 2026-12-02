import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProgressProvider } from "@/components/progress-provider";

export const metadata: Metadata = {
  title: {
    default: "ChemLab 7 – Виртуалды химия зертханасы",
    template: "%s · ChemLab 7",
  },
  description:
    "7-сыныпқа арналған интерактивті цифрлық химия зертханасы: 11 зертханалық жұмыс, 4 практикалық жұмыс, виртуалды модельдер, ChemAI көмекші және жеке оқу нәтижелері.",
  keywords: [
    "химия 7 сынып",
    "виртуалды зертхана",
    "зертханалық жұмыс",
    "ChemLab 7",
    "химия Қазақстан",
  ],
  openGraph: {
    title: "ChemLab 7 – Виртуалды химия зертханасы",
    description: "Химияны зертте, тәжірибені бақыла, жаңалық аш!",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ProgressProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </ProgressProvider>
      </body>
    </html>
  );
}
