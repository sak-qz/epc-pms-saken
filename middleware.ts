import { NextResponse, type NextRequest } from "next/server";

import { createServerClient } from "@supabase/ssr";
import { updateSession } from "@/lib/supabase/middleware";
import { getSupabaseEnv } from "@/lib/supabase/env";

const PUBLIC_PATH_PREFIXES = ["/login", "/auth/callback", "/favicon", "/_next"];
const PROTECTED_PATH_PREFIXES = [
  "/dashboard",
  "/fidic-email",
  "/gate-reviews",
  "/risks",
  "/interfaces",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATH_PREFIXES.some((p) => pathname.startsWith(p));

  const response = await updateSession(request);

  if (isPublic) return response;

  const isProtected =
    pathname === "/" ||
    PROTECTED_PATH_PREFIXES.some((p) => pathname.startsWith(p));

  if (!isProtected) return response;

  const { url, anonKey } = getSupabaseEnv();
  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!.*\\..*|_next/static|_next/image).*)"],
};

