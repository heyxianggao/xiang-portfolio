import { ListRow } from "@/components/ui/list-row";
import { SectionLabel } from "@/components/ui/section-label";
import { getWritings } from "@/lib/content";

export default function WritingPage() {
  const writings = getWritings();

  return (
    <div className="container">
      <h1 className="text-5xl italic tracking-tight text-white">Writing</h1>
      <p className="mt-3 max-w-[640px] text-white/70">
        Notes on design craft, decision making, and product narratives.
      </p>

      <SectionLabel>Posts</SectionLabel>
      <div>
        {writings.map((post) => (
          <ListRow key={post.slug} label={post.title} right={post.date.slice(0, 4)} href={`/writing/${post.slug}`} />
        ))}
      </div>
    </div>
  );
}
