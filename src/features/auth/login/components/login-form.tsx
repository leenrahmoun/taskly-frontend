"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginFormValues } from "../schemas/login-schema";

const labelClassName =
  "mb-2 block text-[11px] leading-[16.5px] font-bold tracking-[0.55px] text-[#434654] uppercase";

const inputBaseClassName =
  "w-full bg-surface-highest px-4 text-base text-[#737685] placeholder:text-[#737685] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-white aria-invalid:ring-2 aria-invalid:ring-error";

const inputClassName = `${inputBaseClassName} h-12 rounded-sm py-0 leading-normal`;

const passwordInputClassName = `${inputBaseClassName} h-12 rounded-sm py-0 pr-12 leading-normal`;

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
      className="h-[15px] w-[22px]"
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
      <div className="space-y-6">
        <div>
          <label htmlFor="email" className={labelClassName}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClassName}
            placeholder="yourname@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className={errorClassName}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className={labelClassName}>
            Password
          </label>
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

        <div className="flex min-h-9 items-center justify-between py-2">
          <label htmlFor="rememberMe" className="flex items-center gap-2">
            <input
              id="rememberMe"
              type="checkbox"
              className="h-4 w-4 rounded-sm border border-[#C3C6D6] bg-[#F1F3FF] accent-primary-container"
              {...register("rememberMe")}
            />
            <span className="text-sm leading-5 font-medium text-[#434654]">
              Remember me
            </span>
          </label>
          <button
            type="button"
            className="text-sm leading-5 font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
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
          className="flex h-12 w-full items-center justify-center rounded-sm bg-linear-to-r from-primary to-primary-container px-4 text-base leading-6 font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container active:translate-y-px active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100"
        >
          {isSubmitting ? "Logging in..." : "Log In"}
        </button>
      </div>

      <div className="border-t border-[#C3C6D6] pt-8">
        <p className="flex flex-col items-center justify-center gap-1 text-center text-sm leading-5 text-slate-medium">
          <span>Don&apos;t have an account?</span>
          <Link
            href="/sign-up"
            className="font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </form>
  );
}
