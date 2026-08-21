import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  generateUploadSignature,
  getInstituteFolder,
  getPublicId,
  UploadType,
} from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    // Auth check — only owners/admins can get upload signatures
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!["OWNER", "ADMIN"].includes(session.user.role ?? "")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const { instituteId, uploadType } = body as {
      instituteId: string;
      uploadType: UploadType;
      galleryId?: string;
    };

    if (!instituteId || !uploadType) {
      return NextResponse.json(
        { error: "Missing required fields: instituteId, uploadType" },
        { status: 400 }
      );
    }

    if (!["logo", "cover", "gallery"].includes(uploadType)) {
      return NextResponse.json(
        { error: "Invalid uploadType. Must be logo, cover, or gallery." },
        { status: 400 }
      );
    }

    // Build folder & publicId
    const galleryId = uploadType === "gallery"
      ? (body.galleryId ?? `img_${Date.now()}`)
      : undefined;

    const folder = getInstituteFolder(instituteId, uploadType);
    const publicId =
      uploadType === "gallery"
        ? getPublicId(instituteId, "gallery", galleryId!)
        : getPublicId(instituteId, uploadType as "logo" | "cover");

    // Transformation: auto quality + format, resize to sensible max
    const transformation =
      uploadType === "logo"
        ? "c_fit,w_400,h_400,q_auto,f_auto"
        : uploadType === "cover"
        ? "c_fill,w_1280,h_720,q_auto,f_auto"
        : "c_fill,w_1200,h_900,q_auto,f_auto";

    const { signature, timestamp } = generateUploadSignature(
      folder,
      publicId,
      transformation
    );

    return NextResponse.json({
      signature,
      timestamp,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      folder,
      publicId,
      transformation,
    });
  } catch (error) {
    console.error("Cloudinary sign error:", error);
    return NextResponse.json(
      { error: "Failed to generate upload signature" },
      { status: 500 }
    );
  }
}
