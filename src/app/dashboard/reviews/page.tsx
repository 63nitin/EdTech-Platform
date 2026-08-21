import Link from "next/link";
import { requireAuth } from "@/lib/permissions";
import { getUserReviews } from "@/lib/dashboard-queries";
import { Star, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "My Reviews",
  description: "Reviews you have written for institutes on EduStay.",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

const statusConfig = {
  PENDING: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  APPROVED: {
    label: "Approved",
    className: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  },
} as const;

export default async function MyReviewsPage() {
  const session = await requireAuth();
  const reviews = await getUserReviews(session.user.id);

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <Star className="h-5 w-5 fill-current" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Reviews</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {reviews.length > 0
              ? `${reviews.length} review${reviews.length !== 1 ? "s" : ""} written`
              : "Reviews you have written for institutes"}
          </p>
        </div>
      </div>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center">
          <div className="rounded-full bg-muted p-4">
            <PenLine className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="mt-4 text-xl font-semibold">No reviews yet</h2>
          <p className="mt-2 max-w-sm text-muted-foreground">
            Visit an institute&apos;s page to share your experience and help
            other students make informed decisions.
          </p>
          <Link href="/institutes" className="mt-6">
            <Button>Find Institutes to Review</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const config = statusConfig[review.status] ?? statusConfig.PENDING;
            const date = new Date(review.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });

            return (
              <div
                key={review._id}
                className="rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/institutes/${review.institute.slug}`}
                      className="font-semibold text-base hover:text-primary transition-colors line-clamp-1"
                    >
                      {review.institute.name}
                    </Link>
                    <div className="mt-1.5 flex items-center gap-2">
                      <StarRating rating={review.rating} />
                      <span className="text-xs text-muted-foreground">{date}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`shrink-0 text-xs font-medium ${config.className}`}
                  >
                    {config.label}
                  </Badge>
                </div>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {review.comment}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
