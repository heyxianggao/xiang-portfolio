import Link from "next/link";
import { ListRow } from "@/components/ui/list-row";
import { SectionLabel } from "@/components/ui/section-label";
import { getProfile, getProjects, getWritings } from "@/lib/content";

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const writings = getWritings();

  return (
    <div className="container">
      <h1 className="text-[clamp(40px,7.5vw,64px)] leading-[1.05] italic tracking-tight text-white">
        {profile.name}
      </h1>
      <p className="mt-4 max-w-[620px] text-lg leading-8 text-white/70">
        {profile.summary} Based in {profile.location}.
      </p>

      <SectionLabel>Projects</SectionLabel>
      <div>
        {projects.map((project) => (
          <ListRow key={project.slug} label={project.name} right={project.year} href={`/projects/${project.slug}`} />
        ))}
      </div>

      <SectionLabel>Writing</SectionLabel>
      <div>
        {writings.map((writing) => (
          <ListRow key={writing.slug} label={writing.title} right={writing.date.slice(0, 4)} href={`/writing/${writing.slug}`} />
        ))}
      </div>

      <div className="mt-12">
        <Link href="/contact" className="inline-block border border-white/35 px-6 py-2 uppercase tracking-[0.12em] text-sm text-white/90 hover:bg-white/10">
          Get in touch
        </Link>
      </div>
    </div>
  );
}
