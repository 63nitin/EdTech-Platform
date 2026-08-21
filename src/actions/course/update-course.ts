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
};

export async function updateCourse(
  courseId: string,
  input: CourseInput
): Promise<CourseActionState> {
  try {
    const session = await requireRole(["OWNER", "ADMIN"]);

    const validatedData = courseSchema.parse(input);

    await connectToDatabase();

    const course = await Course.findById(courseId).lean();

    if (!course) {
      return { success: false, message: "Course not found" };
    }

    // Verify ownership via parent institute
    if (session.user.role === "OWNER") {
      const institute = await Institute.findById(
        course.institute
      ).lean();

      if (
        !institute ||
        institute.owner.toString() !== session.user.id
      ) {
        return {
          success: false,
          message: "You are not authorised to edit this course",
        };
      }
    }

    await Course.findByIdAndUpdate(courseId, {
      $set: {
        name: validatedData.name,
        description: validatedData.description || undefined,
        duration: validatedData.duration,
        fees: validatedData.fees,
      },
    });

    return { success: true, message: "Course updated successfully" };
  } catch (error) {
    console.error("Update course error:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update course",
    };
  }
}
