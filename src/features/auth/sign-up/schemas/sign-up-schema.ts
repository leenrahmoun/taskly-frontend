import { z } from "zod";

const NAME_PATTERN = /^[\p{L}\p{M}]+(?: [\p{L}\p{M}]+)*$/u;
export const PASSWORD_SPECIAL_CHARACTER_PATTERN = /[^A-Za-z0-9\s]/;

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters.")
      .max(50, "Name must be at most 50 characters.")
      .regex(
        NAME_PATTERN,
        "Name can contain letters only, with single spaces between names.",
      ),

    email: z.string().trim().email("Enter a valid email address."),

    jobTitle: z.string().trim().optional(),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Password must contain an uppercase letter.")
      .regex(/[a-z]/, "Password must contain a lowercase letter.")
      .regex(/[0-9]/, "Password must contain a number.")
      .regex(
        PASSWORD_SPECIAL_CHARACTER_PATTERN,
        "Password must contain a special character.",
      ),

    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .superRefine(({ password, confirmPassword }, context) => {
    if (password !== confirmPassword) {
      context.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match.",
      });
    }
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
