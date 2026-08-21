import Link from "next/link";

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
    approvedInstitutes,
    rejectedInstitutes,
  ] = await Promise.all([
    Institute.countDocuments(),

    Institute.countDocuments({
      status: "PENDING",
    }),

    Institute.countDocuments({
      status: "APPROVED",
    }),

    Institute.countDocuments({
      status: "REJECTED",
    }),
  ]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage and review EduStay institutes.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Total Institutes
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalInstitutes}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Pending
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {pendingInstitutes}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Approved
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {approvedInstitutes}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Rejected
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {rejectedInstitutes}
          </h2>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/admin/institutes">
          <Button>
            Manage Institutes
          </Button>
        </Link>

        <Link href="/admin/institutes/pending">
          <Button variant="outline">
            Review Pending Institutes
          </Button>
        </Link>
      </div>
    </div>
  );
}