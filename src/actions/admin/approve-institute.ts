"use server";

import { revalidatePath } from "next/cache";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import Institute from "@/models/Institute";

export type AdminInstituteActionState = {
  success: boolean;
  message: string;
};

export async function approveInstitute(
  instituteId: string
): Promise<AdminInstituteActionState> {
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

    institute.status = "APPROVED";

    await institute.save();

    revalidatePath("/admin");
    revalidatePath("/admin/institutes");
    revalidatePath("/admin/institutes/pending");
    revalidatePath("/admin/verification");

    return {
      success: true,
      message:
        "Institute approved successfully",
    };
  } catch (error) {
    console.error(
      "Approve institute error:",
      error
    );

    return {
      success: false,
      message:
        "Failed to approve institute",
    };
  }
}