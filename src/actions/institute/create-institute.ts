"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import {
  instituteSchema,
  type InstituteInput,
} from "@/lib/validations/institute";
import { generateUniqueSlug } from "@/lib/slug";
import Institute from "@/models/Institute";
import User from "@/models/User";

export type InstituteActionState = {
  success: boolean;
  message: string;
  instituteId?: string;
  slug?: string;
};

export async function createInstitute(
  input: InstituteInput
): Promise<InstituteActionState> {
  try {
    const session = await auth();
    const validatedData = instituteSchema.parse(input);

    await connectToDatabase();

    let ownerId = session?.user?.id;

    if (!ownerId) {
      // For unauthenticated users:
      const instituteEmail = validatedData.email?.toLowerCase();
      if (instituteEmail) {
        const existingUser = await User.findOne({ email: instituteEmail });
        if (existingUser) {
          ownerId = existingUser._id.toString();
        } else {
          // Create owner account automatically
          const newUser = await User.create({
            name: validatedData.name,
            email: instituteEmail,
            role: "OWNER",
            provider: "credentials",
          });
          ownerId = newUser._id.toString();
        }
      } else {
        // Fallback to system admin user
        let fallbackOwner = await User.findOne({ role: "ADMIN" });
        if (!fallbackOwner) {
          fallbackOwner = await User.findOne();
        }
        if (!fallbackOwner) {
          fallbackOwner = await User.create({
            name: "Institute Admin",
            email: "admin@edustay.com",
            role: "ADMIN",
            provider: "credentials",
          });
        }
        ownerId = fallbackOwner._id.toString();
      }
    }

    const slug = await generateUniqueSlug(validatedData.name);

    const institute = await Institute.create({
      ...validatedData,
      pincode: validatedData.pincode || undefined,
      phone: validatedData.phone || undefined,
      email: validatedData.email || undefined,
      website: validatedData.website || undefined,
      slug,
      owner: ownerId,
      status: "PENDING",
      isVerified: false,
      images: [],
      rating: 0,
      totalReviews: 0,
    });

    revalidatePath("/institutes");
    revalidatePath("/admin/verification");
    revalidatePath("/admin/institutes/pending");
    revalidatePath("/admin/institutes");

    return {
      success: true,
      message: "Institute submitted successfully! It is now pending verification.",
      instituteId: institute._id.toString(),
      slug: institute.slug,
    };
  } catch (error) {
    console.error("Create institute error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create institute",
    };
  }
}