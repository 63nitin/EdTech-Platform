"use client";

import { useTransition } from "react";
import Link from "next/link";
import { SearchX, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seedSampleInstitutes } from "@/actions/seed-institutes";

export function InstituteEmptyState({
  hasFilters,
}: {
  hasFilters: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  const handleSeed = () => {
    startTransition(async () => {
      await seedSampleInstitutes();
    });
  };

  return (
    <div className="my-10 flex flex-col items-center justify-center rounded-3xl border border-dashed bg-card/50 p-10 text-center shadow-xs md:p-16">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <SearchX className="h-8 w-8" />
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight">
        No institutes found
      </h3>

      <p className="mt-2 max-w-md text-sm text-muted-foreground leading-relaxed">
        {hasFilters
          ? "We couldn't find any institutes matching your search or filter parameters. Try adjusting or clearing your filters."
          : "There are currently no approved institutes listed in the database."}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {hasFilters ? (
          <Link href="/institutes">
            <Button variant="outline" className="gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" />
              Reset All Filters
            </Button>
          </Link>
        ) : null}

        <Button
          onClick={handleSeed}
          disabled={isPending}
          className="gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:opacity-90"
        >
          <Sparkles className="h-4 w-4" />
          {isPending ? "Seeding Sample Data..." : "Seed Sample Institutes"}
        </Button>
      </div>
    </div>
  );
}
