import { getProfile } from "@/lib/content";

export default function AboutPage() {
  const profile = getProfile();

  return (
    <div className="container">
      <h1 className="text-5xl italic tracking-tight text-white">About</h1>
      <p className="mt-5 max-w-[700px] text-lg leading-8 text-white/75">
        I am {profile.name}, a designer and builder based in {profile.location}. I work on product surfaces, brand
        systems, and growth narratives. My process combines strategic framing with high craft execution.
      </p>
      <p className="mt-5 max-w-[700px] text-lg leading-8 text-white/75">
        This portfolio is built as a structured system: reusable case study templates, data-driven content, and
        lightweight components that make publishing new work fast.
      </p>
    </div>
  );
}
