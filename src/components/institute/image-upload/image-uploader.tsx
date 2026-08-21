"use client";

import { useCallback, useRef, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type UploadType = "logo" | "cover" | "gallery";

export interface UploadedImage {
  url: string;
  publicId: string;
}

interface ImageUploaderProps {
  instituteId: string;
  uploadType: UploadType;
  existingImage?: UploadedImage | null;
  onUploadSuccess: (image: UploadedImage) => void;
  onDeleteSuccess: () => void;
  aspectClass?: string; // e.g. "aspect-square" or "aspect-video"
  maxSizeMB?: number;
  label?: string;
  hint?: string;
  disabled?: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ImageUploader({
  instituteId,
  uploadType,
  existingImage,
  onUploadSuccess,
  onDeleteSuccess,
  aspectClass = "aspect-video",
  maxSizeMB = 5,
  label,
  hint,
  disabled = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const isUploading = status === "uploading";
  const isDisabled = disabled || isUploading || isDeleting;

  // ── Validation ──────────────────────────────────────────────────
  function validateFile(file: File): string | null {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Only JPEG, PNG, and WebP images are allowed.";
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      return `File size must be under ${maxSizeMB}MB. This file is ${(file.size / 1024 / 1024).toFixed(1)}MB.`;
    }
    return null;
  }

  // ── Upload flow ─────────────────────────────────────────────────
  async function uploadFile(file: File) {
    const error = validateFile(file);
    if (error) {
      setErrorMsg(error);
      setStatus("error");
      return;
    }

    setErrorMsg("");
    setStatus("uploading");
    setProgress(0);

    try {
      // Step 1: Get signed params from our API
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instituteId, uploadType }),
      });

      if (!signRes.ok) {
        const e = await signRes.json();
        throw new Error(e.error || "Failed to get upload signature");
      }

      const {
        signature,
        timestamp,
        cloudName,
        apiKey,
        folder,
        publicId,
        transformation,
      } = await signRes.json();

      // Step 2: Upload directly to Cloudinary with XHR for progress tracking
      const formData = new FormData();
      formData.append("file", file);
      formData.append("signature", signature);
      formData.append("timestamp", String(timestamp));
      formData.append("api_key", apiKey);
      formData.append("folder", folder);
      formData.append("public_id", publicId);
      if (transformation) {
        formData.append("transformation", transformation);
      }

      const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

      const uploadedUrl = await new Promise<{ url: string; publicId: string }>(
        (resolve, reject) => {
          const xhr = new XMLHttpRequest();

          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
              setProgress(Math.round((e.loaded / e.total) * 100));
            }
          };

          xhr.onload = () => {
            if (xhr.status === 200) {
              const data = JSON.parse(xhr.responseText);
              resolve({ url: data.secure_url, publicId: data.public_id });
            } else {
              reject(new Error("Cloudinary upload failed"));
            }
          };

          xhr.onerror = () => reject(new Error("Network error during upload"));

          xhr.open("POST", cloudinaryUrl);
          xhr.send(formData);
        }
      );

      // Step 3: Save URL to our database
      const saveRes = await fetch(`/api/institutes/${instituteId}/images`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: uploadType,
          url: uploadedUrl.url,
          publicId: uploadedUrl.publicId,
        }),
      });

      if (!saveRes.ok) {
        const e = await saveRes.json();
        throw new Error(e.error || "Failed to save image");
      }

      setStatus("success");
      setProgress(100);
      onUploadSuccess(uploadedUrl);

      // Reset to idle after success flash
      setTimeout(() => setStatus("idle"), 2000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
      setStatus("error");
    }
  }

  // ── Delete ──────────────────────────────────────────────────────
  async function handleDelete() {
    if (!existingImage) return;
    if (!confirm("Are you sure you want to delete this image?")) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/institutes/${instituteId}/images`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: uploadType,
          publicId: existingImage.publicId,
          url: existingImage.url,
        }),
      });

      if (!res.ok) {
        const e = await res.json();
        throw new Error(e.error || "Failed to delete image");
      }

      onDeleteSuccess();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  }

  // ── Drag events ─────────────────────────────────────────────────
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!isDisabled) setIsDragging(true);
  }, [isDisabled]);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (isDisabled) return;
      const file = e.dataTransfer.files[0];
      if (file) uploadFile(file);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isDisabled, instituteId, uploadType]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    // Reset input so same file can be re-uploaded
    e.target.value = "";
  };

  return (
    <div className="space-y-2">
      {label && (
        <div>
          <p className="text-sm font-semibold text-foreground">{label}</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      )}

      {/* Drop Zone / Preview */}
      <div
        className={`relative overflow-hidden rounded-xl border-2 transition-all duration-200 ${aspectClass} ${
          isDragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : existingImage
            ? "border-border"
            : "border-dashed border-border hover:border-primary/50 hover:bg-muted/30"
        } ${isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isDisabled && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && !isDisabled && inputRef.current?.click()}
        aria-label={`Upload ${uploadType} image`}
      >
        {existingImage ? (
          /* ── Preview Mode ── */
          <>
            <img
              src={existingImage.url}
              alt={`${uploadType} preview`}
              className="h-full w-full object-cover"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40 opacity-0 hover:opacity-100">
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="bg-background/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isDisabled) inputRef.current?.click();
                  }}
                >
                  <Upload className="h-4 w-4 mr-1" />
                  Replace
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  className="bg-destructive/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete();
                  }}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* ── Empty / Upload State ── */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            {isUploading ? (
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            ) : status === "success" ? (
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            ) : (
              <div className="rounded-full bg-primary/10 p-3">
                <Upload className="h-6 w-6 text-primary" />
              </div>
            )}

            <div>
              <p className="text-sm font-medium text-foreground">
                {isUploading
                  ? `Uploading… ${progress}%`
                  : status === "success"
                  ? "Upload complete!"
                  : isDragging
                  ? "Drop to upload"
                  : "Drag & drop or click to upload"}
              </p>
              {!isUploading && status !== "success" && (
                <p className="mt-1 text-xs text-muted-foreground">
                  JPEG, PNG, WebP · Max {maxSizeMB}MB
                </p>
              )}
            </div>
          </div>
        )}

        {/* Progress bar */}
        {isUploading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Error message */}
      {status === "error" && errorMsg && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2">
          <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-sm text-destructive">{errorMsg}</p>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={handleFileChange}
        disabled={isDisabled}
      />
    </div>
  );
}
