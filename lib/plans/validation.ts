import { z } from "zod";

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),

  age: z.coerce
    .number()
    .int("Age must be a whole number.")
    .min(18, "Applicant must be at least 18 years old.")
    .max(100, "Please enter a valid age."),

  sumInsured: z.coerce
    .number()
    .positive("Sum insured must be greater than zero.")
    .max(
      999999999999,
      "Sum insured is too large."
    ),

  riderIds: z
    .array(z.string().uuid())
    .default([]),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;