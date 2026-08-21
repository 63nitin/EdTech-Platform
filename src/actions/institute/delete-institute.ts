"use server";

import { revalidatePath } from "next/cache";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import Institute from "@/models/Institute";

export type DeleteInstituteState = {
  success: boolean;
  message: string;
};

export async function deleteInstitute(
  id: string
): Promise<DeleteInstituteState> {
  try {
    const session = await requireRole([
      "OWNER",
      "ADMIN",
    ]);

    await connectToDatabase();

    const institute =
      await Institute.findById(id);

    if (!institute) {
      return {
        success: false,
        message: "Institute not found",
      };
    }

    if (
      session.user.role === "OWNER" &&
      institute.owner.toString() !==
        session.user.id
    ) {
      return {
        success: false,
        message:
          "You are not authorized to delete this institute",
      };
    }

    await Institute.findByIdAndDelete(id);

    revalidatePath("/owner");

    return {
      success: true,
      message:
        "Institute deleted successfully",
    };
  } catch (error) {
    console.error(
      "Delete institute error:",
      error
    );

    return {
      success: false,
      message:
        "Failed to delete institute",
    };
  }
}