"use client";

import { useState } from "react";
import { ImageUploader, UploadedImage } from "./image-uploader";
import { Building2 } from "lucide-react";
import { extractPublicIdFromUrl } from "@/lib/cloudinary-client";

interface LogoUploaderProps {
  instituteId: string;
  initialLogo?: string | null;
  disabled?: boolean;
}

export function LogoUploader({
  instituteId,
  initialLogo,
  disabled,
}: LogoUploaderProps) {
  const [logo, setLogo] = useState<UploadedImage | null>(
    initialLogo
      ? {
          url: initialLogo,
          publicId:
            extractPublicIdFromUrl(initialLogo) ||
            `edustay/institutes/${instituteId}/logo`,
        }
      : null
  );

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <Building2 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Institute Logo</h3>
          <p className="text-xs text-muted-foreground">
            Shown as your institute&apos;s brand icon
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[200px]">
        <ImageUploader
          instituteId={instituteId}
          uploadType="logo"
          existingImage={logo}
          onUploadSuccess={(img) => setLogo(img)}
          onDeleteSuccess={() => setLogo(null)}
          aspectClass="aspect-square"
          maxSizeMB={5}
          disabled={disabled}
        />
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Recommended: 400×400px, square, transparent background PNG
      </p>
    </div>
  );
}
