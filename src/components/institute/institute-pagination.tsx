"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InstitutePaginationProps {
  currentPage: number;
  totalPages: number;
  totalInstitutes: number;
  pageSize: number;
}

export function InstitutePagination({
  currentPage,
  totalPages,
  totalInstitutes,
  pageSize,
}: InstitutePaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  if (totalPages <= 1) {
    return null;
  }

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalInstitutes);

  // Generate page numbers array with intelligent ellipsis windowing
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
      <p className="text-xs text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{startItem}</span> to{" "}
        <span className="font-semibold text-foreground">{endItem}</span> of{" "}
        <span className="font-semibold text-foreground">{totalInstitutes}</span> institutes
      </p>

      <div className="flex items-center gap-1.5">
        {/* Previous Page Button */}
        {currentPage > 1 ? (
          <Link href={createPageUrl(currentPage - 1)}>
            <Button variant="outline" size="sm" className="gap-1 rounded-xl">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
          </Link>
        ) : (
          <Button variant="outline" size="sm" disabled className="gap-1 rounded-xl">
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
        )}

        {/* Page Numbers */}
        <div className="flex items-center gap-1">
          {pageNumbers.map((page, idx) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 text-xs text-muted-foreground select-none"
                >
                  ...
                </span>
              );
            }

            const isCurrent = page === currentPage;

            return (
              <Link key={page} href={createPageUrl(page as number)}>
                <Button
                  variant={isCurrent ? "default" : "ghost"}
                  size="sm"
                  className={`h-9 w-9 rounded-xl p-0 font-medium ${
                    isCurrent ? "shadow-sm" : ""
                  }`}
                >
                  {page}
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Next Page Button */}
        {currentPage < totalPages ? (
          <Link href={createPageUrl(currentPage + 1)}>
            <Button variant="outline" size="sm" className="gap-1 rounded-xl">
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Button variant="outline" size="sm" disabled className="gap-1 rounded-xl">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
