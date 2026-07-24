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
      <header className="flex h-20 items-center px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Taskly home"
          className="inline-flex items-center gap-2 text-primary-container focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 18 20"
            className="h-5 w-[18px]"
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
          <span className="text-base font-bold tracking-[0.12em]">TASKLY</span>
        </Link>
      </header>

      <section
        aria-labelledby="sign-up-heading"
        className="flex min-h-[calc(100svh-5rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-10"
      >
        <div className="w-full max-w-xl rounded-lg bg-white p-6 shadow-[0_24px_48px_rgba(4,27,60,0.06)] sm:p-10 lg:p-12">
          <div className="mb-10 text-center">
            <h1
              id="sign-up-heading"
              className="text-[30px] leading-9 font-semibold tracking-[-0.75px] text-slate-dark"
            >
              Create your workspace
            </h1>
            <p className="mt-2 text-sm leading-5 text-slate-medium">
              Join the editorial approach to task management.
            </p>
          </div>

          <SignUpForm />
        </div>
      </section>
    </main>
  );
}
