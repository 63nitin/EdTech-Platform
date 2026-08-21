import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import Course from "@/models/Course";

export type SortOption =
  | "newest"
  | "rating"
  | "fee_asc"
  | "fee_desc"
  | "name_asc"
  | "relevance";

export interface GetInstitutesOptions {
  page?: number;
  limit?: number;
  sort?: SortOption;
  q?: string;           // search query (/institutes?q=allen)
  category?: string;    // institute type filter
  city?: string;        // city filter
  minRating?: number;   // minimum rating (0-5)
  minFee?: number;      // minimum starting fee
  maxFee?: number;      // maximum starting fee
  status?: string;      // "APPROVED" (default) or "ALL"
}

export interface SerializedInstitute {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  address: string;
  city: string;
  state: string;
  images: string[];
  rating: number;
  totalReviews: number;
  startingFee: number;
  status: string;
  isVerified: boolean;
  facilities: string[];
  createdAt: string;
}

export interface PaginatedInstitutesResult {
  institutes: SerializedInstitute[];
  totalInstitutes: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

/**
 * Fetch approved institutes with search, filters, sorting, and pagination.
 *
 * Search strategy:
 *  • If the query contains only simple alphanumeric words we use MongoDB
 *    $text index (weighted: name 10, category/city 5, description 1).
 *  • Otherwise we fall back to regex matching across key fields.
 *
 * All regex inputs are escaped to prevent ReDoS.
 */
export async function getPublicInstitutes({
  page = 1,
  limit = 6,
  sort = "newest",
  q = "",
  category = "",
  city = "",
  minRating,
  minFee,
  maxFee,
  status = "APPROVED",
}: GetInstitutesOptions = {}): Promise<PaginatedInstitutesResult> {
  await connectToDatabase();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: Record<string, any> = {};

  // ── Status filter ────────────────────────────────────────────────
  if (status && status !== "ALL") {
    query.status = status;
  }

  // ── Category / Institute Type filter ─────────────────────────────
  if (category && category !== "all") {
    query.category = { $regex: new RegExp(`^${escapeRegex(category)}$`, "i") };
  }

  // ── City filter ──────────────────────────────────────────────────
  if (city) {
    query.city = { $regex: new RegExp(escapeRegex(city), "i") };
  }

  // ── Rating filter ────────────────────────────────────────────────
  if (minRating !== undefined && minRating > 0) {
    query.rating = { $gte: minRating };
  }

  // ── Fee Range filter ─────────────────────────────────────────────
  if (minFee !== undefined || maxFee !== undefined) {
    query.startingFee = {};
    if (minFee !== undefined && minFee >= 0) {
      query.startingFee.$gte = minFee;
    }
    if (maxFee !== undefined && maxFee > 0) {
      query.startingFee.$lte = maxFee;
    }
    // If both were not set, remove the empty object
    if (Object.keys(query.startingFee).length === 0) {
      delete query.startingFee;
    }
  }

  // ── Search ───────────────────────────────────────────────────────
  const trimmedQ = q.trim();
  let usedTextSearch = false;

  if (trimmedQ) {
    // Try $text search first (leverages the weighted text index).
    // $text only works if there is no other $text in the query and the
    // value is a simple phrase (MongoDB text search splits on whitespace).
    const isSimplePhrase = /^[\w\s]+$/i.test(trimmedQ);

    if (isSimplePhrase) {
      query.$text = { $search: trimmedQ };
      usedTextSearch = true;
    } else {
      // Fallback: regex search across key fields
      const searchRegex = new RegExp(escapeRegex(trimmedQ), "i");
      query.$or = [
        { name: searchRegex },
        { category: searchRegex },
        { city: searchRegex },
        { state: searchRegex },
      ];
    }
  }

  // ── Sorting ──────────────────────────────────────────────────────
  let sortCriteria: Record<string, 1 | -1> = { createdAt: -1 };

  // If text search is active and user hasn't picked a specific sort,
  // default to relevance (text score).
  const effectiveSort = usedTextSearch && sort === "newest" ? "relevance" : sort;

  switch (effectiveSort) {
    case "relevance":
      if (usedTextSearch) {
        // Sort by text-search relevance score
        sortCriteria = { score: { $meta: "textScore" } as unknown as 1 | -1 };
      } else {
        sortCriteria = { createdAt: -1 };
      }
      break;
    case "rating":
      sortCriteria = { rating: -1, totalReviews: -1 };
      break;
    case "fee_asc":
      sortCriteria = { startingFee: 1 };
      break;
    case "fee_desc":
      sortCriteria = { startingFee: -1 };
      break;
    case "name_asc":
      sortCriteria = { name: 1 };
      break;
    case "newest":
    default:
      sortCriteria = { createdAt: -1 };
      break;
  }

  // ── Pagination ───────────────────────────────────────────────────
  const sanitizedPage = Math.max(1, page);
  const skip = (sanitizedPage - 1) * limit;

  const totalInstitutes = await Institute.countDocuments(query);
  const totalPages = Math.ceil(totalInstitutes / limit) || 1;

  let findQuery = Institute.find(query);

  // When using $text, project the text score so we can sort by it.
  if (usedTextSearch) {
    findQuery = findQuery.select({ score: { $meta: "textScore" } });
  }

  const rawInstitutes = await findQuery
    .sort(sortCriteria)
    .skip(skip)
    .limit(limit)
    .lean();

  const institutes: SerializedInstitute[] = rawInstitutes.map((inst) => ({
    id: inst._id.toString(),
    name: inst.name,
    slug: inst.slug,
    description: inst.description,
    category: inst.category,
    address: inst.address,
    city: inst.city,
    state: inst.state,
    images: inst.images || [],
    rating: inst.rating ?? 0,
    totalReviews: inst.totalReviews ?? 0,
    startingFee: inst.startingFee ?? 0,
    status: inst.status,
    isVerified: inst.isVerified ?? false,
    facilities: inst.facilities || [],
    createdAt: inst.createdAt
      ? new Date(inst.createdAt).toISOString()
      : new Date().toISOString(),
  }));

  return {
    institutes,
    totalInstitutes,
    totalPages,
    currentPage: sanitizedPage,
    pageSize: limit,
  };
}

// ── Helpers ──────────────────────────────────────────────────────────

/** Get all distinct cities that have APPROVED institutes (for filter dropdown). */
export async function getDistinctCities(): Promise<string[]> {
  await connectToDatabase();
  const cities: string[] = await Institute.distinct("city", {
    status: "APPROVED",
  });
  return cities.sort((a, b) => a.localeCompare(b));
}

/** Get all distinct categories that have APPROVED institutes. */
export async function getDistinctCategories(): Promise<string[]> {
  await connectToDatabase();
  const categories: string[] = await Institute.distinct("category", {
    status: "APPROVED",
  });
  return categories.sort((a, b) => a.localeCompare(b));
}

/** Escape special regex characters to prevent ReDoS. */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ── Institute Detail (Public Profile) ────────────────────────────────────────

export interface SerializedInstituteDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  address: string;
  city: string;
  state: string;
  pincode?: string;
  phone?: string;
  email?: string;
  website?: string;
  images: string[];
  logo?: string;
  rating: number;
  totalReviews: number;
  startingFee: number;
  status: string;
  isVerified: boolean;
  verifiedAt?: string;
  facilities: string[];
  createdAt: string;
}

