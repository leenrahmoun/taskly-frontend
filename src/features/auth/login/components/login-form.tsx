"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginFormValues } from "../schemas/login-schema";

const labelClassName =
  "mb-2 block text-[11px] leading-[16.5px] font-bold tracking-[0.55px] text-[#434654] uppercase md:mb-2";

const inputBaseClassName =
  "w-full bg-surface-highest px-4 text-base text-[#737685] placeholder:text-[#737685] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background md:focus-visible:ring-offset-white aria-invalid:ring-2 aria-invalid:ring-error";

const inputClassName = `${inputBaseClassName} h-14 rounded-lg py-[18px] leading-none md:h-12 md:rounded-sm md:py-0 md:leading-normal`;

const passwordInputClassName = `${inputBaseClassName} h-14 rounded-lg py-[18px] pr-12 leading-none md:h-12 md:rounded-sm md:py-0 md:leading-normal`;

const errorClassName = "mt-1.5 text-xs leading-4 text-error";

function setRememberMeCookie(shouldPersist: boolean) {
  if (shouldPersist) {
    document.cookie =
      "taskly-remember-me=true; path=/; max-age=2592000; samesite=lax; secure";
  } else {
    document.cookie = "taskly-remember-me=false; path=/; samesite=lax; secure";
  }
}

function PasswordVisibilityIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 18"
      className="size-5 md:h-[15px] md:w-[22px]"
      fill="none"
    >
      <path
        d="M2 9s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 9 2 9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      {!visible && (
        <path
          d="m4 2 16 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-5 text-[#737685]"
      fill="none"
    >
      <path
        d="M2.5 5.833L10 10.833L17.5 5.833"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="2.5"
        y="4.16667"
        width="15"
        height="11.6667"
        rx="1.66667"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit(values: LoginFormValues) {
    clearErrors("root.server");

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        // Generic message - do not expose if email exists
        setError("root.server", {
          type: "server",
          message: "Invalid email or password",
        });
        return;
      }

      if (!data.session) {
        setError("root.server", {
          type: "server",
          message: "Invalid email or password",
        });
        return;
      }

      // Set remember-me preference cookie
      setRememberMeCookie(values.rememberMe);

      router.replace("/project");
      router.refresh();
    } catch {
      setError("root.server", {
        type: "server",
        message: "Invalid email or password",
      });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="space-y-6 pb-4 md:pb-0">
        <div>
          <label htmlFor="email" className={labelClassName}>
            <span className="md:hidden">EMAIL ADDRESS</span>
            <span className="hidden md:inline">Email</span>
          </label>
          <div className="relative">
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={`${inputClassName} pr-12 md:pr-4`}
              placeholder="yourname@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            <span className="pointer-events-none absolute top-1/2 right-4 flex -translate-y-1/2 md:hidden">
              <EmailIcon />
            </span>
          </div>
          {errors.email && (
            <p id="email-error" role="alert" className={errorClassName}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className={labelClassName}>
              Password
            </label>
            <button
              type="button"
              className="text-[11px] leading-[16.5px] font-bold tracking-[0] text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container md:hidden"
            >
              Forgot?
            </button>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className={passwordInputClassName}
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-sm text-[#737685] hover:text-slate-dark focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-container"
            >
              <PasswordVisibilityIcon visible={showPassword} />
            </button>
          </div>
          {errors.password && (
            <p id="password-error" role="alert" className={errorClassName}>
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex min-h-7 items-center justify-between gap-3 px-1 pb-2 md:min-h-9 md:gap-2 md:px-0 md:py-2">
          <label htmlFor="rememberMe" className="flex items-center gap-3">
            <input
              id="rememberMe"
              type="checkbox"
              className="h-5 w-5 rounded-[2px] border border-[#C3C6D6] bg-white accent-primary-container md:h-4 md:w-4 md:rounded-sm md:bg-[#F1F3FF]"
              {...register("rememberMe")}
            />
            <span className="text-sm leading-5 font-medium text-[#434654]">
              Remember me
            </span>
          </label>
          <button
            type="button"
            className="hidden text-sm leading-5 font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container md:inline"
          >
            Forgot password?
          </button>
        </div>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-sm bg-red-50 px-3 py-2 text-sm leading-5 text-error"
          >
            {errors.root.server.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-primary to-primary-container px-4 text-base leading-6 font-semibold text-white shadow-[0_4px_6px_-4px_rgb(0_61_155_/_0.1),0_10px_15px_-3px_rgb(0_61_155_/_0.1)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container active:translate-y-px active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 md:h-12 md:rounded-sm md:shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
        >
          {isSubmitting ? (
            "Logging in..."
          ) : (
            <>
              <span className="md:hidden">Sign In</span>
              <span className="hidden md:inline">Log In</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 13.33 13.33"
                className="h-[13.33px] w-[13.33px] fill-white"
              >
                <path
                  d="M2.67 6.67h8m-4-4 4 4-4 4"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </>
          )}
        </button>
      </div>

      <p className="mt-[31.5px] flex items-center justify-center gap-1 pb-8 text-center text-sm leading-5 text-[#434654] md:mt-8 md:border-t md:border-[#C3C6D6] md:pt-8 md:pb-0 md:text-slate-medium">
        <span>Don&apos;t have an account?</span>
        <Link
          href="/sign-up"
          className="font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
