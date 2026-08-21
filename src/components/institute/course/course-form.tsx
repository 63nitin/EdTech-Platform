"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Resolver } from "react-hook-form";
import { Loader2 } from "lucide-react";

import {
  courseSchema,
  type CourseInput,
} from "@/lib/validations/course";

import { Button } from "@/components/ui/button";

interface CourseFormProps {
  defaultValues?: Partial<CourseInput>;
  onSubmit: (data: CourseInput) => Promise<void>;
  submitLabel?: string;
  isLoading?: boolean;
}

export function CourseForm({
  defaultValues,
  onSubmit,
  submitLabel = "Save Course",
  isLoading = false,
}: CourseFormProps) {
  const form = useForm<CourseInput>({
    resolver: zodResolver(courseSchema) as Resolver<CourseInput>,
    defaultValues: {
      name: defaultValues?.name ?? "",
      description: defaultValues?.description ?? "",
      duration: defaultValues?.duration ?? "",
      fees: defaultValues?.fees ?? 0,
    },
  });

  const [serverError, setServerError] = useState("");

  async function handleSubmit(data: CourseInput) {
    setServerError("");
    try {
      await onSubmit(data);
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="space-y-4"
    >
      {/* Course Name */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Course Name <span className="text-destructive">*</span>
        </label>
        <input
          {...form.register("name")}
          placeholder="e.g. B.Tech Computer Science"
          className={inputClass}
        />
        {form.formState.errors.name && (
          <p className="text-xs text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Description{" "}
          <span className="text-muted-foreground font-normal">
            (optional)
          </span>
        </label>
        <textarea
          {...form.register("description")}
          rows={3}
          placeholder="Brief description of the course"
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
        {form.formState.errors.description && (
          <p className="text-xs text-destructive">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      {/* Duration */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Duration <span className="text-destructive">*</span>
        </label>
        <input
          {...form.register("duration")}
          placeholder="e.g. 4 Years, 6 Months"
          className={inputClass}
        />
        {form.formState.errors.duration && (
          <p className="text-xs text-destructive">
            {form.formState.errors.duration.message}
          </p>
        )}
      </div>

      {/* Fees */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Fees (₹) <span className="text-destructive">*</span>
        </label>
        <input
          type="number"
          min={0}
          placeholder="e.g. 150000"
          {...form.register("fees", { valueAsNumber: true })}
          className={inputClass}
        />
        {form.formState.errors.fees && (
          <p className="text-xs text-destructive">
            {form.formState.errors.fees.message}
          </p>
        )}
      </div>

      {serverError && (
        <p className="text-sm text-destructive">{serverError}</p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isLoading}
      >
        {isLoading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        {submitLabel}
      </Button>
    </form>
  );
}
