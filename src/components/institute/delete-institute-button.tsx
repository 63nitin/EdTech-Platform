"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { deleteInstitute } from "@/actions/institute/delete-institute";

import { Button } from "@/components/ui/button";

type DeleteInstituteButtonProps = {
  instituteId: string;
};

export function DeleteInstituteButton({
  instituteId,
}: DeleteInstituteButtonProps) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this institute?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setLoading(true);

      const result =
        await deleteInstitute(instituteId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    } catch {
      alert(
        "Something went wrong while deleting the institute"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="destructive"
      onClick={handleDelete}
      disabled={loading}
    >
      {loading
        ? "Deleting..."
        : "Delete"}
    </Button>
  );
}