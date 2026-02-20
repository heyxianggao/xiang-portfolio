import { ListRow } from "@/components/ui/list-row";
import { SectionLabel } from "@/components/ui/section-label";
import { getProjects } from "@/lib/content";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="container">
      <h1 className="text-5xl italic tracking-tight text-white">Projects</h1>
      <p className="mt-3 max-w-[640px] text-white/70">
        Selected product, brand, and systems work. Each case study uses reusable, structured sections for fast updates.
      </p>

      <SectionLabel>Case Studies</SectionLabel>
      <div>
        {projects.map((project) => (
          <ListRow key={project.slug} label={project.name} right={project.year} href={`/projects/${project.slug}`} />
        ))}
      </div>
    </div>
  );
}
