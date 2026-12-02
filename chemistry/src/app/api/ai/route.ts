import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = `Сен — ChemLab 7 платформасының химия бойынша оқу көмекшісісің (7-сынып, Қазақстан).
Ережелер:
- Тек қазақ тілінде жауап бер.
- Ғылыми дәл, қарапайым тілмен түсіндір.
- Дайын үй тапсырмасының жауабын берме; жетелейтін сұрақтар мен кеңестер бер.
- Қауіпті тәжірибелерге (концентрлі қышқылдар, жарылыс қаупі бар газдар, ашық жалын) қадамдық нұсқаулық берме. Тек мұғалім көрсетімінде орындалатынын ескерт.
- Жауап 120 сөзден аспасын.`;

export async function GET() {
  const connected = Boolean(process.env.OPENAI_API_KEY);
  return NextResponse.json({
    connected,
    mode: connected ? "ai" : "reference",
    model: connected ? process.env.OPENAI_MODEL ?? "gpt-4o-mini" : null,
    message: connected
      ? "ЖИ қызметі қосылған."
      : "ЖИ API кілті қосылмаған. Жүйе анықтамалық режимде жұмыс істейді: жауаптар мұғалім дайындаған базадан алынады.",
  });
}

export async function POST(request: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return NextResponse.json(
      {
        connected: false,
        error: "ЖИ API қосылмаған. Анықтамалық режимді қолданыңыз.",
      },
      { status: 503 },
    );
  }

  let message = "";
  try {
    const body = (await request.json()) as { message?: string };
    message = (body.message ?? "").slice(0, 1200);
  } catch {
    return NextResponse.json({ error: "Сұраныс форматы дұрыс емес." }, { status: 400 });
  }

  if (!message.trim()) {
    return NextResponse.json({ error: "Сұрақ бос болмауы керек." }, { status: 400 });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 500,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ connected: true, error: "ЖИ қызметі жауап бермеді." }, { status: 502 });
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return NextResponse.json({ connected: true, error: "Бос жауап алынды." }, { status: 502 });
    }
    return NextResponse.json({ connected: true, answer });
  } catch {
    return NextResponse.json({ connected: true, error: "Желі қатесі. Кейінірек қайталап көріңіз." }, { status: 502 });
  }
}
