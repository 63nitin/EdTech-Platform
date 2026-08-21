"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { auth } from "@/auth";
import Review from "@/models/Review";
import Institute from "@/models/Institute";
import { updateInstituteRating } from "@/lib/review-rating";
import { revalidatePath } from "next/cache";

export type ReviewActionState = {
  success: boolean;
  message: string;
};

export async function deleteReview(
  reviewId: string
): Promise<ReviewActionState> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, message: "You must be logged in to perform this action" };
    }

    await connectToDatabase();

    const review = await Review.findById(reviewId);
    if (!review) {
      return { success: false, message: "Review not found" };
    }

    if (review.user.toString() !== session.user.id && session.user.role !== "ADMIN") {
      return { success: false, message: "You can only delete your own review" };
    }

    const instituteId = review.institute.toString();
    await review.deleteOne();

    await updateInstituteRating(instituteId);

    const institute = await Institute.findById(instituteId);
    if (institute) {
      revalidatePath(`/institutes/${institute.slug}`);
    }

    return { success: true, message: "Review deleted successfully" };
  } catch (error) {
    console.error("Delete review error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to delete review",
    };
  }
}
