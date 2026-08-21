/**
 * Extracts Cloudinary public_id from a secure URL.
 * Safe to run on both client and server.
 * Example URL:
 * https://res.cloudinary.com/cloudname/image/upload/v1234567/edustay/institutes/id/logo.png
 */
export function extractPublicIdFromUrl(url: string): string | null {
  if (!url || !url.includes("res.cloudinary.com")) return null;

  const parts = url.split("/image/upload/");
  if (parts.length < 2) return null;

  // The path after /image/upload/
  const path = parts[1];

  // Split path by "/"
  const pathParts = path.split("/");

  // Filter out transformations and version numbers
  const cleanParts = pathParts.filter((part) => {
    // Check if it's a version number like v123456789
    if (/^v\d+$/.test(part)) return false;
    return true;
  });

  // Find the index of "edustay"
  const edustayIndex = cleanParts.indexOf("edustay");
  if (edustayIndex === -1) return null;

  // Join the parts from "edustay" onwards
  const fullPathWithExt = cleanParts.slice(edustayIndex).join("/");

  // Remove file extension (e.g., .jpg, .png, .webp)
  const lastDotIndex = fullPathWithExt.lastIndexOf(".");
  if (lastDotIndex !== -1) {
    return fullPathWithExt.substring(0, lastDotIndex);
  }
  return fullPathWithExt;
}
