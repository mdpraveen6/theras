import { z } from "zod";

export const preferredContactMethods = [
  "Email",
  "Phone",
  "WhatsApp",
  "Video call",
] as const;

export const budgetOptions = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹6,00,000",
  "₹6,00,000+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(30, "Please keep the phone number under 30 characters.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(100, "Please keep the company name under 100 characters.")
    .optional()
    .or(z.literal("")),
  service: z.string().min(1, "Please choose the service you need."),
  budget: z.string().min(1, "Please choose a budget range."),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(2000, "Please keep the message under 2,000 characters."),
  preferred: z.enum(preferredContactMethods, {
    message: "Please choose a preferred contact method.",
  }),
  consent: z
    .boolean()
    .refine((value) => value === true, "Please accept the privacy policy."),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
