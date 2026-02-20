import Link from "next/link";

type ListRowProps = {
  label: string;
  right?: string;
  href: string;
};

export function ListRow({ label, right, href }: ListRowProps) {
  return (
    <Link
      href={href}
      className="group flex items-baseline gap-3 py-2"
      style={{ color: "rgba(255,255,255,0.78)" }}
    >
      <span className="text-xl italic whitespace-nowrap">{label}</span>
      <span className="relative top-[-4px] min-w-[20px] flex-1 border-b border-white/20 transition-colors group-hover:border-white/75" />
      {right ? (
        <span className="whitespace-nowrap text-sm text-white/45 transition-colors group-hover:text-white/80">
          {right}
        </span>
      ) : null}
    </Link>
  );
}
