import { z } from "zod";

export const courseSchema = z.object({
  name: z
    .string()
    .min(2, "Course name must be at least 2 characters")
    .max(200, "Course name is too long"),

  description: z
    .string()
    .max(2000, "Description is too long")
    .optional()
    .or(z.literal("")),

  duration: z
    .string()
    .min(1, "Duration is required")
    .max(100, "Duration is too long"),

  fees: z.coerce
    .number()
    .min(0, "Fees cannot be negative"),
});

export type CourseInput = z.infer<typeof courseSchema>;
