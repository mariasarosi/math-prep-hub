import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { DemoLogin } from "@/components/demo-login";
import { signUp } from "@/app/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SignUpPage() {
  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Cont nou de elev</h1>
      <p className="mt-1 mb-6 text-gray-600">Durează un minut. Profesorul vede apoi contul tău.</p>

      {!isSupabaseConfigured && <DemoLogin />}

      <AuthForm
        action={signUp}
        submitLabel="Creează contul"
        disabled={!isSupabaseConfigured}
        fields={[
          { name: "fullName", label: "Nume și prenume", type: "text", autoComplete: "name" },
          { name: "email", label: "Email", type: "email", autoComplete: "email" },
          { name: "password", label: "Parolă (minim 6 caractere)", type: "password", autoComplete: "new-password" },
        ]}
      />

      <p className="mt-6 text-center text-sm text-gray-600">
        Ai deja cont?{" "}
        <Link href="/login" className="font-semibold text-brand-600 hover:underline">
          Intră în cont
        </Link>
      </p>
    </>
  );
}
