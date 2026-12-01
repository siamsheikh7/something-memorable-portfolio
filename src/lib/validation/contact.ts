import { z } from "zod";

export const projectTypes = [
  "collaboration",
  "freelance",
  "full-time",
  "other",
] as const;

export const budgetRanges = ["", "<1k", "1-3k", "3-5k", "5k+"] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please tell me your name (at least 2 characters).")
    .max(80, "Keep the name under 80 characters."),
  email: z.email("That email address doesn't look right."),
  projectType: z.enum(projectTypes),
  budget: z.enum(budgetRanges).optional(),
  message: z
    .string()
    .min(20, "Tell me a bit more — at least 20 characters.")
    .max(2000, "Keep the message under 2000 characters."),
  /** Honeypot: real users never fill this in. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
