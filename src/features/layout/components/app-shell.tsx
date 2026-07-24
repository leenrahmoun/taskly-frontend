"use client";

import { useState } from "react";
import { AppNavbar } from "@/features/layout/components/app-navbar";
import { AppSidebar } from "@/features/layout/components/app-sidebar";

type AppShellProps = {
  children: React.ReactNode;
  userName?: string | null;
  jobTitle?: string | null;
};

export function AppShell({ children, userName, jobTitle }: AppShellProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-[#F9F9FF]">
      <AppSidebar
        isCollapsed={isCollapsed}
        onToggleCollapsed={() => setIsCollapsed((current) => !current)}
      />
      <div className="flex min-h-screen flex-1 flex-col overflow-x-hidden">
        <AppNavbar name={userName} jobTitle={jobTitle} />
        <main className="flex-1 bg-[#F9F9FF]">{children}</main>
      </div>
    </div>
  );
}
