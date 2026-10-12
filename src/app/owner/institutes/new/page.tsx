import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { InstituteForm } from "@/components/institute/institute-form";

export const metadata = {
  title: "Add Your Institute | EduStay",
  description: "Register your educational institute on EduStay. Free listing, no login required.",
};

export default function NewInstitutePage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 border border-amber-500/20 mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          Free Institute Listing • No Login Required
        </div>
        <h1 className="text-3xl font-bold tracking-tight">
          Add Your Institute
        </h1>
        <p className="mt-2 text-muted-foreground">
          Enter the details of your institute to get listed on EduStay. Once submitted, our administrative team will review and verify your listing.
        </p>
      </div>

      <InstituteForm />
    </div>
  );
}