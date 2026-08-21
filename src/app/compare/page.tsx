"use client";

import { useCompare } from "@/providers/compare-provider";
import { Button } from "@/components/ui/button";
import { Scale, X, Check, Minus, Star, MapPin, Building2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { InstituteCardData } from "@/components/institute/institute-card";

export default function ComparePage() {
  const { comparedInstitutes, removeInstitute } = useCompare();

  if (comparedInstitutes.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center py-32 px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Scale className="h-10 w-10" />
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Compare Institutes</h1>
        <p className="mt-2 text-muted-foreground max-w-md">
          You haven&apos;t selected any institutes to compare yet. Browse our directory and click the compare icon on any institute card.
        </p>
        <Link href="/institutes" className="mt-8">
          <Button size="lg">Browse Institutes</Button>
        </Link>
      </div>
    );
  }

  const renderFacility = (institute: InstituteCardData, facilityName: string) => {
    const hasFacility = institute.facilities?.some(
      (f) => f.toLowerCase() === facilityName.toLowerCase()
    );

    return hasFacility ? (
      <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
        <Check className="h-5 w-5" />
        <span className="font-medium hidden sm:inline">Yes</span>
      </div>
    ) : (
      <div className="flex items-center justify-center gap-2 text-muted-foreground">
        <Minus className="h-5 w-5" />
        <span className="hidden sm:inline">No</span>
      </div>
    );
  };

  const renderRating = (rating?: number) => {
    if (!rating || rating === 0) return <span className="text-muted-foreground">New</span>;
    return (
      <div className="flex items-center justify-center gap-1.5 font-bold text-amber-500">
        <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
        <span>{rating.toFixed(1)}</span>
      </div>
    );
  };

  const renderFee = (fee?: number) => {
    if (!fee || fee === 0) return <span className="text-muted-foreground">Contact for Fee</span>;
    return <span className="font-bold">₹{fee.toLocaleString("en-IN")}</span>;
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Compare Institutes</h1>
          <p className="mt-2 text-muted-foreground">
            Comparing {comparedInstitutes.length} of 3 institutes side-by-side.
          </p>
        </div>
        <Link href="/institutes">
          <Button variant="outline">Add More to Compare</Button>
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
        <table className="w-full min-w-[800px] text-center">
          <thead>
            <tr className="border-b divide-x">
              <th className="w-48 bg-muted/30 p-6 text-left align-bottom font-medium text-muted-foreground">
                Features
              </th>
              {comparedInstitutes.map((inst) => (
                <th key={`header-${inst.id}`} className="relative w-72 p-6 align-top">
                  <button
                    onClick={() => removeInstitute(inst.id)}
                    className="absolute right-4 top-4 rounded-full bg-muted p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    title="Remove from comparison"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border bg-muted">
                    {inst.images?.[0] ? (
                      <img src={inst.images[0]} alt={inst.name} className="h-full w-full object-cover" />
                    ) : (
                      <Building2 className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold leading-tight">{inst.name}</h3>
                  <p className="mt-1 flex items-center justify-center gap-1 text-sm font-medium text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {inst.city}
                  </p>
                </th>
              ))}
              {/* Empty columns to maintain layout if less than 3 are selected */}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <th key={`empty-header-${i}`} className="w-72 p-6">
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted bg-transparent py-10">
                    <span className="text-sm font-medium text-muted-foreground">Empty Slot</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y text-sm sm:text-base">
            <tr className="divide-x hover:bg-muted/30 transition-colors">
              <td className="bg-muted/10 p-4 text-left font-semibold text-muted-foreground">Category</td>
              {comparedInstitutes.map((inst) => (
                <td key={`category-${inst.id}`} className="p-4 font-medium">{inst.category}</td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-category-${i}`} className="p-4"></td>
              ))}
            </tr>
            <tr className="divide-x hover:bg-muted/30 transition-colors">
              <td className="bg-muted/10 p-4 text-left font-semibold text-muted-foreground">Rating</td>
              {comparedInstitutes.map((inst) => (
                <td key={`rating-${inst.id}`} className="p-4">{renderRating(inst.rating)}</td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-rating-${i}`} className="p-4"></td>
              ))}
            </tr>
            <tr className="divide-x hover:bg-muted/30 transition-colors">
              <td className="bg-muted/10 p-4 text-left font-semibold text-muted-foreground">Starting Fees</td>
              {comparedInstitutes.map((inst) => (
                <td key={`fees-${inst.id}`} className="p-4 text-lg text-primary">{renderFee(inst.startingFee)}</td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-fees-${i}`} className="p-4"></td>
              ))}
            </tr>
            <tr className="divide-x hover:bg-muted/30 transition-colors">
              <td className="bg-muted/10 p-4 text-left font-semibold text-muted-foreground">Hostel</td>
              {comparedInstitutes.map((inst) => (
                <td key={`hostel-${inst.id}`} className="p-4">{renderFacility(inst, "Hostel")}</td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-hostel-${i}`} className="p-4"></td>
              ))}
            </tr>
            <tr className="divide-x hover:bg-muted/30 transition-colors">
              <td className="bg-muted/10 p-4 text-left font-semibold text-muted-foreground">Transport</td>
              {comparedInstitutes.map((inst) => (
                <td key={`transport-${inst.id}`} className="p-4">{renderFacility(inst, "Transport")}</td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-transport-${i}`} className="p-4"></td>
              ))}
            </tr>
            <tr className="divide-x bg-muted/10">
              <td className="p-6"></td>
              {comparedInstitutes.map((inst) => (
                <td key={`action-${inst.id}`} className="p-6">
                  <Link href={`/institutes/${inst.slug || inst.id}`}>
                    <Button className="w-full gap-2">
                      View Profile
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </Link>
                </td>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <td key={`empty-action-${i}`} className="p-6"></td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
