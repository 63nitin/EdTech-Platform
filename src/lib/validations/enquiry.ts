import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number").max(15),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
