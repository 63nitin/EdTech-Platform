import { z } from "zod";

export const instituteSchema = z.object({
  name: z
    .string()
    .min(3, "Institute name must be at least 3 characters")
    .max(150, "Institute name is too long"),

  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(5000, "Description is too long"),

  category: z
    .string()
    .min(2, "Please select a category"),

  address: z
    .string()
    .min(5, "Please enter a valid address")
    .max(300, "Address is too long"),

  city: z
    .string()
    .min(2, "City is required"),

  state: z
    .string()
    .min(2, "State is required"),

  pincode: z
    .string()
    .regex(/^[0-9]{6}$/, "Please enter a valid 6 digit pincode")
    .optional()
    .or(z.literal("")),

  phone: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      "Please enter a valid 10 digit phone number"
    )
    .optional()
    .or(z.literal("")),

  email: z
    .string()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),

  website: z
    .string()
    .url("Please enter a valid website URL")
    .optional()
    .or(z.literal("")),

  startingFee: z.coerce
    .number()
    .min(0, "Starting fee cannot be negative"),

  facilities: z.array(z.string()).default([]),
});

export type InstituteInput = z.infer<
  typeof instituteSchema
>;