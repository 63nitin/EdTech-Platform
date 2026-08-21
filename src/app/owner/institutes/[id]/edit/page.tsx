import { notFound } from "next/navigation";
import Link from "next/link";
import { ImageIcon, BookOpen } from "lucide-react";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";

import Institute from "@/models/Institute";

import {
  InstituteForm,
} from "@/components/institute/institute-form";
import { Button } from "@/components/ui/button";

type EditInstitutePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditInstitutePage({
  params,
}: EditInstitutePageProps) {
  const { id } = await params;

  const session = await requireRole([
    "OWNER",
    "ADMIN",
  ]);

  await connectToDatabase();

  const institute =
    await Institute.findById(id).lean();

  if (!institute) {
    notFound();
  }

  if (
    session.user.role === "OWNER" &&
    institute.owner.toString() !==
      session.user.id
  ) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Edit Institute
          </h1>

          <p className="mt-2 text-muted-foreground">
            Update your institute information.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href={`/owner/institutes/${id}/courses`}>
            <Button variant="outline" className="gap-2 shrink-0">
              <BookOpen className="h-4 w-4" />
              Manage Courses
            </Button>
          </Link>

          <Link href={`/owner/institutes/${id}/images`}>
            <Button variant="outline" className="gap-2 shrink-0">
              <ImageIcon className="h-4 w-4" />
              Manage Images
            </Button>
          </Link>
        </div>
      </div>

      <InstituteForm
        institute={{
          id: institute._id.toString(),
          name: institute.name,
          description:
            institute.description,
          category: institute.category,
          address: institute.address,
          city: institute.city,
          state: institute.state,
          pincode:
            institute.pincode || "",
          phone:
            institute.phone || "",
          email:
            institute.email || "",
          website:
            institute.website || "",
          startingFee:
            institute.startingFee || 0,
          facilities: institute.facilities || [],
        }}
      />
    </div>
  );
}