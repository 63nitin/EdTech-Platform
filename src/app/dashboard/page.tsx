import Link from "next/link";
import { requireAuth } from "@/lib/permissions";
import { getUserStats } from "@/lib/dashboard-queries";
import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import {
  Heart,
  Star,
  MessageSquare,
  ArrowRight,
  Search,
  BookOpen,
  Building2,
  ShieldCheck,
  ShieldAlert,
  LayoutDashboard,
} from "lucide-react";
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

export const metadata = {
  title: "Dashboard",
  description: "Your personal EduStay student dashboard.",
};

export default async function DashboardPage() {
  const session = await requireAuth();
  await connectToDatabase();

  const [stats, pendingVerificationCount] = await Promise.all([
    getUserStats(session.user.id),
    session.user.role === "ADMIN"
      ? Institute.countDocuments({ isVerified: false })
      : Promise.resolve(0),
  ]);

  const isAdmin = session.user.role === "ADMIN";

  const statCards = [
    ...(isAdmin
      ? [
          {
            label: "Pending Verification",
            value: pendingVerificationCount,
            icon: ShieldCheck,
            href: "/admin/verification",
            color: "text-amber-600 dark:text-amber-400",
            bgColor: "bg-amber-500/10",
          },
        ]
      : []),
    {
      label: "Saved Institutes",
      value: stats.bookmarks,
      icon: Heart,
      href: "/dashboard/bookmarks",
      color: "text-rose-600 dark:text-rose-400",
      bgColor: "bg-rose-500/10",
    },
    {
      label: "My Reviews",
      value: stats.reviews,
      icon: Star,
      href: "/dashboard/reviews",
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "My Enquiries",
      value: stats.enquiries,
      icon: MessageSquare,
      href: "/dashboard/enquiries",
      color: "text-violet-600 dark:text-violet-400",
      bgColor: "bg-violet-500/10",
    },
  ];

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back, {session.user.name?.split(" ")[0]} 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            {isAdmin
              ? "Admin oversight & student activity overview on EduStay."
              : "Here's a summary of your activity on EduStay."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <Link href="/admin/verification">
              <Button className="gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-sm">
                <ShieldCheck className="h-4 w-4" />
                Institute Verification
                {pendingVerificationCount > 0 && (
                  <span className="ml-1 rounded-full bg-white/25 px-1.5 py-0.2 text-[11px] font-bold text-white">
                    {pendingVerificationCount}
                  </span>
                )}
              </Button>
            </Link>
          )}

          <Link href="/institutes">
            <Button variant={isAdmin ? "outline" : "default"} className="gap-2">
              <Search className="h-4 w-4" />
              Explore
            </Button>
          </Link>
        </div>
      </div>

      {/* Admin Verification Alert Banner */}
      {isAdmin && (
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-sm sm:text-base text-amber-900 dark:text-amber-200">
                Institute Verification Portal
              </p>
              <p className="text-xs text-amber-800/80 dark:text-amber-300/80">
                {pendingVerificationCount > 0
                  ? `There are currently ${pendingVerificationCount} institute listings awaiting verification.`
                  : "All current institute listings have been verified. View or update existing statuses."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/admin/verification">
              <Button size="sm" className="gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Check Verification Requests
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="sm" variant="outline">
                Admin Panel
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className={`grid gap-5 sm:grid-cols-2 ${isAdmin ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Institute Verification Action Card (Admin) */}
          {isAdmin && (
            <Link href="/admin/verification">
              <div className="flex items-center gap-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">Institute Verification</p>
                    {pendingVerificationCount > 0 && (
                      <span className="rounded-full bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5">
                        {pendingVerificationCount} pending
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">Check pending verification requests</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
            </Link>
          )}

          {/* Admin Dashboard Action Card (Admin) */}
          {isAdmin && (
            <Link href="/admin">
              <div className="flex items-center gap-4 rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-600 dark:text-blue-400">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Admin Dashboard</p>
                  <p className="text-xs text-muted-foreground">Manage institutes & review system</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            </Link>
          )}

          {/* Owner Panel Action Card */}
          {(session.user.role === "OWNER" || session.user.role === "ADMIN") && (
            <Link href="/owner">
              <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer border-primary/20 bg-primary/5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Owner Panel</p>
                  <p className="text-xs text-muted-foreground">Manage your institutes</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          )}

          <Link href="/institutes">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Find Institutes</p>
                <p className="text-xs text-muted-foreground">Browse all listings</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>

          <Link href="/dashboard/bookmarks">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">My Bookmarks</p>
                <p className="text-xs text-muted-foreground">View saved institutes</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>

          <Link href="/dashboard/enquiries">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">My Enquiries</p>
                <p className="text-xs text-muted-foreground">Track your submissions</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}