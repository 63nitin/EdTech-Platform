import { Skeleton } from "@/components/ui/skeleton";

export function InstituteCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm">
      {/* Image Skeleton */}
      <Skeleton className="aspect-[16/10] w-full" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-20" />
        </div>

        <Skeleton className="mt-4 h-6 w-3/4" />
        <Skeleton className="mt-2 h-4 w-full" />
        <Skeleton className="mt-1 h-4 w-2/3" />

        <div className="mt-6 border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function InstituteGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <InstituteCardSkeleton key={index} />
      ))}
    </div>
  );
}
