"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/auth/actions";

type Field = { name: string; label: string; type: string; autoComplete?: string };

export function AuthForm({
  action,
  fields,
  submitLabel,
  disabled,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  fields: Field[];
  submitLabel: string;
  disabled?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {fields.map((f) => (
        <label key={f.name} className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">{f.label}</span>
          <input
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required
            disabled={disabled}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100 disabled:opacity-50"
          />
        </label>
      ))}

      {state.error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{state.error}</p>}
      {state.message && (
        <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending || disabled}
        className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700 disabled:opacity-50"
      >
        {pending ? "Se încarcă…" : submitLabel}
      </button>
    </form>
  );
}
