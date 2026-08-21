"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { ImageUploader, UploadedImage } from "./image-uploader";
import { extractPublicIdFromUrl } from "@/lib/cloudinary-client";

interface CoverUploaderProps {
  instituteId: string;
  initialCover?: string | null;
  disabled?: boolean;
}

export function CoverUploader({
  instituteId,
  initialCover,
  disabled,
}: CoverUploaderProps) {
  const [cover, setCover] = useState<UploadedImage | null>(
    initialCover
      ? {
          url: initialCover,
          publicId:
            extractPublicIdFromUrl(initialCover) ||
            `edustay/institutes/${instituteId}/cover`,
        }
      : null
  );

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <ImageIcon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Cover Image</h3>
          <p className="text-xs text-muted-foreground">
            The main hero image shown on your public profile
          </p>
        </div>
      </div>

      <ImageUploader
        instituteId={instituteId}
        uploadType="cover"
        existingImage={cover}
        onUploadSuccess={(img) => setCover(img)}
        onDeleteSuccess={() => setCover(null)}
        aspectClass="aspect-video"
        maxSizeMB={5}
        disabled={disabled}
      />

      <p className="mt-3 text-xs text-muted-foreground">
        Recommended: 1280×720px (16:9), landscape. Auto-optimized on upload.
      </p>
    </div>
  );
}
