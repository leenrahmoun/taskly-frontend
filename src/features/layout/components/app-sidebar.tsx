"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { navigationItems } from "@/features/layout/constants/navigation-items";
import { TasklyLogo } from "@/features/layout/components/taskly-logo";
import { createClient } from "@/lib/supabase/client";

type AppSidebarProps = {
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
};

const sidebarTextClassName =
  "font-[Inter] text-[14px] leading-[20px] font-medium text-[#041B3C]";

export function AppSidebar({
  isCollapsed,
  onToggleCollapsed,
}: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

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
    <aside
      className={`flex min-h-screen flex-col justify-between bg-[#F1F3FF] px-4 py-4 transition-[width] duration-200 ease-out motion-reduce:transition-none ${isCollapsed ? "w-20" : "w-64"}`}
    >
      <div className="flex flex-col">
        <div
          className={`mb-8 w-full ${isCollapsed ? "flex justify-center px-0" : "px-2"}`}
        >
          <TasklyLogo collapsed={isCollapsed} />
        </div>

        <nav
          aria-label="Project navigation"
          className={`flex w-full flex-col gap-1 ${isCollapsed ? "items-center" : ""}`}
        >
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
                className={`flex items-center rounded px-3 transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none ${
                  isCollapsed ? "h-12 w-12 justify-center" : "h-10 w-full gap-3"
                } ${
                  isActive
                    ? "bg-white text-[#003D9B] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                    : "text-[#041B3C]"
                }`}
              >
                <Icon
                  className={`shrink-0 ${isCollapsed ? "h-[18px] w-[18px]" : "h-5 w-5"} ${isActive ? "text-[#003D9B]" : "text-[#041B3C]"}`}
                />
                <span
                  className={isCollapsed ? "sr-only" : sidebarTextClassName}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto flex flex-col gap-1 border-t border-[rgba(195,198,214,0.2)] pt-6">
        <button
          type="button"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          onClick={onToggleCollapsed}
          className={`flex rounded px-3 text-left text-[#041B3C] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none ${
            isCollapsed
              ? "h-12 w-12 items-center justify-center"
              : "h-10 w-full items-center gap-3"
          }`}
        >
          <svg
            viewBox="0 0 12 20"
            className="h-5 w-3 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={
                isCollapsed
                  ? "M3.5 1.5 10 10l-6.5 8.5"
                  : "M8.5 1.5 2 10l6.5 8.5"
              }
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className={isCollapsed ? "sr-only" : sidebarTextClassName}>
            {isCollapsed ? "Expand" : "Collapse"}
          </span>
        </button>

        <button
          type="button"
          aria-label="Logout"
          onClick={handleLogout}
          disabled={isLoggingOut}
          title="Logout"
          className={`flex rounded px-3 text-left text-[#BA1A1A] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70 ${
            isCollapsed
              ? "h-12 w-12 items-center justify-center"
              : "h-10 w-full items-center gap-3"
          }`}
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
          <span className={isCollapsed ? "sr-only" : sidebarTextClassName}>
            Logout
          </span>
        </button>

        {logoutError ? (
          <p role="alert" className="px-3 pt-2 text-sm text-[#BA1A1A]">
            {logoutError}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
