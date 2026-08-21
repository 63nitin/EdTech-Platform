import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

import { requireRole } from "@/lib/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import { getCoursesByInstituteId } from "@/lib/institute-queries";

import Institute from "@/models/Institute";

import { AddCourseDialog } from "@/components/institute/course/add-course-dialog";
import { CourseListItem } from "@/components/institute/course/course-list-item";

type CoursesPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ManageCoursesPage({
  params,
}: CoursesPageProps) {
  const { id } = await params;

  const session = await requireRole(["OWNER", "ADMIN"]);

  await connectToDatabase();

  const institute = await Institute.findById(id).lean();

  if (!institute) notFound();

  // Owners can only manage their own institute
  if (
    session.user.role === "OWNER" &&
    institute.owner.toString() !== session.user.id
  ) {
    notFound();
  }

  const courses = await getCoursesByInstituteId(id);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href={`/owner/institutes/${id}/edit`}
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Edit Institute
          </Link>

          <h1 className="text-3xl font-bold tracking-tight">
            Manage Courses
          </h1>
          <p className="mt-1.5 text-muted-foreground">
            {institute.name} &mdash; add, edit, or remove course
            offerings.
          </p>
        </div>

        <AddCourseDialog instituteId={id} />
      </div>

      {/* Course List */}
      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/30 px-6 py-16 text-center">
          <div className="mb-4 rounded-full bg-primary/10 p-4">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">No courses yet</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Add your first course offering so students can discover
            what you teach.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {courses.map((course) => (
            <CourseListItem key={course.id} course={course} />
          ))}
        </div>
      )}

      {/* Count */}
      {courses.length > 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          {courses.length} course{courses.length !== 1 ? "s" : ""}{" "}
          listed
        </p>
      )}
    </div>
  );
}
