"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; message?: string };

function translateError(message: string) {
  if (message.includes("Invalid login credentials")) return "Email sau parolă greșită.";
  if (message.includes("Email not confirmed"))
    return "Confirmă mai întâi adresa de email (verifică inbox-ul).";
  if (message.includes("already registered")) return "Există deja un cont cu acest email.";
  if (message.includes("Password should be")) return "Parola trebuie să aibă minim 6 caractere.";
  return "A apărut o eroare. Încearcă din nou.";
}

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) return { error: "Supabase nu e configurat încă. Folosește modul demo." };

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Completează emailul și parola." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: translateError(error.message) };

  redirect("/panou");
}

export async function signUp(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) return { error: "Supabase nu e configurat încă. Folosește modul demo." };

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!fullName || !email || !password) return { error: "Completează toate câmpurile." };
  if (password.length < 6) return { error: "Parola trebuie să aibă minim 6 caractere." };

  const supabase = await createClient();
  // Orice cont nou este „elev”. Rolul de profesor se setează doar din Supabase (vezi README).
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) return { error: translateError(error.message) };

  if (data.session) redirect("/panou");
  return { message: "Cont creat! Verifică emailul și apasă pe linkul de confirmare, apoi intră în cont." };
}

export async function signOut() {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  (await cookies()).delete(DEMO_COOKIE);
  redirect("/login");
}

/** Mod demo: funcționează doar când Supabase NU e configurat. */
export async function demoLogin(formData: FormData) {
  if (isSupabaseConfigured) redirect("/login");
  const role = formData.get("role") === "profesor" ? "profesor" : "elev";
  (await cookies()).set(DEMO_COOKIE, role, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/panou");
}
