import { labWorks } from "@/data/labs";
import { practiceWorks } from "@/data/practices";
import type { Work, WorkKind } from "@/lib/types";

export const allWorks: Work[] = [...labWorks, ...practiceWorks];

export function getWorks(kind: WorkKind): Work[] {
  return kind === "lab" ? labWorks : practiceWorks;
}

export function getWorkBySlug(slug: string): Work | undefined {
  return allWorks.find((work) => work.slug === slug);
}

export function getWorkById(id: string): Work | undefined {
  return allWorks.find((work) => work.id === id);
}

export function workHref(work: Work): string {
  return work.kind === "lab"
    ? `/zertkhanalyq-zhumystar/${work.slug}`
    : `/praktikalyq-zhumystar/${work.slug}`;
}

export const workListHref: Record<WorkKind, string> = {
  lab: "/zertkhanalyq-zhumystar",
  practice: "/praktikalyq-zhumystar",
};

export function totalTasks(): number {
  return allWorks.reduce((sum, work) => sum + work.tasks.length, 0);
}

export const accentClasses: Record<
  string,
  { chip: string; icon: string; ring: string; text: string; soft: string; bar: string }
> = {
  teal: {
    chip: "from-teal-400 to-emerald-500",
    icon: "bg-teal-500/10 text-teal-600",
    ring: "hover:border-teal-300",
    text: "text-teal-600",
    soft: "bg-teal-50",
    bar: "from-teal-400 to-emerald-500",
  },
  violet: {
    chip: "from-violet-500 to-fuchsia-500",
    icon: "bg-violet-500/10 text-violet-600",
    ring: "hover:border-violet-300",
    text: "text-violet-600",
    soft: "bg-violet-50",
    bar: "from-violet-500 to-fuchsia-500",
  },
  blue: {
    chip: "from-sky-500 to-blue-600",
    icon: "bg-sky-500/10 text-sky-600",
    ring: "hover:border-sky-300",
    text: "text-sky-600",
    soft: "bg-sky-50",
    bar: "from-sky-500 to-blue-600",
  },
  cyan: {
    chip: "from-cyan-400 to-sky-500",
    icon: "bg-cyan-500/10 text-cyan-600",
    ring: "hover:border-cyan-300",
    text: "text-cyan-600",
    soft: "bg-cyan-50",
    bar: "from-cyan-400 to-sky-500",
  },
  amber: {
    chip: "from-amber-400 to-orange-500",
    icon: "bg-amber-500/10 text-amber-600",
    ring: "hover:border-amber-300",
    text: "text-amber-600",
    soft: "bg-amber-50",
    bar: "from-amber-400 to-orange-500",
  },
  rose: {
    chip: "from-rose-400 to-pink-500",
    icon: "bg-rose-500/10 text-rose-600",
    ring: "hover:border-rose-300",
    text: "text-rose-600",
    soft: "bg-rose-50",
    bar: "from-rose-400 to-pink-500",
  },
  emerald: {
    chip: "from-emerald-400 to-teal-500",
    icon: "bg-emerald-500/10 text-emerald-600",
    ring: "hover:border-emerald-300",
    text: "text-emerald-600",
    soft: "bg-emerald-50",
    bar: "from-emerald-400 to-teal-500",
  },
};

export function accents(key: string) {
  return accentClasses[key] ?? accentClasses.teal;
}
