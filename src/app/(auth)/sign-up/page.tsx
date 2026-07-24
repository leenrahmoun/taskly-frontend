import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SignUpForm } from "@/features/auth/sign-up/components/sign-up-form";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Create your workspace | Taskly",
  description: "Create a Taskly account and start managing your workspace.",
};

export default function SignUpPage() {
  return (
    <main className={`${inter.className} min-h-svh bg-background`}>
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

      <section
        aria-labelledby="sign-up-heading"
        className="px-6 pt-8 pb-[42px] md:flex md:min-h-[calc(100svh-5rem)] md:items-center md:justify-center md:py-10 lg:px-10"
      >
        <div className="w-full md:max-w-xl md:rounded-lg md:bg-white md:p-10 md:shadow-[0_24px_48px_rgba(4,27,60,0.06)] lg:p-12">
          <div className="mb-10 w-full text-left md:text-center">
            <h1
              id="sign-up-heading"
              className="text-[28px] leading-10 font-semibold tracking-[-0.8px] text-slate-dark md:text-[30px] md:leading-9 md:tracking-[-0.75px]"
            >
              Create your workspace
            </h1>
            <p className="mt-[7px] text-sm leading-[22.75px] text-[#434654] md:mt-2 md:leading-5 md:text-slate-medium">
              <span className="md:hidden">
                Join the curated environment for institutional trust and task
                precision.
              </span>
              <span className="hidden md:inline">
                Join the editorial approach to task management.
              </span>
            </p>
          </div>

          <SignUpForm />
        </div>
      </section>
    </main>
  );
}
