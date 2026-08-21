"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { auth } from "@/auth";
import { reviewSchema, type ReviewInput } from "@/lib/validations/review";
import Review from "@/models/Review";
import Institute from "@/models/Institute";
import { updateInstituteRating } from "@/lib/review-rating";
import { revalidatePath } from "next/cache";

export type ReviewActionState = {
  success: boolean;
  message: string;
};

export async function addReview(
  instituteId: string,
  input: ReviewInput
): Promise<ReviewActionState> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, message: "You must be logged in to review" };
    }

    const validatedData = reviewSchema.parse(input);
    await connectToDatabase();

    const existingReview = await Review.findOne({
      user: session.user.id,
      institute: instituteId,
    });

    if (existingReview) {
      return { success: false, message: "You have already reviewed this institute" };
    }

    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return { success: false, message: "Institute not found" };
    }

    await Review.create({
      user: session.user.id,
      institute: instituteId,
      rating: validatedData.rating,
      comment: validatedData.comment,
    });

    await updateInstituteRating(instituteId);
    revalidatePath(`/institutes/${institute.slug}`);

    return { success: true, message: "Review added successfully" };
  } catch (error) {
    console.error("Add review error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to add review",
    };
  }
}
