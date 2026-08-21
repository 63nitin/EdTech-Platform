import Link from "next/link";
import { requireRole } from "@/lib/permissions";
import { getOwnerStats } from "@/lib/owner-stats";
import { Building2, MessageSquare, Star, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  href: string;
  color: string;
  bgColor: string;
}

function StatCard({ label, value, icon: Icon, href, color, bgColor }: StatCardProps) {
  return (
    <Link href={href} className="group">
      <div className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        {/* Background gradient orb */}
        <div
          className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 blur-2xl transition-all duration-300 group-hover:opacity-20 ${bgColor}`}
        />

        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight text-foreground">
              {value.toLocaleString()}
            </p>
          </div>
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${bgColor} ${color}`}
          >
            <Icon className="h-6 w-6" />
          </div>
        </div>

        <div className={`mt-4 flex items-center gap-1 text-xs font-semibold ${color}`}>
          <span>View all</span>
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default async function OwnerDashboardPage() {
  const session = await requireRole(["OWNER", "ADMIN"]);
  const stats = await getOwnerStats(session.user.id);

  const statCards = [
    {
      label: "My Institutes",
      value: stats.institutes,
      icon: Building2,
      href: "/owner/institutes",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Total Enquiries",
      value: stats.enquiries,
      icon: MessageSquare,
      href: "/owner/enquiries",
      color: "text-violet-600 dark:text-violet-400",
      bgColor: "bg-violet-500/10",
    },
    {
      label: "Total Reviews",
      value: stats.reviews,
      icon: Star,
      href: "/owner/reviews",
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Bookmarks",
      value: stats.bookmarks,
      icon: Heart,
      href: "/owner/institutes",
      color: "text-rose-600 dark:text-rose-400",
      bgColor: "bg-rose-500/10",
    },
  ];

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back, {session.user.name?.split(" ")[0]} 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            Here&apos;s a snapshot of your institutes&apos; activity.
          </p>
        </div>
        <Link href="/owner/institutes/new">
          <Button className="gap-2">
            <Building2 className="h-4 w-4" />
            Add Institute
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Quick Links */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/owner/institutes/new">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Add New Institute</p>
                <p className="text-xs text-muted-foreground">Create a new listing</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>

          <Link href="/owner/enquiries">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">View Enquiries</p>
                <p className="text-xs text-muted-foreground">Respond to student leads</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>

          <Link href="/owner/reviews">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Star className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Manage Reviews</p>
                <p className="text-xs text-muted-foreground">See what students say</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}