"use client";

import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { toggleBookmark } from "@/actions/bookmark";
import { useRouter } from "next/navigation";

interface BookmarkButtonProps {
  instituteId: string;
  initialIsBookmarked: boolean;
}

export function BookmarkButton({ instituteId, initialIsBookmarked }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleToggle = () => {
    // Optimistic update
    setIsBookmarked(!isBookmarked);
    
    startTransition(async () => {
      const res = await toggleBookmark(instituteId);
      if (res.success && res.isBookmarked !== undefined) {
        setIsBookmarked(res.isBookmarked);
        router.refresh();
      } else {
        // Revert on error
        setIsBookmarked(initialIsBookmarked);
        if (!res.success) {
          alert(res.message);
        }
      }
    });
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className="flex items-center justify-center rounded-full bg-white/20 p-2 text-white backdrop-blur-md transition-all hover:bg-white/30 disabled:opacity-50"
      title={isBookmarked ? "Remove from saved" : "Save institute"}
    >
      <Heart
        className={`h-5 w-5 transition-transform ${
          isBookmarked ? "fill-red-500 text-red-500 scale-110" : "text-white"
        }`}
      />
    </button>
  );
}
