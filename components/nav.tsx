import Link from "next/link";

const links = [
  ["/", "Home"],
  ["/onboarding", "Onboarding"],
  ["/history", "History"],
  ["/social", "Social"],
  ["/settings", "Settings"],
] as const;

export function Nav() {
  return (
    <nav className="sticky top-0 z-10 flex flex-wrap gap-2 border-b border-slate-200 bg-white/95 p-3 backdrop-blur">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="rounded-full border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100">
          {label}
        </Link>
      ))}
    </nav>
  );
}
