"use client";

import { useState } from "react";
import {
  GalleryHorizontal,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractPublicIdFromUrl } from "@/lib/cloudinary-client";

const MAX_GALLERY = 10;
const MAX_SIZE_MB = 8;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface GalleryImage {
  url: string;
  publicId: string;
}

interface GalleryUploaderProps {
  instituteId: string;
  initialImages?: string[];
  disabled?: boolean;
}

export function GalleryUploader({
  instituteId,
  initialImages = [],
  disabled,
}: GalleryUploaderProps) {
  const [images, setImages] = useState<GalleryImage[]>(
    initialImages.map((url, i) => ({
      url,
      publicId:
        extractPublicIdFromUrl(url) ||
        `edustay/institutes/${instituteId}/gallery/img_${i}`,
    }))
  );
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [deletingIdx, setDeletingIdx] = useState<number | null>(null);
  const [error, setError] = useState("");

  const canAddMore = images.length < MAX_GALLERY && !disabled;

  function validateFile(file: File): string | null {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Only JPEG, PNG, and WebP images are allowed.";
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return `Max file size is ${MAX_SIZE_MB}MB. This file is ${(file.size / 1024 / 1024).toFixed(1)}MB.`;
    }
    return null;
  }

  async function uploadGalleryImage(file: File) {
    const err = validateFile(file);
    if (err) { setError(err); return; }

    if (images.length >= MAX_GALLERY) {
      setError(`Maximum ${MAX_GALLERY} gallery images allowed.`);
      return;
    }

    setError("");
    setUploading(true);
    setProgress(0);

    try {
      const galleryId = `img_${Date.now()}`;

      // 1. Get signed params
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instituteId, uploadType: "gallery", galleryId }),
      });

      if (!signRes.ok) {
        const e = await signRes.json();
        throw new Error(e.error || "Failed to get upload signature");
      }

      const { signature, timestamp, cloudName, apiKey, folder, publicId, transformation } =
        await signRes.json();

      // 2. Upload to Cloudinary via XHR
      const formData = new FormData();
      formData.append("file", file);
      formData.append("signature", signature);
      formData.append("timestamp", String(timestamp));
      formData.append("api_key", apiKey);
      formData.append("folder", folder);
      formData.append("public_id", publicId);
      if (transformation) formData.append("transformation", transformation);

      const uploadResult = await new Promise<{ url: string; publicId: string }>(
        (resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
          };
          xhr.onload = () => {
            if (xhr.status === 200) {
              const data = JSON.parse(xhr.responseText);
              resolve({ url: data.secure_url, publicId: data.public_id });
            } else {
              reject(new Error("Cloudinary upload failed"));
            }
          };
          xhr.onerror = () => reject(new Error("Network error"));
          xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`);
          xhr.send(formData);
        }
      );

      // 3. Save to DB
      const saveRes = await fetch(`/api/institutes/${instituteId}/images`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "gallery",
          url: uploadResult.url,
          publicId: uploadResult.publicId,
        }),
      });

      if (!saveRes.ok) {
        const e = await saveRes.json();
        throw new Error(e.error || "Failed to save image");
      }

      setImages((prev) => [...prev, uploadResult]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }

  async function handleDelete(idx: number) {
    const img = images[idx];
    if (!confirm("Delete this image?")) return;

    setDeletingIdx(idx);
    try {
      const res = await fetch(`/api/institutes/${instituteId}/images`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "gallery", publicId: img.publicId, url: img.url }),
      });

      if (!res.ok) {
        const e = await res.json();
        throw new Error(e.error || "Delete failed");
      }

      setImages((prev) => prev.filter((_, i) => i !== idx));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeletingIdx(null);
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-primary/10 p-2">
            <GalleryHorizontal className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Photo Gallery</h3>
            <p className="text-xs text-muted-foreground">
              {images.length}/{MAX_GALLERY} photos · Max {MAX_SIZE_MB}MB each
            </p>
          </div>
        </div>

        {/* Add Photo button */}
        {canAddMore && (
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              disabled={uploading || disabled}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadGalleryImage(file);
                e.target.value = "";
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5 pointer-events-none"
              disabled={uploading}
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {uploading ? `${progress}%` : "Add Photo"}
            </Button>
          </label>
        )}
      </div>

      {/* Upload progress */}
      {uploading && (
        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2">
          <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
          <button onClick={() => setError("")} className="ml-auto text-destructive/70 hover:text-destructive">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Image Grid */}
      {images.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((img, idx) => (
            <div
              key={img.url}
              className="group relative aspect-square overflow-hidden rounded-xl border bg-muted"
            >
              <img
                src={img.url}
                alt={`Gallery image ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              {/* Delete overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => handleDelete(idx)}
                  disabled={deletingIdx !== null || disabled}
                  className="rounded-full bg-destructive/90 p-2 text-white transition-transform hover:scale-110 disabled:opacity-50"
                  aria-label="Delete image"
                >
                  {deletingIdx === idx ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </button>
              </div>
              {/* Index badge */}
              <div className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {idx + 1}
              </div>
            </div>
          ))}

          {/* Add more slot */}
          {canAddMore && !uploading && (
            <label className="aspect-square cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/50 hover:bg-muted/30 flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadGalleryImage(file);
                  e.target.value = "";
                }}
              />
              <Plus className="h-6 w-6" />
              <span className="text-xs font-medium">Add Photo</span>
            </label>
          )}
        </div>
      ) : (
        /* Empty state */
        <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border py-10 text-center transition-colors hover:border-primary/50 hover:bg-muted/30">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={uploading || disabled}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadGalleryImage(file);
              e.target.value = "";
            }}
          />
          <div className="rounded-full bg-primary/10 p-4">
            <GalleryHorizontal className="h-8 w-8 text-primary/60" />
          </div>
          <div>
            <p className="font-medium text-foreground">No gallery photos yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Click to upload your first photo
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" className="pointer-events-none gap-1.5">
            <Plus className="h-4 w-4" />
            Add Photo
          </Button>
        </label>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        Tip: Upload classroom photos, facilities, and campus images to attract more students.
      </p>
    </div>
  );
}
