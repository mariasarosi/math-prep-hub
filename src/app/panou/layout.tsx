import { Suspense } from "react";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { NavLinks } from "@/components/nav-links";
import { signOut } from "@/app/auth/actions";
import { requireUser } from "@/lib/auth";

export default function PanouLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="border-b border-brand-100 bg-white px-4 py-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:flex-col lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
        <div className="mb-4 flex items-center justify-between lg:mb-8">
          <Logo href="/panou" />
        </div>
        <NavLinks role={user.role} />

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-50 p-3 lg:mt-auto">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 text-sm font-semibold text-white">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
            <p className="text-xs text-brand-700">
              {user.role === "profesor" ? "Profesor" : "Elev"}
              {user.isDemo && " · demo"}
            </p>
          </div>
          <form action={signOut}>
            <button title="Ieși din cont" className="rounded-lg p-2 text-gray-500 hover:bg-white hover:text-red-600">
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
      </aside>

      <main className="bg-grid flex-1 px-5 py-8 sm:px-10 lg:py-12">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}

function ShellSkeleton() {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="h-20 border-b border-brand-100 bg-white lg:h-screen lg:w-64 lg:border-r" />
      <main className="flex-1 px-10 py-12">
        <div className="h-10 w-64 animate-pulse rounded-xl bg-brand-100" />
      </main>
    </div>
  );
}
