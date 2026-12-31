import { z } from "zod";
import { PROJECT_TYPES, BUDGETS } from "./data";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z.string().trim().max(20).regex(/^[+\d\s()-]*$/, "Use digits only").optional().or(z.literal("")),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  projectType: z.enum(PROJECT_TYPES, { errorMap: () => ({ message: "Choose a project type" }) }),
  budget: z.enum(BUDGETS).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Tell us a bit more (20+ characters)").max(3000),
});
export type ContactInput = z.infer<typeof contactSchema>;
