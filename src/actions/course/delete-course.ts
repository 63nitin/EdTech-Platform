"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { requireRole } from "@/lib/permissions";

import Institute from "@/models/Institute";
import Course from "@/models/Course";

export type CourseActionState = {
  success: boolean;
  message: string;
};

export async function deleteCourse(
  courseId: string
): Promise<CourseActionState> {
  try {
    const session = await requireRole(["OWNER", "ADMIN"]);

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
          message: "You are not authorised to delete this course",
        };
      }
    }

    await Course.findByIdAndDelete(courseId);

    return { success: true, message: "Course deleted successfully" };
  } catch (error) {
    console.error("Delete course error:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete course",
    };
  }
}
