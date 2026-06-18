import { z } from "zod";

export const FounderApplicationSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  companyName: z.string().min(1, "Company name is required"),
  region: z.enum(["middle-east-africa", "west-africa", "other"], {
    errorMap: () => ({ message: "Select your region" }),
  }),
  sector: z.enum(
    ["healthcare", "greentech", "mobility-logistics", "housing", "other"],
    {
      errorMap: () => ({ message: "Select your sector" }),
    }
  ),
  pitch: z
    .string()
    .min(50, "Tell us more about what you're building (at least 50 characters)"),
});

export type FounderApplication = z.infer<typeof FounderApplicationSchema>;

export const NewsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  audience: z.enum(["founder", "investor", "partner"], {
    errorMap: () => ({ message: "Select who you are" }),
  }),
});

export type NewsletterSignup = z.infer<typeof NewsletterSchema>;

export type FormFieldErrors = Record<string, string>;

export type FormResult =
  | { success: true }
  | { success: false; errors: FormFieldErrors };

export const validateFounderApplication = (
  data: unknown
): FormResult & { data?: FounderApplication } => {
  const result = FounderApplicationSchema.safeParse(data);

  if (!result.success) {
    const errors: FormFieldErrors = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (typeof field === "string" && !errors[field]) {
        errors[field] = issue.message;
      }
    });
    return { success: false, errors };
  }

  return { success: true, data: result.data };
};

export const validateNewsletterSignup = (
  data: unknown
): FormResult & { data?: NewsletterSignup } => {
  const result = NewsletterSchema.safeParse(data);

  if (!result.success) {
    const errors: FormFieldErrors = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (typeof field === "string" && !errors[field]) {
        errors[field] = issue.message;
      }
    });
    return { success: false, errors };
  }

  return { success: true, data: result.data };
};
