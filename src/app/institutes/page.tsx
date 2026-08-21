import { Suspense } from "react";
import { Metadata } from "next";
import {
  getPublicInstitutes,
  getDistinctCities,
  getDistinctCategories,
  SortOption,
} from "@/lib/institute-queries";
import { InstituteCard } from "@/components/institute/institute-card";
import { InstituteFilters } from "@/components/institute/institute-filters";
import { InstitutePagination } from "@/components/institute/institute-pagination";
import { InstituteEmptyState } from "@/components/institute/institute-empty-state";
import { InstituteGridSkeleton } from "@/components/institute/institute-skeleton-card";
import { Building2, SearchCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Explore Educational Institutes | EduStay",
  description:
    "Browse, compare and discover schools, coaching centers, colleges and training institutes. Filter by city, rating, fee range and more.",
};

interface PageProps {
  searchParams: Promise<{
    page?: string;
    sort?: string;
    q?: string;
    search?: string; // backward compat from Module 5
    category?: string;
    city?: string;
    minRating?: string;
    minFee?: string;
    maxFee?: string;
    status?: string;
  }>;
}

export default async function InstitutesPage({ searchParams }: PageProps) {
  const params = await searchParams;

  // Read search params — support both `q` and legacy `search`
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const sort = (params.sort as SortOption) || "newest";
  const q = params.q || params.search || "";
  const category = params.category || "";
  const city = params.city || "";
  const minRating = params.minRating || "";
  const minFee = params.minFee || "";
  const maxFee = params.maxFee || "";
  const statusFilter = params.status || "APPROVED";

  // Fetch data in parallel
  const [result, availableCities, availableCategories] = await Promise.all([
    getPublicInstitutes({
      page,
      limit: 6,
      sort,
      q,
      category,
      city,
      minRating: minRating ? Number(minRating) : undefined,
      minFee: minFee ? Number(minFee) : undefined,
      maxFee: maxFee ? Number(maxFee) : undefined,
      status: statusFilter,
    }),
    getDistinctCities(),
    getDistinctCategories(),
  ]);

  const { institutes, totalInstitutes, totalPages, currentPage, pageSize } =
    result;

  const hasActiveFilters = Boolean(
    q || category || city || minRating || minFee || maxFee || (params.sort && params.sort !== "newest")
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* ── Page Header ─────────────────────────────────────────── */}
        <div className="mb-8 flex flex-col gap-4 border-b pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Building2 className="h-3.5 w-3.5" />
              Verified Listings
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {q ? (
                <>
                  Results for{" "}
                  <span className="text-primary">&ldquo;{q}&rdquo;</span>
                </>
              ) : (
                "Explore Institutes"
              )}
            </h1>

            <p className="mt-2 max-w-2xl text-base text-muted-foreground">
              {q
                ? "Showing institutes matching your search. Refine with filters below."
                : "Discover top schools, coaching centers, and colleges. Filter by city, rating, fee range and more."}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            {q && <SearchCheck className="h-4 w-4 text-primary" />}
            Found{" "}
            <span className="font-bold text-foreground">
              {totalInstitutes}
            </span>{" "}
            {totalInstitutes === 1 ? "institute" : "institutes"}
          </div>
        </div>

        {/* ── Filters & Search ────────────────────────────────────── */}
        <div className="mb-8">
          <InstituteFilters
            currentSort={sort}
            currentCategory={category}
            currentSearch={q}
            currentCity={city}
            currentMinRating={minRating}
            currentMinFee={minFee}
            currentMaxFee={maxFee}
            availableCities={availableCities}
            availableCategories={availableCategories}
          />
        </div>

        {/* ── Listings ────────────────────────────────────────────── */}
        {institutes.length === 0 ? (
          <InstituteEmptyState hasFilters={hasActiveFilters} />
        ) : (
          <>
            <Suspense fallback={<InstituteGridSkeleton count={6} />}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

            {/* Pagination */}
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
