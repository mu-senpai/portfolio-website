import { z } from "zod";

/**
 * Zod schema for contact form validation.
 * Used with `react-hook-form` via `@hookform/resolvers/zod`.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),

  email: z.string().email("Please enter a valid email address"),

  phone: z
    .string()
    .refine(
      (val) => val === "" || /^[\d\s\-\+\(\)]+$/.test(val),
      "Please enter a valid phone number",
    ),

  subject: z.string().min(3, "Subject must be at least 3 characters"),

  message: z.string().min(10, "Message must be at least 10 characters"),
});

/** Inferred type from the Zod schema — used for form typing */
export type ContactFormSchema = z.infer<typeof contactSchema>;
