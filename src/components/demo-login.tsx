import { GraduationCap, Presentation } from "lucide-react";
import { demoLogin } from "@/app/auth/actions";

/** Apare doar când Supabase nu e configurat: intri ca profesor sau elev de probă. */
export function DemoLogin() {
  return (
    <div className="mb-6 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
      <p className="text-sm font-semibold text-amber-800">Mod demo</p>
      <p className="mt-1 mb-3 text-sm text-amber-700">
        Conturile reale nu sunt încă legate (Supabase). Poți vedea aplicația așa:
      </p>
      <form action={demoLogin} className="grid grid-cols-2 gap-2">
        <button
          name="role"
          value="profesor"
          className="flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-ink ring-1 ring-amber-200 hover:bg-amber-100"
        >
          <Presentation className="size-4" /> Profesor
        </button>
        <button
          name="role"
          value="elev"
          className="flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-ink ring-1 ring-amber-200 hover:bg-amber-100"
        >
          <GraduationCap className="size-4" /> Elev
        </button>
      </form>
    </div>
  );
}
