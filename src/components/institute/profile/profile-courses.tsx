import { BookOpen, Clock, IndianRupee } from "lucide-react";

import { type SerializedCourse } from "@/lib/institute-queries";

interface ProfileCoursesProps {
  courses: SerializedCourse[];
  startingFee: number;
}

export function ProfileCourses({
  courses = [],
  startingFee,
}: ProfileCoursesProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-primary/10 p-2">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Courses Offered
            </h2>
            {courses.length === 0 && (
              <p className="text-xs text-muted-foreground">
                No courses listed yet
              </p>
            )}
          </div>
        </div>

        {startingFee > 0 && (
          <div className="hidden items-center gap-1 text-sm text-muted-foreground sm:flex">
            <IndianRupee className="h-4 w-4" />
            Starting from{" "}
            <span className="font-bold text-foreground">
              ₹{startingFee.toLocaleString("en-IN")}
            </span>
          </div>
        )}
      </div>

      {/* Empty State */}
      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30 py-10 text-center">
          <BookOpen className="mb-3 h-8 w-8 text-muted-foreground/50" />
          <p className="text-sm font-medium text-muted-foreground">
            No courses have been added by this institute yet.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Please contact the institute directly for course information.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex items-start justify-between gap-4 rounded-xl border bg-background p-4 transition-shadow hover:shadow-sm"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground leading-snug">
                  {course.name}
                </p>

                {course.description && (
                  <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>
                )}

                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    {course.duration}
                  </span>
                </div>
              </div>

              {/* Fee Badge */}
              <div className="shrink-0 rounded-lg bg-primary/10 px-3 py-1.5 text-right">
                <p className="text-xs text-muted-foreground">Fees</p>
                <p className="font-bold text-primary text-sm">
                  ₹{course.fees.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
