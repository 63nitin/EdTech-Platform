"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";
import {
  courseSchema,
  type CourseInput,
} from "@/lib/validations/course";

import Institute from "@/models/Institute";
import Course from "@/models/Course";

export type CourseActionState = {
  success: boolean;
  message: string;
  courseId?: string;
};

export async function createCourse(
  instituteId: string,
  input: CourseInput
): Promise<CourseActionState> {
  try {
    const session = await requireRole(["OWNER", "ADMIN"]);

    const validatedData = courseSchema.parse(input);

    await connectToDatabase();

    // Verify the caller owns this institute (skip check for ADMIN)
    const institute = await Institute.findById(instituteId).lean();

    if (!institute) {
      return { success: false, message: "Institute not found" };
    }

    if (
      session.user.role === "OWNER" &&
      institute.owner.toString() !== session.user.id
    ) {
      return {
        success: false,
        message: "You are not authorised to add courses to this institute",
      };
    }

    const course = await Course.create({
      ...validatedData,
      description: validatedData.description || undefined,
      institute: instituteId,
    });

    return {
      success: true,
      message: "Course added successfully",
      courseId: course._id.toString(),
    };
  } catch (error) {
    console.error("Create course error:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to add course",
    };
  }
}
