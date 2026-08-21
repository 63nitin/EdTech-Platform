import mongoose from "mongoose";
import Review from "@/models/Review";
import Institute from "@/models/Institute";
import { connectToDatabase } from "@/lib/mongodb";

export async function updateInstituteRating(instituteId: string) {
  await connectToDatabase();

  const stats = await Review.aggregate([
    {
      $match: {
        institute: new mongoose.Types.ObjectId(instituteId),
        status: "APPROVED",
      },
    },
    {
      $group: {
        _id: "$institute",
        avgRating: { $avg: "$rating" },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    const { avgRating, totalReviews } = stats[0];
    await Institute.findByIdAndUpdate(instituteId, {
      rating: parseFloat(avgRating.toFixed(1)),
      totalReviews,
    });
  } else {
    await Institute.findByIdAndUpdate(instituteId, {
      rating: 0,
      totalReviews: 0,
    });
  }
}
