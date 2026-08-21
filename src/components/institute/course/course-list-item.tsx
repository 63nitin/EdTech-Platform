import { Clock, IndianRupee, BookOpen } from "lucide-react";

import { type SerializedCourse } from "@/lib/institute-queries";
import { EditCourseDialog } from "./edit-course-dialog";
import { DeleteCourseButton } from "./delete-course-button";

interface CourseListItemProps {
  course: SerializedCourse;
}

export function CourseListItem({ course }: CourseListItemProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:gap-4">
      {/* Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <BookOpen className="h-5 w-5 text-primary" />
      </div>

      {/* Course Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground leading-snug truncate">
          {course.name}
        </p>

        {course.description && (
          <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">
            {course.description}
          </p>
        )}

        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <IndianRupee className="h-3.5 w-3.5" />
            {course.fees.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">
        <EditCourseDialog course={course} />
        <DeleteCourseButton
          courseId={course.id}
          courseName={course.name}
        />
      </div>
    </div>
  );
}