/**
 * Fetch a single APPROVED institute by its slug for the public profile page.
 * Returns null if the institute doesn't exist or is not APPROVED.
 */
export async function getInstituteBySlug(
  slug: string
): Promise<SerializedInstituteDetail | null> {
  await connectToDatabase();

  const inst = await Institute.findOne({
    slug: slug.toLowerCase(),
    status: "APPROVED",
  }).lean();

  if (!inst) return null;

  return {
    id: inst._id.toString(),
    name: inst.name,
    slug: inst.slug,
    description: inst.description,
    category: inst.category,
    address: inst.address,
    city: inst.city,
    state: inst.state,
    pincode: inst.pincode,
    phone: inst.phone,
    email: inst.email,
    website: inst.website,
    images: inst.images || [],
    logo: inst.logo,
    rating: inst.rating ?? 0,
    totalReviews: inst.totalReviews ?? 0,
    startingFee: inst.startingFee ?? 0,
    status: inst.status,
    isVerified: inst.isVerified ?? false,
    verifiedAt: inst.verifiedAt
      ? new Date(inst.verifiedAt).toISOString()
      : undefined,
    facilities: inst.facilities || [],
    createdAt: inst.createdAt
      ? new Date(inst.createdAt).toISOString()
      : new Date().toISOString(),
  };
}

// ── Course Queries ────────────────────────────────────────────────────────────

export interface SerializedCourse {
  id: string;
  name: string;
  description?: string;
  duration: string;
  fees: number;
  institute: string;
  createdAt: string;
}

/**
 * Fetch all courses for a given institute, sorted by creation date (newest first).
 */
export async function getCoursesByInstituteId(
  instituteId: string
): Promise<SerializedCourse[]> {
  await connectToDatabase();

  const courses = await Course.find({ institute: instituteId })
    .sort({ createdAt: -1 })
    .lean();

  return courses.map((c) => ({
    id: c._id.toString(),
    name: c.name,
    description: c.description,
    duration: c.duration,
    fees: c.fees,
    institute: c.institute.toString(),
    createdAt: c.createdAt
      ? new Date(c.createdAt).toISOString()
      : new Date().toISOString(),
  }));
}

