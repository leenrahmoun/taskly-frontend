import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthHeader } from "@/features/auth/components/auth-header";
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
      <AuthHeader />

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
