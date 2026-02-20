import Image from "next/image";
import { MermaidDiagram } from "@/components/case-study/mermaid-diagram";
import type { CaseStudySection } from "@/types/content";

export function CaseStudyRenderer({ sections }: { sections: CaseStudySection[] }) {
  return (
    <div className="mt-10 space-y-12">
      {sections.map((section, index) => {
        if (section.type === "intro" || section.type === "reflection") {
          return (
            <section key={`${section.type}-${index}`} className="space-y-3">
              <h2 className="text-2xl italic">{section.heading}</h2>
              <p className="leading-8 text-white/75">{section.body}</p>
            </section>
          );
        }

        if (section.type === "stats") {
          return (
            <section key={`${section.type}-${index}`} className="space-y-5">
              <h2 className="text-2xl italic">{section.heading}</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {section.items.map((item) => (
                  <div key={item.label} className="border border-white/25 p-4">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/55">{item.label}</p>
                    <p className="mt-2 text-2xl italic text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (section.type === "timeline") {
          return (
            <section key={`${section.type}-${index}`} className="space-y-5">
              <h2 className="text-2xl italic">{section.heading}</h2>
              <ol className="space-y-4">
                {section.steps.map((step, stepIndex) => (
                  <li key={step.title} className="border-l border-white/30 pl-4">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/60">Step {stepIndex + 1}</p>
                    <p className="mt-1 text-lg text-white">{step.title}</p>
                    <p className="mt-1 text-white/70">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          );
        }

        if (section.type === "mermaid") {
          return (
            <section key={`${section.type}-${index}`} className="space-y-5">
              <h2 className="text-2xl italic">{section.heading}</h2>
              <div className="border border-white/25 bg-white/5 p-4">
                <MermaidDiagram chart={section.chart} />
              </div>
              {section.caption ? <p className="text-sm italic text-white/65">{section.caption}</p> : null}
            </section>
          );
        }

        return (
          <section key={`${section.type}-${index}`} className="space-y-5">
            <h2 className="text-2xl italic">{section.heading}</h2>
            {section.mediaType === "image" ? (
              <Image
                src={section.src}
                alt={section.alt}
                width={1280}
                height={720}
                className="h-auto w-full border border-white/15 object-cover"
              />
            ) : (
              <video src={section.src} controls className="h-auto w-full border border-white/15" />
            )}
            {section.caption ? <p className="text-sm italic text-white/65">{section.caption}</p> : null}
          </section>
        );
      })}
    </div>
  );
}
