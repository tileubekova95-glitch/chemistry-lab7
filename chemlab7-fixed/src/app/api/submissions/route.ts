import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { submissions } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const workId = url.searchParams.get("workId");
    const rows = workId
      ? await db.select().from(submissions).where(eq(submissions.workId, workId)).orderBy(desc(submissions.updatedAt))
      : await db.select().from(submissions).orderBy(desc(submissions.updatedAt));
    return NextResponse.json({ ok: true, submissions: rows });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Дерекқорға қосылу мүмкін болмады. Локалдық режим қолданылады." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let payload: {
    studentName?: string;
    className?: string;
    workId?: string;
    workTitle?: string;
    kind?: string;
    completed?: boolean;
    answers?: unknown;
  };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Сұраныс форматы дұрыс емес." }, { status: 400 });
  }

  const studentName = (payload.studentName ?? "").trim().slice(0, 120);
  const className = (payload.className ?? "").trim().slice(0, 40);
  const workId = (payload.workId ?? "").trim().slice(0, 80);
  const workTitle = (payload.workTitle ?? "").trim().slice(0, 240);

  if (!studentName || !className || !workId || !workTitle) {
    return NextResponse.json(
      { ok: false, error: "Аты-жөні, сыныбы және жұмыс идентификаторы қажет." },
      { status: 400 },
    );
  }

  try {
    const [row] = await db
      .insert(submissions)
      .values({
        studentName,
        className,
        workId,
        workTitle,
        kind: payload.kind === "practice" ? "practice" : "lab",
        completed: Boolean(payload.completed),
        answers: (payload.answers ?? {}) as Record<string, unknown>,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [submissions.studentName, submissions.className, submissions.workId],
        set: {
          workTitle,
          completed: Boolean(payload.completed),
          answers: (payload.answers ?? {}) as Record<string, unknown>,
          updatedAt: new Date(),
        },
      })
      .returning();

    return NextResponse.json({ ok: true, submission: row });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Серверге сақтау мүмкін болмады. Жауаптар құрылғыда сақталды." },
      { status: 500 },
    );
  }
}
