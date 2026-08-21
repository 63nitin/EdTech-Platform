"use client";

import { useState, useTransition } from "react";
import { MessageSquare, Star, Edit, Trash2, Loader2, User as UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { addReview, updateReview, deleteReview } from "@/actions/review";
import type { SerializedReview } from "@/lib/review-queries";
import { formatDistanceToNow } from "date-fns";

interface ProfileReviewsProps {
  instituteId: string;
  rating: number;
  totalReviews: number;
  instituteName: string;
  reviews?: SerializedReview[];
  currentUser?: { id?: string; role?: string } | null;
}

const RATING_LABELS = ["Terrible", "Bad", "Okay", "Good", "Excellent"];

function StarRow({ count, max = 5, onClick, size = "sm" }: { count: number; max?: number, onClick?: (rating: number) => void, size?: "sm" | "md" | "lg" }) {
  const iconSizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-8 w-8" };
  const iconSize = iconSizes[size];

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          onClick={() => onClick?.(i + 1)}
          className={`${iconSize} ${onClick ? "cursor-pointer transition-transform hover:scale-110" : ""} ${
            i < count
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

export function ProfileReviews({
  instituteId,
  rating,
  totalReviews,
  instituteName,
  reviews = [],
  currentUser = null,
}: ProfileReviewsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Add/Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState("");
  const [error, setError] = useState<string | null>(null);

  const hasReviewed = reviews.some((r) => r.user?._id === currentUser?.id);

  // Distribution from actual reviews
  const dist = [0, 0, 0, 0, 0];
  reviews.forEach(r => {
    if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++;
  });
  const maxDist = Math.max(...dist, 1);

  const handleAddReview = async () => {
    if (formComment.length < 3) {
      setError("Comment must be at least 3 characters");
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await addReview(instituteId, { rating: formRating, comment: formComment });
      if (res.success) {
        setFormComment("");
        setFormRating(5);
        router.refresh();
      } else {
        setError(res.message);
      }
    });
  };

  const handleUpdateReview = async (reviewId: string) => {
    if (formComment.length < 3) {
      setError("Comment must be at least 3 characters");
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await updateReview(reviewId, { rating: formRating, comment: formComment });
      if (res.success) {
        setEditingId(null);
        setFormComment("");
        setFormRating(5);
        router.refresh();
      } else {
        setError(res.message);
      }
    });
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    startTransition(async () => {
      const res = await deleteReview(reviewId);
      if (res.success) {
        if (editingId === reviewId) setEditingId(null);
        router.refresh();
      } else {
        alert(res.message);
      }
    });
  };

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <MessageSquare className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Reviews</h2>
      </div>

      {totalReviews === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-muted/30 py-12 text-center mb-6">
          <div className="rounded-full bg-muted p-4">
            <Star className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <div>
            <p className="font-semibold text-foreground">No reviews yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to share your experience at {instituteName}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start mb-8">
          <div className="flex flex-col items-center justify-center rounded-2xl border bg-muted/30 p-6 sm:w-48 sm:flex-shrink-0">
            <span className="text-6xl font-black text-foreground">
              {rating.toFixed(1)}
            </span>
            <StarRow count={Math.round(rating)} />
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {RATING_LABELS[Math.round(rating) - 1] ?? "N/A"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Based on {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
            </p>
          </div>

          <div className="flex-1 space-y-2.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = dist[star - 1];
              const pct = Math.round((count / maxDist) * 100);
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="w-3 text-right text-xs font-bold text-muted-foreground">
                    {star}
                  </span>
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
                  <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-amber-400 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-xs text-muted-foreground">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Review Form */}
      {currentUser && !hasReviewed && !editingId && (
        <div className="mb-8 rounded-xl border bg-muted/30 p-4">
          <h3 className="mb-3 font-semibold">Write a Review</h3>
          <div className="mb-3">
            <StarRow count={formRating} onClick={setFormRating} size="md" />
          </div>
          <textarea
            className="w-full rounded-lg border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            rows={3}
            placeholder="Share your experience..."
            value={formComment}
            onChange={(e) => setFormComment(e.target.value)}
          />
          {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          <button
            onClick={handleAddReview}
            disabled={isPending}
            className="mt-3 flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Submit Review
          </button>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => {
          const isOwner = currentUser?.id === review.user?._id;
          const isAdmin = currentUser?.role === "ADMIN";
          const isEditing = editingId === review._id;

          if (isEditing) {
            return (
              <div key={review._id} className="rounded-xl border bg-muted/30 p-4">
                <h3 className="mb-3 font-semibold">Edit Review</h3>
                <div className="mb-3">
                  <StarRow count={formRating} onClick={setFormRating} size="md" />
                </div>
                <textarea
                  className="w-full rounded-lg border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  rows={3}
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                />
                {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateReview(review._id)}
                    disabled={isPending}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null);
                      setFormComment("");
                      setFormRating(5);
                    }}
                    disabled={isPending}
                    className="rounded-lg border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={review._id} className="rounded-xl border p-4 shadow-sm">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    {review.user?.image ? (
                      <img src={review.user.image} alt="User avatar" className="h-full w-full rounded-full object-cover" />
                    ) : (
                      <UserIcon className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{review.user?.name || "Anonymous User"}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <StarRow count={review.rating} />
                      <span>•</span>
                      <span>{formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>
                {(isOwner || isAdmin) && (
                  <div className="flex items-center gap-2">
                    {isOwner && (
                      <button
                        onClick={() => {
                          setEditingId(review._id);
                          setFormRating(review.rating);
                          setFormComment(review.comment);
                          setError(null);
                        }}
                        className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        title="Edit Review"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="rounded p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors"
                      title="Delete Review"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
              <p className="whitespace-pre-wrap text-sm text-foreground/90">{review.comment}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
