"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";
import Enquiry from "@/models/Enquiry";
import Institute from "@/models/Institute";
import { revalidatePath } from "next/cache";

export type UpdateEnquiryState = {
  success: boolean;
  message: string;
};

export async function updateEnquiryStatus(
  enquiryId: string,
  newStatus: "NEW" | "CONTACTED" | "CLOSED"
): Promise<UpdateEnquiryState> {
  try {
    const session = await requireRole(["OWNER", "ADMIN"]);
    
    await connectToDatabase();

    const enquiry = await Enquiry.findById(enquiryId);
    if (!enquiry) {
      return { success: false, message: "Enquiry not found" };
    }

    if (session.user.role === "OWNER") {
      const institute = await Institute.findById(enquiry.institute);
      if (!institute || institute.owner.toString() !== session.user.id) {
        return { success: false, message: "Unauthorized to update this enquiry" };
      }
    }

    enquiry.status = newStatus;
    await enquiry.save();

    revalidatePath("/owner/enquiries");

    return { success: true, message: "Status updated successfully" };
  } catch (error) {
    console.error("Update enquiry error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update status",
    };
  }
}
