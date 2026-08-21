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

export async function updateReview(
  reviewId: string,
  input: ReviewInput
): Promise<ReviewActionState> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, message: "You must be logged in to review" };
    }

    const validatedData = reviewSchema.parse(input);
    await connectToDatabase();

    const review = await Review.findById(reviewId);
    if (!review) {
      return { success: false, message: "Review not found" };
    }

    if (review.user.toString() !== session.user.id && session.user.role !== "ADMIN") {
      return { success: false, message: "You can only update your own review" };
    }

    review.rating = validatedData.rating;
    review.comment = validatedData.comment;
    await review.save();

    await updateInstituteRating(review.institute.toString());

    const institute = await Institute.findById(review.institute);
    if (institute) {
      revalidatePath(`/institutes/${institute.slug}`);
    }

    return { success: true, message: "Review updated successfully" };
  } catch (error) {
    console.error("Update review error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update review",
    };
  }
}
