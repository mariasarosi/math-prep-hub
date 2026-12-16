import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "./supabase/config";
import { createClient } from "./supabase/server";

export type Role = "profesor" | "elev";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isDemo: boolean;
};

export const DEMO_COOKIE = "mh_demo_role";

/** Cine e logat acum? Întoarce null dacă nimeni. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!isSupabaseConfigured) {
    const role = (await cookies()).get(DEMO_COOKIE)?.value;
    if (role !== "profesor" && role !== "elev") return null;
    return role === "profesor"
      ? { id: "demo-profesor", name: "Maria", email: "profesor@demo.ro", role, isDemo: true }
      : { id: "demo-elev", name: "Andrei", email: "elev@demo.ro", role, isDemo: true };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  return {
    id: user.id,
    email: user.email ?? "",
    name: profile?.full_name || user.email?.split("@")[0] || "Utilizator",
    role: profile?.role === "profesor" ? "profesor" : "elev",
    isDemo: false,
  };
});

/** Pentru pagini care cer cont: trimite la /login dacă nu e nimeni logat. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

/** Pentru pagini doar pentru profesor. */
export async function requireTeacher() {
  const user = await requireUser();
  if (user.role !== "profesor") redirect("/panou");
  return user;
}
