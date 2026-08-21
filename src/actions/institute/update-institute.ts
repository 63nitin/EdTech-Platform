"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import {
  instituteSchema,
  type InstituteInput,
} from "@/lib/validations/institute";

import { generateUniqueSlug } from "@/lib/slug";

import Institute from "@/models/Institute";

export type UpdateInstituteState = {
  success: boolean;
  message: string;
};

export async function updateInstitute(
  id: string,
  input: InstituteInput
): Promise<UpdateInstituteState> {
  try {
    const session = await requireRole([
      "OWNER",
      "ADMIN",
    ]);

    const validatedData =
      instituteSchema.parse(input);

    await connectToDatabase();

    const institute =
      await Institute.findById(id);

    if (!institute) {
      return {
        success: false,
        message: "Institute not found",
      };
    }

    // OWNER can edit only their institute
    if (
      session.user.role === "OWNER" &&
      institute.owner.toString() !==
        session.user.id
    ) {
      return {
        success: false,
        message:
          "You are not authorized to edit this institute",
      };
    }

    const slug = await generateUniqueSlug(
      validatedData.name,
      id
    );

    institute.name = validatedData.name;
    institute.description =
      validatedData.description;

    institute.category =
      validatedData.category;

    institute.address =
      validatedData.address;

    institute.city =
      validatedData.city;

    institute.state =
      validatedData.state;

    institute.pincode =
      validatedData.pincode || undefined;

    institute.phone =
      validatedData.phone || undefined;

    institute.email =
      validatedData.email || undefined;

    institute.website =
      validatedData.website || undefined;

    institute.facilities = validatedData.facilities || [];

    institute.slug = slug;

    await institute.save();

    return {
      success: true,
      message:
        "Institute updated successfully",
    };
  } catch (error) {
    console.error(
      "Update institute error:",
      error
    );

    return {
      success: false,
      message:
        "Failed to update institute",
    };
  }
}