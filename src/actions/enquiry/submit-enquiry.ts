"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { auth } from "@/auth";
import { enquirySchema, type EnquiryInput } from "@/lib/validations/enquiry";
import Enquiry from "@/models/Enquiry";
import Institute from "@/models/Institute";

export type EnquiryActionState = {
  success: boolean;
  message: string;
};

export async function submitEnquiry(
  instituteId: string,
  input: EnquiryInput
): Promise<EnquiryActionState> {
  try {
    const validatedData = enquirySchema.parse(input);
    const session = await auth();

    await connectToDatabase();

    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return { success: false, message: "Institute not found" };
    }

    await Enquiry.create({
      user: session?.user?.id || undefined, // Attach if logged in
      institute: instituteId,
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      message: validatedData.message,
    });

    return { success: true, message: "Enquiry submitted successfully. The institute will contact you soon." };
  } catch (error) {
    console.error("Submit enquiry error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to submit enquiry",
    };
  }
}
