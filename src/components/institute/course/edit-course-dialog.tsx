"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";

import { updateCourse } from "@/actions/course/update-course";
import { type CourseInput } from "@/lib/validations/course";
import { type SerializedCourse } from "@/lib/institute-queries";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CourseForm } from "./course-form";

interface EditCourseDialogProps {
  course: SerializedCourse;
}

export function EditCourseDialog({ course }: EditCourseDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(data: CourseInput) {
    setLoading(true);
    const result = await updateCourse(course.id, data);
    setLoading(false);

    if (result.success) {
      alert(result.message);
      setOpen(false);
      router.refresh();
    } else {
      alert(result.message);
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        variant="outline"
        size="sm"
        className="gap-1.5"
        onClick={() => setOpen(true)}
      >
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </Button>

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle>Edit Course</SheetTitle>
          <SheetDescription>
            Update the details for <strong>{course.name}</strong>.
          </SheetDescription>
        </SheetHeader>

        <div className="px-4 pb-4">
          <CourseForm
            defaultValues={{
              name: course.name,
              description: course.description ?? "",
              duration: course.duration,
              fees: course.fees,
            }}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            isLoading={loading}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
