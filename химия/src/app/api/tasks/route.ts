import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { customTasks } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(customTasks).orderBy(desc(customTasks.createdAt));
    return NextResponse.json({ ok: true, tasks: rows });
  } catch {
    return NextResponse.json(
      { ok: false, tasks: [], error: "Дерекқор қолжетімсіз. Авторлық тапсырмаларды сақтау мүмкін емес." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      workId?: string;
      level?: string;
      prompt?: string;
      answer?: string;
      explanation?: string;
    };

    const prompt = (body.prompt ?? "").trim();
    if (prompt.length < 5) {
      return NextResponse.json({ ok: false, error: "Тапсырма мәтіні тым қысқа." }, { status: 400 });
    }

    const level = ["A", "B", "C"].includes(body.level ?? "") ? (body.level as string) : "A";

    const [row] = await db
      .insert(customTasks)
      .values({
        workId: (body.workId ?? "all").trim() || "all",
        level,
        prompt,
        answer: (body.answer ?? "").trim(),
        explanation: (body.explanation ?? "").trim(),
      })
      .returning();

    return NextResponse.json({ ok: true, task: row });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Тапсырманы сақтау мүмкін болмады. Дерекқор қосылымын тексеріңіз." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: number;
      workId?: string;
      level?: string;
      prompt?: string;
      answer?: string;
      explanation?: string;
    };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "Идентификатор қажет." }, { status: 400 });
    }
    const [row] = await db
      .update(customTasks)
      .set({
        workId: (body.workId ?? "all").trim() || "all",
        level: ["A", "B", "C"].includes(body.level ?? "") ? (body.level as string) : "A",
        prompt: (body.prompt ?? "").trim(),
        answer: (body.answer ?? "").trim(),
        explanation: (body.explanation ?? "").trim(),
        updatedAt: new Date(),
      })
      .where(eq(customTasks.id, body.id))
      .returning();
    return NextResponse.json({ ok: true, task: row });
  } catch {
    return NextResponse.json({ ok: false, error: "Жаңарту мүмкін болмады." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = Number(url.searchParams.get("id"));
    if (!id) {
      return NextResponse.json({ ok: false, error: "Идентификатор қажет." }, { status: 400 });
    }
    await db.delete(customTasks).where(eq(customTasks.id, id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Жою мүмкін болмады." }, { status: 500 });
  }
}
