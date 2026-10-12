"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

type LogoutButtonProps = {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive";
  children?: React.ReactNode;
};

export function LogoutButton({
  className,
  variant = "outline",
  children,
}: LogoutButtonProps) {
  return (
    <Button
      variant={variant}
      className={className}
      onClick={() =>
        signOut({
          callbackUrl: "/",
        })
      }
    >
      {children || "Logout"}
    </Button>
  );
}