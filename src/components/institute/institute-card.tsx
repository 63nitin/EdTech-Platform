import Link from "next/link";
import Image from "next/image";
import { Building2, ImageIcon, MapPin, Star, CheckCircle2, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DeleteInstituteButton } from "./delete-institute-button";
import { CompareButton } from "@/components/compare/compare-button";

export type InstituteCardData = {
  id: string;
  name: string;
  slug?: string;
  description: string;
  category: string;
  city: string;
  state: string;
  address?: string;
  images?: string[];
  rating?: number;
  totalReviews?: number;
  startingFee?: number;
  isVerified?: boolean;
  facilities?: string[];
};

type InstituteCardProps = {
  institute: InstituteCardData;
  showOwnerActions?: boolean;
};

export function InstituteCard({
  institute,
  showOwnerActions = false,
}: InstituteCardProps) {
  const primaryImage = institute.images && institute.images.length > 0 ? institute.images[0] : null;

  const formattedFee = institute.startingFee && institute.startingFee > 0
    ? `₹${institute.startingFee.toLocaleString("en-IN")}`
    : "Contact for Fee";

  const rating = institute.rating ?? 0;
  const reviewsCount = institute.totalReviews ?? 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-border/60">
      {/* Card Header / Image Section */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={institute.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-muted to-primary/5 p-6 text-center">
            <Building2 className="h-12 w-12 text-primary/40 transition-transform group-hover:scale-110" />
            <span className="mt-2 text-xs font-medium text-muted-foreground">
              {institute.category}
            </span>
          </div>
        )}

        {/* Overlay Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <Badge variant="secondary" className="bg-background/95 shadow-sm backdrop-blur-md">
            {institute.category}
          </Badge>

          {institute.isVerified && (
            <Badge variant="success" className="flex items-center gap-1 bg-emerald-500 text-white shadow-sm dark:bg-emerald-600">
              <CheckCircle2 className="h-3 w-3" />
              Verified
            </Badge>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Rating & Reviews */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{rating > 0 ? rating.toFixed(1) : "New"}</span>
            </div>
            {reviewsCount > 0 ? (
              <span className="text-muted-foreground">({reviewsCount} reviews)</span>
            ) : (
              <span className="text-muted-foreground">(No reviews yet)</span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate max-w-[120px]">
              {institute.city}, {institute.state}
            </span>
          </div>
        </div>

        {/* Name */}
        <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary line-clamp-1">
          {institute.name}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {institute.description}
        </p>

        {/* Card Footer: Starting Fee & CTA */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t pt-4">
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Starting Fee
              </span>
              <span className="text-lg font-extrabold text-primary">
                {formattedFee}
              </span>
            </div>

            {showOwnerActions ? (
              <div className="flex gap-2 flex-wrap">
                <Link href={`/owner/institutes/${institute.id}/edit`}>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </Link>
                <Link href={`/owner/institutes/${institute.id}/images`}>
                  <Button variant="outline" size="sm" className="gap-1">
                    <ImageIcon className="h-3.5 w-3.5" />
                    Images
                  </Button>
                </Link>
                <DeleteInstituteButton instituteId={institute.id} />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <CompareButton institute={institute} />
                <Link href={`/institutes/${institute.slug || institute.id}`}>
                  <Button size="sm" className="gap-1 rounded-lg">
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}