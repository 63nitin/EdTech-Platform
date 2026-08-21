import { requireAuth } from "@/lib/permissions";
import { getUserBookmarks } from "@/lib/bookmark-queries";
import { InstituteCard } from "@/components/institute/institute-card";
import { Bookmark, Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "My Bookmarks",
  description: "View all the institutes you have saved.",
};

interface BookmarkWithInstitute {
  _id: { toString(): string };
  institute: {
    _id: { toString(): string };
    name: string;
    slug: string;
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
  };
}

export default async function BookmarksPage() {
  await requireAuth();

  const bookmarks = await getUserBookmarks();

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <Heart className="h-5 w-5 fill-current" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Bookmarks</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {bookmarks.length > 0
              ? `${bookmarks.length} saved institute${bookmarks.length !== 1 ? "s" : ""}`
              : "Institutes you have saved for later"}
          </p>
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center">
          <div className="rounded-full bg-muted p-4">
            <Bookmark className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="mt-4 text-xl font-semibold">No saved institutes yet</h2>
          <p className="mt-2 max-w-sm text-muted-foreground">
            Explore our extensive list of institutes and click the heart icon to
            save your favorites here.
          </p>
          <Link href="/institutes" className="mt-6">
            <Button>Explore Institutes</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {bookmarks.map((bookmark: BookmarkWithInstitute) => {
            const institute = bookmark.institute;
            const cardData = {
              id: institute._id.toString(),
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
            };
            return (
              <InstituteCard
                key={bookmark._id.toString()}
                institute={cardData}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
