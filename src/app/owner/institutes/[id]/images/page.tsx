import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ImageIcon } from "lucide-react";
import { Metadata } from "next";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";

import { LogoUploader } from "@/components/institute/image-upload/logo-uploader";
import { CoverUploader } from "@/components/institute/image-upload/cover-uploader";
import { GalleryUploader } from "@/components/institute/image-upload/gallery-uploader";

export const metadata: Metadata = {
  title: "Manage Images | EduStay",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function InstituteImagesPage({ params }: PageProps) {
  const { id } = await params;

  const session = await requireRole(["OWNER", "ADMIN"]);
  await connectToDatabase();

  const institute = await Institute.findById(id).lean();

  if (!institute) notFound();

  // Ownership guard
  if (
    session.user.role === "OWNER" &&
    institute.owner.toString() !== session.user.id
  ) {
    notFound();
  }

  // Extract cover (index 0) and gallery (rest) from images array
  const coverImage = institute.images?.[0] ?? null;
  const galleryImages = institute.images?.slice(1) ?? [];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link
          href={`/owner/institutes/${id}/edit`}
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Edit
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5">
            <ImageIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Manage Images</h1>
            <p className="text-sm text-muted-foreground">
              {institute.name}
            </p>
          </div>
        </div>

        {/* Status notice */}
        {institute.status !== "APPROVED" && (
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-400">
            ℹ️ Your institute is pending approval. Images you upload will be visible once approved.
          </div>
        )}
      </div>

      {/* Upload Sections */}
      <div className="space-y-6">
        {/* Logo */}
        <LogoUploader
          instituteId={id}
          initialLogo={institute.logo ?? null}
        />

        {/* Cover Image */}
        <CoverUploader
          instituteId={id}
          initialCover={coverImage}
        />

        {/* Gallery */}
        <GalleryUploader
          instituteId={id}
          initialImages={galleryImages}
        />
      </div>

      {/* Tips */}
      <div className="mt-8 rounded-2xl border bg-muted/30 p-5">
        <h3 className="mb-3 font-semibold text-foreground">📸 Photo Tips</h3>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          <li>• Use high-quality photos (at least 1200px wide for gallery)</li>
          <li>• Show your classrooms, labs, library, and campus areas</li>
          <li>• Natural lighting makes photos look more inviting</li>
          <li>• Cover image should be landscape (16:9) for best display</li>
          <li>• Logo should have a transparent or white background</li>
        </ul>
      </div>
    </div>
  );
}
