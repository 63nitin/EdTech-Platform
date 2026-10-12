import { Suspense } from "react";
import { Metadata } from "next";
import {
  getPublicInstitutes,
  getDistinctCities,
  SortOption,
} from "@/lib/institute-queries";
import { InstituteCard } from "@/components/institute/institute-card";
import { InstituteFilters } from "@/components/institute/institute-filters";
import { InstitutePagination } from "@/components/institute/institute-pagination";
import { InstituteEmptyState } from "@/components/institute/institute-empty-state";
import { InstituteGridSkeleton } from "@/components/institute/institute-skeleton-card";
import { GraduationCap, BookOpen, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Schools in India | EduStay",
  description:
    "Find and compare top schools near you. Browse verified schools by city, rating, fee range and more on EduStay.",
};

interface PageProps {
  searchParams: Promise<{
    page?: string;
    sort?: string;
    q?: string;
    city?: string;
    minRating?: string;
    minFee?: string;
    maxFee?: string;
  }>;
}

const CATEGORY = "School";

export default async function SchoolsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page || "1", 10));
  const sort = (params.sort as SortOption) || "newest";
  const q = params.q || "";
  const city = params.city || "";
  const minRating = params.minRating || "";
  const minFee = params.minFee || "";
  const maxFee = params.maxFee || "";

  const [result, availableCities] = await Promise.all([
    getPublicInstitutes({
      page,
      limit: 9,
      sort,
      q,
      category: CATEGORY,
      city,
      minRating: minRating ? Number(minRating) : undefined,
      minFee: minFee ? Number(minFee) : undefined,
      maxFee: maxFee ? Number(maxFee) : undefined,
      status: "APPROVED",
    }),
    getDistinctCities(),
  ]);

  const { institutes, totalInstitutes, totalPages, currentPage, pageSize } =
    result;

  const hasActiveFilters = Boolean(
    q || city || minRating || minFee || maxFee || (params.sort && params.sort !== "newest")
  );

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container relative mx-auto px-4 text-center text-white">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Find Top <span className="text-yellow-300">Schools</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Discover verified schools across India. Browse by city, compare
            ratings and fees to find the perfect fit for your child.
          </p>
          {/* Stats row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/90">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>{totalInstitutes} verified schools</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{availableCities.length} cities covered</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content ────────────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-10 md:py-14">
        {/* Filters — hide category pills since this page is category-locked */}
        <div className="mb-8">
          <InstituteFilters
            currentSort={sort}
            currentCategory={CATEGORY}
            currentSearch={q}
            currentCity={city}
            currentMinRating={minRating}
            currentMinFee={minFee}
            currentMaxFee={maxFee}
            availableCities={availableCities}
            availableCategories={[CATEGORY]}
          />
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{totalInstitutes}</span>{" "}
          {totalInstitutes === 1 ? "school" : "schools"}
          {city && (
            <>
              {" "}in <span className="font-semibold text-foreground">{city}</span>
            </>
          )}
        </p>

        {/* Grid / Empty state */}
        {institutes.length === 0 ? (
          <InstituteEmptyState hasFilters={hasActiveFilters} />
        ) : (
          <>
            <Suspense fallback={<InstituteGridSkeleton count={9} />}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {institutes.map((institute) => (
                  <InstituteCard
                    key={institute.id}
                    institute={{
                      id: institute.id,
                      name: institute.name,
                      slug: institute.slug,
                      description: institute.description,
                      category: institute.category,
                      city: institute.city,
                      state: institute.state,
                      address: institute.address,
                      images: institute.images,
                      rating: institute.rating,
                      totalReviews: institute.totalReviews,
                      startingFee: institute.startingFee,
                      isVerified: institute.isVerified,
                    }}
                  />
                ))}
              </div>
            </Suspense>

            <InstitutePagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalInstitutes={totalInstitutes}
              pageSize={pageSize}
            />
          </>
        )}
      </div>
    </div>
  );
}
