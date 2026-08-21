import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import Enquiry from "@/models/Enquiry";
import Review from "@/models/Review";
import Bookmark from "@/models/Bookmark";

export interface OwnerStats {
  institutes: number;
  enquiries: number;
  reviews: number;
  bookmarks: number;
}

export async function getOwnerStats(ownerId: string): Promise<OwnerStats> {
  await connectToDatabase();

  // Get all institutes owned by this user
  const ownedInstitutes = await Institute.find({ owner: ownerId }).select("_id");
  const ownedInstituteIds = ownedInstitutes.map((i) => i._id);
  const instituteCount = ownedInstituteIds.length;

  const [enquiryCount, reviewCount, bookmarkCount] = await Promise.all([
    Enquiry.countDocuments({ institute: { $in: ownedInstituteIds } }),
    Review.countDocuments({ institute: { $in: ownedInstituteIds } }),
    Bookmark.countDocuments({ institute: { $in: ownedInstituteIds } }),
  ]);

  return {
    institutes: instituteCount,
    enquiries: enquiryCount,
    reviews: reviewCount,
    bookmarks: bookmarkCount,
  };
}
