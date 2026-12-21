import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.email("Please enter a valid email address").max(255, "Email is too long"),
  subject: z.string().trim().min(1, "Please enter a subject").max(150, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(2000, "Message is too long"),
  // Hidden field: people leave it empty, bots fill it in.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
