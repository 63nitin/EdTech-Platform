"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import {
  instituteSchema,
  type InstituteInput,
} from "@/lib/validations/institute";

import { generateUniqueSlug } from "@/lib/slug";

import Institute from "@/models/Institute";

export type InstituteActionState = {
  success: boolean;
  message: string;
  instituteId?: string;
};

export async function createInstitute(
  input: InstituteInput
): Promise<InstituteActionState> {
  try {
    const session = await requireRole([
      "OWNER",
      "ADMIN",
    ]);

    const validatedData = instituteSchema.parse(input);

    await connectToDatabase();

    const slug = await generateUniqueSlug(
      validatedData.name
    );

    const institute = await Institute.create({
      ...validatedData,

      pincode:
        validatedData.pincode || undefined,

      phone:
        validatedData.phone || undefined,

      email:
        validatedData.email || undefined,

      website:
        validatedData.website || undefined,

      slug,

      owner: session.user.id,

  status: "PENDING",

  isVerified: false,

  images: [],

  rating: 0,

  totalReviews: 0,
    });

    return {
      success: true,
      message: "Institute created successfully",
      instituteId: institute._id.toString(),
    };
  } catch (error) {
    console.error(
      "Create institute error:",
      error
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create institute",
    };
  }
}