import { UserAvatar } from "@/features/layout/components/user-avatar";

type AppNavbarProps = {
  name?: string | null;
  jobTitle?: string | null;
};

export function AppNavbar({ name, jobTitle }: AppNavbarProps) {
  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-[rgba(0,0,0,0.1)] bg-[#F9F9FF] px-6 py-3">
      <div className="min-w-0 flex-1" />
      <div className="flex items-center gap-4">
        <UserAvatar name={name} jobTitle={jobTitle} />
      </div>
    </header>
  );
}
