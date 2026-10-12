import Link from "next/link";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";

import Institute from "@/models/Institute";

import {
  InstituteReviewCard,
} from "@/components/admin/institute-review-card";

import { Button } from "@/components/ui/button";

export default async function PendingInstitutesPage() {
  await requireRole(["ADMIN"]);

  await connectToDatabase();

  const institutes =
    await Institute.find({
      status: "PENDING",
    })
      .populate(
        "owner",
        "name email"
      )
      .sort({
        createdAt: -1,
      })
      .lean();

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Pending Institutes
          </h1>

          <p className="mt-2 text-muted-foreground">
            Review institutes waiting for approval.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/verification">
            <Button variant="outline">
              Verification Requests
            </Button>
          </Link>

          <Link href="/admin/institutes">
            <Button variant="outline">
              View All
            </Button>
          </Link>
        </div>
      </div>

      {institutes.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <h2 className="text-xl font-semibold">
            No pending institutes
          </h2>

          <p className="mt-2 text-muted-foreground">
            All institutes have been reviewed.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {institutes.map((institute) => {
            const owner =
              institute.owner as unknown as {
                name?: string;
                email?: string;
              };

            return (
              <InstituteReviewCard
                key={
                  institute._id.toString()
                }
                institute={{
                  id:
                    institute._id.toString(),

                  name:
                    institute.name,

                  description:
                    institute.description,

                  category:
                    institute.category,

                  city:
                    institute.city,

                  state:
                    institute.state,

                  email:
                    institute.email,

                  phone:
                    institute.phone,

                  status:
                    institute.status,

                  isVerified:
                    institute.isVerified,

                  ownerName:
                    owner?.name,

                  ownerEmail:
                    owner?.email,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}