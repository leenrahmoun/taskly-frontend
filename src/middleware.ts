import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            const rememberMeCookie = request.cookies.get("taskly-remember-me");
            const shouldPersist = rememberMeCookie?.value === "true";

            if (
              name.includes("sb-") ||
              name.includes("auth") ||
              name.includes("session")
            ) {
              if (shouldPersist) {
                response.cookies.set(name, value, {
                  ...options,
                  maxAge: 30 * 24 * 60 * 60, // 30 days
                  path: "/",
                  sameSite: "lax",
                  secure: process.env.NODE_ENV === "production",
                });
              } else {
                response.cookies.set(name, value, {
                  ...options,
                  path: "/",
                  sameSite: "lax",
                  secure: process.env.NODE_ENV === "production",
                });
              }
            } else {
              response.cookies.set(name, value, options);
            }
          });
        },
      },
    },
  );

  // Refresh session
  await supabase.auth.getSession();

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico|api).*)",
  ],
};
