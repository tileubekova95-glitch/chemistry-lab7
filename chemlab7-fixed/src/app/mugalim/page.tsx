import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { db, databaseConfigured } from "@/db";
import { customTasks, submissions } from "@/db/schema";
import { TeacherDashboard } from "@/components/teacher-dashboard";
import { Callout, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Мұғалім кабинеті",
  description: "Оқу материалдары, дескрипторлар, жұмыс парақтарын басып шығару, оқушы есептері және авторлық тапсырмаларды қосу.",
};

export const dynamic = "force-dynamic";

export default async function TeacherPage() {
  let submissionRows: Awaited<ReturnType<typeof fetchSubmissions>> = [];
  let taskRows: Awaited<ReturnType<typeof fetchTasks>> = [];
  let dbError: string | null = null;

  try {
    submissionRows = await fetchSubmissions();
    taskRows = await fetchTasks();
  } catch {
    dbError = "Серверлік дерекқорға қосылу мүмкін болмады.";
  }

  return (
    <div>
      <PageHero
        eyebrow="Мұғалім кабинеті"
        title="Мұғалімге арналған басқару панелі"
        description="Оқу материалдары мен дескрипторлар, А4 жұмыс парақтарын басып шығару, оқушы дәптерлерінен түскен нақты есептерді қарау және авторлық тапсырмаларды қосу мүмкіндігі."
        chips={["Нақты деректер", "CSV экспорт", "А4 басып шығару", "Тапсырмалар менеджері"]}
        compact
      />

      <div className="container-x py-8">
        <div className="mb-5 grid gap-3 md:grid-cols-2">
          <Callout tone="info" title="Дерекқор режимі" icon="shield">
            {databaseConfigured ? "PostgreSQL дерекқоры бапталған. Серверге сақталған оқушы дәптерлері осы панельде көрсетіледі." : "Локалдық режим: дерекқор қосылмаған. Оқушы нәтижелері өз браузерінде сақталады, авторлық тапсырмаларды серверге сақтау қолжетімсіз."}
          </Callout>
          <Callout tone="warn" title="Локалдық режимнің шектеуі" icon="alert">
            Егер оқушы құрылғысында интернет немесе сервер жауабы болмаса, нәтиже тек сол құрылғының
            localStorage жадында қалады. Мұғалім оны автоматты түрде көре алмайды. Жүйе ешқашан
            фиктивті оқушы статистикасын құрмайды.
          </Callout>
        </div>
        <TeacherDashboard
          initialSubmissions={submissionRows}
          initialTasks={taskRows}
          dbError={dbError}
        />
      </div>
    </div>
  );
}

async function fetchSubmissions() {
  const rows = await db.select().from(submissions).orderBy(desc(submissions.updatedAt));
  return rows.map((row) => ({
    id: row.id,
    studentName: row.studentName,
    className: row.className,
    workId: row.workId,
    workTitle: row.workTitle,
    kind: row.kind,
    completed: row.completed,
    updatedAt: row.updatedAt.toISOString(),
  }));
}

async function fetchTasks() {
  const rows = await db.select().from(customTasks).orderBy(desc(customTasks.createdAt));
  return rows.map((row) => ({
    id: row.id,
    workId: row.workId,
    level: row.level,
    prompt: row.prompt,
    answer: row.answer,
    explanation: row.explanation,
    createdAt: row.createdAt.toISOString(),
  }));
}
