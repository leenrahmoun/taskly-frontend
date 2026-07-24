import { AppNavbar } from "@/features/layout/components/app-navbar";
import { AppSidebar } from "@/features/layout/components/app-sidebar";

type AppShellProps = {
  children: React.ReactNode;
  userName?: string | null;
  jobTitle?: string | null;
};

export function AppShell({ children, userName, jobTitle }: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-[#F9F9FF]">
      <AppSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <AppNavbar name={userName} jobTitle={jobTitle} />
        <main className="flex-1 bg-[#F9F9FF]">{children}</main>
      </div>
    </div>
  );
}
