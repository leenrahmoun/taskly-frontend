"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { createClient } from "@/lib/supabase/client";
import {
  PASSWORD_SPECIAL_CHARACTER_PATTERN,
  signUpSchema,
  type SignUpFormValues,
} from "../schemas/sign-up-schema";

const labelClassName =
  "mb-2 block text-[11px] leading-[16.5px] font-bold tracking-[0.55px] text-[#434654] uppercase md:text-slate-medium";

const inputBaseClassName =
  "w-full bg-surface-highest px-4 text-base text-[#737685] placeholder:text-[#737685] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background md:focus-visible:ring-offset-white aria-invalid:ring-2 aria-invalid:ring-error";

const inputClassName = `${inputBaseClassName} h-14 rounded-lg py-[18px] leading-none md:h-12 md:rounded-sm md:py-0 md:leading-normal`;

const passwordInputClassName = `${inputBaseClassName} h-12 rounded-lg py-3.5 pr-12 leading-none md:rounded-sm md:py-0 md:leading-normal`;

const errorClassName = "mt-1.5 text-xs leading-4 text-error";

type PasswordRequirement = {
  id: string;
  label: string;
  isMet: boolean;
};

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

function RequirementIcon({ isMet }: { isMet: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="mt-[2px] size-3 shrink-0"
      fill="none"
    >
      {isMet ? (
        <>
          <circle cx="6" cy="6" r="6" fill="currentColor" />
          <path
            d="m3.4 6.1 1.65 1.65L8.7 4.2"
            stroke="white"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <circle
          cx="6"
          cy="6"
          r="4.75"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}

export function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      jobTitle: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({ control, name: "password" });
  const passwordRequirements: PasswordRequirement[] = [
    {
      id: "length",
      label: "At least 8 characters",
      isMet: password.length >= 8,
    },
    {
      id: "character-types",
      label: "One uppercase, lowercase, and digit",
      isMet:
        /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password),
    },
    {
      id: "special-character",
      label: "One special character",
      isMet: PASSWORD_SPECIAL_CHARACTER_PATTERN.test(password),
    },
  ];

  async function onSubmit(values: SignUpFormValues) {
    clearErrors("root.server");
    setSuccessMessage(null);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            name: values.name,
            ...(values.jobTitle ? { job_title: values.jobTitle } : {}),
          },
        },
      });

      if (error) {
        if (error.code === "user_already_exists") {
          setError("email", {
            type: "server",
            message: "An account with this email already exists.",
          });

          return;
        }

        setError("root.server", {
          type: "server",
          message: "We couldn't create your account. Please try again.",
        });

        return;
      }

      if (!data.session) {
        if (data.user) {
          setSuccessMessage(
            "Your account was created. Check your email to confirm your account, then log in.",
          );
        } else {
          setError("root.server", {
            type: "server",
            message: "We couldn't create your account. Please try again.",
          });
        }

        return;
      }

      router.replace("/project");
      router.refresh();
    } catch {
      setError("root.server", {
        type: "server",
        message: "We couldn't create your account. Please try again.",
      });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="space-y-6 pb-4 md:pb-0">
        <div>
          <label htmlFor="name" className={labelClassName}>
            <span className="md:hidden">Full name</span>
            <span className="hidden md:inline">Name</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClassName}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name ? "name-helper name-error" : "name-helper"
            }
            {...register("name")}
          />
          <p
            id="name-helper"
            className="sr-only md:not-sr-only md:mt-1.5 md:block md:text-[11px] md:leading-[16.5px] md:text-slate-light"
          >
            3-50 characters, letters only.
          </p>
          {errors.name && (
            <p id="name-error" role="alert" className={errorClassName}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClassName}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClassName}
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
          <label htmlFor="jobTitle" className={labelClassName}>
            Job title <span className="hidden md:inline">(optional)</span>
          </label>
          <input
            id="jobTitle"
            type="text"
            autoComplete="organization-title"
            className={inputClassName}
            aria-invalid={Boolean(errors.jobTitle)}
            aria-describedby={errors.jobTitle ? "job-title-error" : undefined}
            {...register("jobTitle")}
          />
          {errors.jobTitle && (
            <p id="job-title-error" role="alert" className={errorClassName}>
              {errors.jobTitle.message}
            </p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <div>
            <label htmlFor="password" className={labelClassName}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                className={passwordInputClassName}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password
                    ? "password-requirements password-error"
                    : "password-requirements"
                }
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

          <div>
            <label htmlFor="confirmPassword" className={labelClassName}>
              Confirm password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                className={`${inputClassName} pr-12`}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? "confirm-password-error" : undefined
                }
                {...register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                aria-pressed={showConfirmPassword}
                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-sm text-[#737685] hover:text-slate-dark focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-container"
              >
                <PasswordVisibilityIcon visible={showConfirmPassword} />
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                id="confirm-password-error"
                role="alert"
                className={errorClassName}
              >
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <ul
          id="password-requirements"
          aria-label="Password requirements"
          aria-live="polite"
          className="sr-only md:not-sr-only md:block md:space-y-[7.5px] md:rounded-lg md:bg-[#e8edff] md:p-4 md:text-[11px] md:leading-[16.5px] md:text-[#434654]"
        >
          {passwordRequirements.map((requirement) => (
            <li
              key={requirement.id}
              className={`flex gap-2 ${
                requirement.isMet ? "text-primary-container" : "text-[#434654]"
              }`}
            >
              <RequirementIcon isMet={requirement.isMet} />
              <span>
                <span className="sr-only">
                  {requirement.isMet ? "Met: " : "Not met: "}
                </span>
                {requirement.label}
              </span>
            </li>
          ))}
        </ul>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-sm bg-red-50 px-3 py-2 text-sm leading-5 text-error"
          >
            {errors.root.server.message}
          </p>
        )}

        {successMessage && (
          <p
            role="status"
            className="rounded-sm bg-green-50 px-3 py-2 text-sm leading-5 text-slate-dark"
          >
            {successMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || Boolean(successMessage)}
          aria-busy={isSubmitting}
          className="flex h-14 w-full items-center justify-center rounded-lg bg-linear-to-r from-primary to-primary-container px-4 text-base leading-6 font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container active:translate-y-px active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 md:h-12 md:rounded-sm"
        >
          {isSubmitting
            ? "Creating account..."
            : successMessage
              ? "Account created"
              : "Create Account"}
        </button>
      </div>

      <p className="mt-[31.5px] flex items-center justify-center gap-1 pb-8 text-center text-sm leading-5 text-[#434654] md:mt-8 md:pb-0 md:text-slate-medium">
        <span>Already have an account?</span>
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
