"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  type RegisterInput,
} from "@/lib/validations/auth";

import { registerUser } from "@/actions/auth/register";

import { Button } from "@/components/ui/button";

export function RegisterForm() {
  const router = useRouter();

  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "USER",
    },
  });

  async function onSubmit(data: RegisterInput) {
    try {
      setLoading(true);
      setServerError("");

      const result = await registerUser(data);

      if (!result.success) {
        setServerError(result.message);
        return;
      }

      router.push("/login");
    } catch {
      setServerError(
        "Something went wrong while creating your account"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Full Name
        </label>

        <input
          {...form.register("name")}
          placeholder="Nitin Yadav"
          className="flex h-10 w-full rounded-md border bg-background px-3"
        />

        {form.formState.errors.name && (
          <p className="text-sm text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Email
        </label>

        <input
          type="email"
          {...form.register("email")}
          placeholder="you@example.com"
          className="flex h-10 w-full rounded-md border bg-background px-3"
        />

        {form.formState.errors.email && (
          <p className="text-sm text-destructive">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Password
        </label>

        <input
          type="password"
          {...form.register("password")}
          placeholder="Minimum 8 characters"
          className="flex h-10 w-full rounded-md border bg-background px-3"
        />

        {form.formState.errors.password && (
          <p className="text-sm text-destructive">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          I am joining as
        </label>

        <select
          {...form.register("role")}
          className="flex h-10 w-full rounded-md border bg-background px-3"
        >
          <option value="USER">
            Student / Parent
          </option>

          <option value="OWNER">
            Institute Owner
          </option>
        </select>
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
          ? "Creating account..."
          : "Create Account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}