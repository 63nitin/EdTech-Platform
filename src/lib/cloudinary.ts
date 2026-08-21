import { v2 as cloudinary } from "cloudinary";

// Configure once (server-side only)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

export type UploadType = "logo" | "cover" | "gallery";

/**
 * Generate a signed upload signature for a specific upload type.
 * Called from the API route — never exposes the secret to the client.
 */
export function generateUploadSignature(
  folder: string,
  publicId: string,
  transformation?: string
): {
  signature: string;
  timestamp: number;
  folder: string;
  publicId: string;
  transformation?: string;
} {
  const timestamp = Math.round(Date.now() / 1000);

  const paramsToSign: Record<string, string | number> = {
    folder,
    public_id: publicId,
    timestamp,
  };

  if (transformation) {
    paramsToSign.transformation = transformation;
  }

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!
  );

  return { signature, timestamp, folder, publicId, transformation };
}

/**
 * Delete an image from Cloudinary by its public_id.
 */
export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    // Log but don't throw — DB cleanup should still happen
    console.error("Cloudinary delete error:", error);
  }
}

/**
 * Build the Cloudinary folder path for an institute.
 * edustay/institutes/{instituteId} for logo/cover, or edustay/institutes/{instituteId}/gallery for gallery
 */
export function getInstituteFolder(
  instituteId: string,
  type: "logo" | "cover" | "gallery"
): string {
  if (type === "gallery") {
    return `edustay/institutes/${instituteId}/gallery`;
  }
  return `edustay/institutes/${instituteId}`;
}

/**
 * Build the public_id for logo, cover, and gallery images.
 */
export function getPublicId(
  instituteId: string,
  type: UploadType,
  galleryId?: string
): string {
  if (type === "gallery" && galleryId) {
    return `edustay/institutes/${instituteId}/gallery/${galleryId}`;
  }
  return `edustay/institutes/${instituteId}/${type}`;
}
