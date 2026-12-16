import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 font-display text-lg font-semibold text-white shadow-md shadow-brand-500/30">
        π
      </span>
      <span className="font-display text-xl font-semibold text-ink">Math Hub</span>
    </Link>
  );
}
