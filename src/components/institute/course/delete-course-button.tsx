"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

import { deleteCourse } from "@/actions/course/delete-course";
import { Button } from "@/components/ui/button";

interface DeleteCourseButtonProps {
  courseId: string;
  courseName: string;
}

export function DeleteCourseButton({
  courseId,
  courseName,
}: DeleteCourseButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${courseName}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      const result = await deleteCourse(courseId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    } catch {
      alert("Something went wrong while deleting the course.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      className="gap-1.5"
      onClick={handleDelete}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" />
      )}
      {loading ? "Deleting..." : "Delete"}
    </Button>
  );
}
