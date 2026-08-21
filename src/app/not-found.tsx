import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-medium text-primary">
        404
      </p>

      <h1 className="mt-2 text-4xl font-bold">
        Page not found
      </h1>

      <p className="mt-4 text-muted-foreground">
        The page you are looking for does not exist.
      </p>

      <Link href="/">
        <Button className="mt-6">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}