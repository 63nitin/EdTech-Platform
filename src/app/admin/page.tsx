import Link from "next/link";
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  Building2,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";

import Institute from "@/models/Institute";

import { Button } from "@/components/ui/button";

export default async function AdminPage() {
  await requireRole(["ADMIN"]);

  await connectToDatabase();

  const [
    totalInstitutes,
    pendingInstitutes,
    pendingVerificationInstitutes,
    approvedInstitutes,
    rejectedInstitutes,
    verifiedInstitutes,
  ] = await Promise.all([
    Institute.countDocuments(),

    Institute.countDocuments({
      status: "PENDING",
    }),

    Institute.countDocuments({
      isVerified: false,
    }),

    Institute.countDocuments({
      status: "APPROVED",
    }),

    Institute.countDocuments({
      status: "REJECTED",
    }),

    Institute.countDocuments({
      isVerified: true,
    }),
  ]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-muted-foreground">
            Manage, verify, and review EduStay institutes.
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/verification">
            <Button className="gap-2 bg-amber-600 font-semibold text-white shadow-sm hover:bg-amber-700">
              <ShieldCheck className="h-4 w-4" />
              Check Pending Verification Requests
              {pendingVerificationInstitutes > 0 && (
                <span className="ml-1 rounded-full bg-white/25 px-2 py-0.5 text-xs font-bold text-white">
                  {pendingVerificationInstitutes}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>

      {/* Verification Highlight Alert Banner if there are pending verifications */}
      {pendingVerificationInstitutes > 0 && (
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-amber-900 dark:text-amber-200">
                {pendingVerificationInstitutes} Institute{pendingVerificationInstitutes > 1 ? "s" : ""} Awaiting Verification
              </p>
              <p className="text-xs text-amber-800/80 dark:text-amber-300/80">
                Inspect institute credentials and grant official verified status badges.
              </p>
            </div>
          </div>
          <Link href="/admin/verification">
            <Button size="sm" className="gap-1.5 bg-amber-600 text-white hover:bg-amber-700">
              Review Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      )}

      {/* Stat Cards Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {/* Total Institutes */}
        <Link
          href="/admin/institutes"
          className="group rounded-xl border p-5 transition hover:border-foreground/30 hover:shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Institutes</p>
            <Building2 className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
          </div>
          <h2 className="mt-2 text-3xl font-bold">{totalInstitutes}</h2>
          <p className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
            Manage all listings →
          </p>
        </Link>

        {/* Pending Verification */}
        <Link
          href="/admin/verification"
          className="group rounded-xl border border-amber-500/40 bg-amber-500/5 p-5 transition hover:border-amber-500 hover:shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
              Pending Verification
            </p>
            <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h2 className="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-300">
            {pendingVerificationInstitutes}
          </h2>
          <p className="mt-1 text-xs font-medium text-amber-700/80 dark:text-amber-400/80">
            Check verification requests →
          </p>
        </Link>

        {/* Pending Approval */}
        <Link
          href="/admin/institutes/pending"
          className="group rounded-xl border p-5 transition hover:border-foreground/30 hover:shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Pending Approval</p>
            <Clock className="h-4 w-4 text-yellow-600" />
          </div>
          <h2 className="mt-2 text-3xl font-bold">{pendingInstitutes}</h2>
          <p className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
            Review submissions →
          </p>
        </Link>

        {/* Approved */}
        <div className="rounded-xl border p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Approved</p>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </div>
          <h2 className="mt-2 text-3xl font-bold">{approvedInstitutes}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {verifiedInstitutes} with verified badge
          </p>
        </div>

        {/* Rejected */}
        <div className="rounded-xl border p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Rejected</p>
            <XCircle className="h-4 w-4 text-red-600" />
          </div>
          <h2 className="mt-2 text-3xl font-bold">{rejectedInstitutes}</h2>
          <p className="mt-1 text-xs text-muted-foreground">Declined listings</p>
        </div>
      </div>

      {/* Navigation Buttons Row */}
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/admin/verification">
          <Button className="gap-2 bg-amber-600 text-white hover:bg-amber-700">
            <ShieldCheck className="h-4 w-4" />
            Check Pending Verification Requests
          </Button>
        </Link>

        <Link href="/admin/institutes/pending">
          <Button variant="outline" className="gap-2">
            <Clock className="h-4 w-4" />
            Review Pending Institutes
          </Button>
        </Link>

        <Link href="/admin/institutes">
          <Button variant="outline" className="gap-2">
            <Building2 className="h-4 w-4" />
            Manage Institutes
          </Button>
        </Link>
      </div>
    </div>
  );
}