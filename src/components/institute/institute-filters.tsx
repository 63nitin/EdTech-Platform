"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState, useTransition } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  MapPin,
  Star,
  IndianRupee,
  FilterX,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Static options ──────────────────────────────────────────────────

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Most Relevant", value: "relevance" },
  { label: "Highest Rated", value: "rating" },
  { label: "Fee: Low → High", value: "fee_asc" },
  { label: "Fee: High → Low", value: "fee_desc" },
  { label: "Name: A → Z", value: "name_asc" },
];

const RATING_OPTIONS = [
  { label: "Any Rating", value: "" },
  { label: "4★ & above", value: "4" },
  { label: "3★ & above", value: "3" },
  { label: "2★ & above", value: "2" },
];

const FEE_PRESETS = [
  { label: "Any Fee", min: "", max: "" },
  { label: "Under ₹25K", min: "", max: "25000" },
  { label: "₹25K – ₹50K", min: "25000", max: "50000" },
  { label: "₹50K – ₹1L", min: "50000", max: "100000" },
  { label: "₹1L – ₹2L", min: "100000", max: "200000" },
  { label: "Above ₹2L", min: "200000", max: "" },
];

// ── Props ───────────────────────────────────────────────────────────

interface InstituteFiltersProps {
  currentSort: string;
  currentCategory: string;
  currentSearch: string;
  currentCity: string;
  currentMinRating: string;
  currentMinFee: string;
  currentMaxFee: string;
  /** Distinct cities pulled from the DB for the city dropdown. */
  availableCities: string[];
  /** Distinct categories pulled from the DB for the type pills. */
  availableCategories: string[];
}

// ── Component ───────────────────────────────────────────────────────

