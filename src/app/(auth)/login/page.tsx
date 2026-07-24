import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthHeader } from "@/features/auth/components/auth-header";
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
      <AuthHeader />

      <section
        aria-labelledby="login-heading"
        className="mx-auto w-full max-w-[384px] px-6 pt-20 pb-12 md:mx-auto md:flex md:min-h-[calc(100svh-5rem)] md:max-w-[480px] md:items-center md:justify-center md:px-6 md:py-[147px] lg:px-10"
      >
        <div className="w-full md:rounded-lg md:bg-white md:p-12 md:shadow-[0_24px_48px_rgba(4,27,60,0.06)]">
          <div className="mb-10 w-full text-center">
            <h1
              id="login-heading"
              className="text-[24px] leading-8 font-semibold tracking-[-0.6px] text-slate-dark md:text-[30px] md:leading-9 md:tracking-[-0.75px]"
            >
              Welcome Back
            </h1>
            <p className="mt-2 text-sm leading-5 text-slate-medium md:mt-2">
              Please enter your details to access your workspace
            </p>
          </div>

          <LoginForm />
        </div>
      </section>
    </main>
  );
}
