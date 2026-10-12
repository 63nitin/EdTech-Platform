"use server";

import { revalidatePath } from "next/cache";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import Institute from "@/models/Institute";

export type RejectInstituteState = {
  success: boolean;
  message: string;
};

export async function rejectInstitute(
  instituteId: string
): Promise<RejectInstituteState> {
  try {
    await requireRole(["ADMIN"]);

    await connectToDatabase();

    const institute =
      await Institute.findById(instituteId);

    if (!institute) {
      return {
        success: false,
        message: "Institute not found",
      };
    }

    institute.status = "REJECTED";

    // A rejected institute cannot be verified
    institute.isVerified = false;
    institute.verifiedAt = undefined;

    await institute.save();

    revalidatePath("/admin");
    revalidatePath("/admin/institutes");
    revalidatePath("/admin/institutes/pending");
    revalidatePath("/admin/verification");

    return {
      success: true,
      message:
        "Institute rejected successfully",
    };
  } catch (error) {
    console.error(
      "Reject institute error:",
      error
    );

    return {
      success: false,
      message:
        "Failed to reject institute",
    };
  }
}