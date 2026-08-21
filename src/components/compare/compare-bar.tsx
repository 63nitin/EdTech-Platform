"use client";

import { useCompare } from "@/providers/compare-provider";
import { Button } from "@/components/ui/button";
import { Scale, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export function CompareBar() {
  const { comparedInstitutes, removeInstitute, clearCompare } = useCompare();
  const pathname = usePathname();

  // Hide the compare bar on the actual compare page
  if (pathname === "/compare") return null;

  return (
    <AnimatePresence>
      {comparedInstitutes.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm sm:max-w-md px-4"
        >
          <div className="flex flex-col gap-3 rounded-2xl border bg-background p-4 shadow-xl shadow-primary/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Scale className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    Compare Institutes
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {comparedInstitutes.length} of 3 selected
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
                onClick={clearCompare}
              >
                Clear all
              </Button>
            </div>

            <div className="flex gap-2">
              {comparedInstitutes.map((inst) => (
                <div
                  key={inst.id}
                  className="flex flex-1 items-center justify-between overflow-hidden rounded-lg border bg-muted/50 px-2 py-1.5"
                >
                  <span className="truncate text-xs font-medium">
                    {inst.name}
                  </span>
                  <button
                    onClick={() => removeInstitute(inst.id)}
                    className="ml-1 shrink-0 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {Array.from({ length: 3 - comparedInstitutes.length }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="flex-1 rounded-lg border border-dashed border-muted-foreground/20 bg-transparent"
                />
              ))}
            </div>

            <Link href="/compare" className="mt-1 w-full">
              <Button
                className="w-full shadow-sm"
                disabled={comparedInstitutes.length < 2}
              >
                {comparedInstitutes.length < 2
                  ? "Select at least 2 to compare"
                  : "Compare Now"}
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
