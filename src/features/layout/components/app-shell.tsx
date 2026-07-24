"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AppNavbar } from "@/features/layout/components/app-navbar";
import { AppSidebar } from "@/features/layout/components/app-sidebar";
import { TasklyLogo } from "@/features/layout/components/taskly-logo";
import { UserAvatar } from "@/features/layout/components/user-avatar";
import { navigationItems } from "@/features/layout/constants/navigation-items";
import { createClient } from "@/lib/supabase/client";

type AppShellProps = {
  children: React.ReactNode;
  userName?: string | null;
  jobTitle?: string | null;
};

export function AppShell({ children, userName, jobTitle }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      previouslyFocusedElementRef.current?.focus();
      return;
    }

    previouslyFocusedElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      drawerPanelRef.current?.focus();
    }
  }, [isMobileMenuOpen]);

  async function handleLogout() {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) {
        setLogoutError("We could not log you out. Please try again.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setLogoutError("We could not log you out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-[#F9F9FF]">
      <div className="hidden lg:flex">
        <AppSidebar
          isCollapsed={isCollapsed}
          onToggleCollapsed={() => setIsCollapsed((current) => !current)}
        />
      </div>

      <div className="flex min-h-screen flex-1 flex-col overflow-x-hidden">
        <header className="flex h-16 items-center justify-between border-b border-[rgba(0,0,0,0.1)] bg-[#F9F9FF] px-4 py-3 lg:hidden">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#041B3C] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F9FF] focus-visible:outline-none"
          >
            <svg
              viewBox="0 0 18 16"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 2.5h16M1 8h16M1 13.5h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="min-w-0 flex-1 px-3">
            <TasklyLogo />
          </div>

          <div className="shrink-0">
            <UserAvatar name={userName} jobTitle={jobTitle} />
          </div>
        </header>

        <div className="hidden lg:block">
          <AppNavbar name={userName} jobTitle={jobTitle} />
        </div>

        <main className="flex-1 bg-[#F9F9FF] pb-20 lg:pb-0">{children}</main>
      </div>

      {isMobileMenuOpen ? (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 z-30 bg-[rgba(4,27,60,0.4)] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <aside
            ref={drawerPanelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col bg-[#F1F3FF] px-4 py-4 shadow-[12px_0_30px_rgba(4,27,60,0.12)] outline-none lg:hidden"
          >
            <div className="mb-6 flex items-center justify-between">
              <TasklyLogo collapsed />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-md text-[#041B3C] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none"
              >
                <svg
                  viewBox="0 0 18 18"
                  className="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4l10 10M14 4 4 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mb-6 rounded-2xl border border-[rgba(4,27,60,0.08)] bg-white/70 p-3">
              <UserAvatar name={userName} jobTitle={jobTitle} />
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navigationItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none ${
                      isActive
                        ? "bg-white text-[#003D9B] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                        : "text-[#041B3C]"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-[14px] leading-[20px] font-medium">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-[rgba(195,198,214,0.2)] pt-4">
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-[#BA1A1A] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70"
              >
                <svg
                  viewBox="0 0 18 18"
                  className="h-[18px] w-[18px] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6.75 5.25V3.5A1.5 1.5 0 0 1 8.25 2h6.75A1.5 1.5 0 0 1 16.5 3.5v11a1.5 1.5 0 0 1-1.5 1.5H8.25a1.5 1.5 0 0 1-1.5-1.5v-1.75M1.5 9h9m0 0-2.25-2.25M10.5 9l-2.25 2.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[14px] leading-[20px] font-medium">
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </span>
              </button>

              {logoutError ? (
                <p role="alert" className="px-3 text-sm text-[#BA1A1A]">
                  {logoutError}
                </p>
              ) : null}
            </div>
          </aside>
        </>
      ) : null}

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-[rgba(0,0,0,0.08)] bg-[#F9F9FF] px-3 py-2 shadow-[0_-4px_16px_rgba(4,27,60,0.06)] lg:hidden"
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          {navigationItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                title={item.label}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl px-2 py-2 transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F9FF] focus-visible:outline-none ${
                  isActive ? "bg-[#EEF2FF] text-[#003D9B]" : "text-[#041B3C]"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="mt-1 text-[10px] leading-4 font-medium">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
