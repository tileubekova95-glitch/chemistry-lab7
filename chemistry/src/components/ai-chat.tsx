"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Info,
  Lightbulb,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { aiKnowledge, aiSuggestions, type AiEntry } from "@/data/ai";
import { useProgress } from "@/components/progress-provider";

type Message = { id: string; role: "user" | "assistant"; text: string; hint?: string; topic?: string };

function findAnswer(question: string): AiEntry | null {
  const normalized = question.toLowerCase();
  let best: { entry: AiEntry; score: number } | null = null;
  for (const entry of aiKnowledge) {
    let score = 0;
    for (const keyword of entry.questions) {
      const parts = keyword.split(/\s+/);
      if (normalized.includes(keyword)) score += 6;
      for (const part of parts) {
        if (part.length > 3 && normalized.includes(part)) score += 1;
      }
    }
    if (normalized.includes(entry.topic.toLowerCase())) score += 3;
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best?.entry ?? null;
}

const fallbackText =
  "Бұл сұрақ анықтамалық базада толық кездеспеді. Сұрағыңызды нақтылап көріңіз: қай тақырып (қоспа, сандық өлшеу, индикатор, жану, тыныс алу) қызықтырады? Сондай-ақ «Зертханалық жұмыстар» бөліміндегі теориялық мәліметті оқып, сұрақты мұғалімге қоюға болады.";

export function AiChat() {
  const { countAiQuestion } = useProgress();
  const [connected, setConnected] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Сәлем! Мен ChemAI — ChemLab 7 платформасының оқу көмекшісімін. Химиялық ұғымдар мен формулаларды түсіндіруге, бақылау нәтижелерін талдауға және қорытындыны өз бетінше тұжырымдауға көмектесемін. Қауіпті тәжірибе бойынша қадамдық нұсқаулық бермеймін — ол тек мұғаліммен орындалады.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/api/ai")
      .then((res) => res.json())
      .then((data: { connected?: boolean }) => setConnected(Boolean(data.connected)))
      .catch(() => setConnected(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const send = async (raw?: string) => {
    const question = (raw ?? input).trim();
    if (!question || loading) return;
    setInput("");
    countAiQuestion();
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: question }]);
    setLoading(true);

    if (connected) {
      try {
        const response = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question }),
        });
        const data = (await response.json()) as { answer?: string; error?: string };
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: data.answer ?? data.error ?? "Жауап алынбады. Анықтамалық режимді қолданыңыз.",
          },
        ]);
      } catch {
        const entry = findAnswer(question);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: "ЖИ қызметіне қосылу мүмкін болмады. Анықтамалық жауап: " + (entry?.answer ?? fallbackText),
            hint: entry?.hint,
            topic: entry?.topic,
          },
        ]);
      } finally {
        setLoading(false);
      }
      return;
    }

    const entry = findAnswer(question);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: entry?.answer ?? fallbackText,
          hint: entry?.hint,
          topic: entry?.topic,
        },
      ]);
      setLoading(false);
    }, 380);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_310px]">
      <div className="card flex min-h-[560px] flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-teal-500 text-white">
              <Bot className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-slate-900">ChemAI көмекші</p>
              <p className="text-[10.5px] text-slate-500">Қазақ тілінде · оқу режимі</p>
            </div>
          </div>
          <span
            className={`chip ${
              connected === null
                ? "bg-slate-200 text-slate-600"
                : connected
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
            }`}
          >
            {connected === null ? "Тексерілуде…" : connected ? "ЖИ қосылған" : "Анықтамалық режим"}
          </span>
        </div>

        {connected === false && (
          <div className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-[11.5px] leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Бұл сәтте генеративті ЖИ API қосылмаған. Сондықтан жауаптар мұғалім дайындаған
            анықтамалық базадан беріледі — жүйе ЖИ елесін жасамайды.
          </div>
        )}

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-700">
                  <Bot className="h-3.5 w-3.5" />
                </span>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                  message.role === "user"
                    ? "rounded-br-md bg-slate-900 text-white"
                    : "rounded-bl-md border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {message.topic && (
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-teal-600">{message.topic}</p>
                )}
                <p className="whitespace-pre-line">{message.text}</p>
                {message.hint && (
                  <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-[11.5px] text-amber-900">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {message.hint}
                  </p>
                )}
              </div>
              {message.role === "user" && (
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-200 text-slate-600">
                  <User className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-[12px] text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-teal-600" /> ChemAI жауап дайындап жатыр…
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-slate-200 p-3">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send();
                }
              }}
              className="field"
              placeholder="Химия туралы сұрағыңызды жазыңыз…"
              aria-label="ChemAI-ге сұрақ"
            />
            <button type="button" onClick={() => void send()} className="btn btn-primary !px-4" disabled={loading}>
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Жіберу</span>
            </button>
          </div>
          <p className="mt-1.5 text-[10.5px] text-slate-400">
            Кеңес: «түсіндір», «салыстыр», «қалай тексеремін» деп нақты сұраңыз. Дайын жауап берілмейді — жетелейтін көмек көрсетіледі.
          </p>
        </div>
      </div>

      <aside className="space-y-3">
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" /> Дайын сұрақтар
          </p>
          <div className="mt-2 space-y-1.5">
            {aiSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void send(suggestion)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-left text-[11.5px] font-medium text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800">
            <BookOpen className="h-3.5 w-3.5 text-teal-600" /> Анықтамалық тақырыптар
          </p>
          <ul className="mt-2 space-y-1 text-[11.5px] text-slate-500">
            {aiKnowledge.map((entry) => (
              <li key={entry.id}>• {entry.topic}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-[11.5px] leading-relaxed text-teal-900">
          <p className="flex items-center gap-1.5 font-bold">
            <ShieldCheck className="h-3.5 w-3.5" /> Қауіпсіздік ережесі
          </p>
          <p className="mt-1">
            ChemAI қауіпті реактивтермен жұмыс істеу нұсқаулығын бермейді. Қауіпті тәжірибелер тек
            мұғалім көрсетімінде оқытылады.
          </p>
        </div>

        <Link href="/menin-natizhelerim" className="btn btn-ghost w-full !text-[12px]">
          Нәтижелерімді көру <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>
    </div>
  );
}
