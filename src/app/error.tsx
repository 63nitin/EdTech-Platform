"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h2 className="text-3xl font-bold">
        Something went wrong
      </h2>

      <p className="mt-3 max-w-md text-muted-foreground">
        We encountered an unexpected error. Please try again.
      </p>

      <Button
        className="mt-6"
        onClick={() => reset()}
      >
        Try Again
      </Button>
    </div>
  );
}