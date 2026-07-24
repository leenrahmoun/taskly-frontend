import Link from "next/link";

type TasklyLogoProps = {
  collapsed?: boolean;
};

export function TasklyLogo({ collapsed = false }: TasklyLogoProps) {
  if (collapsed) {
    return (
      <Link
        href="/"
        aria-label="Taskly home"
        className="flex h-12 w-12 items-center justify-center rounded-md text-[#0052CC] transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 18 20"
          className="h-[18px] w-[18px] shrink-0"
          fill="none"
        >
          <path
            d="M9 1 16 4.6v6.8L9 19l-7-7.6V4.6L9 1Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="m5.1 9.8 2.45 2.45 5.3-5.45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label="Taskly home"
      className="inline-flex h-9 w-full max-w-[224px] items-center gap-3 px-2 transition-colors duration-200 ease-out hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3FF] focus-visible:outline-none"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 18 20"
        className="h-7 w-[25px] shrink-0 text-[#003D9B]"
        fill="none"
      >
        <path
          d="M9 1 16 4.6v6.8L9 19l-7-7.6V4.6L9 1Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="m5.1 9.8 2.45 2.45 5.3-5.45"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[20px] font-bold tracking-[0.12em] text-[#041B3C]">
        TASKLY
      </span>
    </Link>
  );
}
