import { z } from "zod";

// Error "messages" are keys; the UI maps them to localised text.
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "required"),
  company: z.string().trim().min(2, "required"),
  email: z.string().trim().email("email"),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,}$/, "phone"),
  category: z.string().trim().min(1, "required"),
  quantity: z.string().trim().max(200).optional(),
  requirements: z.string().trim().min(3, "required").max(4000),
  message: z.string().trim().max(4000).optional(),
  website: z.string().max(0).optional(), // honeypot
});
export type EnquiryValues = z.infer<typeof enquirySchema>;
