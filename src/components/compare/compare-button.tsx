"use client";

import { useCompare } from "@/providers/compare-provider";
import { Button } from "@/components/ui/button";
import { Scale } from "lucide-react";
import { InstituteCardData } from "@/components/institute/institute-card";

export function CompareButton({ institute }: { institute: InstituteCardData }) {
  const { comparedInstitutes, addInstitute, removeInstitute, isCompared } = useCompare();

  const isSelected = isCompared(institute.id);
  const isMaxReached = comparedInstitutes.length >= 3;

  const toggleCompare = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating if this is wrapped in a Link, though it usually isn't here
    if (isSelected) {
      removeInstitute(institute.id);
    } else {
      if (!isMaxReached) {
        addInstitute(institute);
      }
    }
  };

  return (
    <Button
      variant={isSelected ? "default" : "outline"}
      size="icon"
      className={`h-9 w-9 shrink-0 ${isSelected ? "bg-primary text-primary-foreground" : ""}`}
      onClick={toggleCompare}
      disabled={!isSelected && isMaxReached}
      title={isSelected ? "Remove from compare" : "Add to compare"}
    >
      <Scale className="h-4 w-4" />
      <span className="sr-only">Compare</span>
    </Button>
  );
}
