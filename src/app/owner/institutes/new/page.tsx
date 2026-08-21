import { requireRole } from "@/lib/permissions";

import {
  InstituteForm,
} from "@/components/institute/institute-form";

export default async function NewInstitutePage() {
  await requireRole([
    "OWNER",
    "ADMIN",
  ]);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Add Your Institute
        </h1>

        <p className="mt-2 text-muted-foreground">
          Enter the basic details of your institute.
        </p>
      </div>

      <InstituteForm />
    </div>
  );
}