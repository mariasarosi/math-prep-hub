// Citește setările Supabase din fișierul .env.local.
// Dacă lipsesc, aplicația pornește în „mod demo” (fără conturi reale).
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
