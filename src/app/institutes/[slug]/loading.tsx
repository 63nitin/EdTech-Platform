import { Skeleton } from "@/components/ui/skeleton";

export default function InstituteProfileLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Cover skeleton */}
      <Skeleton className="h-64 w-full md:h-96 md:rounded-none" />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Main content */}
          <div className="flex-1 space-y-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="rounded-2xl border bg-card p-6">
                <Skeleton className="mb-4 h-7 w-40" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar skeleton */}
          <div className="w-full lg:w-80 lg:flex-shrink-0">
            <div className="rounded-2xl border bg-card p-6">
              <Skeleton className="mb-4 h-6 w-3/4" />
              <Skeleton className="mb-6 h-4 w-1/2" />
              <Skeleton className="mb-4 h-20 w-full rounded-xl" />
              <Skeleton className="mb-3 h-10 w-full rounded-lg" />
              <Skeleton className="mb-3 h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
