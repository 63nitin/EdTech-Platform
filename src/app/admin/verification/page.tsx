import Link from "next/link";
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  Building2,
  CheckCircle2,
  ArrowLeft,
  Filter,
} from "lucide-react";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import { InstituteReviewCard } from "@/components/admin/institute-review-card";
import { Button } from "@/components/ui/button";

type PageProps = {
  searchParams: Promise<{
    tab?: string;
  }>;
};

export default async function AdminVerificationPage({
  searchParams,
}: PageProps) {
  await requireRole(["ADMIN"]);
  await connectToDatabase();

  const params = await searchParams;
  const activeTab = params?.tab || "unverified";

  // Counts for all verification categories
  const [
    totalInstitutes,
    unverifiedCount,
    approvedUnverifiedCount,
    pendingApprovalCount,
    verifiedCount,
  ] = await Promise.all([
    Institute.countDocuments(),
    Institute.countDocuments({ isVerified: false }),
    Institute.countDocuments({ status: "APPROVED", isVerified: false }),
    Institute.countDocuments({ status: "PENDING" }),
    Institute.countDocuments({ isVerified: true }),
  ]);

  // Determine query based on tab
  let query: Record<string, unknown> = {};

  if (activeTab === "approved") {
    // Approved institutes waiting for verification badge
    query = { status: "APPROVED", isVerified: false };
  } else if (activeTab === "pending") {
    // New institutes pending approval
    query = { status: "PENDING" };
  } else if (activeTab === "verified") {
    // Already verified institutes
    query = { isVerified: true };
  } else {
    // Default: All unverified institutes (both pending approval & approved awaiting verification)
    query = { isVerified: false };
  }

  const institutes = await Institute.find(query)
    .populate("owner", "name email")
    .sort({ createdAt: -1 })
    .lean();

  const tabs = [
    {
      id: "unverified",
      label: "Pending Verification",
      count: unverifiedCount,
      href: "/admin/verification?tab=unverified",
    },
    {
      id: "approved",
      label: "Approved (Needs Verification Badge)",
      count: approvedUnverifiedCount,
      href: "/admin/verification?tab=approved",
    },
    {
      id: "pending",
      label: "Pending Approvals",
      count: pendingApprovalCount,
      href: "/admin/verification?tab=pending",
    },
    {
      id: "verified",
      label: "Already Verified",
      count: verifiedCount,
      href: "/admin/verification?tab=verified",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Top Navigation / Breadcrumbs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Admin Dashboard
        </Link>

        <div className="flex flex-wrap gap-2">
          <Link href="/admin/institutes/pending">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Clock className="h-4 w-4 text-amber-500" />
              Pending Approvals ({pendingApprovalCount})
            </Button>
          </Link>
          <Link href="/admin/institutes">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Building2 className="h-4 w-4" />
              All Institutes ({totalInstitutes})
            </Button>
          </Link>
        </div>
      </div>

      {/* Header Banner */}
      <div className="mb-8 rounded-2xl border bg-gradient-to-r from-amber-500/10 via-background to-emerald-500/10 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Pending Verification Requests
              </h1>
              <p className="mt-1 text-sm text-muted-foreground md:text-base">
                Review and verify institute listings awaiting administrative verification or approval.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              {unverifiedCount} Pending Action
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="mb-8 grid gap-3.5 grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/verification?tab=unverified"
          className={`block rounded-xl border p-4 sm:p-5 transition hover:shadow-sm ${
            activeTab === "unverified"
              ? "border-amber-500/50 bg-amber-500/5 ring-1 ring-amber-500/30"
              : "hover:border-foreground/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] sm:text-xs font-medium text-muted-foreground">
              Total Unverified
            </p>
            <ShieldAlert className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500" />
          </div>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-bold">{unverifiedCount}</h2>
          <p className="mt-1 text-[11px] sm:text-xs text-muted-foreground truncate">
            Awaiting verification
          </p>
        </Link>

        <Link
          href="/admin/verification?tab=approved"
          className={`block rounded-xl border p-4 sm:p-5 transition hover:shadow-sm ${
            activeTab === "approved"
              ? "border-amber-500/50 bg-amber-500/5 ring-1 ring-amber-500/30"
              : "hover:border-foreground/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] sm:text-xs font-medium text-muted-foreground truncate">
              Needs Badge
            </p>
            <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500" />
          </div>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-bold">{approvedUnverifiedCount}</h2>
          <p className="mt-1 text-[11px] sm:text-xs text-muted-foreground truncate">
            Approved unverified
          </p>
        </Link>

        <Link
          href="/admin/verification?tab=pending"
          className={`block rounded-xl border p-4 sm:p-5 transition hover:shadow-sm ${
            activeTab === "pending"
              ? "border-amber-500/50 bg-amber-500/5 ring-1 ring-amber-500/30"
              : "hover:border-foreground/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] sm:text-xs font-medium text-muted-foreground truncate">
              Pending Approvals
            </p>
            <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-500" />
          </div>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-bold">{pendingApprovalCount}</h2>
          <p className="mt-1 text-[11px] sm:text-xs text-muted-foreground truncate">
            New submissions
          </p>
        </Link>

        <Link
          href="/admin/verification?tab=verified"
          className={`block rounded-xl border p-4 sm:p-5 transition hover:shadow-sm ${
            activeTab === "verified"
              ? "border-emerald-500/50 bg-emerald-500/5 ring-1 ring-emerald-500/30"
              : "hover:border-foreground/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] sm:text-xs font-medium text-muted-foreground truncate">
              Verified
            </p>
            <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500" />
          </div>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-bold">{verifiedCount}</h2>
          <p className="mt-1 text-[11px] sm:text-xs text-muted-foreground truncate">
            Official badge awarded
          </p>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-3 border-b no-scrollbar sm:flex-wrap">
        <div className="mr-1 shrink-0 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Filter className="h-3.5 w-3.5" />
          Filter:
        </div>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Link key={tab.id} href={tab.href} className="shrink-0">
              <Button
                variant={isActive ? "default" : "outline"}
                size="sm"
                className={`gap-1.5 text-xs ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {tab.count}
                </span>
              </Button>
            </Link>
          );
        })}
      </div>

      {/* Institutes List */}
      {institutes.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold">
            No institutes in this list
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {activeTab === "verified"
              ? "No verified institutes found."
              : "All institutes in this category have already been processed and reviewed."}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/admin/verification?tab=unverified">
              <Button variant="outline" size="sm">
                View All Pending Verifications
              </Button>
            </Link>
            <Link href="/admin/institutes">
              <Button size="sm">Manage All Institutes</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {institutes.map((institute) => {
            const owner = institute.owner as unknown as {
              name?: string;
              email?: string;
            };

            return (
              <InstituteReviewCard
                key={institute._id.toString()}
                institute={{
                  id: institute._id.toString(),
                  name: institute.name,
                  description: institute.description,
                  category: institute.category,
                  city: institute.city,
                  state: institute.state,
                  email: institute.email,
                  phone: institute.phone,
                  status: institute.status,
                  isVerified: institute.isVerified,
                  ownerName: owner?.name,
                  ownerEmail: owner?.email,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
