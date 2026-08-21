import { InstituteGridSkeleton } from "@/components/institute/institute-skeleton-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingInstitutes() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Header Skeleton */}
      <div className="mb-8 space-y-3 border-b pb-6">
        <Skeleton className="h-6 w-32 rounded-full" />
        <Skeleton className="h-10 w-64 rounded-xl md:w-96" />
        <Skeleton className="h-5 w-80 rounded-lg md:w-[500px]" />
      </div>

      {/* Filter Box Skeleton */}
      <div className="mb-8 space-y-4 rounded-2xl border p-4 md:p-6">
        {/* Row 1: Search + Sort */}
        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
          <Skeleton className="h-11 flex-1 rounded-xl" />
          <Skeleton className="h-11 w-48 rounded-xl" />
        </div>

        {/* Row 2: Category pills */}
        <div className="flex gap-2 border-t pt-3">
          <Skeleton className="h-7 w-14 rounded-full" />
          <Skeleton className="h-7 w-28 rounded-full" />
          <Skeleton className="h-7 w-20 rounded-full" />
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-22 rounded-full" />
        </div>

        {/* Row 3: City, Rating, Fee Range */}
        <div className="flex flex-wrap gap-4 border-t pt-3">
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-10" />
            <Skeleton className="h-10 w-36 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="h-10 w-32 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-16" />
            <div className="flex gap-1.5">
              <Skeleton className="h-7 w-16 rounded-full" />
              <Skeleton className="h-7 w-20 rounded-full" />
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid Skeleton */}
      <InstituteGridSkeleton count={6} />
    </div>
  );
}
