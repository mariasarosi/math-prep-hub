import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "./config";

/**
 * Rulează la fiecare cerere: reîmprospătează sesiunea Supabase
 * și trimite la /login pe cine nu e logat și încearcă să intre în /panou.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const isPanou = request.nextUrl.pathname.startsWith("/panou");

  if (!isSupabaseConfigured) {
    // Mod demo: verificăm doar cookie-ul de demo.
    if (isPanou && !request.cookies.get("mh_demo_role")) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers ?? {}).forEach(([key, value]) =>
          response.headers.set(key, value),
        );
      },
    },
  });

  const { data } = await supabase.auth.getClaims();

  if (isPanou && !data?.claims) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return response;
}
