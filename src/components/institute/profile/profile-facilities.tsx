import {
  Bike,
  BookMarked,
  FlaskConical,
  Laptop,
  Trophy,
  Tv2,
  Utensils,
  Wifi,
  Home,
  Shield,
} from "lucide-react";

// Facilities shown per category type
const FACILITIES_BY_CATEGORY: Record<
  string,
  { icon: typeof Wifi; label: string }[]
> = {
  school: [
    { icon: BookMarked, label: "Library" },
    { icon: FlaskConical, label: "Science Lab" },
    { icon: Laptop, label: "Computer Lab" },
    { icon: Bike, label: "Transportation" },
    { icon: Utensils, label: "Cafeteria" },
    { icon: Trophy, label: "Sports Ground" },
    { icon: Wifi, label: "Wi-Fi Campus" },
    { icon: Shield, label: "CCTV Security" },
  ],
  coaching: [
    { icon: Tv2, label: "Smart Classrooms" },
    { icon: BookMarked, label: "Study Material" },
    { icon: Laptop, label: "Online Classes" },
    { icon: Wifi, label: "Wi-Fi Campus" },
    { icon: Utensils, label: "Cafeteria" },
    { icon: Trophy, label: "Mock Tests" },
  ],
  college: [
    { icon: BookMarked, label: "Central Library" },
    { icon: FlaskConical, label: "Research Labs" },
    { icon: Laptop, label: "Computer Center" },
    { icon: Home, label: "Hostel" },
    { icon: Utensils, label: "Canteen" },
    { icon: Bike, label: "Transportation" },
    { icon: Wifi, label: "Wi-Fi Campus" },
    { icon: Trophy, label: "Sports Complex" },
    { icon: Shield, label: "24/7 Security" },
  ],
  default: [
    { icon: Wifi, label: "Wi-Fi" },
    { icon: BookMarked, label: "Study Resources" },
    { icon: Laptop, label: "Digital Learning" },
    { icon: Utensils, label: "Cafeteria" },
    { icon: Shield, label: "Security" },
    { icon: Trophy, label: "Activities" },
  ],
};

function normalizeCategoryKey(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("school")) return "school";
  if (lower.includes("coach") || lower.includes("training")) return "coaching";
  if (lower.includes("college") || lower.includes("university")) return "college";
  return "default";
}

const EMOBILE_FACILITIES: Record<string, { label: string; emoji: string }> = {
  Hostel: { label: "Hostel", emoji: "🏠" },
  Library: { label: "Library", emoji: "📚" },
  Transport: { label: "Transport", emoji: "🚌" },
  WiFi: { label: "Computer Lab", emoji: "💻" },
  Sports: { label: "Sports", emoji: "🏆" },
};

interface ProfileFacilitiesProps {
  facilities?: string[];
  category: string;
}

export function ProfileFacilities({ facilities = [], category }: ProfileFacilitiesProps) {
  const key = normalizeCategoryKey(category);
  const categoryFacilities = FACILITIES_BY_CATEGORY[key] ?? FACILITIES_BY_CATEGORY.default;

  const hasSavedFacilities = Array.isArray(facilities) && facilities.length > 0;
  const displayedFacilities = hasSavedFacilities
    ? facilities
        .map((f) => EMOBILE_FACILITIES[f])
        .filter(Boolean)
    : [];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <Trophy className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight">Facilities</h2>
          <p className="text-xs text-muted-foreground">
            {hasSavedFacilities
              ? "Verified amenities available at this institute"
              : "Common amenities available at this institute"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {hasSavedFacilities ? (
          displayedFacilities.map(({ label, emoji }) => (
            <div
              key={label}
              className="flex items-center gap-3.5 rounded-xl border bg-gradient-to-br from-card to-muted/20 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-primary/20"
            >
              <span className="text-2xl" role="img" aria-label={label}>
                {emoji}
              </span>
              <span className="text-sm font-semibold text-foreground">{label}</span>
            </div>
          ))
        ) : (
          categoryFacilities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border bg-muted/30 px-4 py-3 transition-colors hover:bg-muted/60"
            >
              <Icon className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))
        )}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        * Facility availability may vary. Contact the institute to confirm.
      </p>
    </div>
  );
}
