import { connectToDatabase } from "@/lib/mongodb";
import Review from "@/models/Review";
import "@/models/User"; // Ensure User model is loaded

export type SerializedReview = {
  _id: string;
  user: {
    _id: string;
    name: string;
    image: string | null;
  };
  institute: string;
  rating: number;
  comment: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export async function getReviewsByInstituteId(instituteId: string): Promise<SerializedReview[]> {
  await connectToDatabase();

  const reviews = await Review.find({ institute: instituteId, status: "APPROVED" })
    .populate("user", "name image")
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(reviews));
}
