"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle } from "lucide-react";

import { createCourse } from "@/actions/course/create-course";
import { type CourseInput } from "@/lib/validations/course";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CourseForm } from "./course-form";

interface AddCourseDialogProps {
  instituteId: string;
}

export function AddCourseDialog({ instituteId }: AddCourseDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(data: CourseInput) {
    setLoading(true);
    const result = await createCourse(instituteId, data);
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
      <Button className="gap-2" onClick={() => setOpen(true)}>
        <PlusCircle className="h-4 w-4" />
        Add Course
      </Button>

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle>Add New Course</SheetTitle>
          <SheetDescription>
            Fill in the details for the new course offering.
          </SheetDescription>
        </SheetHeader>

        <div className="px-4 pb-4">
          <CourseForm
            onSubmit={handleSubmit}
            submitLabel="Add Course"
            isLoading={loading}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
