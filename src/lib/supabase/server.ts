import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function createServerClient_() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              const rememberMeCookie = cookieStore.get("taskly-remember-me");
              const shouldPersist = rememberMeCookie?.value === "true";

              if (
                name.includes("sb-") ||
                name.includes("auth") ||
                name.includes("session")
              ) {
                if (shouldPersist) {
                  cookieStore.set(name, value, {
                    ...options,
                    maxAge: 30 * 24 * 60 * 60, // 30 days
                    path: "/",
                    sameSite: "lax",
                    secure: process.env.NODE_ENV === "production",
                  });
                } else {
                  cookieStore.set(name, value, {
                    ...options,
                    path: "/",
                    sameSite: "lax",
                    secure: process.env.NODE_ENV === "production",
                  });
                }
              } else {
                cookieStore.set(name, value, options);
              }
            });
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware handling cookie setting client-side.
          }
        },
      },
    },
  );
}
