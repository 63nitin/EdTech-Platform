import {
  BadgeCheck,
  GraduationCap,
  IndianRupee,
  MessageSquare,
  Star,
} from "lucide-react";

interface ProfileInfoProps {
  category: string;
  startingFee: number;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
}

export function ProfileInfo({
  category,
  startingFee,
  rating,
  totalReviews,
  isVerified,
}: ProfileInfoProps) {
  const formattedFee =
    startingFee > 0
      ? `₹${startingFee.toLocaleString("en-IN")}`
      : "Contact for Fee";

  const stats = [
    {
      icon: GraduationCap,
      label: "Category",
      value: category,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: IndianRupee,
      label: "Starting Fee",
      value: formattedFee,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Star,
      label: "Overall Rating",
      value: rating > 0 ? `${rating.toFixed(1)} / 5` : "Not rated yet",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: MessageSquare,
      label: "Total Reviews",
      value: totalReviews > 0 ? `${totalReviews} reviews` : "No reviews yet",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      icon: BadgeCheck,
      label: "Verification",
      value: isVerified ? "Verified Institute" : "Verification Pending",
      color: isVerified ? "text-emerald-500" : "text-muted-foreground",
      bg: isVerified ? "bg-emerald-500/10" : "bg-muted",
    },
  ];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold tracking-tight">Institute Info</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map(({ icon: Icon, label, value, color, bg }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl border bg-background p-4 transition-shadow hover:shadow-sm"
          >
            <div className={`rounded-lg p-2 ${bg}`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
