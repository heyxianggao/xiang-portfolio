import { notFound } from "next/navigation";
import { getWritingBySlug, getWritingPosts } from "@/lib/content";

export function generateStaticParams() {
  return getWritingPosts().map((post) => ({ slug: post.slug }));
}

export default function WritingDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getWritingBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container">
      <p className="text-xs uppercase tracking-[0.12em] text-white/55">{post.date}</p>
      <h1 className="mt-2 text-5xl italic tracking-tight text-white">{post.title}</h1>
      <div className="mt-8 space-y-6">
        {post.body.map((paragraph) => (
          <p key={paragraph.slice(0, 20)} className="max-w-[680px] text-lg leading-8 text-white/75">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
