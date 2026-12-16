import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { DemoLogin } from "@/components/demo-login";
import { signIn } from "@/app/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginPage() {
  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Bine ai revenit!</h1>
      <p className="mt-1 mb-6 text-gray-600">Intră în contul tău Math Hub.</p>

      {!isSupabaseConfigured && <DemoLogin />}

      <AuthForm
        action={signIn}
        submitLabel="Intră în cont"
        disabled={!isSupabaseConfigured}
        fields={[
          { name: "email", label: "Email", type: "email", autoComplete: "email" },
          { name: "password", label: "Parolă", type: "password", autoComplete: "current-password" },
        ]}
      />

      <p className="mt-6 text-center text-sm text-gray-600">
        Nu ai cont?{" "}
        <Link href="/inregistrare" className="font-semibold text-brand-600 hover:underline">
          Creează unul
        </Link>
      </p>
    </>
  );
}
