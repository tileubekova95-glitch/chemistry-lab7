"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Atom,
  Beaker,
  Brain,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  Home,
  Info,
  Menu,
  Microscope,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { useProgress } from "@/components/progress-provider";

const nav = [
  { href: "/", label: "Басты бет", icon: Home },
  { href: "/zertkhanalyq-zhumystar", label: "Зертханалық жұмыстар", icon: FlaskConical },
  { href: "/praktikalyq-zhumystar", label: "Практикалық жұмыстар", icon: Beaker },
  { href: "/virtual-zertkhana", label: "Виртуалды зертхана", icon: Atom },
  { href: "/qauipsizdik-erejeleri", label: "Қауіпсіздік ережелері", icon: ShieldCheck },
  { href: "/khimiyalyq-quraldar", label: "Химиялық құрал-жабдықтар", icon: Microscope },
  { href: "/bilimdi-tekseru", label: "Білімді тексеру", icon: ClipboardCheck },
  { href: "/zhi-komekshi", label: "ЖИ көмекші", icon: Sparkles },
  { href: "/menin-natizhelerim", label: "Менің нәтижелерім", icon: UserRound },
  { href: "/zhoba-turaly", label: "Жоба туралы", icon: Info },
];

const primaryHrefs = ["/", "/zertkhanalyq-zhumystar", "/praktikalyq-zhumystar", "/virtual-zertkhana"];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { points, ready } = useProgress();

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="container-x flex h-[68px] items-center justify-between gap-3">
        <Link href="/" aria-label="ChemLab 7 басты бет" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Негізгі мәзір">
          {nav
            .filter((item) => primaryHrefs.includes(item.href))
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-2 text-[13px] font-semibold transition ${
                  isActive(item.href)
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              onBlur={() => window.setTimeout(() => setMoreOpen(false), 180)}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-semibold transition ${
                moreOpen ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"
              }`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              Тағы бөлімдер <ChevronDown className={`h-3.5 w-3.5 transition ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10"
              >
                {nav
                  .filter((item) => !primaryHrefs.includes(item.href))
                  .map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                      >
                        <Icon className="h-4 w-4 text-teal-600" />
                        {item.label}
                      </Link>
                    );
                  })}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/menin-natizhelerim" className="hidden items-center gap-2 rounded-full border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-bold text-teal-800 md:flex">
            <Brain className="h-3.5 w-3.5" />
            {ready ? `${points} балл` : "Менің прогрессім"}
          </Link>
          <Link href="/zertkhanalyq-zhumystar" className="btn btn-primary hidden !px-4 !py-2 !text-[13px] lg:inline-flex">
            Зерттеуді бастау
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 xl:hidden"
            aria-label={mobileOpen ? "Мәзірді жабу" : "Мәзірді ашу"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white xl:hidden">
          <div className="container-x grid gap-1 py-3 sm:grid-cols-2">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    isActive(item.href) ? "bg-teal-50 text-teal-800" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4 text-teal-600" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/mugalim"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ClipboardCheck className="h-4 w-4 text-violet-600" />
              Мұғалім кабинеті
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
