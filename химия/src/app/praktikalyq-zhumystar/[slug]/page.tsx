import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { practiceWorks } from "@/data/practices";
import { getWorkBySlug } from "@/data/works";
import { WorkDetail } from "@/components/work-detail";

export function generateStaticParams() {
  return practiceWorks.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work || work.kind !== "practice") return { title: "Жұмыс табылмады" };
  return {
    title: `№${work.number}. ${work.title}`,
    description: work.short,
  };
}

export default async function PracticeWorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work || work.kind !== "practice") notFound();
  return <WorkDetail work={work} />;
}
