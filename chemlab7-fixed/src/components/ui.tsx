import Link from "next/link";
import type { ReactNode } from "react";
import {
  Atom,
  Beaker,
  BookOpen,
  Bubbles,
  Construction,
  Disc,
  DoorOpen,
  Droplet,
  Droplets,
  Fan,
  FlaskConical,
  FlaskRound,
  Funnel,
  Glasses,
  Hand,
  HeartPulse,
  Home,
  Microscope,
  Pipette,
  Ruler,
  Scale,
  Scissors,
  Shield,
  ShieldCheck,
  Shirt,
  Skull,
  Soup,
  Sparkles,
  Thermometer,
  Trophy,
  UtensilsCrossed,
  Wind,
  Zap,
  Brain,
  Flame,
  TestTube,
  CircleDot,
  CircleCheck,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  flask: FlaskConical,
  filter: Funnel,
  sparkles: Sparkles,
  thermometer: Thermometer,
  droplets: Droplets,
  flame: Flame,
  atom: Atom,
  scale: Scale,
  zap: Zap,
  wind: Wind,
  lungs: HeartPulse,
  shield: ShieldCheck,
  microscope: Microscope,
  bubbles: Bubbles,
  testTube: TestTube,
  flaskRound: FlaskRound,
  beaker: Beaker,
  ruler: Ruler,
  pipette: Pipette,
  stand: Construction,
  spatula: Soup,
  filterPaper: Funnel,
  dish: Disc,
  burner: Flame,
  brain: Brain,
  trophy: Trophy,
  book: BookOpen,
  nose: Wind,
  pour: Droplets,
  alert: Shield,
  clean: Sparkles,
  vent: Fan,
  home: Home,
  goggles: Glasses,
  gloves: Hand,
  heat: Thermometer,
  noFood: UtensilsCrossed,
  exit: DoorOpen,
  coat: Shirt,
  hair: Scissors,
  skull: Skull,
  corrosive: Droplet,
  check: CircleCheck,
  dot: CircleDot,
};

export function ChemIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? FlaskConical;
  return <Icon className={className} aria-hidden="true" />;
}

export function PageHero({
  eyebrow,
  title,
  description,
  chips,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  chips?: string[];
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`hero-mesh relative overflow-hidden text-white ${compact ? "py-10" : "py-14 md:py-16"}`}>
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-16 top-4 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="container-x relative">
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-[11.5px] text-slate-300/90" aria-label="Навигация жолы">
          <Link href="/" className="hover:text-teal-300">Басты бет</Link>
          <span className="text-slate-500">/</span>
          <span className="text-teal-200">{eyebrow}</span>
        </nav>
        <h1 className="max-w-4xl text-3xl font-bold leading-tight sm:text-4xl md:text-[2.7rem]">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
        {chips && chips.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-teal-100 backdrop-blur"
              >
                <CircleDot className="h-3 w-3 text-teal-300" />
                {chip}
              </span>
            ))}
          </div>
        )}
        {children && <div className="mt-7">{children}</div>}
        <MoleculeDecor />
      </div>
    </section>
  );
}

export function MoleculeDecor() {
  return (
    <div className="pointer-events-none absolute right-6 top-8 hidden h-40 w-40 opacity-70 lg:block" aria-hidden="true">
      <svg viewBox="0 0 160 160" className="h-full w-full">
        <g stroke="rgba(94,234,212,0.55)" strokeWidth="1.6" fill="none">
          <path d="M40 110 80 60l40 50M80 60V22M40 110l-22 20M120 110l22 20" />
          <path d="M80 60 118 40M80 60 42 40" />
        </g>
        <g>
          <circle cx="80" cy="60" r="9" fill="#2dd4bf" />
          <circle cx="40" cy="110" r="7" fill="#a78bfa" />
          <circle cx="120" cy="110" r="7" fill="#38bdf8" />
          <circle cx="80" cy="22" r="5" fill="#f9a8d4" />
          <circle cx="18" cy="130" r="4" fill="#fcd34d" />
          <circle cx="142" cy="130" r="4" fill="#fcd34d" />
        </g>
      </svg>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`mb-8 flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-teal-600">{eyebrow}</p>
        )}
        <h2 className="text-2xl font-bold text-slate-900 sm:text-[1.75rem]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ProgressBar({
  value,
  className = "",
  barClassName = "from-teal-400 to-violet-500",
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const safe = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-200/80 ${className}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r ${barClassName} transition-all duration-700`}
        style={{ width: `${safe}%` }}
        role="progressbar"
        aria-valuenow={safe}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}

export function Callout({
  tone = "info",
  title,
  children,
  icon = "shield",
}: {
  tone?: "info" | "warn" | "danger" | "ok" | "violet";
  title: string;
  children: ReactNode;
  icon?: string;
}) {
  const tones: Record<string, string> = {
    info: "border-sky-200 bg-sky-50/80 text-sky-950",
    warn: "border-amber-200 bg-amber-50/80 text-amber-950",
    danger: "border-rose-200 bg-rose-50/80 text-rose-950",
    ok: "border-emerald-200 bg-emerald-50/80 text-emerald-950",
    violet: "border-violet-200 bg-violet-50/80 text-violet-950",
  };
  const iconTones: Record<string, string> = {
    info: "bg-sky-500",
    warn: "bg-amber-500",
    danger: "bg-rose-500",
    ok: "bg-emerald-500",
    violet: "bg-violet-500",
  };
  return (
    <div className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white ${iconTones[tone]}`}>
          <ChemIcon name={icon} className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-bold">{title}</p>
          <div className="mt-1 text-[13px] leading-relaxed opacity-90">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function StatPill({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-50 text-teal-600">
        <ChemIcon name={icon} className="h-4 w-4" />
      </span>
      <span>
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
        <span className="block text-sm font-bold text-slate-900">{value}</span>
      </span>
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
      <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-400">
        <CircleDot className="h-5 w-5" />
      </span>
      <p className="text-sm font-bold text-slate-700">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-[13px] text-slate-500">{description}</p>
    </div>
  );
}
