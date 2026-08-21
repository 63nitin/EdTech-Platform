import { connectToDatabase } from "@/lib/mongodb";
import Bookmark from "@/models/Bookmark";
import Institute from "@/models/Institute";
import { auth } from "@/auth";

export async function isInstituteBookmarked(instituteId: string): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id) {
    return false;
  }

  await connectToDatabase();
  const bookmark = await Bookmark.findOne({
    user: session.user.id,
    institute: instituteId,
  });

  return !!bookmark;
}

export async function getUserBookmarks() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  await connectToDatabase();
  const bookmarks = await Bookmark.find({ user: session.user.id })
    .populate({
      path: "institute",
      model: Institute,
    })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(bookmarks));
}
