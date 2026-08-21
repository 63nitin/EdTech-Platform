import { Building2, CheckCircle2, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "./bookmark-button";

interface ProfileCoverProps {
  name: string;
  category: string;
  city: string;
  state: string;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  images: string[];
  instituteId: string;
  isBookmarked: boolean;
}

export function ProfileCover({
  name,
  category,
  city,
  state,
  rating,
  totalReviews,
  isVerified,
  images,
  instituteId,
  isBookmarked,
}: ProfileCoverProps) {
  const coverImage = images.length > 0 ? images[0] : null;

  return (
    <div className="relative w-full overflow-hidden rounded-none md:rounded-2xl">
      {/* Cover Image or Gradient Fallback */}
      <div className="relative h-64 w-full md:h-96">
        {coverImage ? (
          <img
            src={coverImage}
            alt={`${name} cover`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 via-primary/10 to-muted">
            <Building2 className="h-24 w-24 text-primary/20" />
          </div>
        )}

        {/* Dark gradient overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <Badge
            variant="secondary"
            className="bg-background/90 text-foreground backdrop-blur-sm shadow-sm"
          >
            {category}
          </Badge>
          {isVerified && (
            <Badge className="flex items-center gap-1 bg-emerald-500 text-white shadow-sm">
              <CheckCircle2 className="h-3 w-3" />
              Verified
            </Badge>
          )}
        </div>

        {/* Top right actions */}
        <div className="absolute right-4 top-4 flex items-center gap-2 z-10">
          <BookmarkButton instituteId={instituteId} initialIsBookmarked={isBookmarked} />
        </div>

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-white drop-shadow-lg md:text-4xl">
            {name}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            {/* Star rating */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-white/20 text-white/40"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-white">
                {rating > 0 ? rating.toFixed(1) : "New"}
              </span>
              {totalReviews > 0 && (
                <span className="text-sm text-white/70">
                  ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
                </span>
              )}
            </div>

            {/* Location */}
            <div className="flex items-center gap-1 text-white/80">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="text-sm">
                {city}, {state}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Image gallery thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto bg-muted/40 p-3">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                i === 0 ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${name} image ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
