import Link from "next/link";

export function AuthHeader() {
  return (
    <header className="flex h-20 items-center px-6 lg:px-10">
      <Link
        href="/"
        aria-label="Taskly home"
        className="inline-flex items-center gap-2 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 18 20"
          className="h-5 w-[18px] text-primary-container"
          fill="none"
        >
          <path
            d="M9 1 16 4.6v6.8L9 19l-7-7.6V4.6L9 1Z"
            fill="currentColor"
            fillOpacity=".14"
          />
          <path
            d="m5.1 9.8 2.45 2.45 5.3-5.45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xl leading-7 font-bold tracking-[-0.5px] text-slate-dark md:text-base md:leading-6 md:tracking-[0.12em] md:text-primary-container">
          TASKLY
        </span>
      </Link>
    </header>
  );
}
