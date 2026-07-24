import { getUserInitials } from "@/features/layout/lib/get-user-initials";

type UserAvatarProps = {
  name?: string | null;
  jobTitle?: string | null;
};

export function UserAvatar({ name, jobTitle }: UserAvatarProps) {
  const initials = getUserInitials(name);

  return (
    <div className="flex items-center gap-4">
      <div className="flex min-w-0 items-center gap-4">
        <div
          aria-label={`User profile for ${name ?? "user"}`}
          className="flex size-10 items-center justify-center rounded-lg bg-[#0052CC] text-base leading-6 font-bold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
        >
          {initials}
        </div>
        <div className="flex min-w-0 flex-col text-right">
          <span className="truncate text-sm leading-5 font-semibold text-[#041B3C]">
            {name ?? "User"}
          </span>
          {jobTitle ? (
            <span className="truncate text-[10px] font-bold tracking-[1px] text-[#003D9B] uppercase">
              {jobTitle}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
