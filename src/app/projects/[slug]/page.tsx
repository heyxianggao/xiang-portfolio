import { notFound } from "next/navigation";
import { CaseStudyRenderer } from "@/components/case-study/case-study-renderer";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getCaseStudies().map((caseStudy) => ({ slug: caseStudy.slug }));
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const caseStudy = getCaseStudyBySlug(params.slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <article className="container">
      <p className="text-xs uppercase tracking-[0.12em] text-white/55">
        {caseStudy.role} · {caseStudy.timeline}
      </p>
      <h1 className="mt-2 text-5xl italic tracking-tight text-white">{caseStudy.title}</h1>
      <p className="mt-4 max-w-[680px] text-lg leading-8 text-white/75">{caseStudy.heroSummary}</p>
      <CaseStudyRenderer sections={caseStudy.sections} />
    </article>
  );
}
