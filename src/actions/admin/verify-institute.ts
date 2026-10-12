"use server";

import { revalidatePath } from "next/cache";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import Institute from "@/models/Institute";

export type VerifyInstituteState = {
  success: boolean;
  message: string;
};

export async function verifyInstitute(
  instituteId: string
): Promise<VerifyInstituteState> {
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

    // When verifying, ensure the institute is approved as well
    institute.status = "APPROVED";
    institute.isVerified = true;
    institute.verifiedAt = new Date();

    await institute.save();

    revalidatePath("/admin");
    revalidatePath("/admin/institutes");
    revalidatePath("/admin/institutes/pending");
    revalidatePath("/admin/verification");

    return {
      success: true,
      message:
        "Institute verified successfully",
    };
  } catch (error) {
    console.error(
      "Verify institute error:",
      error
    );

    return {
      success: false,
      message:
        "Failed to verify institute",
    };
  }
}