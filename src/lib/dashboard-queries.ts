import { connectToDatabase } from "@/lib/mongodb";
import Bookmark from "@/models/Bookmark";
import Review from "@/models/Review";
import Enquiry from "@/models/Enquiry";
import Institute from "@/models/Institute";

export type UserDashboardStats = {
  bookmarks: number;
  reviews: number;
  enquiries: number;
};

export async function getUserStats(userId: string): Promise<UserDashboardStats> {
  await connectToDatabase();

  const [bookmarks, reviews, enquiries] = await Promise.all([
    Bookmark.countDocuments({ user: userId }),
    Review.countDocuments({ user: userId }),
    Enquiry.countDocuments({ user: userId }),
  ]);

  return { bookmarks, reviews, enquiries };
}

export type UserReview = {
  _id: string;
  rating: number;
  comment: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  institute: {
    _id: string;
    name: string;
    slug: string;
  };
};

export async function getUserReviews(userId: string): Promise<UserReview[]> {
  await connectToDatabase();

  const reviews = await Review.find({ user: userId })
    .populate({ path: "institute", model: Institute, select: "name slug" })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(reviews));
}

export type UserEnquiry = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
  institute: {
    _id: string;
    name: string;
    slug: string;
  };
};

export async function getUserEnquiries(userId: string): Promise<UserEnquiry[]> {
  await connectToDatabase();

  const enquiries = await Enquiry.find({ user: userId })
    .populate({ path: "institute", model: Institute, select: "name slug" })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(enquiries));
}
