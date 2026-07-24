import { redirect } from "next/navigation";
import { createServerClient_ } from "@/lib/supabase/server";
import { AppShell } from "@/features/layout/components/app-shell";

export default async function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerClient_();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const rawName = user.user_metadata?.name;
  const rawJobTitle = user.user_metadata?.job_title;
  const fallbackName =
    user.email?.split("@")[0]?.replace(/[._-]+/g, " ") || "User";
  const displayName =
    typeof rawName === "string" && rawName.trim() ? rawName : fallbackName;
  const jobTitle =
    typeof rawJobTitle === "string" && rawJobTitle.trim() ? rawJobTitle : "";

  return (
    <AppShell userName={displayName} jobTitle={jobTitle}>
      {children}
    </AppShell>
  );
}