export function InstituteFilters({
  currentSort,
  currentCategory,
  currentSearch,
  currentCity,
  currentMinRating,
  currentMinFee,
  currentMaxFee,
  availableCities,
  availableCategories,
}: InstituteFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchInput, setSearchInput] = useState(currentSearch);

  // Count active filters (excluding search itself)
  const activeFilterCount = [
    currentCategory,
    currentCity,
    currentMinRating,
    currentMinFee || currentMaxFee,
  ].filter(Boolean).length;

  // ── URL helper ──────────────────────────────────────────────────

  const pushParams = useCallback(
    (updates: Record<string, string | null>) => {
      startTransition(() => {
        const params = new URLSearchParams(searchParams.toString());

        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === "") {
            params.delete(key);
          } else {
            params.set(key, value);
          }
        });

        // Always reset to page 1 when filters change
        params.set("page", "1");

        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [searchParams, pathname, router, startTransition]
  );

  // ── Handlers ────────────────────────────────────────────────────

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushParams({ q: searchInput.trim() || null });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    pushParams({ q: null });
  };

  const handleSortChange = (value: string) => {
    pushParams({ sort: value === "newest" ? null : value });
  };

  const handleCategoryChange = (value: string) => {
    pushParams({ category: value || null });
  };

  const handleCityChange = (value: string) => {
    pushParams({ city: value || null });
  };

  const handleRatingChange = (value: string) => {
    pushParams({ minRating: value || null });
  };

  const handleFeePreset = (min: string, max: string) => {
    pushParams({ minFee: min || null, maxFee: max || null });
  };

  const handleClearAllFilters = () => {
    setSearchInput("");
    pushParams({
      q: null,
      category: null,
      city: null,
      minRating: null,
      minFee: null,
      maxFee: null,
      sort: null,
    });
  };

  // Determine which fee preset is active
  const activeFeeKey = `${currentMinFee || ""}-${currentMaxFee || ""}`;

  // ── Categories: merge static + dynamic from DB ─────────────────

  const allCategories = ["", ...availableCategories];
  const categoryLabels: Record<string, string> = { "": "All Types" };
  availableCategories.forEach((c) => (categoryLabels[c] = c));

  return (
    <div
      className={`space-y-4 rounded-2xl border bg-card p-4 shadow-sm transition-opacity md:p-6 ${
        isPending ? "opacity-60 pointer-events-none" : ""
      }`}
    >
      {/* ── Row 1: Search + Sort ─────────────────────────────────── */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="institute-search"
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search institutes by name, city, or type…"
            className="w-full rounded-xl border bg-background py-2.5 pl-10 pr-10 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {searchInput && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>

        {/* Sort dropdown */}
        <div className="flex items-center gap-2">
          <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Sort:
          </span>
          <select
            id="institute-sort"
            value={currentSort || "newest"}
            onChange={(e) => handleSortChange(e.target.value)}
            className="cursor-pointer rounded-xl border bg-background px-3 py-2.5 text-sm font-medium text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Row 2: Category pills ────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 border-t pt-3">
        <span className="mr-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Type:
        </span>
        {allCategories.map((cat) => {
          const isActive =
            (currentCategory === "" && cat === "") ||
            currentCategory === cat;
          return (
            <button
              key={cat || "all"}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          );
        })}
      </div>

      {/* ── Row 3: City · Rating · Fee Range ─────────────────────── */}
      <div className="flex flex-wrap items-end gap-4 border-t pt-3">
        {/* City filter */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="city-filter"
            className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
          >
            <MapPin className="h-3 w-3" />
            City
          </label>
          <select
            id="city-filter"
            value={currentCity}
            onChange={(e) => handleCityChange(e.target.value)}
            className="cursor-pointer rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All Cities</option>
            {availableCities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Rating filter */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="rating-filter"
            className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
          >
            <Star className="h-3 w-3" />
            Rating
          </label>
          <select
            id="rating-filter"
            value={currentMinRating}
            onChange={(e) => handleRatingChange(e.target.value)}
            className="cursor-pointer rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {RATING_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Fee Range pills */}
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <IndianRupee className="h-3 w-3" />
            Fee Range
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FEE_PRESETS.map((preset) => {
              const key = `${preset.min}-${preset.max}`;
              const isActive = activeFeeKey === key;
              return (
                <button
                  key={key}
                  onClick={() => handleFeePreset(preset.min, preset.max)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Active Filters Summary Bar ───────────────────────────── */}
      {(activeFilterCount > 0 || currentSearch) && (
        <div className="flex flex-wrap items-center gap-2 border-t pt-3">
          <span className="text-xs font-medium text-muted-foreground">
            Active:
          </span>

          {currentSearch && (
            <FilterChip
              label={`"${currentSearch}"`}
              onClear={() => {
                setSearchInput("");
                pushParams({ q: null });
              }}
            />
          )}
          {currentCategory && (
            <FilterChip
              label={currentCategory}
              onClear={() => pushParams({ category: null })}
            />
          )}
          {currentCity && (
            <FilterChip
              label={currentCity}
              onClear={() => pushParams({ city: null })}
            />
          )}
          {currentMinRating && (
            <FilterChip
              label={`${currentMinRating}★+`}
              onClear={() => pushParams({ minRating: null })}
            />
          )}
          {(currentMinFee || currentMaxFee) && (
            <FilterChip
              label={feeLabel(currentMinFee, currentMaxFee)}
              onClear={() => pushParams({ minFee: null, maxFee: null })}
            />
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAllFilters}
            className="ml-auto gap-1.5 text-xs text-destructive hover:text-destructive"
          >
            <FilterX className="h-3.5 w-3.5" />
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ──────────────────────────────────────────────────

function FilterChip({
  label,
  onClear,
}: {
  label: string;
  onClear: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
      {label}
      <button
        onClick={onClear}
        className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-primary/20"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

function feeLabel(min: string, max: string): string {
  const fmtNum = (n: number) => {
    if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
    return `₹${n}`;
  };

  if (min && max) return `${fmtNum(Number(min))} – ${fmtNum(Number(max))}`;
  if (min) return `Above ${fmtNum(Number(min))}`;
  if (max) return `Under ${fmtNum(Number(max))}`;
  return "Any Fee";
}
