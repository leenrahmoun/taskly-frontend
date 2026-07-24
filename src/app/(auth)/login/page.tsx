import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { LoginForm } from "@/features/auth/login/components/login-form";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taskly | Log In",
  description: "Log in to your Taskly account to access your workspace.",
};

export default function LoginPage() {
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
        aria-labelledby="login-heading"
        className="px-6 pt-8 pb-[42px] md:flex md:min-h-[calc(100svh-5rem)] md:items-center md:justify-center md:px-6 md:py-[147px] lg:px-10"
      >
        <div className="w-full md:max-w-[480px] md:rounded-lg md:bg-white md:p-12 md:shadow-[0_24px_48px_rgba(4,27,60,0.06)]">
          <div className="mb-10 w-full text-center">
            <h1
              id="login-heading"
              className="text-[30px] leading-9 font-semibold tracking-[-0.75px] text-slate-dark"
            >
              Welcome Back
            </h1>
            <p className="mt-2 text-sm leading-5 text-slate-medium">
              Please enter your details to access your workspace
            </p>
          </div>

          <LoginForm />
        </div>
      </section>
    </main>
  );
}
