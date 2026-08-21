import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";
import Enquiry from "@/models/Enquiry";
import Institute from "@/models/Institute";

export async function getEnquiriesForOwner() {
  const session = await requireRole(["OWNER", "ADMIN"]);
  await connectToDatabase();

  let matchQuery = {};

  if (session.user.role === "OWNER") {
    // Find all institutes owned by this user
    const ownedInstitutes = await Institute.find({ owner: session.user.id }).select("_id");
    const ownedInstituteIds = ownedInstitutes.map((i) => i._id);

    matchQuery = { institute: { $in: ownedInstituteIds } };
  }
  // Admin gets to see everything, so matchQuery stays {}

  const enquiries = await Enquiry.find(matchQuery)
    .populate({
      path: "institute",
      select: "name slug",
    })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(enquiries));
}
