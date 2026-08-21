import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import { deleteCloudinaryImage } from "@/lib/cloudinary";

const MAX_GALLERY_IMAGES = 10;

export const dynamic = "force-dynamic";

// ── PATCH — Save uploaded image URL to MongoDB ────────────────────────────────

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { type, url, publicId } = body as {
      type: "logo" | "cover" | "gallery";
      url: string;
      publicId: string;
    };

    if (!type || !url || !publicId) {
      return NextResponse.json(
        { error: "Missing required fields: type, url, publicId" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const institute = await Institute.findById(id);
    if (!institute) {
      return NextResponse.json({ error: "Institute not found" }, { status: 404 });
    }

    // Ownership check
    if (
      session.user.role !== "ADMIN" &&
      institute.owner.toString() !== session.user.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (type === "logo") {
      // Delete old logo from Cloudinary if it exists and differs
      if (institute.logo && institute.logo !== url) {
        // Extract public_id from old URL if stored separately — here we use publicId field
        // The old logo public_id was saved in a convention we can re-derive but
        // for simplicity we just replace the URL in DB (old image stays in Cloudinary
        // but gets overwritten by new upload since publicId is deterministic).
      }
      institute.logo = url;
    } else if (type === "cover") {
      // Cover: replace first image in images array (index 0)
      if (!institute.images) institute.images = [];
      institute.images[0] = url;
    } else if (type === "gallery") {
      if (!institute.images) institute.images = [];
      if (institute.images.length >= MAX_GALLERY_IMAGES) {
        return NextResponse.json(
          { error: `Maximum ${MAX_GALLERY_IMAGES} gallery images allowed` },
          { status: 400 }
        );
      }
      institute.images.push(url);
    }

    await institute.save();

    return NextResponse.json({
      success: true,
      logo: institute.logo,
      images: institute.images,
    });
  } catch (error) {
    console.error("Image save error:", error);
    return NextResponse.json(
      { error: "Failed to save image" },
      { status: 500 }
    );
  }
}

// ── DELETE — Remove image from Cloudinary + MongoDB ───────────────────────────

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { type, publicId, url } = body as {
      type: "logo" | "cover" | "gallery";
      publicId: string;
      url?: string;
    };

    if (!type || !publicId) {
      return NextResponse.json(
        { error: "Missing required fields: type, publicId" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const institute = await Institute.findById(id);
    if (!institute) {
      return NextResponse.json({ error: "Institute not found" }, { status: 404 });
    }

    if (
      session.user.role !== "ADMIN" &&
      institute.owner.toString() !== session.user.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Delete from Cloudinary
    await deleteCloudinaryImage(publicId);

    // Remove from MongoDB
    if (type === "logo") {
      institute.logo = undefined;
    } else if (type === "cover") {
      if (institute.images?.length > 0) {
        institute.images.splice(0, 1); // Remove cover (index 0)
      }
    } else if (type === "gallery") {
      if (url) {
        institute.images = (institute.images || []).filter(
          (img: string) => img !== url
        );
      }
    }

    await institute.save();

    return NextResponse.json({
      success: true,
      logo: institute.logo,
      images: institute.images,
    });
  } catch (error) {
    console.error("Image delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete image" },
      { status: 500 }
    );
  }
}
