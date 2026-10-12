"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import {
  instituteSchema,
  type InstituteInput,
} from "@/lib/validations/institute";

import {
  createInstitute,
} from "@/actions/institute/create-institute";

import {
  updateInstitute,
} from "@/actions/institute/update-institute";

import { Button } from "@/components/ui/button";

type InstituteFormProps = {
  institute?: InstituteInput & {
    id: string;
  };
};

const AVAILABLE_FACILITIES = [
  { id: "Hostel", label: "Hostel", icon: "🏠" },
  { id: "Library", label: "Library", icon: "📚" },
  { id: "Transport", label: "Transport", icon: "🚌" },
  { id: "WiFi", label: "Computer Lab", icon: "💻" },
  { id: "Sports", label: "Sports", icon: "🏆" },
];

export function InstituteForm({
  institute,
}: InstituteFormProps) {
  const router = useRouter();

  const [serverError, setServerError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const isEditing = Boolean(institute);

  const form = useForm({
    resolver: zodResolver(instituteSchema),

    defaultValues: institute
      ? {
          name: institute.name,
          description:
            institute.description,
          category: institute.category,
          address: institute.address,
          city: institute.city,
          state: institute.state,
          pincode:
            institute.pincode || "",
          phone:
            institute.phone || "",
          email:
            institute.email || "",
          website:
            institute.website || "",
          startingFee:
            institute.startingFee || 0,
          facilities:
            institute.facilities || [],
        }
      : {
          name: "",
          description: "",
          category: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
          phone: "",
          email: "",
          website: "",
          startingFee: 0,
          facilities: [],
        },
  });

  const selectedFacilities = form.watch("facilities") || [];

  const handleFacilityToggle = (id: string) => {
    const current = [...selectedFacilities];
    const index = current.indexOf(id);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(id);
    }
    form.setValue("facilities", current, { shouldValidate: true });
  };

  async function onSubmit(
    data: InstituteInput
  ) {
    try {
      setLoading(true);
      setServerError("");

      if (isEditing) {
        const result = await updateInstitute(institute!.id, data);
        if (!result.success) {
          setServerError(result.message);
          return;
        }
        router.push("/owner");
      } else {
        const result = await createInstitute(data);
        if (!result.success) {
          setServerError(result.message);
          return;
        }
        alert("Institute submitted successfully! Your listing has been received and is pending verification.");
        if (result.slug) {
          router.push(`/institutes/${result.slug}`);
        } else {
          router.push("/institutes");
        }
      }

      router.refresh();
    } catch {
      setServerError(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Institute Name
        </label>

        <input
          {...form.register("name")}
          className="flex h-11 w-full rounded-md border bg-background px-3"
        />

        {form.formState.errors.name && (
          <p className="text-sm text-destructive">
            {
              form.formState.errors.name
                .message
            }
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Category
        </label>

        <select
          {...form.register("category")}
          className="flex h-11 w-full rounded-md border bg-background px-3"
        >
          <option value="">
            Select category
          </option>

          <option value="School">
            School
          </option>

          <option value="College">
            College
          </option>

          <option value="Coaching">
            Coaching Institute
          </option>

          <option value="Training">
            Training Institute
          </option>

          <option value="Tuition">
            Tuition Classes
          </option>
        </select>
      </div>

     <div className="space-y-2">
  <label htmlFor="startingFee">
    Starting Fee
  </label>

  <input
    id="startingFee"
    type="number"
    min="0"
    placeholder="Example: 5000"
    {...form.register("startingFee", {
      valueAsNumber: true,
    })}
  />
</div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Description
        </label>

        <textarea
          {...form.register(
            "description"
          )}
          rows={6}
          className="w-full rounded-md border bg-background px-3 py-2"
        />
      </div>

      

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Address
        </label>

        <input
          {...form.register("address")}
          className="flex h-11 w-full rounded-md border bg-background px-3"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            City
          </label>

          <input
            {...form.register("city")}
            className="flex h-11 w-full rounded-md border bg-background px-3"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            State
          </label>

          <input
            {...form.register("state")}
            className="flex h-11 w-full rounded-md border bg-background px-3"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Pincode
          </label>

          <input
            {...form.register("pincode")}
            className="flex h-11 w-full rounded-md border bg-background px-3"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Phone
          </label>

          <input
            {...form.register("phone")}
            className="flex h-11 w-full rounded-md border bg-background px-3"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Email
          </label>

          <input
            {...form.register("email")}
            className="flex h-11 w-full rounded-md border bg-background px-3"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Website
        </label>

        <input
          {...form.register("website")}
          className="flex h-11 w-full rounded-md border bg-background px-3"
        />
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium block">
          Facilities
        </label>
        <p className="text-xs text-muted-foreground -mt-1">
          Select the facilities and amenities available at this institute.
        </p>
        
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {AVAILABLE_FACILITIES.map((facility) => {
            const isSelected = selectedFacilities.includes(facility.id);
            return (
              <button
                key={facility.id}
                type="button"
                onClick={() => handleFacilityToggle(facility.id)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  isSelected
                    ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                }`}
              >
                <span className="text-2xl" role="img" aria-label={facility.label}>
                  {facility.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-none">{facility.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {serverError && (
        <p className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
      >
        {loading
          ? "Saving..."
          : isEditing
          ? "Update Institute"
          : "Create Institute"}
      </Button>
    </form>
  );
}