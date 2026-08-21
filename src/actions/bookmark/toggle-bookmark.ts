"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { auth } from "@/auth";
import Bookmark from "@/models/Bookmark";
import Institute from "@/models/Institute";
import { revalidatePath } from "next/cache";

export type BookmarkActionState = {
  success: boolean;
  message: string;
  isBookmarked?: boolean;
};

export async function toggleBookmark(
  instituteId: string
): Promise<BookmarkActionState> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, message: "You must be logged in to save institutes" };
    }

    await connectToDatabase();

    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return { success: false, message: "Institute not found" };
    }

    const existingBookmark = await Bookmark.findOne({
      user: session.user.id,
      institute: instituteId,
    });

    if (existingBookmark) {
      await existingBookmark.deleteOne();
      revalidatePath(`/institutes/${institute.slug}`);
      revalidatePath(`/dashboard/bookmarks`);
      return { success: true, message: "Institute removed from saved", isBookmarked: false };
    } else {
      await Bookmark.create({
        user: session.user.id,
        institute: instituteId,
      });
      revalidatePath(`/institutes/${institute.slug}`);
      revalidatePath(`/dashboard/bookmarks`);
      return { success: true, message: "Institute saved successfully", isBookmarked: true };
    }
  } catch (error) {
    console.error("Toggle bookmark error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to toggle bookmark",
    };
  }
}
