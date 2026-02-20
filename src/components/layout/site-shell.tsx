import Link from "next/link";
import { getProfile } from "@/lib/content";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const profile = getProfile();

  return (
    <div>
      <header className="container">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="text-3xl italic tracking-tight"
            style={{ color: "rgba(255,255,255,0.95)" }}
          >
            {profile.name}
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm uppercase tracking-[0.12em] text-white/70">
            {profile.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
